import { describe, expect, it } from "vitest";
import { getTourBySlug } from "@/data/tours";
import { getTourMeta, getToursByCategory, parseTourContent } from "@/data/tourMeta";
import { localizeTour } from "@/data/toursKa";
import { localizeTourExtra } from "@/data/toursKaExtra";
import { tourGalleryMap, tourImageMap } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";
import { bakhmaroSnowshoeingImages } from "@/data/bakhmaroSnowshoeingTourImages";
import { resolvePageSEO } from "@/components/Seo";
import { getPricingTable } from "@/data/pricing";

const SLUG = "snowshoeing-bakhmaro-sunset-hill";
const base = { title: "Fallback", description: "Fallback", path: "/", locale: "en_US" as const };

describe("Bakhmaro snowshoeing tour", () => {
  const tour = getTourBySlug(SLUG);
  const ka = localizeTour(tour!, "ka");

  it("is listed only under Trekking", () => {
    expect(tour).toBeDefined();
    expect(getTourMeta(SLUG).categories).toEqual(["trekking"]);
    expect(getToursByCategory("trekking").map((item) => item.slug)).toContain(SLUG);
  });

  it("keeps the supplied titles, duration and difficulty in both languages", () => {
    expect(tour!.title).toBe("Bakhmaro Snowshoeing Tour - Sunset Hill Winter Trek");
    expect(ka.title).toBe("თოვლფეხსაცმელების (თხილმარის) ტური ბახმაროში - მზის ჩასვლის გორა");
    expect(tour!.duration).toBe("2 Days / 1 Night");
    expect(ka.duration).toBe("2 დღე / 1 ღამე");
    expect(tour!.difficulty).toBe("Easy - Moderate (No skiing skills required)");
    expect(ka.difficulty).toBe("მარტივი - საშუალო (სათხილამურო გამოცდილება არ არის საჭირო)");
    expect(parseTourContent(tour!, "en").difficultyLabel).toBe(tour!.difficulty);
    expect(parseTourContent(tour!, "ka").difficultyLabel).toBe(ka.difficulty);
  });

  it("uses the shared trekking pricing calculator with snowcat and departure options", () => {
    expect(tour!.price).toBeGreaterThan(0);
    expect(tour!.currency).toBe("USD");
    expect(tour!.priceLabel).toBeUndefined();
    const rows = getPricingTable(SLUG);
    expect(rows).not.toBeNull();
    expect(rows![0].participants).toBe(2);
    expect(rows!.at(-1)!.participants).toBe(12);
  });

  it("carries the supplied itinerary and inclusion wording", () => {
    const extra = localizeTourExtra(tour!, "ka");
    expect(tour!.itinerary).toContain("Kutaisi - Chkhakoura - Bakhmaro - Sunset Hill Snowshoe Hike");
    expect(tour!.costIncludes).toContain("Snowshoes and trekking poles rental");
    expect(tour!.costExcludes).toContain("Travel insurance");
    expect(extra?.itinerary).toContain("ქუთაისი - ჩხაკოურა - ბახმარო - მზის ჩასვლის გორა");
    expect(extra?.costIncludes).toContain("თოვლფეხსაცმელების (თხილმარების) და ჯოხების ქირაობა");
    expect(extra?.costExcludes).toContain("სამოგზაურო დაზღვევა");
  });

  it("uses only supplied region, winter and route facts without inventing a group limit or format", () => {
    const meta = getTourMeta(SLUG);
    expect(meta.days).toBe(2);
    expect(meta.durationKey).toBe("2-4-days");
    expect(meta.regions).toEqual(["Guria"]);
    expect(meta.seasons).toEqual(["winter"]);
    expect(meta.tourType).toEqual([]);
    expect(meta.groupSize).toBe("");
    expect(meta.startEnd).toBe("Kutaisi - Kutaisi");
  });

  it("uses all four uploaded photos with lightweight previews on the active domain", () => {
    expect(tourImageMap[SLUG]).toBe(bakhmaroSnowshoeingImages[0]);
    expect(tourGalleryMap[SLUG]).toEqual(bakhmaroSnowshoeingImages.slice(1));
    for (const src of bakhmaroSnowshoeingImages) {
      expect(new URL(src).origin).toBe("https://mmtravelgeorgia.com");
      const preview = getTourPreview(src);
      expect(preview).not.toBe(src);
      expect(new URL(preview).origin).toBe("https://mmtravelgeorgia.com");
    }
  });

  it("uses the exact supplied bilingual search metadata", () => {
    expect(resolvePageSEO(base, `/tours/${SLUG}`).title).toBe("Snowshoeing in Bakhmaro, Georgia - 2-Day Sunset Hill Winter Trek | MM Travel");
    expect(resolvePageSEO(base, `/tours/${SLUG}`).description).toBe("Join a 2-day guided snowshoeing tour in Bakhmaro from Kutaisi with GMGA guides. Snowcat transfer from Chkhakoura, wooden cottage stay, and Sunset Hill hike over 4-5m snow.");
    const kaBase = { ...base, locale: "ka_GE" as const };
    expect(resolvePageSEO(kaBase, `/tours/${SLUG}`).title).toBe("თხილმარის ტური ბახმაროში - 2-დღიანი ზამთრის ლაშქრობა | MM Travel Georgia");
    expect(resolvePageSEO(kaBase, `/tours/${SLUG}`).description).toBe("2-დღიანი თოვლფეხსაცმელების (თხილმარის) ტური ბახმაროში GMGA გიდებთან ერთად - თოვლმავლით ასვლა ჩხაკოურადან, მზის ჩასვლის გორა (2148 მ) და ღამისთევა ხის კოტეჯში.");
  });

  it("uses short hyphens only in the new texts", () => {
    const extra = localizeTourExtra(tour!, "ka");
    const blob = [
      tour!.title, tour!.excerpt, tour!.overview, tour!.itinerary,
      ...tour!.costIncludes, ...tour!.costExcludes,
      ka.title, ka.excerpt, ka.overview, extra?.itinerary ?? "",
      ...(extra?.costIncludes ?? []), ...(extra?.costExcludes ?? []),
    ].join(" ");
    expect(blob).not.toMatch(/[\u2013\u2014]/);
  });
});
