import WordCloud from "wordcloud";
import { sequentialColor, prefersDark } from "./theme.js";

const MAX_WORDS = 60;

export function renderWordCloud(canvasEl, rows) {
  canvasEl.width = canvasEl.clientWidth;
  canvasEl.height = canvasEl.clientHeight;

  const ctx = canvasEl.getContext("2d");
  ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);

  const top = rows.slice(0, MAX_WORDS);
  if (top.length === 0) return;

  const isDark = prefersDark();
  const maxCount = top[0].count;
  const maxRank = top.length - 1;
  const rankByWord = new Map(top.map((row, index) => [row.word, maxRank - index]));

  WordCloud(canvasEl, {
    list: top.map((row) => [row.word, row.count]),
    weightFactor: (count) => 12 + (count / maxCount) * 46,
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
    color: (word) => sequentialColor(rankByWord.get(word), maxRank, isDark),
    backgroundColor: "transparent",
    rotateRatio: 0,
    gridSize: 6,
  });
}
