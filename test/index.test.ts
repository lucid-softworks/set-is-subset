import { describe, expect, it } from "vitest";

import { isSubset } from "../src/index.js";

describe("isSubset", () => {
  it("accepts proper, equal, and empty subsets", () => {
    expect(isSubset(new Set([1]), new Set([1, 2]))).toBe(true);
    expect(isSubset(new Set([1]), new Set([1]))).toBe(true);
    expect(isSubset(new Set(), new Set())).toBe(true);
  });
  it("rejects larger and missing-value candidates", () => {
    expect(isSubset(new Set([1, 2]), new Set([1]))).toBe(false);
    expect(isSubset(new Set([2]), new Set([1]))).toBe(false);
  });
});
