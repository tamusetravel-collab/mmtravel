import { describe, it, expect } from "vitest";
import { calcPrice, guidesFor, getPricingTable } from "@/data/pricing";

describe("trekking pricing", () => {
  it("guide thresholds 6/7 and 12/13", () => {
    expect([guidesFor(6), guidesFor(7), guidesFor(12), guidesFor(13), guidesFor(18)]).toEqual([1, 2, 2, 3, 3]);
  });
  it("1-day tour, 2 people: (500+350+400)/2 + 50 + 50 = 725 GEL x1.15 x0.39 = 325.16 -> $330", () => {
    expect(calcPrice({ days: 1, meals: 1, guesthouseNights: 0, campingNights: 0 }, 2).perPersonUsd).toBe(330);
  });
  it("table starts at 2 participants and ends at 18", () => {
    const rows = getPricingTable("snowshoeing-hike-in-kazbegi")!;
    expect(rows[0].participants).toBe(2);
    expect(rows.at(-1)!.participants).toBe(18);
  });
  it("prices are rounded up to $5", () => {
    for (const r of getPricingTable("trek-to-tobavarchkhili-lake")!) expect(r.perPersonUsd % 5).toBe(0);
  });
});
