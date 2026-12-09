import { describe, expect, it } from "vitest";
import { allTourEditorials, getTourEditorial } from "@/data/tourEditorial";
import { tours } from "@/data/tours";
import { getTourMeta, parseTourContent } from "@/data/tourMeta";

describe("All 44 tours editorial content & metadata", () => {
  it("covers every single tour in the catalog (44/44) with complete bilingual content, specs, itineraries and FAQs", () => {
    expect(tours).toHaveLength(44);
    expect(Object.keys(allTourEditorials)).toHaveLength(44);

    for (const tour of tours) {
      const editorial = getTourEditorial(tour.slug);
      expect(editorial, `Missing editorial for ${tour.slug}`).not.toBeNull();
      expect([1, 2, 3, 4], `Invalid fitnessLevel for ${tour.slug}`).toContain(editorial!.specs.fitnessLevel);

      for (const lang of ["en", "ka"] as const) {
        const parsed = parseTourContent(tour, lang);
        expect(parsed.title.length, `${tour.slug} ${lang} title`).toBeGreaterThan(10);
        expect(parsed.title).not.toBe(parsed.title.toUpperCase());
        expect(parsed.overview.length, `${tour.slug} ${lang} overview`).toBeGreaterThan(120);
        expect(parsed.highlights.length, `${tour.slug} ${lang} highlights`).toBeGreaterThanOrEqual(4);
        expect(parsed.itinerary.length, `${tour.slug} ${lang} itinerary`).toBeGreaterThanOrEqual(2);
        expect(parsed.includes.length, `${tour.slug} ${lang} includes`).toBeGreaterThanOrEqual(3);
        expect(parsed.excludes.length, `${tour.slug} ${lang} excludes`).toBeGreaterThanOrEqual(1);
        expect(parsed.gear.length, `${tour.slug} ${lang} gear`).toBeGreaterThanOrEqual(2);
        expect(parsed.faqs.length, `${tour.slug} ${lang} faqs`).toBeGreaterThanOrEqual(3);
        expect(parsed.duration.length, `${tour.slug} ${lang} duration`).toBeGreaterThan(2);
        expect(parsed.difficultyLabel.length, `${tour.slug} ${lang} difficulty`).toBeGreaterThan(2);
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

  it("never uses em-dashes or en-dashes in any tour editorial content", () => {
    const serialized = JSON.stringify(allTourEditorials);
    expect(serialized).not.toMatch(/[\u2013\u2014]/);
  });
});
