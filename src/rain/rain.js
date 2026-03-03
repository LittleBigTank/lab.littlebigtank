RainMaker = function(canvas) {
  this.canvas = canvas;
  this.canvasWidth = $(canvas).width();
  this.canvasHeight = $(canvas).height();
  this.raindrops = [];
  this.color = "";
  this.speed = 0;
  this.wind = 0;
  this.freq = 1;
}

RainMaker.prototype = {
  next: function() {
    for (var i=0 ; i<this.freq ; i++) {
      this.addDrop();
    }

    for (var x in this.raindrops) {
      if (this.raindrops[x] != null)
        this.raindrops[x].next();
    }
  },

  addDrop: function() {
    var drop = new Raindrop(this.canvas);
    drop.speed = this.speed;
    drop.color = this.color;
    var xMinus = (this.canvasHeight/this.speed)* (this.wind/2);

    if (this.wind < 0)
      drop.x = Math.round(Math.random() * (this.canvasWidth + (xMinus*-1)));
    else
      drop.x = Math.round(Math.random() * (this.canvasWidth + xMinus) - xMinus);
    drop.collection = this;
    this.raindrops.push(drop);
  },

  removeDrop: function(drop) {
    for (var x in this.raindrops) {
      if (this.raindrops[x] === drop)
        this.raindrops.splice(x, 1);
    }
  }
}


/* Raindrop */
Raindrop = function(canvas) {
  this.setCanvas(canvas);

  this.x = 0;
  this.lastX = 0;
  this.y = -20;
  this.lastY = 0;
  this.height = 26;
  this.width = 0;
  this.color = 0;
  this.speed = 0;
  this.wind = 0;
  this.splash = true;
  this.splashes = [];
};

Raindrop.prototype = {
  setCanvas: function(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.canvasWidth = $(this.canvas).width();
    this.canvasHeight = $(this.canvas).height();
  },

  next: function() {
    this.iterate();
    this.draw();
  },

  draw: function() {
    this.context.lineWidth = 2;
    this.context.strokeStyle = this.color;
    this.context.lineCap = 'round';
    this.context.beginPath();
    this.context.moveTo(this.x, this.y);
    this.context.lineTo(this.x + this.width, this.y +this.height);
    this.context.stroke();
  },

  iterate: function() {
    if (this.splashes.length == 0) {
      this.lastY = this.y;
      this.y += this.speed;
      this.lastX = this.x;
      this.x += (this.collection.wind/2);
      this.width = (this.collection.wind/2);

      if (this.checkCollision(blocks)) {
        if (this.splash == true) {
          this.height = 0;
          this.width = 0;
          this.createSplashes();
        } else
          this.collection.removeDrop(this);
      }
    } else {
      for (var x in this.splashes) {
        if (this.splashes[x] != null)
          this.splashes[x].next();
      }
    }
  },

  checkCollision: function(shapes) {
    for (var i=0 ; i<shapes.length ; i++) {
      if (this.lastY + this.height < shapes[i].y
          && this.y + this.height >= shapes[i].y
          && mouse.clickBlock != i)
      {
        var movePercentage = this.speed / (this.y + this.height - shapes[i].y);
        var windX = (this.collection.wind/2);
        var x = this.x + ((windX/100)*(100-movePercentage));
        if (x > shapes[i].x
            && x < shapes[i].x + shapes[i].width) {
          this.x = x;
          this.y = shapes[i].y +1;
          return true;
        }
      } else if (this.y >= this.canvasHeight) {
        this.y = this.canvasHeight +1;
        return true;
      }
    }

    return false;
  },

  createSplashes: function() {
    var angle = 60 + (45/(this.speed/(this.collection.wind/2)));
    var x = 3 + Math.ceil(Math.random()*6);
    for (var i=0 ; i<x ; i++) {
      this.addSplash(angle);
    }
  },

  addSplash: function(a) {
    var angle = a + (Math.random()*60)
    if (angle > 140)
      angle = 140;
    else if (angle < 40)
      angle = 40;
    var power = (Math.random()*10)+20;
    var splash = new RainSplash(this.canvas, this.x, this.y, angle, power);
    splash.color = this.color;
    splash.collection = this;
    this.splashes.push(splash);
  },

  removeSplash: function(splash) {
    for (var x in this.splashes) {
      if (this.splashes[x] === splash)
        this.splashes.splice(x, 1);
    }

    if (this.splashes.length == 0)
      this.collection.removeDrop(this);
  }
}


/* Splash */
RainSplash = function(canvas, x, y, angle, power) {
  this.setCanvas(canvas);
  this.calcVelocity(angle, power);

  this.g = 9.8;
  this.x = x;
  this.lastX = x;
  this.y = y;
  this.lastY = y;
  this.lifespan = 0;
  this.time = 0.5;
  this.color = 0;
};

RainSplash.prototype = {
  setCanvas: function(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.canvasWidth = $(this.canvas).width();
    this.canvasHeight = $(this.canvas).height();
  },

  calcVelocity: function(angle, power) {
    var d = 1;
    if (angle > 90) {
      angle = 180 - angle;
      d = -1;
    }

    if (angle < 0) angle = 1;
    var aSplit = 90/angle;
    var powerPart = power/aSplit;
    this.vx = powerPart * (aSplit-1);
    if (d == 1)
      this.vx *= -1;
    this.vy = powerPart;
  },

  next: function() {
    this.draw();
    this.iterate();
  },
  
  draw: function() {
    this.context.fillStyle = this.color;
    this.context.fillRect(this.x, this.y, 3, 3);
  },
  
  iterate: function() {
    this.lifespan++;
    this.lastX = this.x;
    this.x += this.vx * this.time;
    this.lastY = this.y;
    this.y -= this.vy * this.time;
    this.y += 0.5 * this.g * this.lifespan * this.time;

    this.checkCollision(blocks);
  },

  checkCollision: function(shapes) {
    for (var i=0 ; i<shapes.length ; i++) {
      if ((this.lastY < shapes[i].y && this.y > shapes[i].y
           && this.x > shapes[i].x && this.x < shapes[i].x + shapes[i].width
           && mouse.clickBlock != i)
         || (this.y > this.canvasHeight || this.x < 0 || this.x > this.canvasWidth)) {
        this.collection.removeSplash(this);
        return;
      }
    }
  }
}


/* Block */
Block = function(canvas) {
  this.setCanvas(canvas);

  this.x = 0;
  this.y = 0;
  this.width = 0;
  this.height = 0;
  this.color = "#000000";
};

Block.prototype = {
  setCanvas: function(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.canvasWidth = $(this.canvas).width();
    this.canvasHeight = $(this.canvas).height();
  },
  
  draw: function() {
    this.context.fillStyle = this.color;
    this.context.fillRect(this.x, this.y, this.width, this.height);
  }
}


/* Mouse */
Mouse = function() {
  this.x = 0;
  this.y = 0;
  this.clickBlock = -1;
  this.clickBlockX = 0;
  this.clickBlockY = 0;
  this.dragging = false;
};

Mouse.prototype = {
  mouseDown: function(e) {
    e.preventDefault();

    this.clickBlock = -1;
    for (var i=0 ; i<blocks.length ; i++) {
      if (this.x >= blocks[i].x
          && this.x <= blocks[i].x + blocks[i].width
          && this.y >= blocks[i].y
          && this.y <= blocks[i].y + blocks[i].height) {
        var block = blocks[i];
        block.color = "#cccccc";
        blocks.splice(i, 1);
        blocks.push(block);

        this.clickBlock = i;
        this.clickBlockX = this.x - blocks[i].x;
        this.clickBlockY = this.y - blocks[i].y;
        this.dragging = true;
      }
    }

    if (mouse.clickBlock > -1)
      e.target.style.cursor = 'move';
  },

  mouseUp: function(e) {
    this.dragging = false;
    if (this.clickBlock != -1) {
      blocks[this.clickBlock].color = "#999999";
      this.clickBlock = -1;
    }
    e.target.style.cursor = 'default';
  },

  moveMouse: function(canvas, e) {
    var rect = canvas.getBoundingClientRect();
    this.x = e.clientX - rect.left;
    this.y = e.clientY - rect.top;

    if (this.clickBlock > -1
        && this.dragging) {
      blocks[mouse.clickBlock].x = this.x - this.clickBlockX;
      blocks[mouse.clickBlock].y = this.y - this.clickBlockY;
    }
  }
}