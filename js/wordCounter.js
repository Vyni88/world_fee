const WORD_PATTERN = /[a-zà-ÿ0-9]+(?:'[a-zà-ÿ0-9]+)*/gi;

export function countWordFrequency(text) {
  const words = text.toLowerCase().match(WORD_PATTERN) || [];

  const counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) || 0) + 1);
  }

  return [...counts.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
}

export function computeStats(rows) {
  return {
    totalWords: rows.reduce((sum, row) => sum + row.count, 0),
    uniqueWords: rows.length,
  };
}
