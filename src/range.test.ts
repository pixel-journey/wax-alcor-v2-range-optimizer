import { describe, expect, it } from "vitest";
import { additiveSpan, compareWidths, coverWidth, priceInsideBand, reduceFraction } from "./range";

describe("coverWidth", () => {
  it("uses the wider side and reduces the fraction", () => {
    expect(coverWidth(100n, 50n, 200n)).toEqual({
      ok: true,
      widthNum: 2n,
      widthDen: 1n,
      side: "high",
    });
    expect(coverWidth(100n, 80n, 150n)).toEqual({
      ok: true,
      widthNum: 3n,
      widthDen: 2n,
      side: "high",
    });
    expect(coverWidth(100n, 40n, 120n)).toEqual({
      ok: true,
      widthNum: 5n,
      widthDen: 2n,
      side: "low",
    });
  });

  it("ties on equal sides pick high when product equals entry squared", () => {
    // entry/low = high/entry when high * low === entry * entry
    const w = coverWidth(100n, 50n, 200n);
    expect(w.ok).toBe(true);
    if (w.ok) expect(w.side).toBe("high");
  });

  it("refuses non-positive and non-straddling bands", () => {
    expect(coverWidth(0n, 50n, 200n).ok).toBe(false);
    expect(coverWidth(100n, 100n, 200n).ok).toBe(false);
    expect(coverWidth(100n, 50n, 100n).ok).toBe(false);
    expect(coverWidth(100n, 150n, 200n).ok).toBe(false);
  });

  it("compareWidths ranks 2/1 above 3/2", () => {
    const row = compareWidths(100n, 50n, 200n, 100n, 80n, 150n);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.aWider).toBe(true);
    expect(row.equal).toBe(false);
    expect(row.a.widthNum).toBe(2n);
    expect(row.b.widthNum).toBe(3n);
  });

  it("a band compared with itself is equal, not wider", () => {
    const row = compareWidths(100n, 50n, 200n, 100n, 50n, 200n);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.equal).toBe(true);
    expect(row.aWider).toBe(false);
  });

  it("5/2 is not wider than 3/1 just because 5 is larger than 3", () => {
    const row = compareWidths(100n, 40n, 120n, 100n, 50n, 300n);
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.a.widthNum).toBe(5n);
    expect(row.a.widthDen).toBe(2n);
    expect(row.b.widthNum).toBe(3n);
    expect(row.b.widthDen).toBe(1n);
    expect(row.aWider).toBe(false);
    expect(row.equal).toBe(false);
  });
});

describe("reduceFraction", () => {
  it("cancels a common factor", () => {
    expect(reduceFraction(10n, 4n)).toEqual({ num: 5n, den: 2n });
    expect(reduceFraction(0n, 7n)).toEqual({ num: 0n, den: 1n });
  });
});

describe("priceInsideBand", () => {
  it("includes edges and refuses inverted bands", () => {
    expect(priceInsideBand(100n, 1n, 50n, 200n)).toBe(true);
    expect(priceInsideBand(50n, 1n, 50n, 200n)).toBe(true);
    expect(priceInsideBand(200n, 1n, 50n, 200n)).toBe(true);
    expect(priceInsideBand(49n, 1n, 50n, 200n)).toBe(false);
    expect(priceInsideBand(201n, 1n, 50n, 200n)).toBe(false);
    expect(() => priceInsideBand(1n, 1n, 200n, 50n)).toThrow(/low must be/);
  });
});

describe("additiveSpan", () => {
  it("is the price gap, not the cover multiple", () => {
    const cover = coverWidth(100n, 50n, 200n);
    const span = additiveSpan(100n, 50n, 200n);
    expect(cover.ok && span.ok).toBe(true);
    if (!cover.ok || !span.ok) return;
    expect(cover.widthNum).toBe(2n);
    expect(cover.widthDen).toBe(1n);
    expect(span.num).toBe(3n);
    expect(span.den).toBe(2n);
  });
});

describe("priceInsideBand with a denominator", () => {
  it("reads 3/2 as one and a half, not as the integer 3", () => {
    expect(priceInsideBand(3n, 2n, 1n, 2n)).toBe(true);
    expect(priceInsideBand(3n, 2n, 2n, 4n)).toBe(false);
  });
});
