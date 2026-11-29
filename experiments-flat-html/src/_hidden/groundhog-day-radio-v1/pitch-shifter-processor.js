class PitchShifterProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = [];
    this.grainSize = 512;
    this.pitchRatio = 1;
    this.overlap = 0.5;

    this.port.onmessage = (event) => {
      this.pitchRatio = event.data;
    };
  }

  process(inputs, outputs) {
    const input = inputs[0];
    const output = outputs[0];

    if (input.length === 0 || input[0].length === 0) return true;

    const inputChannel = input[0];
    const outputChannel = output[0];

    for (let i = 0; i < inputChannel.length; i++) {
      this.buffer.push(inputChannel[i]);

      if (this.buffer.length >= this.grainSize) {
        const grain = this.buffer.slice(0, this.grainSize);
        this.buffer = this.buffer.slice(Math.floor(this.grainSize * this.overlap));

        for (let j = 0; j < grain.length; j++) {
          const idx = Math.floor(j * this.pitchRatio);
          if (idx < grain.length && j < outputChannel.length) {
            outputChannel[j] = grain[idx];
          }
        }
      }
    }

    return true;
  }
}

registerProcessor('pitch-shifter-processor', PitchShifterProcessor);