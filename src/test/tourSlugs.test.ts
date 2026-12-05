import { describe, it, expect } from "vitest";
import { tours, legacyTourSlugs, getTourBySlug } from "@/data/tours";

describe("renamed cultural tour slugs", () => {
  it("no tour keeps an old template slug, and each old slug points to an existing tour", () => {
    for (const [oldSlug, newSlug] of Object.entries(legacyTourSlugs)) {
      expect(getTourBySlug(oldSlug)).toBeUndefined();
      expect(getTourBySlug(newSlug)).toBeDefined();
    }
    expect(new Set(tours.map((t) => t.slug)).size).toBe(tours.length);
  });
});
