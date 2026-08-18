import { describe, expect, it } from "vitest";
import { sequentialColor } from "../js/theme.js";

describe("sequentialColor", () => {
  it("maps the lowest rank to the lightest step in light mode", () => {
    expect(sequentialColor(0, 10, false)).toBe("#cde2fb");
  });

  it("maps the highest rank to the darkest step in light mode", () => {
    expect(sequentialColor(10, 10, false)).toBe("#0d366b");
  });

  it("inverts the ramp in dark mode so low rank recedes toward the dark surface", () => {
    expect(sequentialColor(0, 10, true)).toBe("#0d366b");
    expect(sequentialColor(10, 10, true)).toBe("#cde2fb");
  });

  it("treats a single-item ramp (maxRank 0) without dividing by zero", () => {
    expect(sequentialColor(0, 0, false)).toBe("#cde2fb");
  });
});
