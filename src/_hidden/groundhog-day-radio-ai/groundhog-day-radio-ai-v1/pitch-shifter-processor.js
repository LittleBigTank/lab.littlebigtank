
class PitchShifterProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = [];
    this.grainSize = 4096;         // Larger grain for smoother sound
    this.overlap = 0.75;           // 75% overlap for better blending
    this.pitchRatio = 1.0;         // 1.0 = normal pitch
    this.hannWindow = this.createHannWindow(this.grainSize);

    this.port.onmessage = (event) => {
      if (typeof event.data.pitchRatio === 'number') {
        this.pitchRatio = event.data.pitchRatio;
      }
    };
  }

  createHannWindow(size) {
    const window = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      window[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (size - 1)));
    }
    return window;
  }

  process(inputs, outputs) {
    const input = inputs[0][0];
    const output = outputs[0][0];

    if (!input) return true;

    // Append new samples to buffer
    this.buffer.push(...input);

    // Clear output buffer before filling
    for (let i = 0; i < output.length; i++) output[i] = 0;

    // Process while we have enough samples for one grain
    while (this.buffer.length >= this.grainSize) {
      const grain = this.buffer.slice(0, this.grainSize);
      this.buffer = this.buffer.slice(Math.floor(this.grainSize * this.overlap));

      const resampledGrain = new Float32Array(this.grainSize);

      for (let i = 0; i < this.grainSize; i++) {
        const readPos = i * this.pitchRatio;
        const i1 = Math.floor(readPos);
        const frac = readPos - i1;

        if (i1 + 1 < grain.length) {
          // Linear interpolation between samples
          const sample = grain[i1] * (1 - frac) + grain[i1 + 1] * frac;
          resampledGrain[i] = sample * this.hannWindow[i];
        }
      }

      // Mix grain into output buffer
      for (let i = 0; i < this.grainSize && i < output.length; i++) {
        output[i] += resampledGrain[i];
      }
    }

    return true;
  }
}

registerProcessor('pitch-shifter-processor', PitchShifterProcessor);
