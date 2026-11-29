var audioContext = null;
var audioBuffer = null;

/* Track */
Track = function(file, fftsize, volume, balance) {
  this.file = file;

  this.sourceNode = null;
  this.balanceNode = null;
  this.gainNode = null;

  this.splitter = null;
  this.analyserLeft = null;
  this.analyserRight = null;

  this.fftSize = fftsize;
  this.duration = 0;

  this.setVolumeVal(volume);
  this.setBalanceVal(balance);

  this.pauseTime = 0;
  this.startTime = 0;
};

Track.prototype = {
  hasAudioContext: function() {
    return audioContext != null;
  },

  setAudioContext: function() {
    if (typeof AudioContext == "function"
        && audioContext == null) {
      audioContext = new AudioContext();
    }
  },

  loadAudio: function() {
    this.setAudioContext();

    var request = new XMLHttpRequest();
    request.open("GET", this.file, true);
    request.responseType = "arraybuffer";
    request.onload = function() {
      audioContext.decodeAudioData(request.response, function(buffer) { 
        audioBuffer = buffer;
      });
    }
    request.send();
  },

  pause: function() {
    if (this.sourceNode != null) {
      this.sourceNode.stop(0);
      this.pauseTime = audioContext.currentTime - this.startTime;
    }
  },

  unpause: function() {
    this.play(this.pauseTime);
  },

  play: function(time) {
    this.duration = audioBuffer.duration;

    // set up source
    this.sourceNode = audioContext.createBufferSource();
    this.sourceNode.buffer = audioBuffer;
    this.sourceNode.loop = false;

    // hook up balance/panning
    this.balanceNode = audioContext.createPanner();
    this.sourceNode.connect(this.balanceNode);
    //this.setBalance(this.balance);
    this.balanceNode.setPosition(this.balance, 0, 0.2); //-1 - 1

    // hook up volume
    this.gainNode = audioContext.createGain();
    this.balanceNode.connect(this.gainNode);
    this.gainNode.gain.value = this.volume; //0 - 1

    // right channel analyser
    this.analyserLeft = audioContext.createAnalyser();
    this.analyserLeft.smoothingTimeConstant = 0.3;
    this.analyserLeft.fftSize = this.fftSize;

    // right channel analyser
    this.analyserRight = audioContext.createAnalyser();
    this.analyserRight.smoothingTimeConstant = 0.3;
    this.analyserRight.fftSize = this.fftSize;

    // split channels
    this.splitter = audioContext.createChannelSplitter(2);
    this.gainNode.connect(this.splitter);
    this.splitter.connect(this.analyserLeft,0,0);
    this.splitter.connect(this.analyserRight,1,0);

    this.gainNode.connect(audioContext.destination);
    this.startTime = audioContext.currentTime - time;
    if (time > 0)
      this.sourceNode.start(0, time);
    else
      this.sourceNode.start(0);
  },

  stop: function() {
    if (this.sourceNode != null) {
      this.sourceNode.stop(audioContext.currentTime);
      this.sourceNode = null;
    }
    audioContext = null;
    audioBuffer = null;
    this.analyserLeft = null;
    this.analyserRight = null;
  },

  currentTime: function() {
    return audioContext.currentTime - this.startTime;
  },

  currentTimeDisplay: function() {
    var time = this.currentTime();

    if (time > 0) {
      var min = Math.floor(time/60);
      var sec = Math.ceil(time - (min*60));
      if (sec == 60) { min++; sec = 0; }
      if (min < 10) min = "0"+ min;
      if (sec < 10) sec = "0"+ sec;

      return min +":"+ sec;
    }

    return "00:00";
  },

  currentTimePercent: function() {
    return (this.duration/100) * currentTime();
  },

  durationDisplay: function() {
    if (this.duration > 0) {
      var min = Math.floor(this.duration/60);
      var sec = Math.ceil(this.duration - (min*60));
      if (sec == 60) { min++; sec = 0; }
      if (sec < 10) sec = "0"+ sec;

      return min +":"+ sec;
    }

    return "00:00";
  },

  setVolume: function(val) {
    this.setVolumeVal(val);
    this.gainNode.gain.value = this.volume;
  },
  setVolumeVal: function(val) { // 0 - 10
    if (val >= 10)
      this.volume = 1;
    else if (val <= 0)
      this.volume = 0;
    else
      this.volume = val/10;
  },

  setBalance: function(val) {
    this.setBalanceVal(val);
    this.balanceNode.setPosition(this.balance, 0, 0.2);
  },
  setBalanceVal: function(val) { // 0 - 10
    if (val >= 10)
      this.balance = 5;
    else if (val <= 0)
      this.balance = -5;
    else if (val == 5)
      this.balance = 0;
    else
      this.balance = (val-5);
  },

  getLeftSpeakerData: function() {
     if (this.analyserLeft != null) {
       var freqByteData = new Uint8Array(this.analyserLeft.frequencyBinCount);
       this.analyserLeft.getByteFrequencyData(freqByteData);
       return freqByteData;
     }
     return [];
  },

  getRightSpeakerData: function() {
     if (this.analyserRight != null) {
       var freqByteData = new Uint8Array(this.analyserRight.frequencyBinCount);
       this.analyserRight.getByteFrequencyData(freqByteData);
       return freqByteData;
     }
     return [];
  }
}