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

describe("trekking & overland pricing", () => {
  it("guide thresholds 6/7 and 12/13", () => {
    expect([guidesFor(6), guidesFor(7), guidesFor(12), guidesFor(13), guidesFor(18)]).toEqual([1, 2, 2, 3, 3]);
  });

  it("covers all 13 trekking + 5 overland + 9 cultural + 3 ski tour + 4 mountaineering + 3 speleology tours, allows booking from 2 guests on every tour, and keeps canyoning/rafting/Racha untouched", () => {
    expect(Object.keys(tourPricingInputs)).toHaveLength(37);
    for (const input of Object.values(tourPricingInputs)) {
      expect(input.minGroup ?? 2).toBe(2);
    }
    expect(getPricingTable("canyoning-lekhidari-canyon")).toBeNull();
    expect(getPricingTable("rafting-in-kutaisi-city")).toBeNull();
    expect(getPricingTable("authentic-racha-village-life-in-ghebi")).toBeNull();

    // Mtirala 2-day trek: cottage vs tent next to cottage, no horses
    const mtiralaInput = getTourPricingInput("mtirala-national-park-2-day-trek")!;
    expect(mtiralaInput.allowsHorse).toBe(false);
    const mtiralaCottage = getTourPriceForPax("mtirala-national-park-2-day-trek", 4, { accommodationId: "cottage" })!;
    const mtiralaTent = getTourPriceForPax("mtirala-national-park-2-day-trek", 4, { accommodationId: "tent" })!;
    expect(mtiralaTent.perPersonGel).toBeLessThan(mtiralaCottage.perPersonGel);

    // Okrotskali 3-day hard trek: distance-scaled Kutaisi < Batumi < Tbilisi
    const okrKutaisi = getTourPriceForPax("okrotskali-lakes-3-day-trek", 4, { variantId: "kutaisi" })!;
    const okrBatumi = getTourPriceForPax("okrotskali-lakes-3-day-trek", 4, { variantId: "batumi" })!;
    const okrTbilisi = getTourPriceForPax("okrotskali-lakes-3-day-trek", 4, { variantId: "tbilisi" })!;
    expect(okrBatumi.perPersonGel).toBeGreaterThan(okrKutaisi.perPersonGel);
    expect(okrTbilisi.perPersonGel).toBeGreaterThan(okrBatumi.perPersonGel);

    // Black Rock Lake 3-day shelter trek: distance-scaled Tbilisi < Kutaisi < Batumi
    const brTbilisi = getTourPriceForPax("black-rock-lake-3-day-trek", 4, { variantId: "tbilisi" })!;
    const brKutaisi = getTourPriceForPax("black-rock-lake-3-day-trek", 4, { variantId: "kutaisi" })!;
    const brBatumi = getTourPriceForPax("black-rock-lake-3-day-trek", 4, { variantId: "batumi" })!;
    expect(brKutaisi.perPersonGel).toBeGreaterThan(brTbilisi.perPersonGel);
    expect(brBatumi.perPersonGel).toBeGreaterThan(brKutaisi.perPersonGel);
  });

  it("applies user base rates for a 1-day local hike (Koruldi foot, 2 pax, 18% retail margin)", () => {
    const row = getTourPriceForPax("koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem", 2)!;
    expect(row.guides).toBe(1);
    expect(row.perPersonGel).toBe(240);
    expect(row.perPersonUsd).toBe(95);
    expect(row.perPersonEur).toBe(85);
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
    expect(getFromPrice("mestia-to-ushguli-4-day-classical-trek", "USD")).toBeLessThanOrEqual(600);
    expect(getTourPriceForPax("mestia-to-ushguli-4-day-classical-trek", 2)!.perPersonUsd).toBeLessThanOrEqual(980);

    expect(getFromPrice("chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek", "USD")).toBeLessThanOrEqual(70);
    expect(getTourPriceForPax("chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek", 2)!.perPersonUsd).toBeLessThanOrEqual(125);

    expect(getFromPrice("kakhisi-lake-trek", "USD")).toBeLessThanOrEqual(130);
    expect(getTourPriceForPax("kakhisi-lake-trek", 2)!.perPersonUsd).toBeLessThanOrEqual(330);
  });

  it("scales Overland Delica 4x4 vehicles at 6 guests and Premium 4x4 SUV at 4 guests", () => {
    expect(getTourPriceForPax("tusheti-4-day-overland-adventure", 6)!.vehicles).toBe(1);
    expect(getTourPriceForPax("tusheti-4-day-overland-adventure", 7)!.vehicles).toBe(2);

    expect(getTourPriceForPax("9-day-georgia-4x4-off-road-tour", 4)!.vehicles).toBe(1);
    expect(getTourPriceForPax("9-day-georgia-4x4-off-road-tour", 5)!.vehicles).toBe(2);
  });

  it("supports Overland driver-only, extra dedicated GMGA guide, and tent vs shelter/cottage upgrades", () => {
    const base = getTourPriceForPax("vashlovani-2-day-4x4-semi-desert-tour", 4)!;
    const driverOnly = getTourPriceForPax("vashlovani-2-day-4x4-semi-desert-tour", 4, { withoutGuide: true })!;
    const extraGuide = getTourPriceForPax("vashlovani-2-day-4x4-semi-desert-tour", 4, { withExtraGuide: true })!;
    const cottage = getTourPriceForPax("vashlovani-2-day-4x4-semi-desert-tour", 4, { accommodationId: "cottage" })!;
    const fromTbilisi = getTourPriceForPax("vashlovani-2-day-4x4-semi-desert-tour", 4, { variantId: "tbilisi" })!;

    expect(driverOnly.perPersonGel).toBeLessThan(base.perPersonGel);
    expect(extraGuide.perPersonGel).toBeGreaterThan(base.perPersonGel);
    expect(cottage.perPersonGel).toBeGreaterThan(base.perPersonGel);
    expect(fromTbilisi.perPersonGel).toBeLessThan(base.perPersonGel);
  });

  it("supports horse add-on and camping downgrade on Tusheti 4-day overland", () => {
    const base = getTourPriceForPax("tusheti-4-day-overland-adventure", 4)!;
    const withHorse = getTourPriceForPax("tusheti-4-day-overland-adventure", 4, { withHorse: true })!;
    const camping = getTourPriceForPax("tusheti-4-day-overland-adventure", 4, { accommodationId: "camping" })!;
    expect(withHorse.perPersonUsd).toBeGreaterThan(base.perPersonUsd);
    expect(camping.perPersonUsd).toBeLessThan(base.perPersonUsd);
  });

  it("keeps all 5 overland tours aligned with Georgia market averages", () => {
    // Tusheti 4-day: 4-6p $450-$650
    expect(getFromPrice("tusheti-4-day-overland-adventure", "USD")).toBeLessThanOrEqual(560);
    // Vashlovani 2-day: from Kutaisi <= $250
    expect(getFromPrice("vashlovani-2-day-4x4-semi-desert-tour", "USD")).toBeLessThanOrEqual(250);
    // 9-day Georgia 4x4 Premium: 4p <= $2,400 (market $2,000-$3,800)
    expect(getFromPrice("9-day-georgia-4x4-off-road-tour", "USD")).toBeLessThanOrEqual(2400);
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

  it("supports Cultural & Wine hotel tiers (3*/4*/5*/no-hotel), without-guide toggle, wine tasting, and auto vehicle sizing", () => {
    const h3 = getTourPriceForPax("tbilisi-kakheti", 4, { accommodationId: "3star" })!;
    const h4 = getTourPriceForPax("tbilisi-kakheti", 4, { accommodationId: "4star" })!;
    const h5 = getTourPriceForPax("tbilisi-kakheti", 4, { accommodationId: "5star" })!;
    const noHotel = getTourPriceForPax("tbilisi-kakheti", 4, { accommodationId: "no-hotel" })!;
    const noGuide = getTourPriceForPax("tbilisi-kakheti", 4, { withoutGuide: true })!;
    const withWine = getTourPriceForPax("tbilisi-kakheti", 4, { addonIds: ["wine-tasting"] })!;

    expect(noHotel.perPersonUsd).toBeLessThan(h3.perPersonUsd);
    expect(h4.perPersonUsd).toBeGreaterThan(h3.perPersonUsd);
    expect(h5.perPersonUsd).toBeGreaterThan(h4.perPersonUsd);
    expect(noGuide.perPersonUsd).toBeLessThan(h3.perPersonUsd);
    expect(withWine.perPersonUsd).toBeGreaterThan(h3.perPersonUsd);

    expect(getTourPriceForPax("10-day-georgia-tour", 4)!.transportMode?.en).toBe("Comfort Sedan / Minivan");
    expect(getTourPriceForPax("10-day-georgia-tour", 10)!.transportMode?.en).toBe("A/C Minibus (Sprinter)");
    expect(getFromPrice("10-day-georgia-tour", "USD")).toBeLessThanOrEqual(900);
  });

  it("keeps all 37 priced tours within or below Georgia market average ceilings at 18% margin", () => {
    for (const [slug, input] of Object.entries(tourPricingInputs)) {
      if (!input.marketAvgNoteUsd?.group) continue;
      const matches = [...input.marketAvgNoteUsd.group.matchAll(/\$([\d,]+)/g)].map((m) =>
        Number(m[1].replace(/,/g, "")),
      );
      const marketHigh = Math.max(...matches);
      const fromUsd = getFromPrice(slug, "USD")!;
      expect(fromUsd, `${slug} ($${fromUsd}) vs market ceiling $${marketHigh}`).toBeLessThanOrEqual(
        marketHigh,
      );
    }
  });

  it("prices Mount Kazbek 5,054 m climb with strict 1:3 alpine guide ratio and Altihut comfort upgrade", () => {
    const g3 = getTourPriceForPax("mount-kazbek-5054m-climb", 3)!;
    const g4 = getTourPriceForPax("mount-kazbek-5054m-climb", 4)!;
    const altihut = getTourPriceForPax("mount-kazbek-5054m-climb", 3, { accommodationId: "altihut-comfort" })!;
    expect(g3.guides).toBe(1);
    expect(g4.guides).toBe(2);
    expect(altihut.perPersonGel).toBeGreaterThan(g3.perPersonGel);
    expect(g3.perPersonEur).toBeGreaterThanOrEqual(1000);
    expect(g3.perPersonEur).toBeLessThanOrEqual(1350);
  });

  it("prices all 3 Mountain Expeditions ski tours with strict 1:4 ski guide ratio and ski/avalanche rental add-ons", () => {
    expect(getTourPriceForPax("one-day-ski-tour-in-gudauri", 4)!.guides).toBe(1);
    expect(getTourPriceForPax("one-day-ski-tour-in-gudauri", 5)!.guides).toBe(2);
    // Ski touring always keeps a certified guide
    expect(getTourPriceForPax("one-day-ski-tour-in-gudauri", 4, { withoutGuide: true })!.withoutGuide).toBe(false);

    const gudauriTbilisi = getTourPriceForPax("one-day-ski-tour-in-gudauri", 4)!;
    const gudauriResort = getTourPriceForPax("one-day-ski-tour-in-gudauri", 4, { variantId: "gudauri" })!;
    const gudauriWithGear = getTourPriceForPax("one-day-ski-tour-in-gudauri", 4, {
      addonIds: ["ski-pass", "ski-set", "avy-kit"],
    })!;
    expect(gudauriResort.perPersonUsd).toBeLessThan(gudauriTbilisi.perPersonUsd);
    expect(gudauriWithGear.perPersonUsd).toBeGreaterThan(gudauriTbilisi.perPersonUsd);

    expect(getFromPrice("7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure", "USD")).toBeLessThanOrEqual(1450);
    expect(getFromPrice("9-day-ski-tour-in-svaneti", "USD")).toBeLessThanOrEqual(1650);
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
