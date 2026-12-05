import { describe, expect, it } from "vitest";
import { getTourBySlug } from "@/data/tours";
import { getTourMeta, getToursByCategory } from "@/data/tourMeta";
import { localizeTour } from "@/data/toursKa";
import { localizeTourExtra } from "@/data/toursKaExtra";
import { tourImageMap, tourGalleryMap } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";
import { adventureCategories } from "@/data/adventures";
import { shkhmeriCanyoningImages, canyoningCategoryCover } from "@/data/shkhmeriCanyoningTourImages";

const SLUG = "canyoning-shkhmeri-canyon";

describe("Shkhmeri Canyon canyoning tour", () => {
  const tour = getTourBySlug(SLUG);
  const ka = localizeTour(tour!, "ka");

  it("is listed only under Canyoning", () => {
    expect(tour).toBeDefined();
    expect(getTourMeta(SLUG).categories).toEqual(["canyoning"]);
    expect(getToursByCategory("canyoning").map((t) => t.slug)).toContain(SLUG);
  });

  it("keeps the supplied titles, duration and difficulty in both languages", () => {
    expect(tour!.title).toBe("Shkhmeri Canyon & Hidden Cave Expedition - Racha");
    expect(ka.title).toBe("კანიონინგი შქმერის კანიონსა და მღვიმეში - რაჭა");
    expect(tour!.duration).toBe("1 Day (3-4 hrs in canyon & cave)");
    expect(ka.duration).toBe("1 დღე (3-4 სთ კანიონსა და მღვიმეში)");
    expect(tour!.difficulty).toBe("Medium - Suitable for adventurous beginners");
    expect(ka.difficulty).toBe("საშუალო - შესაფერისია დამწყებთათვისაც");
  });

  it("prices from 94 EUR with the supplied per-group lines", () => {
    expect(tour!.price).toBe(94);
    expect(tour!.currency).toBe("EUR");
    expect(tour!.priceLabel).toEqual({ en: "From 94 EUR", ka: "94 EUR-დან" });
    expect(tour!.groupPriceLines?.en).toEqual([
      "2 people - 370 EUR per group (+ 15 EUR photos)",
      "4 people - 500 EUR per group (+ 25 EUR photos)",
      "6 people - 620 EUR per group (+ 30 EUR photos)",
      "8 people - 750 EUR per group (+ 40 EUR photos)",
    ]);
    expect(tour!.groupPriceLines?.ka).toEqual([
      "2 ადამიანი - 370 EUR ჯგუფზე (+ 15 EUR ფოტოები)",
      "4 ადამიანი - 500 EUR ჯგუფზე (+ 25 EUR ფოტოები)",
      "6 ადამიანი - 620 EUR ჯგუფზე (+ 30 EUR ფოტოები)",
      "8 ადამიანი - 750 EUR ჯგუფზე (+ 40 EUR ფოტოები)",
    ]);
  });

  it("carries the supplied itinerary and inclusion wording in Georgian", () => {
    const extra = localizeTourExtra(tour!, "ka");
    expect(extra?.itinerary).toContain("შქმერის კანიონი და 300-მეტრიანი მღვიმე (3-4 საათი)");
    expect(extra?.costIncludes).toContain(
      "სრული კანიონინგის და სპელეო ეკიპირება - 5 მმ ნეოპრენის კოსტიუმი, ჩაფხუტი, დამცავი ქამარი, თოკები და ფანრები",
    );
    expect(extra?.costExcludes).toContain("სამოგზაურო დაზღვევა და ძირითადი კვება");
    expect(tour!.itinerary).toContain("Shkhmeri Canyon & 300 m Cave (3-4 hours)");
    expect(tour!.costIncludes).toContain(
      "Full canyoning and caving equipment - 5 mm wetsuits, helmet, harness, ropes, and headlamps",
    );
  });

  it("leaves unspecified season, format and group limit out of the filters", () => {
    const meta = getTourMeta(SLUG);
    expect(meta.difficulty).toBe("moderate");
    expect(meta.days).toBe(1);
    expect(meta.durationKey).toBe("1-day");
    expect(meta.regions).toEqual(["Racha"]);
    expect(meta.seasons).toEqual([]);
    expect(meta.tourType).toEqual([]);
    expect(meta.groupSize).toBe("");
  });

  it("uses the uploaded photos for the card and gallery on the active domain", () => {
    expect(tourImageMap[SLUG]).toBe(shkhmeriCanyoningImages[0]);
    expect(tourGalleryMap[SLUG]).toEqual([]);
    for (const src of shkhmeriCanyoningImages) {
      expect(new URL(src).origin).toBe("https://mmtravelgeorgia.com");
      const preview = getTourPreview(src);
      expect(preview).not.toBe(src);
      expect(new URL(preview).origin).toBe("https://mmtravelgeorgia.com");
    }
  });

  it("shows the waterfall photo as the Canyoning category cover", () => {
    const canyoning = adventureCategories.find((c) => c.slug === "canyoning");
    expect(canyoning?.image).toBe(canyoningCategoryCover);
    expect(canyoning?.image).toBe(shkhmeriCanyoningImages[0]);
    expect(canyoning?.image).not.toBe("/images/general/category-rafting.webp");
  });

  it("uses short hyphens only in the new texts", () => {
    const blob = [
      tour!.title, tour!.excerpt, tour!.overview, tour!.itinerary,
      ...tour!.costIncludes, ...tour!.costExcludes,
      ...tour!.groupPriceLines!.en, ...tour!.groupPriceLines!.ka,
      ka.title, ka.excerpt, ka.overview,
    ].join(" ");
    expect(blob).not.toMatch(/[\u2013\u2014]/);
  });
});
