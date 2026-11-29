/* Audio Player */
AudioPlayer = function(id, canvas) {
  this.setCanvas(canvas);

  this.id = id;
  this.animeFrame = null
  this.loadInterval = null;
  this.playingTrack = 0;
  this.isPaused = false;

  this.fftSize = 256;
  this.displayLines = 65;
  this.shuffle = false;
  this.volume = 6;
  this.balance = 5;
  this.repeat = false;
  this.track;
};

AudioPlayer.prototype = {
  setCanvas: function(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.canvasWidth = $(this.canvas).width();
    this.canvasHeight = $(this.canvas).height();
  },

  addTrackList: function() {
    for(var i=0; i < tracks.length; i++) {
      var num = i+1;
      if (num < 10) num = "0"+num;
      $("#trackList").append("<a id='track"+ i +"' href='javascript: "+ this.id +".playFile("+ i +")'>"+ num +" - "+ tracks[i][0] +"</a>");
    }
  },

  playFile: function(num) {
    cancelAnimationFrame(this.animeFrame);
    if (this.track != null)
      this.track.stop();

    this.unselectTracks();
    $("#track"+ num).addClass("selected");
    this.playingTrack = num;

    this.clearCanvas();
    this.setStatus("stopped");
    $("#trackName").html("LOADING");
    $("#time").html("00:00");

    this.track = new Track(tracks[num][1], this.fftSize, this.volume, this.balance);
    this.track.loadAudio();

    clearInterval(this.loadInterval);
    this.loadInterval = setInterval(function(obj) {
      obj.setStatus("stopped");
      $("#trackName").html("LOADING");

      if (audioBuffer != null) {
        clearInterval(obj.loadInterval);
        obj.play();
      }
    }, 700, this);
  },

  play: function() {
    this.track.play(0);
    this.setStatus("playing");
    var trackDuration = this.track.durationDisplay();
    $("#trackName").html(tracks[this.playingTrack][0] +" ("+ trackDuration +")");
    tracks[this.playingTrack][2] = trackDuration;

    var num = this.playingTrack;
    if (num < 10) num = "0"+num;
    $("#track"+ this.playingTrack).html(num  +" - "+ tracks[this.playingTrack][0] +" <span class=\"tracklength\">"+ trackDuration +"</span>");
    cancelAnimationFrame(this.animeFrame);
    this.outputEqualiser();
  },

  stopAudio: function() {
    cancelAnimationFrame(this.animeFrame);
    if (this.track != null) {
      this.track.stop();
      this.track = null;
    }

    this.setStatus("stopped");
    this.clearCanvas();
    $("#time").html("00:00");
    $("#progress").slider("value", 0);
  },

  pauseAudio: function(setValue) {
    cancelAnimationFrame(this.animeFrame);
    if (this.track  != null) {
      this.track.pause();
      if (setValue) {
        this.isPaused = true;
        this.setStatus("paused");
      }
    }
  },

  unpauseAudio: function() {
    this.isPaused = false;

    if (this.track  != null) {
      this.track.unpause();
      this.setStatus("playing");
      this.outputEqualiser();
    } else {
      this.playFile(this.playingTrack);
    }
  },

  setTrackPos: function(val) {
    cancelAnimationFrame(this.animeFrame);
    this.track.pause(false);

    var part = this.track.duration/$("#progress").width();
    if(!this.isPaused) {
      this.track.play(part*val);
      this.outputEqualiser();
    } else {
      this.track.pauseTime = part*val;
    }
  },

  prevTrack: function() {
    clearInterval(this.loadInterval);
    this.playFile(this.getNextTrackNum(-1));
  },

  nextTrack: function() {
    clearInterval(this.loadInterval);
    this.playFile(this.getNextTrackNum(1));
  },

  getNextTrackNum: function(d) {
    if (this.repeat) {
      return this.playingTrack;
    } else if (this.shuffle) {
      return Math.floor(Math.random()*tracks.length);
    } else if ((d > 0 && this.playingTrack +d < tracks.length)
               || (d < 0 && this.playingTrack +d > 0)) {
      return this.playingTrack+d;
    } else if (d < 0) {
      return tracks.length -1;
    } else {
      return 0;
    }
  },

  setVolume: function(val) {
    this.volume = val;
    if (this.track != null)
      this.track.setVolume(this.volume);
  },

  setBalance: function(val) {
    this.balance = val;
    if (this.track != null)
      this.track.setBalance(this.balance);
  },

  toggleShuffle: function() {
    if (this.shuffle) {
      this.shuffle = false;
      $("#shuffle").removeClass("on");
    } else {
      this.shuffle = true;
      $("#shuffle").addClass("on");
    }
  },

  toggleRepeat: function() {
    if (this.repeat) {
      this.repeat = false;
      $("#repeat").removeClass("on");
    } else {
      this.repeat = true;
      $("#repeat").addClass("on");
    }
  },

  unselectTracks: function() {
    $("#trackList a").each(function(i) {
      $(this).removeClass("selected");
    });
  },

  outputEqualiser: function() {
    if (this.track.hasAudioContext()) {
      var maxVal = 220;
      var equHeight = this.canvasHeight;//-10;
      var leftFreqByteData = this.track.getLeftSpeakerData();
      var rightFreqByteData = this.track.getRightSpeakerData();
      var grad = this.context.createLinearGradient(0, 0, 0, equHeight);
      grad.addColorStop(0, "#f4d9a9");
      grad.addColorStop(0.5, "#a28757");
      grad.addColorStop(1, "#f4d9a9");

      this.clearCanvas();
      this.context.fillStyle = grad;

      var numPerBar = Math.floor(leftFreqByteData.length/this.displayLines);
      var barWidth = Math.ceil(this.canvasWidth/this.displayLines);   
      var numCount = 0;
      var numOutput = 0;
      var leftTotal = 0;
      var rightTotal = 0;
      for (var i = 0; i < leftFreqByteData.length; i++) {
        numCount++;
        leftTotal += leftFreqByteData[i];
        rightTotal += rightFreqByteData[i];

        if (numCount == numPerBar) {
          colHeight = this.getColHeight(equHeight, leftTotal/numPerBar, maxVal);
          this.context.fillRect(barWidth * numOutput, equHeight/2, barWidth - 2, -colHeight);

          colHeight = this.getColHeight(equHeight, rightTotal/numPerBar, maxVal);
          this.context.fillRect(barWidth * numOutput, equHeight/2 +1, barWidth - 2, colHeight);

          numOutput++;
          numCount = 0;
          leftTotal = 0;
          rightTotal = 0;
        }
      }
      this.context.fill();

      this.animeFrame = window.requestAnimationFrame(callEqualiser);
      this.drawDuration();
    }
  },

  getColHeight: function(maxHeight, val, maxVal) {
    height = ((maxHeight/maxVal)*val/2);
    if (height < 2) height = 1;
    else if (height > maxHeight/2) height = maxHeight/2;

    return height;
  },

  drawDuration: function() {
    var current = this.track.currentTime();

    $("#time").html(this.track.currentTimeDisplay());
    if (current > this.track.duration) {
      this.track.stop();
      this.nextTrack();
    } else {
      var part = $("#progress").width()/this.track.duration;
      $("#progress").slider("value", part*current);
    }
  },

  clearCanvas: function() {
    this.context.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
  },

  setStatus: function(status) {
    $("#status").removeClass("playing");
    $("#status").removeClass("paused");
    $("#status").addClass(status);
  }
}