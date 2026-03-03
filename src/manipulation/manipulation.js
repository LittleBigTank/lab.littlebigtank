canvas1 = null;
context1 = null;
canvas2 = null;
context2 = null;

function validateFile() {
  canvas1 = document.getElementById('canvas'),
  context1 = canvas1.getContext('2d');
  canvas2 = document.getElementById('canvas2'),
  context2 = canvas2.getContext('2d');

  $("#canvas").hide();
  $("#canvas2").hide();
  $("#message").html("Loading...");
  $("#message").show();

  setTimeout("loadFile()", 10);
}

function loadFile() {
  var file = filename.files[0];
  var reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onloadend = function(e) {
    outputFile(e.target.result);
  };
}

function outputFile(url) {
  var img = new Image();
  img.src = url;
  img.onload = function() {
    var pixelSize = $("#size").val();
    var background = $("#background").val();
    canvas1.width = img.width;
    canvas1.height = img.height;
    prepCanvas(canvas1, context1, "");
    context1.drawImage(img, 0, 0);

    canvas2.width = Math.ceil(img.width/pixelSize)*pixelSize;
    canvas2.height = Math.ceil(img.height/pixelSize)*pixelSize;
    prepCanvas(canvas2, context2, background);
    if (background == "") {
      context2.drawImage(img, 0, 0);
    }

    $("#message").html("Processing...");
    $("#canvas").show();
    $("#canvas2").show();

    var maxX = img.width/pixelSize;
    var maxY = img.height/pixelSize;
    if ($("#style").val() == "overlap dots") {
      maxX--;
      maxY--;
    }
    draw($("#style").val(), maxX, 0, maxY, 0, pixelSize);
  }
}

function prepCanvas(cnvs, ctx, background) {
  ctx.clearRect(0, 0, cnvs.width, cnvs.height);
  if (background == "") { background = "#ffffff"; }
  ctx.beginPath();
  ctx.rect(0, 0, cnvs.width, cnvs.height);
  ctx.fillStyle = background;
  ctx.fill();
}

function draw(style, maxX, x, maxY, y, size) {
  switch(style) {
    case "blocks":
      drawBlock(context1, context2, x*size, y*size, size, size);
      break;
    case "dots":
      drawCircle(context1, context2, x*size, y*size, size);
      break;
    case "offset":
      drawBlock(context1, context2, x*size, y*size, size, size);
      drawOffsetCircle(context1, context2, x*size, y*size, size);
      break;
    case "overlap dots":
      drawLargeCircle(context1, context2, x*size, y*size, size);
      break;
  }

  var completed = false;
  x++;
  if (x > maxX) {
    x = 0;
    y++;
    if (y > maxY) {
      completed = true;
      $("#message").hide();
    }
  }

  if (!completed) {
    setTimeout(function() { draw(style, maxX, x, maxY, y, size); }, 1);
  }
}

function drawBlock(orgCtx, ctx, x, y, w, h) {
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.fillStyle = getHex(orgCtx, x, y, w);
  ctx.fill();
}

function drawCircle(orgCtx, ctx, x, y, w) {
  ctx.beginPath();
  ctx.arc(x+(w/2), y+(w/2), (w/2), 0, Math.PI*2, true); 
  ctx.fillStyle = getHex(orgCtx, x, y, w);
  ctx.closePath();
  ctx.fill();
}

function drawOffsetCircle(orgCtx, ctx, x, y, w) {
  ctx.beginPath();
  ctx.arc(x+(w/2), y+(w/2), (w/2), 0, Math.PI*2, true);
  if (x == 0) { x = w; }
  if (y == 0) { y = w; }
  ctx.fillStyle = getHex(orgCtx, x-w, y-w, w);
  ctx.closePath();
  ctx.fill();
}

function drawLargeCircle(orgCtx, ctx, x, y, w) {
  ctx.beginPath();
  ctx.arc(x+(w/2), y+(w/2), w, 0, Math.PI*2, true);
  if (x == 0) { x = w; }
  if (y == 0) { y = w; }
  ctx.fillStyle = getHex(orgCtx, x, y, w);
  ctx.closePath();
  ctx.fill();
}

function getHex(ctx, x, y, w) {
  var data = ctx.getImageData(x, y, w, w).data;
  return "#" + ("000000" + rgbToHex(data[0], data[1], data[2])).slice(-6);
}

function rgbToHex(r, g, b) {
  if (r > 255 || g > 255 || b > 255)
    throw "Invalid color component";
  return ((r << 16) | (g << 8) | b).toString(16);
}