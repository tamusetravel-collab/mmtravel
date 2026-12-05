import { describe, expect, it } from "vitest";
import { getTourBySlug } from "@/data/tours";
import { getTourMeta, getToursByCategory, parseTourContent } from "@/data/tourMeta";

const slug = "overland-guria-to-upper-adjara";
const tour = getTourBySlug(slug);
if (!tour) throw new Error("Guria to Upper Adjara tour is missing");

describe("Guria to Upper Adjara supplied conditions", () => {
  it("covers Guria, Adjara and Abastumani's region without unrelated regions", () => {
    expect(getTourMeta(slug).regions).toEqual(["Guria", "Adjara", "Samtskhe-Javakheti"]);
  });
  it("belongs to Overland only", () => {
    expect(getTourMeta(slug).categories).toEqual(["overland-tours"]);
    expect(getToursByCategory("overland-tours").map(t => t.slug)).toContain(slug);
  });
  it("costs 200 GEL for Kutaisi departure", () => {
    expect(tour.price).toBe(200);
    expect(tour.currency).toBe("GEL");
    expect(getTourMeta(slug).startEnd).toBe("Kutaisi - Kutaisi");
  });
  it("has a 30 GEL shelter supplement", () => {
    expect(parseTourContent(tour, "ka").excludes).toContain("თავშესაფარის დამატებითი ღირებულება - +30 ლარი");
    expect(tour.costExcludes).toContain("Tourist shelter supplement - +30 GEL");
  });
  it("does not include personal meals", () => {
    expect(parseTourContent(tour, "ka").excludes).toContain("პირადი კვება");
    expect(tour.costExcludes).toContain("Personal meals");
  });
  it("lasts two days with one night", () => {
    expect(tour.duration).toBe("2 days, 1 night");
    expect(getTourMeta(slug).days).toBe(2);
  });
  it("is easy without a walking distance", () => {
    expect(getTourMeta(slug).difficulty).toBe("easy");
    expect(tour.faqs.some(f => f.a.includes("There is no walking distance"))).toBe(true);
  });
  it("keeps all twelve packing items in both languages", () => {
    expect(parseTourContent(tour, "ka").gear).toHaveLength(12);
    expect(parseTourContent(tour, "en").gear).toHaveLength(12);
  });
});