import { describe, it, expect } from "vitest";

function isValidAtsScore(score) {
  return Number.isInteger(score) &&
    score >= 0 &&
    score <= 100;
}

describe("ATS score validation", () => {
  it("accepts a valid score", () => {
    expect(isValidAtsScore(85)).toBe(true);
  });

  it("rejects a score above 100", () => {
    expect(isValidAtsScore(120)).toBe(false);
  });

  it("rejects a negative score", () => {
    expect(isValidAtsScore(-5)).toBe(false);
  });

  it("rejects a decimal score", () => {
    expect(isValidAtsScore(85.5)).toBe(false);
  });
});