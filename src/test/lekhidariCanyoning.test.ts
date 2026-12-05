import { describe, expect, it } from "vitest";
import { getTourBySlug } from "@/data/tours";
import { getTourMeta, getToursByCategory } from "@/data/tourMeta";
import { getTourGallery, getTourImage } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";
import { shkhmeriCanyoningImages } from "@/data/shkhmeriCanyoningTourImages";

describe("Lekhidari Canyon supplied facts", () => {
  it("keeps the 80 EUR starting price", () => {
    const tour = getTourBySlug("canyoning-lekhidari-canyon");
    expect(tour?.price).toBe(80);
    expect(tour?.currency).toBe("EUR");
  });

  it("keeps the four supplied group prices and photo supplements", () => {
    expect(getTourBySlug("canyoning-lekhidari-canyon")?.groupPriceLines?.en).toEqual([
      "2 people - 270 EUR per group (+ 15 EUR photos)",
      "4 people - 400 EUR per group (+ 25 EUR photos)",
      "6 people - 510 EUR per group (+ 30 EUR photos)",
      "8 people - 640 EUR per group (+ 40 EUR photos)",
    ]);
  });

  it("is an easy, family-friendly one-day canyoning tour without invented limits", () => {
    const meta = getTourMeta("canyoning-lekhidari-canyon");
    expect(meta.categories).toEqual(["canyoning"]);
    expect(meta.days).toBe(1);
    expect(meta.difficulty).toBe("easy");
    expect(meta.familyFriendly).toBe(true);
    expect(meta.groupSize).toBe("");
    expect(meta.seasons).toEqual([]);
    expect(meta.tourType).toEqual([]);
  });

  it("distributes exactly one distinct uploaded photo to each of the three tours", () => {
    const slugs = getToursByCategory("canyoning").map((tour) => tour.slug);
    expect(slugs).toHaveLength(3);
    const covers = slugs.map((slug) => getTourImage(slug));
    expect(new Set(covers).size).toBe(3);
    expect(new Set(covers)).toEqual(new Set(shkhmeriCanyoningImages));
    for (const slug of slugs) {
      expect(getTourGallery(slug)).toEqual([getTourImage(slug)]);
      expect(getTourPreview(getTourImage(slug))).not.toBe(getTourImage(slug));
    }
  });
});