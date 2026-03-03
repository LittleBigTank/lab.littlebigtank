
(async () => {
  const context = new AudioContext();
  let buffer;
  let sourceNormal, sourcePitchShifted;
  let gainNormal, gainPitchShifted;
  let shifterNode;

  async function setup() {
    await context.audioWorklet.addModule('pitch-shifter-processor.js');
    const response = await fetch('sample.mp3');
    const arrayBuffer = await response.arrayBuffer();
    buffer = await context.decodeAudioData(arrayBuffer);

    sourceNormal = context.createBufferSource();
    sourceNormal.buffer = buffer;
    gainNormal = context.createGain();
    sourceNormal.connect(gainNormal).connect(context.destination);

    sourcePitchShifted = context.createBufferSource();
    sourcePitchShifted.buffer = buffer;
    gainPitchShifted = context.createGain();
    shifterNode = new AudioWorkletNode(context, 'pitch-shifter-processor');
    sourcePitchShifted.connect(shifterNode).connect(gainPitchShifted).connect(context.destination);

    gainNormal.gain.value = 1;
    gainPitchShifted.gain.value = 0;

    const startTime = context.currentTime + 0.1;
    sourceNormal.start(startTime);
    sourcePitchShifted.start(startTime);

    shifterNode.port.postMessage({ pitchRatio: 1.0 });
  }

  function crossfade(toPitchShifted) {
    const now = context.currentTime;
    if (toPitchShifted) {
      gainNormal.gain.linearRampToValueAtTime(0, now + 0.3);
      gainPitchShifted.gain.linearRampToValueAtTime(1, now + 0.3);
    } else {
      gainNormal.gain.linearRampToValueAtTime(1, now + 0.3);
      gainPitchShifted.gain.linearRampToValueAtTime(0, now + 0.3);
    }
  }

  document.getElementById('play').onclick = () => {
    if (!sourceNormal) {
      setup();
    }
  };

  document.getElementById('pitch-up').onclick = () => {
    if (shifterNode) {
      shifterNode.port.postMessage({ pitchRatio: 1.5 });
      crossfade(true);
    }
  };

  document.getElementById('reset-pitch').onclick = () => {
    if (shifterNode) {
      shifterNode.port.postMessage({ pitchRatio: 1.0 });
      crossfade(false);
    }
  };
})();
