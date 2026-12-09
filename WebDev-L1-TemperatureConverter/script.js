const input = document.getElementById("value");
const unit = document.getElementById("unit");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");

function toCelsius(v, from) {
  if (from === "F") return (v - 32) * 5 / 9;
  if (from === "K") return v - 273.15;
  return v;
}

function showError(msg) {
  errorBox.textContent = msg;
  resultBox.style.display = "none";
}

function convert() {
  errorBox.textContent = "";
  const raw = input.value.trim();
  const v = Number(raw);
  if (raw === "" || !Number.isFinite(v)) {
    showError("Please enter a number, for example 25 or -4.5.");
    return;
  }
  const c = toCelsius(v, unit.value);
  if (c < -273.15 - 1e-9) {
    showError("That is below absolute zero (-273.15 °C). Enter a higher value.");
    return;
  }
  const f = c * 9 / 5 + 32;
  const k = c + 273.15;
  resultBox.innerHTML =
    "<p><strong>Celsius:</strong> " + c.toFixed(2) + " °C</p>" +
    "<p><strong>Fahrenheit:</strong> " + f.toFixed(2) + " °F</p>" +
    "<p><strong>Kelvin:</strong> " + k.toFixed(2) + " K</p>";
  resultBox.style.display = "block";
}

document.getElementById("convert").addEventListener("click", convert);
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") convert();
});
