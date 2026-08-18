import { Chart } from "chart.js/auto";
import { PALETTE, prefersDark } from "./theme.js";

const MAX_BARS = 15;

let chartInstance = null;

export function renderChart(canvasEl, rows) {
  const top = rows.slice(0, MAX_BARS);
  const colors = prefersDark() ? PALETTE.dark : PALETTE.light;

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
          backgroundColor: colors.series1,
          borderRadius: 4,
          borderSkipped: false,
          maxBarThickness: 24,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.surface,
          titleColor: colors.primaryInk,
          bodyColor: colors.secondaryInk,
          borderColor: colors.gridline,
          borderWidth: 1,
          padding: 10,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { precision: 0, color: colors.mutedInk },
          grid: { color: colors.gridline },
          border: { color: colors.baseline },
        },
        x: {
          ticks: { color: colors.mutedInk },
          grid: { display: false },
          border: { color: colors.baseline },
        },
      },
    },
  });
}
