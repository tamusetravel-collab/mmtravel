import { describe, expect, it } from "vitest";
import { tourImageMap, tourGalleryMap } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";

describe("Uploaded tour image addresses", () => {
  const originals = [...new Set([
    ...Object.values(tourImageMap),
    ...Object.values(tourGalleryMap).flat(),
  ])].filter(src => src.includes("/__l5e/assets-v1/"));

  it("serves all uploaded originals from the active official domain", () => {
    expect(originals.length).toBeGreaterThan(100);
    for (const src of originals) {
      expect(new URL(src).origin).toBe("https://mmtravelgeorgia.com");
    }
  });

  it("preserves a distinct preview mapping on the active domain for every original", () => {
    for (const src of originals) {
      const preview = getTourPreview(src);
      expect(preview).not.toBe(src);
      expect(new URL(preview).origin).toBe("https://mmtravelgeorgia.com");
    }
  });
});