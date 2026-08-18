import { countWordFrequency } from "./wordCounter.js";
import { renderTable, showError, clearError } from "./ui.js";
import { renderChart } from "./chart.js";
import { fetchTextFromUrl } from "./urlFetcher.js";

const textInput = document.getElementById("text-input");
const urlInput = document.getElementById("url-input");
const modeRadios = document.querySelectorAll('input[name="input-mode"]');
const translateBtn = document.getElementById("translate-btn");
const errorMessage = document.getElementById("error-message");
const tableBody = document.getElementById("frequency-table-body");
const chartCanvas = document.getElementById("frequency-chart");

function currentMode() {
  return document.querySelector('input[name="input-mode"]:checked').value;
}

modeRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    const isUrlMode = currentMode() === "url";
    textInput.hidden = isUrlMode;
    urlInput.hidden = !isUrlMode;
    clearError(errorMessage);
  });
});

function displayResults(text) {
  const frequencies = countWordFrequency(text);
  renderTable(tableBody, frequencies);
  renderChart(chartCanvas, frequencies);
}

function displayEmpty() {
  renderTable(tableBody, []);
  renderChart(chartCanvas, []);
}

translateBtn.addEventListener("click", async () => {
  if (currentMode() === "url") {
    const url = urlInput.value.trim();

    if (!url) {
      showError(errorMessage, "Please enter a URL before clicking Translate.");
      displayEmpty();
      return;
    }

    clearError(errorMessage);
    translateBtn.disabled = true;
    try {
      const text = await fetchTextFromUrl(url);
      displayResults(text);
    } catch (err) {
      showError(errorMessage, err.message);
      displayEmpty();
    } finally {
      translateBtn.disabled = false;
    }
    return;
  }

  const text = textInput.value.trim();

  if (!text) {
    showError(errorMessage, "Please enter some text before clicking Translate.");
    displayEmpty();
    return;
  }

  clearError(errorMessage);
  displayResults(text);
});
