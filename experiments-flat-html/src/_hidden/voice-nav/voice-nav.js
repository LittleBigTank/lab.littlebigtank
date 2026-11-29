var map;
var currentPos;
var directionsService;
var directionsDisplay;
var searchBoxFrom;
var searchBoxTo;
var firstVoice = true;

$(document).ready(function() {
  initMap();
  setMapSize();
  setupEvents();
});

function onResize() {
  setMapSize();
}

if (window.addEventListener) {
  window.addEventListener("resize", onResize);
} else if (window.attachEvent) {
  window.attachEvent("onresize", onResize);
}


function initMap() {
  drawMap({lat: 51.5286416, lng: -0.1015987});
  searchBoxFrom = new google.maps.places.SearchBox(document.getElementById('from'));
  searchBoxTo = new google.maps.places.SearchBox(document.getElementById('to'));
  navigator.geolocation.getCurrentPosition(setMapCurrentPosition);
}

function setMapSize() {
  $("#map").height(100);
  $("#map").height($(document).height());
}

function setupEvents() {
  $("#mic-btn").click( function() {
    if (recognizing) {
      recognizing = false;
      $(this).removeClass("on");
      recognition.stop();
      return;
    }

    $(this).addClass("on");
    recognizing = true;
    recognition.start();
    if (firstVoice) {
      firstVoice = false;
      $("#voice-instructions").addClass("show");
    }
  });

  $("#search-btn").click(function() {
    if ($("#search-panel").hasClass("show"))
      $("#search-panel").removeClass("show");
    else
      $("#search-panel").addClass("show");
  });
  $("#search-panel .close").click(function () {
    $("#search-panel").removeClass("show");
  });

  $(".current-location").click(function() {
    $("#from").val(currentPos.latitude +','+ currentPos.longitude);
  });

  $(".search").click(function() {
    $("#to").removeClass("error");
    if ($("#from").val().length == 0) {
      $("#from").addClass("error");
      return;
    }

    $("#search-panel").removeClass("show");
    var places = searchBoxFrom.getPlaces();
    if (places == undefined) {
      var latlong = $("#from").val().split(",");
      if (latlong.length == 2
          && isNumeric(latlong[0])
          && isNumeric(latlong[1]))
        map.setCenter({lat: Number(latlong[0]), lng: Number(latlong[1])});
      return;
    }

    if (places.length == 0)
      return;

    var bounds = new google.maps.LatLngBounds();
    places.forEach(function(place) {
      if (place.geometry.viewport)
        bounds.union(place.geometry.viewport);
      else
        bounds.extend(place.geometry.location);
    });

    map.fitBounds(bounds);
  });

  $(".directions").click(function() {
    if ($("#from").val().length == 0
        || $("#to").val().length == 0)
    {
      if ($("#from").val().length == 0)
        $("#from").addClass("error");

      if ($("#to").val().length == 0)
        $("#to").addClass("error");

       return;
    }

    calculateAndDisplayRoute($("#from").val(), $("#to").val());
    $("#search-panel").removeClass("show");
  });

  $("#voice-instructions .close").click(function () {
    $("#voice-instructions").removeClass("show");
  });
}

function drawMap(pos) {
  directionsService = new google.maps.DirectionsService;
  directionsDisplay = new google.maps.DirectionsRenderer;
  map = new google.maps.Map(document.getElementById('map'), {
    center: {lat: pos.lat, lng: pos.lng},
    zoom: 15,
    mapTypeId: google.maps.MapTypeId.ROADMAP
  });
  directionsDisplay.setMap(map);
}

function setMapCurrentPosition(pos) {
  currentPos = pos.coords;
  var latlng = { lat: pos.coords.latitude, lng: pos.coords.longitude };
  map.setCenter(latlng);
  $("#search-panel").addClass("hasCurrentPos");

  var marker = new google.maps.Marker({
      position: latlng,
      map: map,
      title: 'You'
  });
}

function calculateAndDisplayRoute(from, to) {
  directionsService.route({
    origin: from,
    destination: to,
    travelMode: google.maps.TravelMode.DRIVING
  }, function(response, status) {
    if (status === google.maps.DirectionsStatus.OK) {
      directionsDisplay.setDirections(response);
    } else {
      window.alert('Directions request failed due to ' + status);
    }
  });
}

function mapZoom(dif) {
  return map.setZoom(map.getZoom() + dif);
}

function mapMove(latMove, lngMove){
  var move = getMoveAmount();
  var lat = map.getCenter().lat() + (latMove * move);
  var lng = map.getCenter().lng() + (lngMove * move);
  var center = new google.maps.LatLng(lat, lng);

  map.panTo(center);
}

// value needs work, inc screen size?
function getMoveAmount() {
  var num = 250;
  for (var i = 1; i < map.getZoom() ; i++) {
    num = num / 2;
  }

  return num;
}

function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n);
}


/* -- VOICE ------ */
var recognizing = false;
var controlFired = false;
var recognition = new webkitSpeechRecognition();
recognition.lang = 'en-GB';
recognition.continuous = true;
recognition.interimResults = true;

recognition.onresult = function(event) {
  for (var i = event.resultIndex; i < event.results.length; ++i) {
    voiceControl(event.results[i][0]);
    if (event.results[i].isFinal) {
        console.log("final");
        if (controlFired == false) {
            var transcript = event.results[i][0].transcript.slice(0, 1) == " " ? event.results[i][0].transcript.slice(1, event.results[i][0].transcript.length) : event.results[i][0].transcript;
            $("#messagePopup").html("\"" + transcript + "\" is not a valid control");
            $("#messagePopup").fadeIn(200);
            setTimeout(function () { $("#messagePopup").fadeOut(200); }, 3000);
        }

        controlFired = false;
    }
  }
}

function voiceControl(result) {
  console.log(result.transcript +':'+ result.confidence);
  if (controlFired)
    return;

  var transcript = result.transcript.slice(0,1) == " " ? result.transcript.slice(1, result.transcript.length) : result.transcript;
  switch(transcript) {
    case 'zoom in':
      setControlFired();
      mapZoom(1);
      break;
    case 'zoom out':
      setControlFired();
      mapZoom(-1);
      break;
    case 'left':
      setControlFired();
      mapMove(0, -1);
      break;
    case 'right':
      setControlFired();
      mapMove(0, 1);
      break;
    case 'up':
      setControlFired();
      mapMove(1, 0);
      break;
    case 'down':
      setControlFired();
      mapMove(-1, 0);
      break;
  }
}

function setControlFired() {
  controlFired = true;
}