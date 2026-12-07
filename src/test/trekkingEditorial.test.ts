import { describe, expect, it } from "vitest";
import { trekkingEditorial } from "@/data/trekkingEditorial";
import { getTourBySlug } from "@/data/tours";
import { getTourMeta, parseTourContent } from "@/data/tourMeta";

describe("Trekking editorial content & metadata", () => {
  const slugs = Object.keys(trekkingEditorial);

  it("covers all 10 core trekking tours with complete bilingual content, specs, itineraries and FAQs", () => {
    expect(slugs).toHaveLength(10);
    for (const slug of slugs) {
      const tour = getTourBySlug(slug);
      expect(tour, `Missing tour ${slug}`).toBeDefined();

      for (const lang of ["en", "ka"] as const) {
        const parsed = parseTourContent(tour!, lang);
        expect(parsed.title.length).toBeGreaterThan(10);
        expect(parsed.title).not.toBe(parsed.title.toUpperCase()); // No ALL-CAPS titles
        expect(parsed.overview.length).toBeGreaterThan(150);
        expect(parsed.highlights.length).toBeGreaterThanOrEqual(4);
        expect(parsed.itinerary.length).toBeGreaterThanOrEqual(2);
        expect(parsed.includes.length).toBeGreaterThanOrEqual(3);
        expect(parsed.excludes.length).toBeGreaterThanOrEqual(2);
        expect(parsed.gear.length).toBeGreaterThanOrEqual(3);
        expect(parsed.faqs.length).toBeGreaterThanOrEqual(3);
        expect(parsed.duration.length).toBeGreaterThan(2);
        expect(parsed.difficultyLabel.length).toBeGreaterThan(2);
      }
    }
  });

  it("fixes geographic and metadata bugs on Kelitsadi, Koruldi, Chalaadi, and Kakhisi", () => {
    expect(getTourMeta("trek-to-kelitsadi-lake").regions).toEqual(["Kazbegi"]);
    expect(getTourMeta("koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem").startEnd).toBe("Mestia - Mestia");
    expect(getTourMeta("chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek").startEnd).toBe("Mestia - Mestia");
    expect(getTourMeta("chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek").familyFriendly).toBe(true);
    expect(getTourMeta("kakhisi-lake-trek").days).toBe(2);
    expect(getTourMeta("kakhisi-lake-trek").difficulty).toBe("moderate");
  });
});
