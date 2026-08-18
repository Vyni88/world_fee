import { Chart } from "chart.js/auto";

const MAX_BARS = 15;

let chartInstance = null;

export function renderChart(canvasEl, rows) {
  const top = rows.slice(0, MAX_BARS);

  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }

  if (top.length === 0) return;

  chartInstance = new Chart(canvasEl, {
    type: "bar",
    data: {
      labels: top.map((r) => r.word),
      datasets: [
        {
          label: "Frequency",
          data: top.map((r) => r.count),
          backgroundColor: "#3b5bfd",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 } },
      },
    },
  });
}
