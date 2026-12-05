/** Trekking tour pricing - single source of cost inputs. Change a rate here and every priced tour updates. */
export const PRICING_CONFIG = {
  transportPerDay: 500, // GEL, whole group
  guideFeePerDay: 350, // GEL per guide
  guideThresholds: [6, 12, 18], // max participants for 1, 2, 3 guides
  staffExpensesPerDay: 200, // GEL per guide and per driver (meals + overnight)
  drivers: 1,
  mealPrice: 50, // GEL per person per meal
  guesthouseNight: 150, // GEL per person
  campingNight: 70, // GEL per person
  otherPerPersonPerDay: 50, // GEL
  markup: 0.15,
  gelToUsd: 0.39,
  roundUpTo: 5, // USD
  maxGroup: 18,
  groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
} as const;

export interface TourPricingInput {
  days: number;
  meals: number; // per participant, whole tour
  guesthouseNights: number;
  campingNights: number;
}

export const tourPricingInputs: Record<string, TourPricingInput> = {
  "kakhisi-lake-trek": { days: 1, meals: 1, guesthouseNights: 0, campingNights: 0 },
  "snowshoeing-hike-in-kazbegi": { days: 2, meals: 3, guesthouseNights: 1, campingNights: 0 },
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": { days: 1, meals: 1, guesthouseNights: 0, campingNights: 0 },
  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": { days: 5, meals: 8, guesthouseNights: 4, campingNights: 0 },
  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": { days: 1, meals: 1, guesthouseNights: 0, campingNights: 0 },
  // 9 nights: breakfast + dinner, Mestia (3 nights) breakfast only
  "10-day-svaneti-trekking-tour": { days: 10, meals: 15, guesthouseNights: 9, campingNights: 0 },
  "mestia-to-ushguli-4-day-classical-trek": { days: 4, meals: 12, guesthouseNights: 3, campingNights: 0 },
  "trek-to-kelitsadi-lake": { days: 3, meals: 9, guesthouseNights: 0, campingNights: 3 },
  "trek-to-tobavarchkhili-lake": { days: 5, meals: 15, guesthouseNights: 0, campingNights: 3 },
};

export const guidesFor = (n: number) => {
  const i = PRICING_CONFIG.guideThresholds.findIndex((max) => n <= max);
  return i === -1 ? PRICING_CONFIG.guideThresholds.length : i + 1;
};

export interface PriceRow { participants: number; guides: number; perPersonUsd: number; totalUsd: number; }

export const calcPrice = (input: TourPricingInput, n: number): PriceRow => {
  const c = PRICING_CONFIG;
  const guides = guidesFor(n);
  const group =
    c.transportPerDay * input.days +
    c.guideFeePerDay * guides * input.days +
    c.staffExpensesPerDay * (guides + c.drivers) * input.days;
  const perPerson =
    c.mealPrice * input.meals +
    c.guesthouseNight * input.guesthouseNights +
    c.campingNight * input.campingNights +
    c.otherPerPersonPerDay * input.days;
  const sellGel = (group / n + perPerson) * (1 + c.markup);
  const usd = Math.round(sellGel * c.gelToUsd * 100) / 100;
  const perPersonUsd = Math.ceil(usd / c.roundUpTo) * c.roundUpTo;
  return { participants: n, guides, perPersonUsd, totalUsd: perPersonUsd * n };
};

export const getPricingTable = (slug: string): PriceRow[] | null => {
  const input = tourPricingInputs[slug];
  return input ? PRICING_CONFIG.groupSizes.map((n) => calcPrice(input, n)) : null;
};

export const getFromPriceUsd = (slug: string): number | null => {
  const rows = getPricingTable(slug);
  return rows ? Math.min(...rows.map((r) => r.perPersonUsd)) : null;
};

export const isHorseItem = (s: string) => /horse|ცხენ/i.test(s);
