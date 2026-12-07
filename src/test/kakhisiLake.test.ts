import { getFromPriceUsd } from "@/data/pricing";
import { describe, expect, it } from "vitest";
import { getTourBySlug } from "@/data/tours";
import { getTourMeta, getToursByCategory, parseTourContent } from "@/data/tourMeta";
import { getTourGallery, getTourImage } from "@/data/images";
import { kakhisiImages, kakhisiPreviewMap } from "@/data/kakhisiTourImages";
import { applyFilters, emptyFilters } from "@/components/TourFilters";

const slug = "kakhisi-lake-trek";
const tour = getTourBySlug(slug);
if (!tour) throw new Error("Kakhisi tour is missing");
const meta = getTourMeta(slug);

describe("Kakhisi supplied tour conditions", () => {
  it("belongs only to trekking", () => {
    expect(meta.categories).toEqual(["trekking"]);
    expect(getToursByCategory("trekking").map(t => t.slug)).toContain(slug);
  });
  it("uses the shared trekking pricing calculator with gear and meal add-ons", () => {
    const fromUsd = getFromPriceUsd("kakhisi-lake-trek");
    expect(fromUsd).not.toBeNull();
    expect(tour.price).toBe(fromUsd);
    expect(tour.currency).toBe("USD");
  });
  it("has a 30 km walking distance", () => {
    expect(parseTourContent(tour, "ka").overview).toContain("გასავლელი მანძილი- 30 კმ");
    expect(parseTourContent(tour, "en").overview).toContain("Walking distance - 30 km");
  });
  it("starts at 900 m", () => {
    expect(parseTourContent(tour, "ka").overview).toContain("საწყისი სიმაღლე - 900 მ");
  });
  it("reaches a highest point of 1930 m", () => {
    expect(parseTourContent(tour, "ka").overview).toContain("უმაღლესი წერტილი - 1930 მ");
  });
  it("places Kakhisi lake at 1752 m", () => {
    expect(parseTourContent(tour, "ka").overview).toContain("1752 მ. სიმაღლეზე");
  });
  it("starts in Borjomi and ends in Chobiskhevi", () => {
    expect(meta.startEnd).toBe("Borjomi - Chobiskhevi");
    expect(tour.tags).toEqual(["Borjomi", "Tori", "Dabadzveli", "Kakhisi Lake", "Chito Lake", "Tsero Lake", "Chobiskhevi"]);
  });
  it("keeps Tsero and Chito visits optional", () => {
    expect(parseTourContent(tour, "ka").overview).toContain("სურვილისამებრ შესაძლებელია ახლომდებარე წეროს და ჩიტოს ტბების მონახულებაც.");
    expect(tour.overview).toContain("Optional visits to nearby Tsero and Chito lakes");
  });
  it("includes minibus transportation and trekking leader only", () => {
    expect(tour.costIncludes).toEqual(["Minibus transportation", "Trekking leader"]);
    expect(parseTourContent(tour, "ka").includes).toEqual(["მიკროავტობუსით ტრანსპორტირება;", "ტრეკინგ გამყოლი"]);
  });
  it("excludes individual meals while participants eat together", () => {
    expect(tour.costExcludes).toEqual(["Meals (individual). Everyone brings sufficient food, but we eat together."]);
    expect(parseTourContent(tour, "ka").excludes).toEqual(["თანხაში არ შედის კვება(ინდივიდუალური). ყველას მოაქვს საკმარისი საკვები, თუმცა მივირთმევთ ყველა ერთად"]);
  });
  it("requires full hiking gear and light packing", () => {
    expect(parseTourContent(tour, "ka").gear).toEqual(["ეკიპირება- სრული სალაშქრო აღჭურვილობა !"]);
    expect(tour.overview).toContain("Keep your bag light, select everything by weight, and do not bring unnecessary items.");
  });
  it("leaves duration unspecified and does not match a one-day filter", () => {
    expect(meta.days).toBeNull();
    expect(meta.durationKey).toBeNull();
    expect(parseTourContent(tour, "ka").duration).toBe("");
    expect(applyFilters([tour], { ...emptyFilters, duration: ["1-day"] })).toEqual([]);
  });
  it("leaves difficulty unspecified", () => {
    expect(meta.difficulty).toBeNull();
    expect(parseTourContent(tour, "en").difficultyLabel).toBe("");
    expect(applyFilters([tour], { ...emptyFilters, difficulty: ["moderate"] })).toEqual([]);
  });
  it("does not invent group limits, season or departure format", () => {
    expect(meta.groupSize).toBe("");
    expect(meta.seasons).toEqual([]);
    expect(meta.tourType).toEqual([]);
  });
  it("uses the supplied album without unrelated gallery photos", () => {
    expect(kakhisiImages).toHaveLength(14);
    expect(getTourImage(slug)).toBe(kakhisiImages[0]);
    expect(getTourGallery(slug)).toEqual(kakhisiImages);
    expect(new Set(kakhisiImages).size).toBe(14);
    for (const image of kakhisiImages) {
      expect(image).toContain("-hq.webp");
      expect(kakhisiPreviewMap[image]).toContain("-preview.webp");
    }
  });
});