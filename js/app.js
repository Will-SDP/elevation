
const x = document.getElementById("demo");

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    x.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function success(position) {
    document.getElementById("elevation").innerText = position.coords.altitude
  document.getElementById("lat").innerText = position.coords.latitude
  document.getElementById("long").innerText = position.coords.longitude
}

function error() {
  alert("Sorry, no position available.");
}

getLocation()