import { describe, expect, it } from "vitest";
import { countWordFrequency, computeStats } from "../js/wordCounter.js";

describe("countWordFrequency", () => {
  it("counts occurrences of each unique word", () => {
    const result = countWordFrequency("the cat sat on the mat");
    expect(result).toContainEqual({ word: "the", count: 2 });
    expect(result).toContainEqual({ word: "cat", count: 1 });
  });

  it("orders results by descending frequency", () => {
    const result = countWordFrequency("a a a b b c");
    expect(result.map((r) => r.word)).toEqual(["a", "b", "c"]);
  });

  it("is case-insensitive", () => {
    const result = countWordFrequency("Cat cat CAT");
    expect(result).toEqual([{ word: "cat", count: 3 }]);
  });

  it("ignores punctuation", () => {
    const result = countWordFrequency("Hello, world! Hello world.");
    expect(result).toEqual([
      { word: "hello", count: 2 },
      { word: "world", count: 2 },
    ]);
  });

  it("keeps apostrophes inside contractions", () => {
    const result = countWordFrequency("don't don't stop");
    expect(result).toContainEqual({ word: "don't", count: 2 });
  });

  it("returns an empty array for text with no words", () => {
    expect(countWordFrequency("   ...  !!!  ")).toEqual([]);
  });

  it("breaks ties alphabetically", () => {
    const result = countWordFrequency("banana apple");
    expect(result.map((r) => r.word)).toEqual(["apple", "banana"]);
  });
});

describe("computeStats", () => {
  it("sums occurrences and counts unique words", () => {
    const rows = countWordFrequency("the cat sat on the mat");
    expect(computeStats(rows)).toEqual({ totalWords: 6, uniqueWords: 5 });
  });

  it("returns zeros for an empty result set", () => {
    expect(computeStats([])).toEqual({ totalWords: 0, uniqueWords: 0 });
  });
});
