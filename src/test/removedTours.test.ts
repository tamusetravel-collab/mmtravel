import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getTourBySlug } from "@/data/tours";
import { getToursByCategory } from "@/data/tourMeta";

const removedSlug = "annapurna-circuit-trek-with-tilicho-lake";

describe("removed tours", () => {
  it("removes Georgia Only Mountains from the catalogue, categories and sitemap", () => {
    expect(getTourBySlug(removedSlug)).toBeUndefined();
    expect(getToursByCategory("overland-tours").map((tour) => tour.slug)).not.toContain(removedSlug);
    expect(getToursByCategory("cultural-wine-tours").map((tour) => tour.slug)).not.toContain(removedSlug);
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    expect(sitemap).not.toContain(`/tours/${removedSlug}`);
  });
});
