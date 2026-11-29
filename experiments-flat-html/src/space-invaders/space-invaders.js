/* -- SpaceInvaders ------ */
SpaceInvaders = function (canvasId, canvasWrapperId) {
    this.setCanvas(canvasId);
    this.canvasWrapperId = canvasWrapperId;
    this.size = 1;
    this.alienDrawStep = 1;
    this.setSize();
    this.setCanvasSize();
    this.gameOver = true;
};

SpaceInvaders.prototype = {
    setCanvas: function (canvasId) {
        this.canvasId = canvasId;
        this.canvas = $("#" + canvasId)[0]
        this.context = this.canvas.getContext("2d");
        this.canvasWidth = $(this.canvas).width();
        this.canvasHeight = $(this.canvas).height();
    },

    setSize: function () {
        var screenWidth = (window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth);
        this.size = screenWidth < 600 ? 1 : 2;
    },

    setCanvasSize: function () {
        var height = this.size == 1 ? 250 : 500;
        var width = this.size == 1 ? 300 : 600;
        $("#" + this.canvasId).attr("width", width);
        $("#" + this.canvasId).attr("height", height);
        $("#" + this.canvasId).attr("style", "width: " + width + "px; height:" + height + "px");
    },

    initGame: function () {
        this.spaceship;
        this.aliens = [];
        this.dir = 1;
        this.alienMoveCount = 5;
        this.alienCols = 7;
        this.alienRows = 4;
        this.posX = (42 - (this.alienCols * 4)) /2;
        this.posY = 1;
        this.count = 0;
        this.score = 0;
        $("#score p").html("Score: " + this.score);
        this.died = false;

        this.addSpaceship();

        for (var x = 1; x <= this.alienCols; x++) {
            for (var y = 1; y <= this.alienRows; y++) {
                this.addAlien(x, y);
            }
        }
    },

    startGame: function () {
        this.gameOver = false;
        $("#" + this.canvasWrapperId).addClass("in-game");
        $("#" + this.canvasWrapperId).removeClass("show-controls");
        this.initGame();
    },

    addSpaceship: function () {
        var spaceship = new Spaceship(this.canvas, this.size);
        this.spaceship = spaceship;
    },

    addAlien: function (xPos, yPos) {
        var type = 4 - yPos;
        if (type == 0)
            type = 1;

        var alien = new Alien(this.canvas, type, xPos, yPos, this.posX, this.posY, this.size);
        this.aliens.push(alien);
    },

    next: function () {
        if (this.gameOver)
            return;

        this.clearCanvas();
        this.spaceship.next();

        this.count++;
        if (this.count == this.alienMoveCount) {
            this.count = 0;
            this.moveAliens();
        } else {
            this.drawAliens();
        }

        this.checkHit();
    },

    checkHit: function () {
        if (this.spaceship.shot == null)
            return;

        var shotMinX = this.spaceship.shot.x - this.size;
        var shotMaxX = this.spaceship.shot.x + this.size;
        var shotMinY = this.spaceship.shot.y;
        var shotMaxY = this.spaceship.shot.y - (this.size * 6);
        var alienWidth = this.aliens[0].width * this.aliens[0].size;
        var alienHeight = this.aliens[0].height * this.aliens[0].size;
        for (var i = 0; i < this.aliens.length; i++) {
            if (this.aliens[i].hit)
                continue;

            if (this.aliens[i].x < shotMinX
                && this.aliens[i].x + alienWidth > shotMaxX
                && this.aliens[i].y < shotMinY
                && this.aliens[i].y + alienHeight > shotMaxY) {
                this.aliens[i].hit = true;
                this.spaceship.shot = null;
                this.score += this.aliens[i].score;
                $("#score p").html("Score: " + this.score);

                var allDead = true;
                for (var j = 0; j < this.aliens.length; j++) {
                    if (!this.aliens[j].hit) {
                        allDead = false;
                        break;
                    }
                }
                if (allDead)
                    this.completeGame();

                break;
            }
        }
    },

    setPosXY: function () {
        var highestCol = 1;
        var lowestCol = this.alienCols;
        for (var i in this.aliens) {
            if (this.aliens[i] != null
                && !this.aliens[i].hit) {
                if (this.aliens[i].posGridX > highestCol)
                    highestCol = this.aliens[i].posGridX;
                if (this.aliens[i].posGridX < lowestCol)
                    lowestCol = this.aliens[i].posGridX;
            }
        }

        
        if (this.dir == 1) {
            this.posX++;

            if (this.posX > 42 - (highestCol *4)) {
                this.dir = -1;
                this.posX--;
                this.posY++;
            }
        } else {
            this.posX--;

            if (this.posX < 4 - (lowestCol *4)) {
                this.dir = 1;
                this.posX++;
                this.posY++;

                this.setAlienMoveCount();
            }
        }
    },

    drawAliens: function () {
        for (var i in this.aliens) {
            if (this.aliens[i] != null)
                this.aliens[i].draw();
        }
    },

    moveAliens: function () {
        this.setPosXY();
        this.alienDrawStep++;
        if (this.alienDrawStep == 3)
            this.alienDrawStep = 1;

        var highestRow = 1;
        for (var i in this.aliens) {
            if (this.aliens[i] != null) {
                if (!this.aliens[i].hit
                    && this.aliens[i].posGridY > highestRow)
                    highestRow = this.aliens[i].posGridY;

                this.aliens[i].drawStep = this.alienDrawStep;
                this.aliens[i].next(this.posX, this.posY);
            }
        }

        if (this.posY >= 10 - highestRow) {
            this.endGame();
            return;
        }
    },

    setAlienMoveCount: function () {
        switch (this.posY) {
            case 3:
                this.alienMoveCount = 4;
                break;
            case 5:
                this.alienMoveCount = 3;
                break;
            case 7:
                this.alienMoveCount = 2;
                break;
        }
    },

    endGame: function () {
        this.gameOver = true;
        $("#" + this.canvasWrapperId).addClass("game-over");
    },

    completeGame: function () {
        this.gameOver = true;
        $("#" + this.canvasWrapperId).addClass("completed");
        this.clearCanvas();
        this.spaceship.draw();
    },

    click: function () {
        if (!this.gameOver
            || !$("#" + this.canvasWrapperId).hasClass("in-game"))
            return;

        this.gameOver = false;
        //$("#" + this.canvasWrapperId).addClass("in-game");
        $("#" + this.canvasWrapperId).removeClass("game-over");
        $("#" + this.canvasWrapperId).removeClass("completed");
        this.initGame();
    },

    buttonClick: function (button) {
        switch (button) {
            case "right":
                this.spaceship.right();
                break;
            case "fire":
                this.spaceship.fire();
                break;
            case "left":
                this.spaceship.left();
                break;
        }
    },

    keypress: function (keycode) {
        switch (keycode) {
            case 39:
                this.spaceship.right();
                break;
            case 38:
                this.spaceship.fire();
                break;
            case 37:
                this.spaceship.left();
                break;
        }
    },

    resize: function () {
        this.setSize();
        this.setCanvasSize();

        if (this.spaceship == null)
            return;

        this.spaceship.size = this.size;
        this.spaceship.calcXY();
        this.spaceship.draw();
        for (var i in this.aliens) {
            if (this.aliens[i] == null)
                break;

            this.aliens[i].size = this.size;
            this.aliens[i].calcXY();
            this.aliens[i].draw();
        }
    },

    clearCanvas: function () {
        var width = $("#" + this.canvasId).width();
        var height = $("#" + this.canvasId).height();
        $("#" + this.canvasId)[0].getContext("2d").clearRect(0, 0, width, height);
    }
}


/* -- Alien ------ */
Alien = function (canvas, type, posGridX, posGridY, posX, posY, size) {
    this.canvas = canvas;
    this.setCanvas();

    this.type = type;
    this.drawStep = 1;
    this.width = 23;
    this.height = 17;
    this.posX = posX;
    this.posY = posY;
    this.posGridX = posGridX;
    this.posGridY = posGridY;
    this.size = size;
    this.hit = false;

    this.colGreen = "#afcf29";
    this.colRed = "#f90000";
    this.colWhite = "#fff";
    this.colBlack = "#000";

    this.setScore();
    this.calcXY();
    this.draw();
};

Alien.prototype = {
    setCanvas: function () {
        this.context = this.canvas.getContext("2d");
        this.canvasWidth = $(this.canvas).width();
        this.canvasHeight = $(this.canvas).height();
    },

    next: function (posX, posY) {
        this.posX = posX;
        this.posY = posY;
        this.calcXY();
        this.draw();
    },

    draw: function () {
        if (this.hit)
            return;

        switch (this.type) {
            case 1:
                if (this.drawStep == 1)
                    this.drawType1();
                else
                    this.drawType1b();
                break;
            case 2:
                if (this.drawStep == 1)
                    this.drawType2();
                else
                    this.drawType2b();
                break;
            case 3:
                if (this.drawStep == 1)
                    this.drawType3();
                else
                    this.drawType3b();
                break;
        }
    },

    drawType1: function () {
        // body
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.moveTo(this.x + (6 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (0 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (0 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (4 * this.size));
        this.context.fill();
        this.context.closePath();

        // ears
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.fillRect(this.x + (4 * this.size), this.y + (2 * this.size), 2 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (16 * this.size), this.y + (2 * this.size), 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // feet
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.fillRect(this.x + (6 * this.size), this.y + (14 * this.size), 4 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (12 * this.size), this.y + (14 * this.size), 4 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // eyes
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (6 * this.size), this.y + (8 * this.size), 2 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (14 * this.size), this.y + (8 * this.size), 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat top
        this.context.beginPath();
        this.context.fillStyle = this.colWhite;
        this.context.fillRect(this.x + (14 * this.size), this.y, 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat
        this.context.beginPath();
        this.context.fillStyle = this.colRed;
        this.context.moveTo(this.x + (8 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (4 * this.size));
        this.context.fill();
        this.context.closePath();
    },

    drawType1b: function () {
        // body
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.moveTo(this.x, this.y + (2 * this.size));
        this.context.lineTo(this.x, this.y + (10 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (2 * this.size));
        //this.context.lineTo(this.x + (18 * this.size), this.y);
        //this.context.lineTo(this.x + (16 * this.size), this.y);
        this.context.lineTo(this.x + (16 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y);
        this.context.lineTo(this.x + (4 * this.size), this.y);
        this.context.lineTo(this.x + (4 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (2 * this.size));
        this.context.fill();
        this.context.closePath();

        // eyes
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (6 * this.size), this.y + (7 * this.size), 2 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (14 * this.size), this.y + (7 * this.size), 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat top
        this.context.beginPath();
        this.context.fillStyle = this.colWhite;
        this.context.fillRect(this.x + (14 * this.size), this.y, 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat
        this.context.beginPath();
        this.context.fillStyle = this.colRed;
        this.context.moveTo(this.x + (8 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (4 * this.size));
        this.context.fill();
        this.context.closePath();
    },

    drawType2: function () {
        // body
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.moveTo(this.x, this.y + (6 * this.size));
        this.context.lineTo(this.x, this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x, this.y + (6 * this.size));
        this.context.fill();
        this.context.closePath();

        // eyes
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (4 * this.size), this.y + (8 * this.size), 4 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (14 * this.size), this.y + (8 * this.size), 4 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // space
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (9 * this.size), this.y + (12 * this.size), 4 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat top
        this.context.beginPath();
        this.context.fillStyle = this.colWhite;
        this.context.fillRect(this.x + (10 * this.size), this.y, 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat
        this.context.beginPath();
        this.context.fillStyle = this.colRed;
        this.context.fillRect(this.x + (6 * this.size), this.y + (2 * this.size), 10 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (2 * this.size), this.y + (4 * this.size), 18 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();
    },

    drawType2b: function () {
        // body
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.moveTo(this.x, this.y + (6 * this.size));
        this.context.lineTo(this.x, this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (14 * this.size));

        this.context.lineTo(this.x + (2 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x, this.y + (16 * this.size));
        this.context.lineTo(this.x, this.y + (18 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (12 * this.size));

        this.context.lineTo(this.x + (22 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x, this.y + (6 * this.size));
        this.context.fill();
        this.context.closePath();

        // eyes
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (4 * this.size), this.y + (8 * this.size), 4 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (14 * this.size), this.y + (8 * this.size), 4 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // space
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (9 * this.size), this.y + (12 * this.size), 4 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat top
        this.context.beginPath();
        this.context.fillStyle = this.colWhite;
        this.context.fillRect(this.x + (10 * this.size), this.y, 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat
        this.context.beginPath();
        this.context.fillStyle = this.colRed;
        this.context.fillRect(this.x + (6 * this.size), this.y + (2 * this.size), 10 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (2 * this.size), this.y + (4 * this.size), 18 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();
    },

    drawType3: function () {
        // body
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.moveTo(this.x + (3 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (8 * this.size));
        this.context.fill();
        this.context.closePath();

        // eyes
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (8 * this.size), this.y + (8 * this.size), 2 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (12 * this.size), this.y + (8 * this.size), 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat top
        this.context.beginPath();
        this.context.fillStyle = this.colWhite;
        this.context.fillRect(this.x + (10 * this.size), this.y, 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat
        this.context.beginPath();
        this.context.fillStyle = this.colRed;
        this.context.fillRect(this.x + (8 * this.size), this.y + (2 * this.size), 6 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (6 * this.size), this.y + (4 * this.size), 10 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();
    },

    drawType3b: function () {
        // body
        this.context.beginPath();
        this.context.fillStyle = this.colGreen;
        this.context.moveTo(this.x + (3 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (7 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (8 * this.size));
        this.context.fill();
        this.context.closePath();

        // eyes
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (8 * this.size), this.y + (8 * this.size), 2 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (12 * this.size), this.y + (8 * this.size), 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // spaces
        this.context.beginPath();
        this.context.fillStyle = this.colBlack;
        this.context.fillRect(this.x + (9 * this.size), this.y + (12 * this.size), 4 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (7 * this.size), this.y + (14 * this.size), 2 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (13 * this.size), this.y + (14 * this.size), 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat top
        this.context.beginPath();
        this.context.fillStyle = this.colWhite;
        this.context.fillRect(this.x + (10 * this.size), this.y, 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // hat
        this.context.beginPath();
        this.context.fillStyle = this.colRed;
        this.context.fillRect(this.x + (8 * this.size), this.y + (2 * this.size), 6 * this.size, 2 * this.size);
        this.context.fillRect(this.x + (6 * this.size), this.y + (4 * this.size), 10 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();
    },

    setScore: function () {
        switch (this.type) {
            case 1:
                this.score = 10;
                break;
            case 2:
                this.score = 25;
                break;
            case 3:
                this.score = 50;
                break;
        }
    },

    calcXY: function () {
        this.x = ((((this.posGridX - 1) * this.width) + (this.posGridX * 5)) * this.size) + (this.posX * 7 * this.size);
        this.y = ((((this.posGridY - 1) * this.height) + (this.posGridY * 5)) * this.size) + (this.posY * 22 * this.size);
    },

    iterate: function () {
        this.move();
    },

    move: function () {
    }
}


/* -- Spaceship ------ */
Spaceship = function (canvas, size) {
    this.canvas = canvas;
    this.setCanvas();

    this.size = size;
    this.shot = null;
    this.posX = 20;
    this.maxX = 37;
    this.calcXY();
    this.draw();
};

Spaceship.prototype = {
    setCanvas: function () {
        this.context = this.canvas.getContext("2d");
        this.canvasWidth = $(this.canvas).width();
        this.canvasHeight = $(this.canvas).height();
    },

    next: function () {
        if (this.shot != undefined) {
            this.shot.next();
            if (this.shot.posY == 0)
                this.shot = null;
        }

        this.draw();
    },

    draw: function () {
        var red = "#f90000";
        var white = "#fff";
        var black = "#000";
        var gold = "#ffd900";
        var brown = "#792608";
        var pink = "#fbd6bc";
        this.size *= 1.5;

        // santa hat
        this.context.beginPath();
        this.context.fillStyle = red;
        this.context.moveTo(this.x + (12 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (11 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (11 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (4 * this.size));
        this.context.fill();
        this.context.closePath();

        // santa bobble
        this.context.beginPath();
        this.context.fillStyle = white;
        this.context.fillRect(this.x + (7 * this.size), this.y + (6 * this.size), 2 * this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // santa beard
        this.context.beginPath();
        this.context.fillStyle = white;
        this.context.moveTo(this.x + (17 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (4 * this.size));
        this.context.fill();
        this.context.closePath();

        // santa face
        this.context.beginPath();
        this.context.fillStyle = pink;
        this.context.moveTo(this.x + (18 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (5 * this.size));
        this.context.fill();
        this.context.closePath();

        // santa body
        this.context.beginPath();
        this.context.fillStyle = red;
        this.context.moveTo(this.x + (14 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (15 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (17 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (19 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (25 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (25 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (26 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (26 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (9 * this.size));
        this.context.fill();
        this.context.closePath();

        // santa body trim
        this.context.beginPath();
        this.context.fillStyle = white;
        this.context.moveTo(this.x + (11 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (11 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (16 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (14 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (11 * this.size), this.y + (11 * this.size));
        this.context.fillRect(this.x + (22 * this.size), this.y + (11 * this.size), this.size, 2 * this.size);
        this.context.fill();
        this.context.closePath();

        // belt
        this.context.beginPath();
        this.context.fillStyle = black;
        this.context.fillRect(this.x + (13 * this.size), this.y + (10 * this.size), this.size, this.size);
        this.context.fillRect(this.x + (14 * this.size), this.y + (11 * this.size), this.size, this.size);
        this.context.fillRect(this.x + (15 * this.size), this.y + (12 * this.size), this.size, this.size);
        this.context.fillRect(this.x + (16 * this.size), this.y + (13 * this.size), this.size, this.size);
        this.context.fill();
        this.context.closePath();

        // sleigh
        this.context.beginPath();
        this.context.fillStyle = gold;
        this.context.moveTo(this.x + this.size, this.y + (14 * this.size));
        this.context.lineTo(this.x + this.size, this.y + (15 * this.size));
        this.context.lineTo(this.x, this.y + (15 * this.size));
        this.context.lineTo(this.x, this.y + (16 * this.size));
        this.context.lineTo(this.x + this.size, this.y + (16 * this.size));
        this.context.lineTo(this.x + this.size, this.y + (17 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (2 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (3 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (9 * this.size), this.y + (22 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (22 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (24 * this.size));
        this.context.lineTo(this.x + (30 * this.size), this.y + (24 * this.size));
        this.context.lineTo(this.x + (30 * this.size), this.y + (23 * this.size));
        this.context.lineTo(this.x + (31 * this.size), this.y + (23 * this.size));
        this.context.lineTo(this.x + (31 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (30 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (30 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (29 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (29 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (27 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (27 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (26 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (26 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (28 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (28 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (29 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (29 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (30 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (30 * this.size), this.y + (22 * this.size));
        this.context.lineTo(this.x + (23 * this.size), this.y + (22 * this.size));
        this.context.lineTo(this.x + (23 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (25 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (25 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (24 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (24 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (23 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (23 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (18 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (20 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (21 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (22 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + this.size, this.y + (14 * this.size));
        this.context.fill();
        this.context.closePath();

        // sleigh red
        this.context.beginPath();
        this.context.fillStyle = red;
        this.context.moveTo(this.x + (4 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (24 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (24 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (13 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (12 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (15 * this.size));
        this.context.fill();
        this.context.closePath();

        // gap
        this.context.beginPath();
        this.context.fillStyle = black;
        this.context.fillRect(this.x + (10 * this.size), this.y + (21 * this.size), 12 * this.size, this.size);
        this.context.fill();
        this.context.closePath();

        // sack
        this.context.beginPath();
        this.context.fillStyle = brown;
        this.context.moveTo(this.x + (4 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (5 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (6 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (11 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (11 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (10 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (8 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (4 * this.size), this.y + (13 * this.size));
        this.context.fill();
        this.context.closePath();

        // deer
        this.context.beginPath();
        this.context.fillStyle = brown;
        this.context.moveTo(this.x + (59 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (11 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (51 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (51 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (44 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (44 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (42 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (42 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (45 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (45 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (44 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (44 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (43 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (43 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (40 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (40 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (37 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (37 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (41 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (41 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (44 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (44 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (47 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (47 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (50 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (50 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (21 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (20 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (19 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (18 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (17 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (16 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (15 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (14 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (61 * this.size), this.y + (13 * this.size));
        this.context.lineTo(this.x + (61 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (64 * this.size), this.y + (12 * this.size));
        this.context.lineTo(this.x + (64 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (62 * this.size), this.y + (10 * this.size));
        this.context.lineTo(this.x + (62 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (9 * this.size));
        this.context.fill();
        this.context.closePath();

        // deer white
        this.context.beginPath();
        this.context.fillStyle = white;
        this.context.fillRect(this.x + (44 * this.size), this.y + (15 * this.size), 2 * this.size, this.size);
        this.context.fillRect(this.x + (45 * this.size), this.y + (18 * this.size), 2 * this.size, this.size);
        this.context.fillRect(this.x + (47 * this.size), this.y + (17 * this.size), 4 * this.size, this.size);
        this.context.fillRect(this.x + (50 * this.size), this.y + (18 * this.size), 6 * this.size, this.size);
        this.context.fillRect(this.x + (56 * this.size), this.y + (15 * this.size), 2 * this.size, this.size);
        this.context.fillRect(this.x + (58 * this.size), this.y + (14 * this.size), this.size, this.size);
        this.context.fillRect(this.x + (59 * this.size), this.y + (13 * this.size), this.size, this.size);
        this.context.fillRect(this.x + (60 * this.size), this.y + (12 * this.size), this.size, this.size);
        this.context.fill();
        this.context.closePath();

        // deer nose
        this.context.beginPath();
        this.context.fillStyle = red;
        this.context.fillRect(this.x + (64 * this.size), this.y + (10 * this.size), this.size, this.size);
        this.context.fill();
        this.context.closePath();

        // antlers
        this.context.beginPath();
        this.context.fillStyle = white;
        this.context.moveTo(this.x + (52 * this.size), this.y + this.size);
        this.context.lineTo(this.x + (52 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (3 * this.size));
        this.context.lineTo(this.x + (55 * this.size), this.y + (3 * this.size));
        this.context.lineTo(this.x + (55 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (53 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (53 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (54 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (9 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (8 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (7 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (61 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (61 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (60 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (6 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (5 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (58 * this.size), this.y + (3 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y + (3 * this.size));
        this.context.lineTo(this.x + (59 * this.size), this.y);
        this.context.lineTo(this.x + (58 * this.size), this.y);
        this.context.lineTo(this.x + (58 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (2 * this.size));
        this.context.lineTo(this.x + (57 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (4 * this.size));
        this.context.lineTo(this.x + (56 * this.size), this.y + (3 * this.size));
        this.context.lineTo(this.x + (55 * this.size), this.y + (3 * this.size));
        this.context.lineTo(this.x + (55 * this.size), this.y + this.size);
        this.context.lineTo(this.x + (52 * this.size), this.y + this.size);
        this.context.fill();
        this.context.closePath();

        // reigns
        this.context.beginPath();
        this.context.fillStyle = gold;
        this.context.fillRect(this.x + (24 * this.size), this.y + (10 * this.size), 5 * this.size, this.size);
        this.context.fillRect(this.x + (27 * this.size), this.y + (11 * this.size), 5 * this.size, this.size);
        this.context.fillRect(this.x + (31 * this.size), this.y + (12 * this.size), 19 * this.size, this.size);
        this.context.fillRect(this.x + (48 * this.size), this.y + (11 * this.size), 6 * this.size, this.size);
        this.context.fillRect(this.x + (53 * this.size), this.y + (10 * this.size), 6 * this.size, this.size);
        this.context.fillRect(this.x + (58 * this.size), this.y + (11 * this.size), 4 * this.size, this.size);
        this.context.fillRect(this.x + (61 * this.size), this.y + (10 * this.size), this.size, this.size);
        this.context.fill();
        this.context.closePath();

        this.size /= 1.5;
    },

    calcXY: function () {
        this.x = this.posX * 7 * this.size;
        this.y = this.size == 1 ? 210 : 420;
    },

    iterate: function () {
        this.move();
    },

    right: function () {
        this.posX++;
        if (this.posX > this.maxX)
            this.posX = this.maxX;

        this.calcXY();
    },

    left: function () {
        this.posX--;
        if (this.posX < -1)
            this.posX = -1;

        this.calcXY();
    },

    fire: function () {
        if (this.shot == null)
            this.shot = new SpaceshipShot(this.canvas, this.size, this.posX + 2);
    }
}


/* -- SpaceshipShot ------ */
SpaceshipShot = function (canvas, size, posX) {
    this.canvas = canvas;
    this.setCanvas();

    this.size = size;
    this.posX = posX;
    this.posY = 21;
    this.calcXY();
};

SpaceshipShot.prototype = {
    setCanvas: function () {
        this.context = this.canvas.getContext("2d");
        this.canvasWidth = $(this.canvas).width();
        this.canvasHeight = $(this.canvas).height();
    },

    next: function () {
        this.posY--;
        this.calcXY();
        this.draw();
    },

    draw: function () {
        this.context.beginPath();
        this.context.fillStyle = "#fff";
        this.context.fillRect(this.x - this.size, this.y, this.size * 2, this.size * 6);
        this.context.fill();
        this.context.closePath();
    },

    calcXY: function () {
        this.x = (this.posX * 7 * this.size) + (10 * this.size);
        this.y = this.posY * 11 * this.size;
    }
}