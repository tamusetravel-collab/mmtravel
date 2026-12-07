/**
 * Trekking tour pricing - single source of base cost inputs (GEL).
 * Change any base rate here and every trekking tour & calculator updates automatically.
 */

export type CurrencyCode = "GEL" | "USD" | "EUR";
export type RoadType = "highway" | "mixed" | "mountain";

export interface BilingualText {
  en: string;
  ka: string;
}

export const PRICING_CONFIG = {
  // 1. Personnel (GEL)
  guideFeePerDay: 350, // GMGA trekking guide per day
  localDayGuideFeePerDay: 300, // 1-day local hikes (Koruldi, Chalaadi)
  guideThresholds: [6, 12, 18] as readonly number[], // 1-6 = 1 guide, 7-12 = 2, 13-18 = 3
  driverFeePerDay: 200, // Driver daily fee per active transport day
  staffExpensesPerNight: 150, // Overnight + meals per staff member (guide / driver)

  // 2. Transport, fuel & wear (GEL)
  vehicleWearPerDay: 100, // Daily wear & tear per vehicle
  fuelPricePerLiter: 4.4, // Georgia 2026 avg blended petrol/diesel (GEL/L)
  fuelLitersPer100Km: {
    highway: 20, // Minibus / Sprinter / sedan highway
    mixed: 22.5, // Mixed highway + mountain roads
    mountain: 25, // 4x4 / Delica mountain tracks
  } as Record<RoadType, number>,
  svanetiLocal4x4PerCar: 400, // Local Mestia 4x4 (Ushguli, Koruldi) up to 6 pax
  chalaadiTransferPerCar: 120, // Short 20-min Mestia <-> Chalaadi bridge transfer up to 6 pax
  svanetiLocal4x4Capacity: 6,
  bakhmaroSnowcatPerPerson: 150, // Chkhakoura <-> Bakhmaro snowcat/snowmobile per person
  tobavarchkhiliUral15: 2500, // Mountain truck / Ural up to 15 guests (2-4 guests use 4x4)
  tobavarchkhiliUralCapacity: 15,
  tobavarchkhili4x4MaxPax: 4,
  tobavarchkhili4x4Km: 60, // Mukhuri <-> Natipuru mountain 4x4 track round-trip

  // 3. Accommodation & meals (GEL per person)
  guesthouseNight: 125, // Midpoint of 100-150 GEL (overnight only)
  guesthouseNightHalfBoard: 150, // Village guesthouse with breakfast + dinner included
  guesthouseNightPeak: 150, // Winter peak (Bakhmaro / Kazbegi)
  campingNight: 70, // Tent + sleeping pad + camp logistics
  mealPrice: 50, // Single meal per person (full day = 3 meals = 150 GEL)

  // 4. Add-ons & gear rental (GEL; gear rental from Georgia 2026 market avg)
  horsePer3PaxPerDay: 600, // 600 GEL per 3 participants
  horseGroupSize: 3,
  gearRental: {
    snowshoesPerDay: 40, // Snowshoes + poles (market 30-50 GEL/day)
    sleepingBagPerDay: 20, // Mountain sleeping bag (market 10-25 GEL/day)
    tentMatPerDay: 40, // Tent + sleeping mat (market 30-60 GEL/day)
  },
  otherPerPersonPerDay: 50, // Contingency / miscellaneous per person per day

  // 5. Margin, exchange rates & rounding
  markup: 0.1, // 10% company margin
  exchangeRates: {
    GEL: 1,
    USD: 2.6, // 1 USD = 2.60 GEL (NBG)
    EUR: 2.8, // 1 EUR = 2.80 GEL (NBG)
  } as Record<CurrencyCode, number>,
  roundUpTo: 5, // Round up to nearest 5 in displayed currency
  maxGroup: 18,
  defaultGroupSizes: [2, 4, 6, 8, 10, 12, 15, 18] as readonly number[],
} as const;

export interface TrekkingVariant {
  id: string;
  label: BilingualText;
  description?: BilingualText;
  /** Extra group-level cost in GEL (or dynamic function of participant count) */
  extraGroupGel?: (n: number) => number;
  /** Extra per-person cost in GEL */
  extraPerPersonGel?: number;
  /** Optional extra km driven */
  extraTransferKm?: number;
  extraTransferDays?: number;
  extraDriverOvernights?: number;
  extraRoadType?: RoadType;
  /** True when this variant itself uses horses (e.g. Koruldi horseback mode) */
  usesHorse?: boolean;
}

export interface TrekkingAddon {
  id: string;
  label: BilingualText;
  description?: BilingualText;
  /** Cost per person in GEL (before margin) */
  perPersonGel?: number;
  /** Group-level cost in GEL as function of participants (before margin) */
  groupGel?: (n: number) => number;
  /** Marks add-ons that represent horse services */
  isHorse?: boolean;
}

export interface TourPricingInput {
  days: number;
  nights: number;
  meals: number; // per participant, whole tour (separate from half-board guesthouses)
  guesthouseNights: number;
  guesthouseHalfBoard?: boolean; // True when village guesthouse rate (150 GEL) includes B+D
  campingNights: number;
  localGuide?: boolean; // 1-day local rate (300 GEL) instead of 350 GEL
  peakGuesthouse?: boolean; // 150 GEL/night (Bakhmaro / Kazbegi winter)
  transportDays?: number; // Active driving days for main vehicle
  driverOvernights?: number; // Driver overnight stays
  km?: number; // Round-trip road distance in km
  roadType?: RoadType;
  all4x4?: boolean; // True when every 6 pax requires a separate 4x4 vehicle
  svaneti4x4Trips?: number; // Count of Mestia local 4x4 trips (400 GEL / 6 pax)
  chalaadiTransferTrips?: number; // Short Mestia <-> Chalaadi bridge transfer (120 GEL / 6 pax)
  bakhmaroSnowcat?: boolean; // 150 GEL/person snowcat/snowmobile transfer
  tobavarchkhiliMountain?: boolean; // 2-4 pax = 4x4 formula; 5-15 = Ural 2500 GEL; 16-18 scaled
  includedHorseDays?: number; // Horse days included in base price (600 GEL / 3 pax / day)
  /** Default horse days when customer toggles "With horse" on tours where horse is optional */
  optionalHorseDays?: number;
  /** Multiplier for short horse rides (e.g. 0.5 for 1-hr ride on Chalaadi) */
  optionalHorseMultiplier?: number;
  snowshoesIncludedDays?: number; // Snowshoes rental days included in base price
  minGroup?: number;
  maxGroup?: number;
  groupSizes?: readonly number[];
  /** Optional tour mode / difficulty / departure selector */
  variantLabel?: BilingualText;
  variants?: TrekkingVariant[];
  /** Optional add-ons (gear rental, meals, etc.) */
  addons?: TrekkingAddon[];
  /** True if customer can toggle "Without guide (Self-Guided)" on this tour */
  allowWithoutGuide?: boolean;
  /** Explicit flag: false on Kelitsadi (no horses on route) */
  allowsHorse?: boolean;
  /** Optional market benchmark note (USD) for reference */
  marketAvgNoteUsd?: { group: string; private2: string };
}

const calcTransferBlockGel = (
  km: number,
  days: number,
  driverOvernights: number,
  roadType: RoadType,
  n: number,
  all4x4 = false,
): number => {
  if (days <= 0 && km <= 0) return 0;
  const c = PRICING_CONFIG;
  const vehicles = all4x4 ? Math.ceil(n / c.svanetiLocal4x4Capacity) : 1;
  const liters = (km / 100) * c.fuelLitersPer100Km[roadType];
  const fuel = liters * c.fuelPricePerLiter;
  const wear = c.vehicleWearPerDay * days;
  const driverFee = c.driverFeePerDay * days;
  const driverExp = c.staffExpensesPerNight * driverOvernights;
  return vehicles * (fuel + wear + driverFee + driverExp);
};

export const horseCostFor = (n: number, days = 1, multiplier = 1) =>
  Math.round(
    Math.ceil(n / PRICING_CONFIG.horseGroupSize) *
      PRICING_CONFIG.horsePer3PaxPerDay *
      days *
      multiplier,
  );

const svanetiTransferVariants: TrekkingVariant[] = [
  {
    id: "mestia",
    label: { en: "Start in Svaneti (Base)", ka: "დაწყება სვანეთში (საბაზისო)" },
    description: { en: "Meet in Mestia / Svaneti", ka: "შეხვედრა მესტიაში / სვანეთში" },
  },
  {
    id: "kutaisi",
    label: { en: "With Transfer from Kutaisi", ka: "ტრანსფერით ქუთაისიდან" },
    description: { en: "+460 km round-trip transfer", ka: "+460 კმ ორივე გზის ტრანსფერი" },
    extraTransferKm: 460,
    extraTransferDays: 2,
    extraDriverOvernights: 1,
    extraRoadType: "mixed",
  },
  {
    id: "tbilisi",
    label: { en: "With Transfer from Tbilisi", ka: "ტრანსფერით თბილისიდან" },
    description: { en: "+920 km round-trip transfer", ka: "+920 კმ ორივე გზის ტრანსფერი" },
    extraTransferKm: 920,
    extraTransferDays: 2,
    extraDriverOvernights: 1,
    extraRoadType: "mixed",
  },
];

export const tourPricingInputs: Record<string, TourPricingInput> = {
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": {
    days: 1,
    nights: 0,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    localGuide: true,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowsHorse: true,
    variantLabel: { en: "Tour format & difficulty", ka: "ტურის ფორმატი და სირთულე" },
    variants: [
      {
        id: "hike",
        label: { en: "Full-Day Hike (Hard)", ka: "ფეხით ლაშქრობა (რთული)" },
        description: { en: "Earn every meter on foot from Mestia", ka: "სრული მარშრუტი ფეხით მესტიიდან" },
      },
      {
        id: "jeep",
        label: { en: "4x4 Jeep-Assisted (Moderate)", ka: "4x4 ჯიპით დახმარება (საშუალო)" },
        description: { en: "Local 4x4 transfer up to the lakes", ka: "ლოკალური 4x4 ასვლა ტბებამდე" },
        extraGroupGel: (n) =>
          Math.ceil(n / PRICING_CONFIG.svanetiLocal4x4Capacity) * PRICING_CONFIG.svanetiLocal4x4PerCar,
      },
      {
        id: "horse",
        label: { en: "Horseback Adventure", ka: "ცხენებით ასვლა" },
        description: { en: "Ride mountain horses with local guide", ka: "ასვლა ცხენებით ადგილობრივ გამყოლთან" },
        extraGroupGel: (n) => horseCostFor(n, 1),
        usesHorse: true,
      },
    ],
    addons: [
      {
        id: "lunch",
        label: { en: "Packed trail lunch", ka: "სალაშქრო ლანჩ-ბოქსი" },
        perPersonGel: PRICING_CONFIG.mealPrice,
      },
    ],
    marketAvgNoteUsd: { group: "$50-$80", private2: "$75-$120" },
  },

  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": {
    days: 1,
    nights: 0,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    localGuide: true,
    chalaadiTransferTrips: 1,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowsHorse: true,
    optionalHorseDays: 1,
    optionalHorseMultiplier: 0.5,
    addons: [
      {
        id: "lunch",
        label: { en: "Packed trail lunch", ka: "სალაშქრო ლანჩ-ბოქსი" },
        perPersonGel: PRICING_CONFIG.mealPrice,
      },
    ],
    marketAvgNoteUsd: { group: "$50-$80", private2: "$65-$110" },
  },

  "kakhisi-lake-trek": {
    days: 2,
    nights: 1,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    // Starts in Borjomi and ends in Chobiskhevi (~50 km local minibus drop-off/pick-up)
    transportDays: 1,
    driverOvernights: 0,
    km: 50,
    roadType: "mixed",
    minGroup: 2,
    maxGroup: 18,
    groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
    allowWithoutGuide: true,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "borjomi",
        label: { en: "From Borjomi (Base)", ka: "ბორჯომიდან (საბაზისო)" },
        description: { en: "Local Borjomi / Chobiskhevi transfers", ka: "ლოკალური ტრანსფერი ბორჯომი / ჭობისხევი" },
      },
      {
        id: "kutaisi",
        label: { en: "From Kutaisi", ka: "ქუთაისიდან" },
        description: { en: "+250 km round-trip minibus transfer", ka: "+250 კმ ორივე გზის ტრანსფერი" },
        extraTransferKm: 250,
        extraTransferDays: 1,
        extraDriverOvernights: 1,
        extraRoadType: "mixed",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "+300 km round-trip highway transfer", ka: "+300 კმ ორივე გზის ტრანსფერი" },
        extraTransferKm: 300,
        extraTransferDays: 1,
        extraDriverOvernights: 1,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "tent-mat",
        label: { en: "Tent + sleeping pad rental (2 days)", ka: "კარავი + პარალონის ქირაობა (2 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.tentMatPerDay * 2,
      },
      {
        id: "sleeping-bag",
        label: { en: "Sleeping bag rental (2 days)", ka: "საძილე ტომრის ქირაობა (2 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.sleepingBagPerDay * 2,
      },
      {
        id: "meals",
        label: { en: "Full trail meals (4 meals)", ka: "სრული კვების პაკეტი (4 კვება)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 4,
      },
    ],
    marketAvgNoteUsd: { group: "$100-$180", private2: "$200-$350" },
  },

  "snowshoeing-bakhmaro-sunset-hill": {
    days: 2,
    nights: 1,
    meals: 0,
    guesthouseNights: 1,
    peakGuesthouse: true,
    campingNights: 0,
    transportDays: 2,
    driverOvernights: 1,
    km: 230,
    roadType: "mixed",
    bakhmaroSnowcat: true,
    snowshoesIncludedDays: 2,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (Base)", ka: "ქუთაისიდან (საბაზისო)" },
        description: { en: "230 km round-trip + snowcat", ka: "230 კმ ორივე გზა + თოვლმავალი" },
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "+60 km extra road transfer", ka: "+60 კმ დამატებითი გზა" },
        extraTransferKm: 60,
        extraTransferDays: 0,
        extraDriverOvernights: 0,
        extraRoadType: "mixed",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "+410 km extra highway transfer", ka: "+410 კმ დამატებითი გზა" },
        extraTransferKm: 410,
        extraTransferDays: 0,
        extraDriverOvernights: 0,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "meals",
        label: { en: "Pre-arranged cottage meals (3 meals)", ka: "წინასწარ ორგანიზებული კვება (3 კვება)" },
        description: { en: "No shops operate in Bakhmaro in winter", ka: "ზამთარში ბახმაროში მაღაზიები არ მუშაობს" },
        perPersonGel: PRICING_CONFIG.mealPrice * 3,
      },
    ],
    marketAvgNoteUsd: { group: "$300-$450", private2: "$500-$700" },
  },

  "snowshoeing-hike-in-kazbegi": {
    days: 2,
    nights: 1,
    meals: 3,
    guesthouseNights: 1,
    peakGuesthouse: true,
    campingNights: 0,
    transportDays: 2,
    driverOvernights: 1,
    km: 330,
    roadType: "mixed",
    snowshoesIncludedDays: 2,
    minGroup: 2,
    maxGroup: 18,
    groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
    allowWithoutGuide: true,
    allowsHorse: false,
    variantLabel: { en: "Route difficulty", ka: "მარშრუტის სირთულე" },
    variants: [
      {
        id: "gergeti",
        label: { en: "Gergeti Trail (Moderate, ~5 km)", ka: "გერგეტის ბილიკი (საშუალო, ~5 კმ)" },
        description: { en: "Classic snowshoe ascent to Gergeti Trinity", ka: "კლასიკური ასვლა გერგეტის სამებამდე" },
      },
      {
        id: "lomisa",
        label: { en: "Lomisa Ridge (Hard, ~10 km +600m)", ka: "ლომისას ქედი (რთული, ~10 კმ +600მ)" },
        description: { en: "Extended backcountry ridge + extra vehicle transfer", ka: "გრძელი ზამთრის მარშრუტი + დამატებითი გადაადგილება" },
        extraTransferKm: 60,
        extraTransferDays: 0,
        extraDriverOvernights: 0,
        extraRoadType: "mountain",
      },
    ],
    marketAvgNoteUsd: { group: "$250-$380", private2: "$450-$600" },
  },

  "trek-to-kelitsadi-lake": {
    days: 3,
    nights: 2,
    meals: 9,
    guesthouseNights: 0,
    campingNights: 2,
    transportDays: 2,
    driverOvernights: 2,
    km: 300,
    roadType: "mountain",
    minGroup: 2,
    maxGroup: 18,
    groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
    allowWithoutGuide: true,
    // IMPORTANT: No horse support on Kelitsadi — participants carry their own backpacks.
    allowsHorse: false,
    addons: [
      {
        id: "sleeping-bag",
        label: { en: "Mountain sleeping bag rental (3 days)", ka: "მთის საძილე ტომრის ქირაობა (3 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.sleepingBagPerDay * 3,
      },
    ],
    marketAvgNoteUsd: { group: "$380-$500", private2: "$850-$1,000" },
  },

  "mestia-to-ushguli-4-day-classical-trek": {
    days: 4,
    nights: 3,
    // Village guesthouses include breakfast + dinner (half-board 150 GEL/night); 4 separate packed lunches
    meals: 4,
    guesthouseNights: 3,
    guesthouseHalfBoard: true,
    campingNights: 0,
    svaneti4x4Trips: 1,
    minGroup: 2,
    maxGroup: 18,
    groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
    allowWithoutGuide: true,
    allowsHorse: true,
    optionalHorseDays: 2,
    variantLabel: { en: "Arrival / transfer option", ka: "მესტიამდე ტრანსფერი" },
    variants: svanetiTransferVariants,
    marketAvgNoteUsd: { group: "$350-$550", private2: "$600-$900" },
  },

  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": {
    days: 5,
    nights: 4,
    meals: 8,
    guesthouseNights: 4,
    campingNights: 0,
    transportDays: 5,
    driverOvernights: 4,
    km: 220,
    roadType: "mountain",
    all4x4: true,
    minGroup: 2,
    maxGroup: 18,
    groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
    allowWithoutGuide: true,
    allowsHorse: true,
    optionalHorseDays: 1,
    variantLabel: { en: "Arrival / transfer option", ka: "სვანეთამდე ტრანსფერი" },
    variants: svanetiTransferVariants,
    marketAvgNoteUsd: { group: "$600-$950", private2: "$950-$1,300" },
  },

  "trek-to-tobavarchkhili-lake": {
    days: 5,
    nights: 4,
    meals: 13,
    guesthouseNights: 1,
    campingNights: 3,
    transportDays: 2,
    driverOvernights: 1,
    km: 280,
    roadType: "mixed",
    tobavarchkhiliMountain: true,
    minGroup: 2,
    maxGroup: 18,
    groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
    allowWithoutGuide: true,
    allowsHorse: true,
    optionalHorseDays: 2,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (Base)", ka: "ქუთაისიდან (საბაზისო)" },
        description: { en: "280 km transfer + mountain 4x4 / Ural", ka: "280 კმ ტრანსფერი + 4x4 / ურალი" },
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "+460 km round-trip highway transfer", ka: "+460 კმ დამატებითი გზა თბილისიდან" },
        extraTransferKm: 460,
        extraTransferDays: 0,
        extraDriverOvernights: 0,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "sleeping-bag",
        label: { en: "Sleeping bag rental (4 nights)", ka: "საძილე ტომრის ქირაობა (4 ღამე)" },
        perPersonGel: PRICING_CONFIG.gearRental.sleepingBagPerDay * 4,
      },
    ],
    marketAvgNoteUsd: { group: "$800-$1,100", private2: "$1,400-$1,900" },
  },

  "10-day-svaneti-trekking-tour": {
    days: 10,
    nights: 9,
    meals: 15,
    guesthouseNights: 9,
    campingNights: 0,
    svaneti4x4Trips: 2,
    includedHorseDays: 1,
    minGroup: 2,
    maxGroup: 18,
    groupSizes: [2, 4, 6, 8, 10, 12, 15, 18],
    allowWithoutGuide: true,
    allowsHorse: true,
    variantLabel: { en: "Arrival / transfer option", ka: "სვანეთამდე ტრანსფერი" },
    variants: svanetiTransferVariants,
    marketAvgNoteUsd: { group: "$1,300-$1,600", private2: "$1,800-$2,500" },
  },
};

export const guidesFor = (n: number): number => {
  const i = PRICING_CONFIG.guideThresholds.findIndex((max) => n <= max);
  return i === -1 ? PRICING_CONFIG.guideThresholds.length : i + 1;
};

export const roundUpCurrency = (amount: number, step = PRICING_CONFIG.roundUpTo): number => {
  const clean = Math.round((amount + Number.EPSILON) * 100) / 100;
  return Math.ceil(clean / step) * step;
};

export const convertFromGel = (gel: number, currency: CurrencyCode): number => {
  const rate = PRICING_CONFIG.exchangeRates[currency];
  return roundUpCurrency(gel / rate);
};

export const convertAmount = (
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  roundStep = PRICING_CONFIG.roundUpTo,
): number => {
  if (from === to) return amount;
  const gel = amount * PRICING_CONFIG.exchangeRates[from];
  return roundUpCurrency(gel / PRICING_CONFIG.exchangeRates[to], roundStep);
};

export interface PriceSelection {
  variantId?: string;
  addonIds?: string[];
  /** Customer checked "Without guide (Self-Guided)" */
  withoutGuide?: boolean;
  /** Customer explicitly toggled horse ON (true) or OFF / "Without horse" (false) */
  withHorse?: boolean;
}

export interface PriceRow {
  participants: number;
  guides: number;
  withoutGuide: boolean;
  withHorse: boolean;
  transportMode?: BilingualText;
  perPersonGel: number;
  totalGel: number;
  perPersonUsd: number;
  totalUsd: number;
  perPersonEur: number;
  totalEur: number;
}

export const getRowAmount = (row: PriceRow, currency: CurrencyCode): { perPerson: number; total: number } => {
  if (currency === "GEL") return { perPerson: row.perPersonGel, total: row.totalGel };
  if (currency === "EUR") return { perPerson: row.perPersonEur, total: row.totalEur };
  return { perPerson: row.perPersonUsd, total: row.totalUsd };
};

export const calcPrice = (input: TourPricingInput, n: number, selection?: PriceSelection): PriceRow => {
  const c = PRICING_CONFIG;

  // Determine active variant first (needed to know if Koruldi is in hike vs jeep/horse mode)
  const activeVariant =
    selection?.variantId && input.variants?.length
      ? input.variants.find((v) => v.id === selection.variantId)
      : input.variants?.[0];

  // Horse state:
  // - If tour has includedHorseDays: default is true unless selection.withHorse === false ("Without horse")
  // - If activeVariant.usesHorse: true unless selection.withHorse === false
  // - If tour has optionalHorseDays: default is false unless selection.withHorse === true
  const defaultHorse = Boolean(input.includedHorseDays || activeVariant?.usesHorse);
  const withHorse = input.allowsHorse ? (selection?.withHorse ?? defaultHorse) : false;

  // Guide state: allowed to drop guide whenever allowWithoutGuide is enabled
  // (on Koruldi on foot with no transport/horse, keep guide required so total never collapses to misc only)
  const hasNonGuideLogistics = Boolean(
    (input.transportDays ?? 0) > 0 ||
      (input.svaneti4x4Trips ?? 0) > 0 ||
      (input.chalaadiTransferTrips ?? 0) > 0 ||
      input.bakhmaroSnowcat ||
      input.tobavarchkhiliMountain ||
      input.guesthouseNights > 0 ||
      input.campingNights > 0 ||
      activeVariant?.extraGroupGel ||
      (activeVariant?.extraTransferKm ?? 0) > 0 ||
      withHorse,
  );
  const withoutGuide = Boolean(input.allowWithoutGuide && selection?.withoutGuide && hasNonGuideLogistics);
  const guides = withoutGuide ? 0 : guidesFor(n);

  const guideRate = input.localGuide ? c.localDayGuideFeePerDay : c.guideFeePerDay;
  const guideFee = guideRate * guides * input.days;
  const guideExp = c.staffExpensesPerNight * guides * input.nights;

  let transportGel = calcTransferBlockGel(
    input.km ?? 0,
    input.transportDays ?? 0,
    input.driverOvernights ?? 0,
    input.roadType ?? "mixed",
    n,
    Boolean(input.all4x4),
  );

  if (input.svaneti4x4Trips) {
    transportGel +=
      input.svaneti4x4Trips * Math.ceil(n / c.svanetiLocal4x4Capacity) * c.svanetiLocal4x4PerCar;
  }

  if (input.chalaadiTransferTrips) {
    transportGel +=
      input.chalaadiTransferTrips * Math.ceil(n / c.svanetiLocal4x4Capacity) * c.chalaadiTransferPerCar;
  }

  let transportMode: BilingualText | undefined;
  if (input.tobavarchkhiliMountain) {
    if (n <= c.tobavarchkhili4x4MaxPax) {
      transportGel += calcTransferBlockGel(c.tobavarchkhili4x4Km, 1, 0, "mountain", n, true);
      transportMode = { en: "High-clearance 4x4", ka: "მაღალი გამავლობის 4x4" };
    } else if (n <= c.tobavarchkhiliUralCapacity) {
      transportGel += c.tobavarchkhiliUral15;
      transportMode = { en: "Ural mountain truck", ka: "სამთო სატვირთო (ურალი)" };
    } else {
      transportGel += Math.round((c.tobavarchkhiliUral15 / c.tobavarchkhiliUralCapacity) * n);
      transportMode = { en: "Ural truck + support 4x4", ka: "ურალი + დამატებითი 4x4" };
    }
  }

  // Horse cost: included or optional
  let horseGel = 0;
  if (withHorse) {
    if (input.includedHorseDays) {
      horseGel = horseCostFor(n, input.includedHorseDays);
    } else if (input.optionalHorseDays) {
      horseGel = horseCostFor(n, input.optionalHorseDays, input.optionalHorseMultiplier ?? 1);
    }
  }

  const ghRate = input.guesthouseHalfBoard
    ? c.guesthouseNightHalfBoard
    : input.peakGuesthouse
      ? c.guesthouseNightPeak
      : c.guesthouseNight;

  let perPersonGelRaw =
    c.mealPrice * input.meals +
    ghRate * input.guesthouseNights +
    c.campingNight * input.campingNights +
    c.otherPerPersonPerDay * input.days;

  if (input.bakhmaroSnowcat) perPersonGelRaw += c.bakhmaroSnowcatPerPerson;
  if (input.snowshoesIncludedDays) {
    perPersonGelRaw += c.gearRental.snowshoesPerDay * input.snowshoesIncludedDays;
  }

  // Apply selected variant (mode / difficulty / departure)
  let extraGroupGel = 0;
  if (activeVariant) {
    if (activeVariant.extraGroupGel && (!activeVariant.usesHorse || withHorse)) {
      extraGroupGel += activeVariant.extraGroupGel(n);
    }
    if (activeVariant.extraPerPersonGel) perPersonGelRaw += activeVariant.extraPerPersonGel;
    if (activeVariant.extraTransferKm || activeVariant.extraTransferDays) {
      extraGroupGel += calcTransferBlockGel(
        activeVariant.extraTransferKm ?? 0,
        activeVariant.extraTransferDays ?? 0,
        activeVariant.extraDriverOvernights ?? 0,
        activeVariant.extraRoadType ?? "mixed",
        n,
        false,
      );
    }
  }

  // Apply selected add-ons
  const selectedAddons = selection?.addonIds ?? [];
  if (selectedAddons.length && input.addons?.length) {
    for (const addonId of selectedAddons) {
      const addon = input.addons.find((a) => a.id === addonId);
      if (!addon) continue;
      if (addon.perPersonGel) perPersonGelRaw += addon.perPersonGel;
      if (addon.groupGel) extraGroupGel += addon.groupGel(n);
    }
  }

  const groupGel = guideFee + guideExp + transportGel + horseGel + extraGroupGel;
  const sellGel = (groupGel / n + perPersonGelRaw) * (1 + c.markup);

  const perPersonGel = convertFromGel(sellGel, "GEL");
  const perPersonUsd = convertFromGel(sellGel, "USD");
  const perPersonEur = convertFromGel(sellGel, "EUR");

  return {
    participants: n,
    guides,
    withoutGuide,
    withHorse,
    transportMode,
    perPersonGel,
    totalGel: perPersonGel * n,
    perPersonUsd,
    totalUsd: perPersonUsd * n,
    perPersonEur,
    totalEur: perPersonEur * n,
  };
};

export const getTourPricingInput = (slug: string): TourPricingInput | null =>
  tourPricingInputs[slug] ?? null;

export const getPricingTable = (slug: string, selection?: PriceSelection): PriceRow[] | null => {
  const input = tourPricingInputs[slug];
  if (!input) return null;
  const sizes = input.groupSizes ?? PRICING_CONFIG.defaultGroupSizes;
  return sizes.map((n) => calcPrice(input, n, selection));
};

export const getTourPriceForPax = (
  slug: string,
  participants: number,
  selection?: PriceSelection,
): PriceRow | null => {
  const input = tourPricingInputs[slug];
  if (!input) return null;
  const min = input.minGroup ?? 2;
  const max = input.maxGroup ?? PRICING_CONFIG.maxGroup;
  const clamped = Math.min(max, Math.max(min, Math.round(participants)));
  return calcPrice(input, clamped, selection);
};

export const getFromPrice = (slug: string, currency: CurrencyCode = "USD"): number | null => {
  const rows = getPricingTable(slug);
  if (!rows) return null;
  return Math.min(...rows.map((r) => getRowAmount(r, currency).perPerson));
};

export const getFromPriceUsd = (slug: string): number | null => getFromPrice(slug, "USD");

export const isHorseItem = (s: string) => /horse|ცხენ/i.test(s);
