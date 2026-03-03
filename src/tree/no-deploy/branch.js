Branch = function(canvas) {
  this.setCanvas(canvas);

  this.x = this.canvasWidth/2;
  this.y = this.canvasHeight;
  this.radius = 10;
  this.speed = this.canvasWidth/400;
  this.angle = Math.PI/2;
  this.fillStyle = "#000000";
  this.shadowColor = "#000000";
  this.shadowBlur = 2;
  this.generation = 0;
  this.totalDistance = 0;
  this.distance = 0;
};

Branch.prototype = {
  setCanvas: function(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.canvasWidth = $(canvas).width();
    this.canvasHeight = $(canvas).height();
  },
  
  next: function() {
    this.draw();
    this.iterate();
    this.randomize();
    this.split();
    this.die();
  },
  
  draw: function() {
    var context = this.context;
    context.fillStyle = this.fillStyle;
    context.shadowColor = this.shadowColor;
    context.shadowBlur = this.shadowBlur;
    context.beginPath();
    context.moveTo(this.x, this.y);
    context.arc(this.x, this.y, this.radius, 0, 2*Math.PI, true);
    context.closePath();
    context.fill();
  },
  
  iterate: function() {
    var lastX = this.x;
    var lastY = this.y;
    this.x += this.speed * Math.cos(this.angle);
    this.y += this.speed * -Math.sin(this.angle);
    this.radius = this.radius * (0.99 - this.generation/250); // minus 0.004 per generation
    var dist = Math.sqrt(Math.abs(lastX-this.x) + Math.abs(lastY-this.y));
    this.distance += dist;
    this.totalDistance += dist;
    if (this.speed > this.radius*2)
      this.speed = this.radius*2;
  },
  
  randomize: function() {
    this.angle += Math.random()/5 - 1/5/2;

    var r = this.colorVal(this.fillStyle.substring(1, 3));
    var g = this.colorVal(this.fillStyle.substring(3, 5));
    var b = this.colorVal(this.fillStyle.substring(5, 7));
    this.fillStyle = "#"+ r + g + b;
  },
  
  split: function() {
    if (this.generation < 3) {
      var splitChance = 0;
      var divBy = 10;

      if (this.generation == 0)
        divBy = 5;

      splitChance = (this.distance - this.canvasHeight / divBy) /100;
      if (Math.random() < splitChance) {
        var n = 1 + Math.ceil(Math.random()*3);
        for (var i=0 ; i<n ; i++) {
          var branch = new Branch(this.canvas);
          branch.x = this.x;
          branch.y = this.y;
          branch.angle = this.angle;
          branch.speed = this.speed;
          if (i+1 < n)
            branch.radius = this.radius * (0.9 - (Math.random()/2));
          else
            branch.radius = this.radius * 0.96;
          branch.generation = this.generation + 1;
          branch.fillStyle = this.fillStyle;
          branch.shadowColor = this.shadowColor;
          branch.shadowBlur = this.shadowBlur;
          branch.totalDistance = this.totalDistance;
          this.collection.add(branch);
        }

        this.collection.remove(this);
      }
    }
  },
  
  die: function() {
    if (this.radius < 0.4) {
      this.collection.remove(this);
    }
  },

  colorVal: function(col) {
    col = parseInt(col, 16);

    var change = Math.floor(Math.random() * 2);
    if (change == 1)
      col = col + Math.floor(Math.random() * 5);

    if (col > 255)
      return "ff";

    col = col.toString(16);
    if (col.length < 2)
      col = "0"+ col;

    return col;
  }
}