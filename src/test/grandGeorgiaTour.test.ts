import { describe, expect, it } from "vitest";
import { getTourBySlug } from "@/data/tours";
import { getTourMeta, getToursByCategory, parseTourContent } from "@/data/tourMeta";
import { getTourGallery, getTourImage, images } from "@/data/images";

const slug = "10-day-georgia-tour";
const tour = getTourBySlug(slug);
if (!tour) throw new Error("10-Day Grand Georgia Tour is missing");

describe("10-Day Grand Georgia Tour supplied rules", () => {
  it("uses the new public slug and retires the mislabeled slug", () => {
    expect(getTourBySlug(slug)).toBeDefined();
    expect(getTourBySlug("ghorepani-poon-hill-trek")).toBeUndefined();
    expect(tour.url).toBe(`/tours/${slug}`);
  });

  it("starts at 680 USD", () => {
    expect(tour.price).toBe(680);
    expect(tour.currency).toBe("USD");
    expect(tour.priceLabel).toEqual({ en: "From 680 USD", ka: "680 USD-დან" });
  });

  it("uses exactly the four supplied per-person group price tiers", () => {
    expect(tour.pricingTiers).toEqual([
      { minParticipants: 2, maxParticipants: 2, perPersonUsd: 1350 },
      { minParticipants: 3, maxParticipants: 5, perPersonUsd: 980 },
      { minParticipants: 6, maxParticipants: 10, perPersonUsd: 790 },
      { minParticipants: 11, maxParticipants: 15, perPersonUsd: 680 },
    ]);
    expect(getTourMeta(slug).groupSize).toBe("2-15");
  });

  it("has ten itinerary days in both languages", () => {
    expect(parseTourContent(tour, "en").itinerary).toHaveLength(10);
    expect(parseTourContent(tour, "ka").itinerary).toHaveLength(10);
  });

  it("stays in Cultural and Wine Tours", () => {
    expect(getTourMeta(slug).categories).toEqual(["cultural-wine-tours"]);
    expect(getToursByCategory("cultural-wine-tours").map((item) => item.slug)).toContain(slug);
  });

  it("does not invent difficulty, seasons or tour format", () => {
    const meta = getTourMeta(slug);
    expect(meta.difficulty).toBeNull();
    expect(meta.seasons).toEqual([]);
    expect(meta.tourType).toEqual([]);
  });

  it("uses the brand mark and an explicitly empty gallery", () => {
    expect(getTourImage(slug)).toBe(images.logo);
    expect(getTourGallery(slug)).toEqual([images.logo]);
  });

  it("has no empty bullets or forbidden dash characters in the supplied content", () => {
    for (const lang of ["en", "ka"] as const) {
      const content = parseTourContent(tour, lang);
      const values = [
        content.overview,
        ...content.highlights,
        ...content.itinerary.flatMap((step) => [step.title, step.body]),
        ...content.includes,
        ...content.excludes,
      ];
      expect(values.every((value) => value.trim().length > 0)).toBe(true);
      expect(values.every((value) => !/[—–>]/.test(value))).toBe(true);
    }
  });
});
