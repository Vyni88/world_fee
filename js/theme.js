export const PALETTE = {
  light: {
    surface: "#fcfcfb",
    primaryInk: "#0b0b0b",
    secondaryInk: "#52514e",
    mutedInk: "#898781",
    gridline: "#e1e0d9",
    baseline: "#c3c2b7",
    series1: "#2a78d6",
  },
  dark: {
    surface: "#1a1a19",
    primaryInk: "#ffffff",
    secondaryInk: "#c3c2b7",
    mutedInk: "#898781",
    gridline: "#2c2c2a",
    baseline: "#383835",
    series1: "#3987e5",
  },
};

// Sequential blue ramp, step 100 (near-surface) -> step 700 (most saturated).
const SEQUENTIAL_RAMP = [
  "#cde2fb",
  "#b7d3f6",
  "#9ec5f4",
  "#86b6ef",
  "#6da7ec",
  "#5598e7",
  "#3987e5",
  "#2a78d6",
  "#256abf",
  "#1c5cab",
  "#184f95",
  "#104281",
  "#0d366b",
];

export function prefersDark() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
  );
}

/**
 * Maps a value's rank among [0, maxRank] to a step in the sequential ramp.
 * On a light surface, low values recede toward the light end; on a dark
 * surface the direction flips so low values recede toward the dark end
 * instead (both cases: "near zero" fades into the surface it's drawn on).
 */
export function sequentialColor(rank, maxRank, isDark = false) {
  const safeMaxRank = maxRank <= 0 ? 1 : maxRank;
  const ratio = Math.min(Math.max(rank / safeMaxRank, 0), 1);
  const index = Math.round(ratio * (SEQUENTIAL_RAMP.length - 1));
  return isDark
    ? SEQUENTIAL_RAMP[SEQUENTIAL_RAMP.length - 1 - index]
    : SEQUENTIAL_RAMP[index];
}
