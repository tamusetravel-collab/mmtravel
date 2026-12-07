import { describe, it, expect } from "vitest";
import {
  PRICING_CONFIG,
  calcPrice,
  convertAmount,
  getFromPrice,
  getPricingTable,
  getTourPriceForPax,
  getTourPricingInput,
  guidesFor,
  tourPricingInputs,
} from "@/data/pricing";

describe("trekking pricing", () => {
  it("guide thresholds 6/7 and 12/13", () => {
    expect([guidesFor(6), guidesFor(7), guidesFor(12), guidesFor(13), guidesFor(18)]).toEqual([1, 2, 2, 3, 3]);
  });

  it("covers all 10 core trekking tours and excludes canyoning/rafting", () => {
    expect(Object.keys(tourPricingInputs)).toHaveLength(10);
    expect(getPricingTable("canyoning-lekhidari-canyon")).toBeNull();
    expect(getPricingTable("rafting-in-kutaisi-city")).toBeNull();
  });

  it("applies user base rates for a 1-day local hike (Koruldi foot, 2 pax)", () => {
    const row = getTourPriceForPax("koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem", 2)!;
    expect(row.guides).toBe(1);
    expect(row.perPersonGel).toBe(220);
    expect(row.perPersonUsd).toBe(85);
    expect(row.perPersonEur).toBe(80);
  });

  it("supports without-guide (Self-Guided) toggle and reduces price", () => {
    const guided = getTourPriceForPax("mestia-to-ushguli-4-day-classical-trek", 4, { withoutGuide: false })!;
    const selfGuided = getTourPriceForPax("mestia-to-ushguli-4-day-classical-trek", 4, { withoutGuide: true })!;
    expect(guided.guides).toBe(1);
    expect(selfGuided.guides).toBe(0);
    expect(selfGuided.withoutGuide).toBe(true);
    expect(selfGuided.perPersonUsd).toBeLessThan(guided.perPersonUsd);
  });

  it("supports without-horse toggle on 10-Day Svaneti and optional horse toggle on Mestia-Ushguli", () => {
    const svanetiWithHorse = getTourPriceForPax("10-day-svaneti-trekking-tour", 6, { withHorse: true })!;
    const svanetiNoHorse = getTourPriceForPax("10-day-svaneti-trekking-tour", 6, { withHorse: false })!;
    expect(svanetiWithHorse.withHorse).toBe(true);
    expect(svanetiNoHorse.withHorse).toBe(false);
    expect(svanetiNoHorse.perPersonUsd).toBeLessThan(svanetiWithHorse.perPersonUsd);

    const muNoHorse = getTourPriceForPax("mestia-to-ushguli-4-day-classical-trek", 6, { withHorse: false })!;
    const muWithHorse = getTourPriceForPax("mestia-to-ushguli-4-day-classical-trek", 6, { withHorse: true })!;
    expect(muWithHorse.perPersonUsd).toBeGreaterThan(muNoHorse.perPersonUsd);
  });

  it("aligns Mestia-Ushguli, Chalaadi, and Kakhisi with Georgia market averages", () => {
    // Mestia-Ushguli 4d/3n: market group $350-$550, private 2p $600-$900
    expect(getFromPrice("mestia-to-ushguli-4-day-classical-trek", "USD")).toBeLessThanOrEqual(550);
    expect(getTourPriceForPax("mestia-to-ushguli-4-day-classical-trek", 2)!.perPersonUsd).toBeLessThanOrEqual(900);

    // Chalaadi 1d: market group $50-$80, private 2p <= $115
    expect(getFromPrice("chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek", "USD")).toBeLessThanOrEqual(65);
    expect(getTourPriceForPax("chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek", 2)!.perPersonUsd).toBeLessThanOrEqual(115);

    // Kakhisi 2d (Borjomi base): market group $100-$180, private 2p $200-$350
    expect(getFromPrice("kakhisi-lake-trek", "USD")).toBeLessThanOrEqual(120);
    expect(getTourPriceForPax("kakhisi-lake-trek", 2)!.perPersonUsd).toBeLessThanOrEqual(310);
  });

  it("increases Koruldi price when switching from hike to 4x4 jeep or horseback", () => {
    const hike = getTourPriceForPax("koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem", 4, { variantId: "hike" })!;
    const jeep = getTourPriceForPax("koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem", 4, { variantId: "jeep" })!;
    const horse = getTourPriceForPax("koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem", 4, { variantId: "horse", withHorse: true })!;
    expect(jeep.perPersonGel).toBeGreaterThan(hike.perPersonGel);
    expect(horse.perPersonGel).toBeGreaterThan(jeep.perPersonGel);
  });

  it("switches Tobavarchkhili mountain transport from 4x4 (2-4 pax) to Ural (5-15 pax)", () => {
    const small = getTourPriceForPax("trek-to-tobavarchkhili-lake", 4)!;
    const large = getTourPriceForPax("trek-to-tobavarchkhili-lake", 10)!;
    expect(small.transportMode?.en).toBe("High-clearance 4x4");
    expect(large.transportMode?.en).toBe("Ural mountain truck");
    expect(large.perPersonUsd).toBeLessThan(small.perPersonUsd);
  });

  it("has no horse option on Kelitsadi Lake trek", () => {
    const input = getTourPricingInput("trek-to-kelitsadi-lake")!;
    expect(input.allowsHorse).toBe(false);
    const row = getTourPriceForPax("trek-to-kelitsadi-lake", 4, { withHorse: true })!;
    expect(row.withHorse).toBe(false);
  });

  it("supports odd participant counts and rounds all currencies up to 5", () => {
    const row3 = getTourPriceForPax("mestia-to-ushguli-4-day-classical-trek", 3)!;
    expect(row3.participants).toBe(3);
    expect(row3.perPersonGel % PRICING_CONFIG.roundUpTo).toBe(0);
    expect(row3.perPersonUsd % PRICING_CONFIG.roundUpTo).toBe(0);
    expect(row3.perPersonEur % PRICING_CONFIG.roundUpTo).toBe(0);
  });

  it("returns multi-currency from-prices and converts accurately between GEL, USD and EUR", () => {
    const gel = getFromPrice("snowshoeing-bakhmaro-sunset-hill", "GEL")!;
    const usd = getFromPrice("snowshoeing-bakhmaro-sunset-hill", "USD")!;
    const eur = getFromPrice("snowshoeing-bakhmaro-sunset-hill", "EUR")!;
    expect(gel).toBeGreaterThan(usd);
    expect(usd).toBeGreaterThan(eur);
    expect(convertAmount(100, "USD", "GEL")).toBe(260);
  });

  it("calculates km-based fuel and vehicle wear on road transfers", () => {
    const noDrive = calcPrice({ days: 2, nights: 1, meals: 0, guesthouseNights: 0, campingNights: 0 }, 4);
    const withDrive = calcPrice(
      { days: 2, nights: 1, meals: 0, guesthouseNights: 0, campingNights: 0, transportDays: 2, driverOvernights: 1, km: 300, roadType: "mixed" },
      4,
    );
    expect(withDrive.perPersonGel).toBeGreaterThan(noDrive.perPersonGel);
  });
});
