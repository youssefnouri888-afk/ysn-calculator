let screen = document.getElementById("screen");

function press(value) {
  screen.value += value;
}

function clearScreen() {
  screen.value = "";
}

function calculate() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}