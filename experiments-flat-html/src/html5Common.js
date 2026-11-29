function isCanvasSupported(){
  try {
    return !!$("#canvas")[0].getContext && $("#canvas")[0].getContext('2d');
  } catch (e) {
    return false;
  }
}

function isAudioContextSupported() {
  if (typeof AudioContext == "function") {
    return true;
  } else {
    return false;
  }
}

function setupCanvas(id) {
  var width = $("#"+ id).width();
  var height = $("#"+ id).height();
  $("#"+ id).attr("width", width);
  $("#"+ id).attr("height", height);
}

function clearCanvas(id) {
  var width = $("#"+ id).width();
  var height = $("#"+ id).height();
  $("#canvas")[0].getContext("2d").clearRect(0, 0, width, height);
}