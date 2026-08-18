import { countWordFrequency, computeStats } from "./wordCounter.js";
import { renderTable, showError, clearError } from "./ui.js";
import { renderChart } from "./chart.js";
import { renderWordCloud } from "./wordCloud.js";
import { fetchTextFromUrl } from "./urlFetcher.js";

const textInput = document.getElementById("text-input");
const urlInput = document.getElementById("url-input");
const modeRadios = document.querySelectorAll('input[name="input-mode"]');
const translateBtn = document.getElementById("translate-btn");
const errorMessage = document.getElementById("error-message");
const statsLine = document.getElementById("stats-line");
const tableBody = document.getElementById("frequency-table-body");
const chartCanvas = document.getElementById("frequency-chart");
const cloudCanvas = document.getElementById("frequency-cloud");
const chartContainer = document.getElementById("chart-container");
const cloudContainer = document.getElementById("cloud-container");
const tabChart = document.getElementById("tab-chart");
const tabCloud = document.getElementById("tab-cloud");

let lastFrequencies = [];
let activeTab = "chart";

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

function setActiveTab(tab) {
  activeTab = tab;
  const isChart = tab === "chart";

  chartContainer.hidden = !isChart;
  cloudContainer.hidden = isChart;
  tabChart.classList.toggle("is-active", isChart);
  tabChart.setAttribute("aria-selected", String(isChart));
  tabCloud.classList.toggle("is-active", !isChart);
  tabCloud.setAttribute("aria-selected", String(!isChart));

  if (!isChart) renderWordCloud(cloudCanvas, lastFrequencies);
}

tabChart.addEventListener("click", () => setActiveTab("chart"));
tabCloud.addEventListener("click", () => setActiveTab("cloud"));

function displayResults(text) {
  lastFrequencies = countWordFrequency(text);

  const { totalWords, uniqueWords } = computeStats(lastFrequencies);
  statsLine.textContent = `${totalWords} word${totalWords === 1 ? "" : "s"} analyzed, ${uniqueWords} unique.`;
  statsLine.hidden = false;

  renderTable(tableBody, lastFrequencies);
  renderChart(chartCanvas, lastFrequencies);
  if (activeTab === "cloud") renderWordCloud(cloudCanvas, lastFrequencies);
}

function displayEmpty() {
  lastFrequencies = [];
  statsLine.hidden = true;
  renderTable(tableBody, []);
  renderChart(chartCanvas, []);
  if (activeTab === "cloud") renderWordCloud(cloudCanvas, []);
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
