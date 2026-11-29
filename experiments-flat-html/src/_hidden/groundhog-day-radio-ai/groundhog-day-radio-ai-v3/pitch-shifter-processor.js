
class PitchShifterProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.grainSize = 4096;
    this.overlap = 0.75;
    this.pitchRatio = 1.0;
    this.inputBuffer = [];
    this.outputBuffer = new Float32Array(0);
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
    if (!input) {
      output.fill(0);
      return true;
    }

    this.inputBuffer.push(...input);
    const neededSamples = output.length;
    while (this.outputBuffer.length < neededSamples && this.inputBuffer.length >= this.grainSize) {
      const grain = this.inputBuffer.slice(0, this.grainSize);
      const advanceSamples = Math.floor(this.grainSize * this.overlap);
      this.inputBuffer = this.inputBuffer.slice(advanceSamples);
      const resampledGrain = new Float32Array(this.grainSize);
      for (let i = 0; i < this.grainSize; i++) {
        const readPos = i * this.pitchRatio;
        const i1 = Math.floor(readPos);
        const frac = readPos - i1;
        if (i1 + 1 < grain.length) {
          const sample = grain[i1] * (1 - frac) + grain[i1 + 1] * frac;
          resampledGrain[i] = sample * this.hannWindow[i];
        }
      }
      const newOutput = new Float32Array(this.outputBuffer.length + this.grainSize);
      newOutput.set(this.outputBuffer);
      for (let i = 0; i < this.grainSize; i++) {
        newOutput[i] += resampledGrain[i];
      }
      this.outputBuffer = newOutput;
    }

    if (this.outputBuffer.length >= output.length) {
      for (let i = 0; i < output.length; i++) {
        output[i] = this.outputBuffer[i];
      }
      this.outputBuffer = this.outputBuffer.slice(output.length);
    } else {
      for (let i = 0; i < output.length; i++) {
        output[i] = i < this.outputBuffer.length ? this.outputBuffer[i] : 0;
      }
      this.outputBuffer = new Float32Array(0);
    }

    return true;
  }
}

registerProcessor('pitch-shifter-processor', PitchShifterProcessor);
