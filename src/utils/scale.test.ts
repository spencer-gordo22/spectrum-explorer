import { describe, it, expect } from "vitest";
import { scaleX } from "./scale";

describe("scaleX", () => {
  it("puts 30 MHz at the left edge", () => {
    expect(scaleX(30, 800)).toBe(0);
  });

  it("puts 3000 MHz at the right edge", () => {
    expect(scaleX(3000, 800)).toBeCloseTo(800);
  });

  it("puts 300 MHz exactly in the middle", () => {
    expect(scaleX(300, 800)).toBeCloseTo(400);
  });

  it("gives each 10x range equal width", () => {
    const lowDecade = scaleX(300, 800) - scaleX(30, 800);
    const highDecade = scaleX(3000, 800) - scaleX(300, 800);
    expect(lowDecade).toBeCloseTo(highDecade);
  });
});