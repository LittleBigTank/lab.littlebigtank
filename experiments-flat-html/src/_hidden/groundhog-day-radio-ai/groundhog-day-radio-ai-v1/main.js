
const context = new AudioContext();
let source;
let shifterNode;

async function initPitchShifter(audioUrl) {
  await context.audioWorklet.addModule('pitch-shifter-processor.js');

  const response = await fetch(audioUrl);
  const arrayBuffer = await response.arrayBuffer();
  const audioBuffer = await context.decodeAudioData(arrayBuffer);

  source = context.createBufferSource();
  source.buffer = audioBuffer;

  shifterNode = new AudioWorkletNode(context, 'pitch-shifter-processor');
  shifterNode.port.postMessage({ pitchRatio: 1.0 }); // Start normal pitch

  source.connect(shifterNode).connect(context.destination);
  source.start();
}

function setPitch(pitchRatio) {
  if (shifterNode) {
    shifterNode.port.postMessage({ pitchRatio });
  }
}

// Button event handlers
document.getElementById('play').onclick = async () => {
  await context.resume();
  // Use your own audio file here or one from web (make sure CORS allows it)
  initPitchShifter('sample.mp3');
};

document.getElementById('pitch-up').onclick = () => setPitch(1.5);
document.getElementById('pitch-down').onclick = () => setPitch(0.75);
document.getElementById('reset-pitch').onclick = () => setPitch(1.0);
