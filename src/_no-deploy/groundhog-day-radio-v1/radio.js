let audioContext = null;
let radioBuffer = null;
let bangBuffer = null;

Radio = function() {
  this.loadInterval = null;
  this.hitCount = 0;

  this.sourceNode1 = null;
  this.sourceNode2 = null;
  this.balanceNode = null;
  this.filterNode = null;
  this.gainNode = null;
  this.oscillatorNode = null;
  this.oscillatorGainNode = null;
  this.shifterNode = null;
};

Radio.prototype = {
  hasAudioContext: function() {
    return audioContext != null;
  },

  setAudioContextAsync: async function() {
    if (typeof AudioContext == "function"
        && audioContext == null) {
      audioContext = new AudioContext();
      //await audioContext.audioWorklet.addModule('pitch-shifter-processor.js');

      this.balanceNode = audioContext.createPanner();
      this.filterNode = audioContext.createBiquadFilter();
      this.gainNode = audioContext.createGain();
      this.oscillatorNode = audioContext.createOscillator();
      //this.shifterNode = new AudioWorkletNode(audioContext, 'pitch-shifter-processor');
    }
  },

  loadAudio: function() {
    this.setAudioContextAsync();

    fetch('./radio.ogg')
      .then(response => response.arrayBuffer())
      .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
      .then(audioBuffer => {
        radioBuffer = audioBuffer;
      });

    fetch('./bang.ogg')
      .then(response => response.arrayBuffer())
      .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
      .then(audioBuffer => {
        bangBuffer = audioBuffer;
      });
  },

  turnOn: function() {
    this.loadAudio();

    clearInterval(this.loadInterval);
    this.loadInterval = setInterval(function(obj) {
      if (radioBuffer != null) {
        clearInterval(obj.loadInterval);
        obj.play();
      }
    }, 100, this);
  },

  setSource1: function() {
    // set up source
    this.sourceNode1 = audioContext.createBufferSource();
    this.sourceNode1.buffer = radioBuffer;
    this.sourceNode1.loop = false;

    // connect
    this.sourceNode1.connect(this.filterNode);
    this.filterNode.connect(this.balanceNode);
    this.balanceNode.connect(this.gainNode);
    this.gainNode.connect(audioContext.destination);
  },
/*
  setSource2: function() {
    // set up source
    this.sourceNode2 = audioContext.createBufferSource();
    this.sourceNode2.buffer = radioBuffer;
    this.sourceNode2.loop = false;

    // connect
    this.sourceNode2.connect(this.shifterNode);
    this.shifterNode.connect(this.balanceNode);
    this.balanceNode.connect(this.gainNode);
    this.gainNode.connect(audioContext.destination);
  },
*/
  setOscillator: function() {
    this.oscillatorGainNode = audioContext.createGain();
    this.oscillatorGainNode.gain.value = 0.04;

    this.oscillatorNode.type = "square";
    this.oscillatorNode.channelInterpretation = "discrete";
    this.oscillatorNode.frequency.setValueAtTime(50, audioContext.currentTime);
    
    this.oscillatorNode.connect(this.oscillatorGainNode);
    this.oscillatorGainNode.connect(audioContext.destination);
  },

  play: function() {
    this.setSource1();
    //this.setSource2();
    this.setOscillator();

    this.filterNode.type = "lowshelf";
    this.filterNode.frequency.setTargetAtTime(1000, audioContext.currentTime, 0);
    this.filterNode.gain.setTargetAtTime(10, audioContext.currentTime, 0);

    this.balanceNode.setPosition(0, 0, 0.2); //-1 - 1
    this.gainNode.gain.value = 0.6; //0 - 1
    this.sourceNode1.start(0);
  },

  playBang() {
    const source = audioContext.createBufferSource();
    source.buffer = bangBuffer;
    source.connect(audioContext.destination);
    source.start(0);
  },

  hit: function() {
    this.hitCount++;
    this.playBang();

    switch(this.hitCount) {
      case 1:
        this.filterNode.gain.value = 0;
        this.balanceNode.setPosition(0.5, 0, 0.2);
        break;
      case 2:
        this.oscillatorNode.start(audioContext.currentTime);
        this.balanceNode.setPosition(0, 0, 0.2);
        break;
      /*case 3:
        this.sourceNode1.stop();
        this.shifterNode.port.postMessage(1.2);
        this.oscillatorGainNode.gain.value = 0.01;
        this.gainNode.gain.value = 1.1; //0 - 1
        this.sourceNode2.start(0, audioContext.currentTime);
        break;
      case 4:
        this.shifterNode.port.postMessage(2);
        break;*/
      case 3:
        this.sourceNode1.stop();
        break;
      case 4:
        this.oscillatorNode.stop();
        break;
    }
  }
}