let audioContext = null;
let radioBuffer = null;
let bangBuffer = null;

Radio = function() {
  this.playing = false;
  this.sourceNode1 = null;
  this.balanceNode = null;
  this.filterNode = null;
  this.gainNode = null;
  this.oscillatorNode = null;
  this.oscillatorGainNode = null;
};

Radio.prototype = {
  hasAudioContext: function() {
    return audioContext != null;
  },

  setAudioContextAsync: async function() {
    if (typeof AudioContext == "function"
        && audioContext == null) {
      audioContext = new AudioContext();

      this.balanceNode = audioContext.createPanner();
      this.filterNode = audioContext.createBiquadFilter();
      this.gainNode = audioContext.createGain();
      this.oscillatorNode = audioContext.createOscillator();
    }
  },

  loadAudio: function() {
    this.setAudioContextAsync();

    fetch('./audio/radio.ogg')
      .then(response => response.arrayBuffer())
      .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
      .then(audioBuffer => {
        radioBuffer = audioBuffer;
      });

    fetch('./audio/bang.ogg')
      .then(response => response.arrayBuffer())
      .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
      .then(audioBuffer => {
        bangBuffer = audioBuffer;
      });
  },

  setSource1: function() {
    // set up source
    this.sourceNode1 = audioContext.createBufferSource();
    this.sourceNode1.buffer = radioBuffer;
    this.sourceNode1.loop = false;
    this.sourceNode1.onended = () => {
      this.playing = false;
    }

    // connect
    this.sourceNode1.connect(this.filterNode);
    this.filterNode.connect(this.balanceNode);
    this.balanceNode.connect(this.gainNode);
    this.gainNode.connect(audioContext.destination);
  },

  setOscillator: function() {
    this.oscillatorGainNode = audioContext.createGain();
    this.oscillatorGainNode.gain.value = 0.02;

    this.oscillatorNode.type = "square";
    this.oscillatorNode.channelInterpretation = "discrete";
    this.oscillatorNode.frequency.setValueAtTime(50, audioContext.currentTime);
    
    this.oscillatorNode.connect(this.oscillatorGainNode);
    this.oscillatorGainNode.connect(audioContext.destination);
  },

  play: function() {
    this.playing = true;
    this.setSource1();
    this.setOscillator();

    this.filterNode.type = "lowshelf";
    this.filterNode.frequency.setTargetAtTime(2000, audioContext.currentTime, 0);
    this.filterNode.gain.setTargetAtTime(10, audioContext.currentTime, 0);

    this.balanceNode.setPosition(0, 0, 0.2); //-1 - 1
    this.gainNode.gain.value = 0.6; //0 - 1
    this.sourceNode1.start(0);
  },

  isPlaying: function() {
    return this.playing;
  },

  playBang() {
    const source = audioContext.createBufferSource();
    source.buffer = bangBuffer;
    source.loop = false;

    const bangGainNode = audioContext.createGain();
    bangGainNode.gain.value = 0.7;

    source.connect(bangGainNode);
    bangGainNode.connect(audioContext.destination);
    source.start(0);
  },

  stop() {
    try { this.sourceNode1.stop(); } catch (e) {  }
    try { this.oscillatorNode.stop(); } catch (e) {  }
  },

  hit: function(hitCount) {
    this.playBang();

    switch(hitCount) {
      case 1:
        this.filterNode.type = "lowpass";
        //this.filterNode.gain.value = 0;
        this.balanceNode.setPosition(0.3, 0, 0.2);
        break;
      case 2:
        this.filterNode.type = "highpass";
        this.sourceNode1.playbackRate.value = 1.1;
        break;
      case 3:
        this.gainNode.gain.value = 0.3;
        this.oscillatorNode.start(audioContext.currentTime);
        break;
      case 4:
        this.sourceNode1.stop();
        this.oscillatorNode.stop();
        break;
    }
  }
}