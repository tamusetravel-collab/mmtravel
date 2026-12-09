/**
 * Shared tour pricing engine - single source of base cost inputs (GEL).
 * Covers Trekking (10), Overland 4x4 (5), Cultural & Wine (9), and Mountain Expeditions / Ski Touring (3).
 * Change any base rate here and every tour & calculator updates automatically.
 */

export type CurrencyCode = "GEL" | "USD" | "EUR";
export type RoadType = "highway" | "mixed" | "mountain";
export type PricingCategory = "trekking" | "overland" | "cultural" | "expedition";

export interface BilingualText {
  en: string;
  ka: string;
}

export const PRICING_CONFIG = {
  // 1. Personnel (GEL)
  guideFeePerDay: 350, // GMGA trekking / mountain guide per day
  localDayGuideFeePerDay: 300, // 1-day local hikes (Koruldi, Chalaadi)
  overlandDriverGuidePerDay: 350, // GMGA-certified overland driver-guide per vehicle per day
  culturalDriverGuidePerDay: 300, // Licensed cultural driver-guide for 2-4 pax (sedan/minivan)
  culturalGuidePerDay: 260, // Licensed English-speaking cultural guide for 5+ pax
  skiGuidePerDay: 550, // IFMGA backcountry ski guide per ski day
  skiGuideMaxPax: 4, // Strict backcountry safety ratio: max 4 skiers per guide
  guideThresholds: [6, 12, 18] as readonly number[], // 1-6 = 1 guide, 7-12 = 2, 13-18 = 3
  driverFeePerDay: 200, // Driver-only daily fee per active transport day
  staffExpensesPerNight: 150, // Overnight + meals per staff member (guide / driver)

  // 2. Transport, fuel & wear (GEL)
  vehicleWearPerDay: 100, // Standard road vehicle daily wear & tear
  overlandWearPerDay: 175, // Off-road 4x4 / Delica wear & tear (midpoint of 150-200 GEL)
  overlandPremiumWearPerDay: 275, // Premium 4x4 SUV wear & tear (midpoint of 250-300 GEL)
  overlandDelicaCapacity: 6, // Max guests per Delica / standard 4x4
  overlandPremiumCapacity: 4, // Max guests per Premium 4x4 SUV (3-4 guests)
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
  vashlovaniParkPerCar: 50, // Vashlovani Protected Areas entry per vehicle

  // 3. Accommodation & meals (GEL per person)
  guesthouseNight: 125, // Midpoint of 100-150 GEL (overnight only)
  guesthouseNightHalfBoard: 150, // Village guesthouse with breakfast + dinner included
  guesthouseNightPeak: 150, // Winter peak (Bakhmaro / Kazbegi)
  boutiqueHotelNight: 220, // Boutique hotel / guesthouse per person (sharing twin/double)
  hotel3StarNight: 95, // 3* hotel w/ breakfast, per person sharing twin/double (~190 GEL/room)
  hotel4StarNight: 155, // 4* hotel w/ breakfast, per person sharing twin/double (~310 GEL/room)
  hotel5StarNight: 290, // 5* / luxury hotel w/ breakfast, per person sharing twin/double (~580 GEL/room)
  singleRoomSupplementPerNight: 90, // Single room supplement per night
  campingNight: 70, // Tent + sleeping pad + camp logistics
  guriaShelterSupplement: 30, // Tourist shelter upgrade over tent (Guria-Adjara)
  vashlovaniCottageSupplement: 50, // Park cottage upgrade over tent (Vashlovani)
  mealPrice: 50, // Single meal per person (full day = 3 meals = 150 GEL)
  wineTastingPerPerson: 45, // Winery Khareba / Kakheti family cellar tasting (35-50 GEL)
  canyonCaveTicketsPerPerson: 130, // Prometheus (40) + Martvili (40) + boats (50)
  grandGeorgiaTicketsPerPerson: 130, // Narikala, Borjomi Park, Rabati, Petra, Prometheus, Martvili
  airportTransferGroup: 100, // Airport pick-up & drop-off transfer per group
  culturalOtherPerPersonPerDay: 20, // Bottled water, parking & light logistics on cultural routes

  // 4. Add-ons & gear rental (GEL; gear rental from Georgia 2026 market avg)
  horsePer3PaxPerDay: 600, // 600 GEL per 3 participants
  horseGroupSize: 3,
  gearRental: {
    snowshoesPerDay: 40, // Snowshoes + poles (market 30-50 GEL/day)
    sleepingBagPerDay: 20, // Mountain sleeping bag (market 10-25 GEL/day)
    tentMatPerDay: 40, // Tent + sleeping mat (market 30-60 GEL/day)
    skiTourSetPerDay: 135, // Ski touring / splitboard set (1 day, market 120-150 GEL/day)
    skiTourSetMultiDay: 120, // Multi-day discounted ski touring set per ski day
    avalancheKitPerDay: 80, // Beacon + shovel + probe (1 day, market 70-150 GEL/day)
    avalancheKitMultiDay: 70, // Multi-day discounted avalanche kit per ski day
    avalancheAirbagPerDay: 70, // Avalanche airbag backpack per day
    skiPassPerDay: 120, // Official MTA 2026 foreign adult 1-day ski pass (Gudauri / Tetnuldi)
  },
  otherPerPersonPerDay: 50, // Contingency / miscellaneous per person per day

  // 5. Margin, exchange rates & rounding
  markup: 0.18, // 18% retail margin (leaves room for 8-10% B2B DMC Net rates)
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
  /** Optional extra km driven (can be negative for closer departure cities on overland) */
  extraTransferKm?: number;
  extraTransferDays?: number;
  extraDriverOvernights?: number;
  extraRoadType?: RoadType;
  /** True when this variant itself uses horses (e.g. Koruldi horseback mode) */
  usesHorse?: boolean;
  /** True when customer meets directly at the ski resort (drops intercity transfer) */
  skipBaseTransfer?: boolean;
}

export interface AccommodationOption {
  id: string;
  label: BilingualText;
  description?: BilingualText;
  /** Total per-person delta in GEL across the whole tour (can be positive or negative) */
  perPersonDeltaGel: number;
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
  category?: PricingCategory; // defaults to "trekking"
  days: number;
  nights: number;
  meals: number; // per participant, whole tour (separate from half-board guesthouses)
  guesthouseNights: number;
  guesthouseHalfBoard?: boolean; // True when village guesthouse rate (150 GEL) includes B+D
  boutiqueNights?: number; // Boutique hotels/guesthouses (220 GEL/pp/night)
  campingNights: number;
  localGuide?: boolean; // 1-day local rate (300 GEL) instead of 350 GEL
  peakGuesthouse?: boolean; // 150 GEL/night (Bakhmaro / Kazbegi winter)
  transportDays?: number; // Active driving days for main vehicle
  driverOvernights?: number; // Driver overnight stays
  km?: number; // Round-trip road distance in km
  roadType?: RoadType;
  all4x4?: boolean; // True when every 6 pax requires a separate 4x4 vehicle (trekking)
  premium4x4?: boolean; // Overland: Premium 4x4 SUV (cap 4, 275 GEL wear/day)
  parkFeePerCar?: number; // Overland: National park entry fee per 4x4 vehicle
  staffOvernights?: number; // Cultural: nights driver/guide sleep outside base city
  local4wdExcursionPerCar?: number; // Cultural: bundled local 4WD excursions (Kazbegi/Martvili/Borjomi/Svaneti)
  airportTransferIncluded?: boolean; // Cultural: airport pick-up/drop-off included in base
  includedTicketsPerPerson?: number; // Cultural: bundled museum/canyon entrance tickets per person
  skiDays?: number; // Ski Tour / Mountain Expeditions: active guide days (for guide billing)
  guideMaxPax?: number; // Expedition guide ratio override (default 4 for ski tour, 3 for 5,000m glacier climbs)
  hutNights?: number; // High-altitude mountain hut nights (e.g., Bethlemi Hut ~80 GEL/pp/night)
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
  /** Optional accommodation choice (e.g., Tent vs Shelter/Cottage/Guesthouse) */
  accommodationOptions?: AccommodationOption[];
  /** Optional add-ons (gear rental, meals, etc.) */
  addons?: TrekkingAddon[];
  /** True if customer can toggle "Without guide" (Self-Guided / Driver-only) */
  allowWithoutGuide?: boolean;
  /** Overland: true if customer can add an extra dedicated GMGA mountain guide */
  allowExtraGuide?: boolean;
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

const culturalHotelOptions = (nights: number): AccommodationOption[] => [
  {
    id: "3star",
    label: { en: "3★ Hotel + Breakfast (Base)", ka: "3★ სასტუმრო + საუზმე (საბაზისო)" },
    description: { en: "Twin/double rooms with daily breakfast", ka: "ორადგილიანი ნომერი საუზმით" },
    perPersonDeltaGel: 0,
  },
  {
    id: "4star",
    label: { en: "4★ Hotel + Breakfast", ka: "4★ სასტუმრო + საუზმე" },
    description: { en: "Upgraded 4-star comfort hotels", ka: "მაღალი კლასის 4★ სასტუმროები" },
    perPersonDeltaGel: (PRICING_CONFIG.hotel4StarNight - PRICING_CONFIG.hotel3StarNight) * nights,
  },
  {
    id: "5star",
    label: { en: "5★ / Luxury Boutique", ka: "5★ / ლუქს სასტუმრო" },
    description: { en: "Premium 5-star & boutique properties", ka: "პრემიუმ 5★ და ბუტიკ სასტუმროები" },
    perPersonDeltaGel: (PRICING_CONFIG.hotel5StarNight - PRICING_CONFIG.hotel3StarNight) * nights,
  },
  {
    id: "no-hotel",
    label: { en: "No Hotel (Tour Only)", ka: "სასტუმროს გარეშე" },
    description: { en: "Transport & guide only (book own hotels)", ka: "მხოლოდ ტრანსპორტი და გიდი" },
    perPersonDeltaGel: -PRICING_CONFIG.hotel3StarNight * nights,
  },
];

const culturalCommonAddons = (
  nights: number,
  opts: { wine?: boolean; tickets?: boolean; airport?: boolean } = {},
): TrekkingAddon[] => {
  const list: TrekkingAddon[] = [];
  if (opts.wine) {
    list.push({
      id: "wine-tasting",
      label: { en: "Winery Khareba / cellar wine tasting", ka: "ღვინის დეგუსტაცია / მარანი" },
      perPersonGel: PRICING_CONFIG.wineTastingPerPerson,
    });
  }
  if (opts.tickets) {
    list.push({
      id: "canyon-tickets",
      label: { en: "Canyon & cave tickets + boat rides", ka: "კანიონის და მღვიმის ბილეთები + ნავი" },
      perPersonGel: PRICING_CONFIG.canyonCaveTicketsPerPerson,
    });
  }
  list.push({
    id: "dinners",
    label: { en: `Georgian dinners / Half-Board (${nights} nights)`, ka: `ვახშმების პაკეტი / ქართული სუფრა (${nights} ღამე)` },
    perPersonGel: PRICING_CONFIG.mealPrice * nights,
  });
  list.push({
    id: "single-room",
    label: { en: `Single room supplement (${nights} nights)`, ka: `ერთადგილიანი ნომრის დამატება (${nights} ღამე)` },
    perPersonGel: PRICING_CONFIG.singleRoomSupplementPerNight * nights,
  });
  if (opts.airport) {
    list.push({
      id: "airport",
      label: { en: "Airport pick-up & drop-off transfer", ka: "აეროპორტის დახვედრა და გაცილება" },
      groupGel: () => PRICING_CONFIG.airportTransferGroup,
    });
  }
  return list;
};

export const tourPricingInputs: Record<string, TourPricingInput> = {
  /* ================================================================== *
   * TREKKING TOURS (13)
   * ================================================================== */

  "black-rock-lake-3-day-trek": {
    category: "trekking",
    days: 3,
    nights: 2,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 2, // 2 nights reserved in official APA wooden tourist shelters (Meteo & Demidovi + park/border logistics)
    transportDays: 2, // Active highway driving Day 1 (drop-off Lagodekhi) & Day 3 (pick-up)
    driverOvernights: 2,
    km: 330, // Tbilisi <-> Lagodekhi Visitor Center round-trip (~165 km each way)
    roadType: "highway",
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowsHorse: true,
    optionalHorseDays: 3,
    variantLabel: { en: "Departure city (priced by distance)", ka: "გასვლის ქალაქი (კილომეტრაჟის მიხედვით)" },
    variants: [
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (Base)", ka: "თბილისიდან (საბაზისო)" },
        description: { en: "330 km round-trip to Lagodekhi (~2.5 hrs each way)", ka: "330 კმ ორივე გზა ლაგოდეხამდე (~2.5 სთ)" },
      },
      {
        id: "kutaisi",
        label: { en: "From Kutaisi", ka: "ქუთაისიდან" },
        description: { en: "770 km round-trip (+440 km highway)", ka: "770 კმ ორივე გზა (+440 კმ ტრასა)" },
        extraTransferKm: 440,
        extraRoadType: "highway",
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "1,050 km round-trip (+720 km highway)", ka: "1,050 კმ ორივე გზა (+720 კმ ტრასა)" },
        extraTransferKm: 720,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "meals",
        label: { en: "Trail meal package (8 meals)", ka: "სალაშქრო კვების პაკეტი (8 კვება)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 8,
      },
      {
        id: "sleeping-bag",
        label: { en: "Mountain sleeping bag rental (3 days, 0C/-5C)", ka: "სამთო საძილე ტომრის ქირაობა (3 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.sleepingBagPerDay * 3,
      },
    ],
    marketAvgNoteUsd: { group: "$260-$390", private2: "$550-$750" },
  },

  "okrotskali-lakes-3-day-trek": {
    category: "trekking",
    days: 3,
    nights: 2,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 2, // 2 nights wild alpine tent camping (tents + pads + stove included)
    transportDays: 2, // Active 4x4 driving Day 1 (in) & Day 3 (out)
    driverOvernights: 2,
    km: 430, // Kutaisi <-> Khaishi <-> Lukhi <-> Ormeleti 4x4 trailhead round-trip (~215 km each way)
    roadType: "mixed",
    all4x4: true, // Rough 25 km mountain track past Lukhi requires high-clearance 4x4 per 6 pax
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: false, // Hard remote Abkhazia-border alpine trek - certified guide mandatory
    allowsHorse: false, // Steep rocky scree terrain - no horses on route
    variantLabel: { en: "Departure city (priced by distance)", ka: "გასვლის ქალაქი (კილომეტრაჟის მიხედვით)" },
    variants: [
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (Base)", ka: "ქუთაისიდან (საბაზისო)" },
        description: { en: "430 km round-trip 4x4 via Khaishi & Lukhi", ka: "430 კმ ორივე გზა 4x4 ხაიშისა და ლუხის გავლით" },
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "490 km round-trip (+60 km highway)", ka: "490 კმ ორივე გზა (+60 კმ ტრასა)" },
        extraTransferKm: 60,
        extraRoadType: "highway",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "890 km round-trip (+460 km highway)", ka: "890 კმ ორივე გზა (+460 კმ ტრასა)" },
        extraTransferKm: 460,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "meals",
        label: { en: "Expedition trail meals (8 meals)", ka: "სალაშქრო კვების პაკეტი (8 კვება)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 8,
      },
      {
        id: "sleeping-bag",
        label: { en: "Mountain sleeping bag rental (3 days, 0C/-5C)", ka: "სამთო საძილე ტომრის ქირაობა (3 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.sleepingBagPerDay * 3,
      },
    ],
    marketAvgNoteUsd: { group: "$300-$450", private2: "$600-$800" },
  },

  "mtirala-national-park-2-day-trek": {
    category: "trekking",
    days: 2,
    nights: 1,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 1, // Base covers Tsivtskaro wooden cottage booking + campfire/park logistics (70 GEL)
    transportDays: 1, // Batumi <-> Chakvistavi drop-off Day 1 & pick-up Day 2
    driverOvernights: 0,
    km: 120,
    roadType: "mixed",
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "batumi",
        label: { en: "From Batumi (Base)", ka: "ბათუმიდან (საბაზისო)" },
        description: { en: "45-min transfer to Chakvistavi & return", ka: "45 წთ ტრანსფერი ჩაქვისთავამდე და უკან" },
      },
      {
        id: "kutaisi",
        label: { en: "From Kutaisi", ka: "ქუთაისიდან" },
        description: { en: "+280 km round-trip highway transfer", ka: "+280 კმ ორივე გზის ტრანსფერი" },
        extraTransferKm: 280,
        extraTransferDays: 1,
        extraDriverOvernights: 1,
        extraRoadType: "highway",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "+740 km round-trip highway transfer", ka: "+740 კმ ორივე გზის ტრანსფერი" },
        extraTransferKm: 740,
        extraTransferDays: 1,
        extraDriverOvernights: 1,
        extraRoadType: "highway",
      },
    ],
    accommodationOptions: [
      {
        id: "cottage",
        label: { en: "Mountain Cottage (Base)", ka: "კოტეჯში ღამისთევა (საბაზისო)" },
        description: { en: "1 night in Tsivtskaro wooden tourist shelter (1,250 m)", ka: "1 ღამე ცივწყაროს ხის კოტეჯში (1,250 მ)" },
        perPersonDeltaGel: 0,
      },
      {
        id: "tent",
        label: { en: "Tent Next to Cottage", ka: "კარავში ღამისთევა კოტეჯთან" },
        description: { en: "Designated tent clearing beside the cottage (-20 GEL)", ka: "საბანაკე მდელო კოტეჯის გვერდით (-20 ₾)" },
        perPersonDeltaGel: -20,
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
        label: { en: "Trail meal package (4 meals)", ka: "კვების პაკეტი (4 კვება)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 4,
      },
    ],
    marketAvgNoteUsd: { group: "$140-$210", private2: "$300-$420" },
  },

  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": {
    category: "trekking",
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
    category: "trekking",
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
    category: "trekking",
    days: 2,
    nights: 1,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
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
    category: "trekking",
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
    category: "trekking",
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
    category: "trekking",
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
    category: "trekking",
    days: 4,
    nights: 3,
    meals: 3,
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
    category: "trekking",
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
    category: "trekking",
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
    category: "trekking",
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

  /* ================================================================== *
   * OVERLAND 4x4 TOURS (5)
   * Base: GMGA Overland Driver-Guide (350 GEL/day) + 4x4 wear (175 / 275 GEL/day) + km fuel.
   * Customer can toggle: Driver-only (200 GEL/day), Extra dedicated GMGA guide (+350 GEL/day),
   * Accommodation (Tent vs Shelter/Cottage/Guesthouse/Boutique), Departure city (km), Meals, Horse.
   * ================================================================== */

  "akhalchala-tsekuri": {
    category: "overland",
    days: 4,
    nights: 3,
    transportDays: 3,
    km: 220,
    roadType: "mountain",
    guesthouseNights: 3,
    guesthouseHalfBoard: true,
    meals: 4, // 4 trail lunches (breakfast + dinner included in village guesthouse)
    campingNights: 0,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowExtraGuide: true,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (Base)", ka: "ქუთაისიდან (საბაზისო)" },
        description: { en: "220 km round-trip 4x4 to Lechkhumi", ka: "220 კმ ორივე გზა 4x4 ლეჩხუმში" },
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "+300 km highway transfer", ka: "+300 კმ დამატებითი გზა" },
        extraTransferKm: 300,
        extraRoadType: "highway",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "+460 km highway transfer", ka: "+460 კმ დამატებითი გზა" },
        extraTransferKm: 460,
        extraRoadType: "highway",
      },
    ],
    accommodationOptions: [
      {
        id: "guesthouse",
        label: { en: "Local Guesthouse (Base)", ka: "საოჯახო სასტუმრო (საბაზისო)" },
        description: { en: "3 nights guesthouse with homemade meals", ka: "3 ღამე ახალჭალის საოჯახო სასტუმროში" },
        perPersonDeltaGel: 0,
      },
      {
        id: "camping",
        label: { en: "Alpine Camping (Tent)", ka: "კარვით ღამისთევა" },
        description: { en: "Tent + sleeping pad instead of guesthouse", ka: "კარავი + პარალონი სასტუმროს ნაცვლად" },
        perPersonDeltaGel: (PRICING_CONFIG.campingNight - PRICING_CONFIG.guesthouseNightHalfBoard) * 3,
      },
    ],
    marketAvgNoteUsd: { group: "$500-$650", private2: "$850-$1,000" },
  },

  "overland-guria-to-upper-adjara": {
    category: "overland",
    days: 2,
    nights: 1,
    transportDays: 2,
    km: 340,
    roadType: "mountain",
    guesthouseNights: 0,
    campingNights: 1,
    meals: 0,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowExtraGuide: true,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (Base)", ka: "ქუთაისიდან (საბაზისო)" },
        description: { en: "340 km mountain 4x4 loop", ka: "340 კმ სამთო 4x4 მარშრუტი" },
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "300 km loop via Upper Adjara", ka: "300 კმ მარშრუტი ზემო აჭარიდან" },
        extraTransferKm: -40,
        extraRoadType: "mountain",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "+440 km round-trip highway", ka: "+440 კმ დამატებითი გზა" },
        extraTransferKm: 440,
        extraRoadType: "highway",
      },
    ],
    accommodationOptions: [
      {
        id: "tent",
        label: { en: "Tent + Sleeping Pad (Base)", ka: "კარავი + პარალონი (საბაზისო)" },
        description: { en: "Included camping gear", ka: "შედის კარავი და პარალონი" },
        perPersonDeltaGel: 0,
      },
      {
        id: "shelter",
        label: { en: "Tourist Shelter", ka: "ტურისტული თავშესაფარი" },
        description: { en: "Upgrade to mountain shelter (+30 GEL)", ka: "ღამისთევა თავშესაფარში (+30 ₾)" },
        perPersonDeltaGel: PRICING_CONFIG.guriaShelterSupplement,
      },
    ],
    addons: [
      {
        id: "meals",
        label: { en: "Full meal package (4 meals)", ka: "კვების პაკეტი (4 კვება)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 4,
      },
      {
        id: "sleeping-bag",
        label: { en: "Sleeping bag rental (2 days)", ka: "საძილე ტომრის ქირაობა (2 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.sleepingBagPerDay * 2,
      },
    ],
    marketAvgNoteUsd: { group: "$170-$260", private2: "$350-$450" },
  },

  "vashlovani-2-day-4x4-semi-desert-tour": {
    category: "overland",
    days: 2,
    nights: 1,
    transportDays: 2,
    km: 840, // Kutaisi - Vashlovani - Kutaisi
    roadType: "mixed",
    parkFeePerCar: PRICING_CONFIG.vashlovaniParkPerCar, // 50 GEL / vehicle
    guesthouseNights: 0,
    campingNights: 1,
    meals: 0,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowExtraGuide: true,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (Base)", ka: "ქუთაისიდან (საბაზისო)" },
        description: { en: "840 km round-trip Delica 4x4", ka: "840 კმ ორივე გზა Delica 4x4" },
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "420 km round-trip (closer start)", ka: "420 კმ ორივე გზა (უფრო ახლო გასვლა)" },
        extraTransferKm: -420,
        extraRoadType: "mixed",
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "+280 km extra highway", ka: "+280 კმ დამატებითი გზა" },
        extraTransferKm: 280,
        extraRoadType: "highway",
      },
    ],
    accommodationOptions: [
      {
        id: "tent",
        label: { en: "Tent + Sleeping Pad (Base)", ka: "კარავი + პარალონი (საბაზისო)" },
        description: { en: "Camping at Mijniskure", ka: "კემპინგი მიჯნისყურეში" },
        perPersonDeltaGel: 0,
      },
      {
        id: "cottage",
        label: { en: "Vashlovani Park Cottage", ka: "ვაშლოვანის კოტეჯი" },
        description: { en: "Upgrade to park bungalow (+50 GEL)", ka: "ღამისთევა კოტეჯში (+50 ₾)" },
        perPersonDeltaGel: PRICING_CONFIG.vashlovaniCottageSupplement,
      },
    ],
    addons: [
      {
        id: "meals",
        label: { en: "Full meal package (4 meals)", ka: "კვების პაკეტი (4 კვება)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 4,
      },
      {
        id: "sleeping-bag",
        label: { en: "Sleeping bag rental (2 days)", ka: "საძილე ტომრის ქირაობა (2 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.sleepingBagPerDay * 2,
      },
    ],
    marketAvgNoteUsd: { group: "$200-$300", private2: "$350-$500" },
  },

  "tusheti-4-day-overland-adventure": {
    category: "overland",
    days: 4,
    nights: 3,
    transportDays: 4,
    km: 480, // Tbilisi - Abano Pass - Omalo - Dartlo - Diklo - Tbilisi
    roadType: "mountain",
    guesthouseNights: 3,
    guesthouseHalfBoard: true, // Breakfast + dinner included in Tusheti guesthouses
    meals: 0, // Lunches excluded in base
    campingNights: 0,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: true,
    allowExtraGuide: true,
    allowsHorse: true,
    optionalHorseDays: 1,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (Base)", ka: "თბილისიდან (საბაზისო)" },
        description: { en: "480 km via Abano Pass", ka: "480 კმ აბანოს უღელტეხილით" },
      },
      {
        id: "kutaisi",
        label: { en: "From Kutaisi", ka: "ქუთაისიდან" },
        description: { en: "+460 km highway transfer", ka: "+460 კმ დამატებითი გზა" },
        extraTransferKm: 460,
        extraRoadType: "highway",
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "+740 km highway transfer", ka: "+740 კმ დამატებითი გზა" },
        extraTransferKm: 740,
        extraRoadType: "highway",
      },
    ],
    accommodationOptions: [
      {
        id: "guesthouse",
        label: { en: "Traditional Guesthouse (Base)", ka: "საოჯახო სასტუმრო (საბაზისო)" },
        description: { en: "3 nights with Tushetian breakfast & dinner", ka: "3 ღამე თუშური საუზმით და ვახშმით" },
        perPersonDeltaGel: 0,
      },
      {
        id: "camping",
        label: { en: "Camping (Tent + Pad)", ka: "კარვით ღამისთევა" },
        description: { en: "Wild camping instead of guesthouses", ka: "კარავი + პარალონი სასტუმროს ნაცვლად" },
        perPersonDeltaGel: (PRICING_CONFIG.campingNight - PRICING_CONFIG.guesthouseNightHalfBoard) * 3,
      },
    ],
    addons: [
      {
        id: "lunches",
        label: { en: "Daily lunches (4 days)", ka: "სადილების პაკეტი (4 დღე)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 4,
      },
    ],
    marketAvgNoteUsd: { group: "$450-$650", private2: "$850-$1,050" },
  },

  "9-day-georgia-4x4-off-road-tour": {
    category: "overland",
    days: 9,
    nights: 8,
    transportDays: 9,
    km: 1100, // Tbilisi - Tusheti - Kakheti - Kazbegi - Juta - Tbilisi
    roadType: "mountain",
    premium4x4: true, // Max 4 guests per Premium 4x4 SUV, 275 GEL wear/day
    guesthouseNights: 0,
    boutiqueNights: 8, // 8 nights boutique hotels & guesthouses
    meals: 16, // Full board lunches + dinners (breakfast at hotels)
    campingNights: 0,
    minGroup: 2,
    maxGroup: 8,
    groupSizes: [2, 3, 4, 6, 8],
    allowWithoutGuide: true,
    allowExtraGuide: true,
    allowsHorse: true,
    optionalHorseDays: 1,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (Base)", ka: "თბილისიდან (საბაზისო)" },
        description: { en: "1,100 km mountain & highway expedition", ka: "1,100 კმ სამთო და მაგისტრალური მარშრუტი" },
      },
      {
        id: "kutaisi",
        label: { en: "From Kutaisi", ka: "ქუთაისიდან" },
        description: { en: "+440 km highway transfer", ka: "+440 კმ დამატებითი გზა" },
        extraTransferKm: 440,
        extraRoadType: "highway",
      },
      {
        id: "batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "+720 km highway transfer", ka: "+720 კმ დამატებითი გზა" },
        extraTransferKm: 720,
        extraRoadType: "highway",
      },
    ],
    accommodationOptions: [
      {
        id: "boutique",
        label: { en: "Boutique Hotels & Guesthouses (Base)", ka: "ბუტიკ სასტუმროები (საბაზისო)" },
        description: { en: "8 nights private rooms with amenities", ka: "8 ღამე კომფორტულ ბუტიკ სასტუმროებში" },
        perPersonDeltaGel: 0,
      },
      {
        id: "standard",
        label: { en: "Standard Family Guesthouses", ka: "სტანდარტული საოჯახო სასტუმრო" },
        description: { en: "Cozy local guesthouses (budget option)", ka: "უფრო ბიუჯეტური საოჯახო სასტუმროები" },
        perPersonDeltaGel: (PRICING_CONFIG.guesthouseNight - PRICING_CONFIG.boutiqueHotelNight) * 8,
      },
    ],
    marketAvgNoteUsd: { group: "$2,000-$3,000", private2: "$2,500-$3,800" },
  },

  /* ================================================================== *
   * CULTURAL & WINE TOURS (9 - Authentic Racha Ghebi kept untouched)
   * Auto vehicle & staff scaling:
   * - 2-4 pax: Comfort Sedan / Minivan + Licensed Driver-Guide (300 GEL/day)
   * - 5-6 pax: A/C Minivan + Driver (200) & Dedicated Cultural Guide (260)
   * - 7-15 pax: A/C Minibus (Sprinter) + Driver & Dedicated Cultural Guide
   * - 16-20 pax: A/C Tour Coach + Driver & Dedicated Cultural Guide
   * ================================================================== */

  "kutaisi-martvili-batumi": {
    category: "cultural",
    days: 3,
    nights: 2,
    staffOvernights: 0, // Kutaisi-based nights
    km: 420,
    local4wdExcursionPerCar: 200, // Martvili 4WD
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(2),
    addons: culturalCommonAddons(2, { tickets: true, wine: true, airport: true }),
    marketAvgNoteUsd: { group: "$220-$320", private2: "$380-$500" },
  },

  "tbilisi-kakheti": {
    category: "cultural",
    days: 4,
    nights: 3,
    staffOvernights: 0, // Tbilisi-based nights
    km: 380,
    airportTransferIncluded: true,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(3),
    addons: culturalCommonAddons(3, { wine: true }),
    marketAvgNoteUsd: { group: "$280-$420", private2: "$500-$650" },
  },

  "tbilisi-kazbegi": {
    category: "cultural",
    days: 5,
    nights: 4,
    staffOvernights: 2, // 2 nights in Stepantsminda
    km: 420,
    local4wdExcursionPerCar: 250, // Kazbegi Gergeti / Gveleti / Dariali 4WD
    airportTransferIncluded: true,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(4),
    addons: culturalCommonAddons(4, { wine: true }),
    marketAvgNoteUsd: { group: "$400-$600", private2: "$700-$900" },
  },

  "batumi-svaneti": {
    category: "cultural",
    days: 5,
    nights: 4,
    staffOvernights: 3, // 3 nights in Mestia
    km: 560,
    local4wdExcursionPerCar: PRICING_CONFIG.svanetiLocal4x4PerCar, // 400 GEL Mestia/Ushguli 4WD
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(4),
    addons: culturalCommonAddons(4, { wine: true, airport: true }),
    marketAvgNoteUsd: { group: "$420-$620", private2: "$750-$950" },
  },

  "kutaisi-bakuriani-batumi": {
    category: "cultural",
    days: 7,
    nights: 6,
    staffOvernights: 4,
    km: 780,
    local4wdExcursionPerCar: 200, // Borjomi 4WD
    airportTransferIncluded: true,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(6),
    addons: culturalCommonAddons(6, { wine: true, tickets: true }),
    marketAvgNoteUsd: { group: "$550-$780", private2: "$950-$1,300" },
  },

  "tbilisi-kazbegi-borjomi-bakuriani": {
    category: "cultural",
    days: 7,
    nights: 6,
    staffOvernights: 4,
    km: 820,
    local4wdExcursionPerCar: 200, // Gergeti 4WD
    airportTransferIncluded: true,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(6),
    addons: culturalCommonAddons(6, { wine: true }),
    marketAvgNoteUsd: { group: "$550-$780", private2: "$950-$1,300" },
  },

  "batumi-mestia": {
    category: "cultural",
    days: 7,
    nights: 6,
    staffOvernights: 3, // 3 nights in Mestia (3 in Batumi)
    km: 640,
    local4wdExcursionPerCar: PRICING_CONFIG.svanetiLocal4x4PerCar, // 400 GEL Mestia/Ushguli 4WD
    airportTransferIncluded: true,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(6),
    addons: culturalCommonAddons(6, { wine: true }),
    marketAvgNoteUsd: { group: "$550-$780", private2: "$950-$1,300" },
  },

  "batumi-borjomi-bakuriani": {
    category: "cultural",
    days: 7,
    nights: 6,
    staffOvernights: 4,
    km: 820,
    local4wdExcursionPerCar: 400, // Martvili + Borjomi 4WD
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 10,
    groupSizes: [2, 4, 6, 8, 10],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(6),
    addons: culturalCommonAddons(6, { tickets: true, wine: true, airport: true }),
    marketAvgNoteUsd: { group: "$550-$780", private2: "$950-$1,300" },
  },

  "10-day-georgia-tour": {
    category: "cultural",
    days: 10,
    nights: 9,
    staffOvernights: 6,
    km: 1350,
    local4wdExcursionPerCar: 400, // Kazbegi Gergeti + Borjomi 4WD
    airportTransferIncluded: true,
    includedTicketsPerPerson: PRICING_CONFIG.grandGeorgiaTicketsPerPerson,
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 15,
    groupSizes: [2, 4, 6, 10, 15],
    allowWithoutGuide: true,
    allowsHorse: false,
    accommodationOptions: culturalHotelOptions(9),
    addons: culturalCommonAddons(9, { wine: true }),
    marketAvgNoteUsd: { group: "$750-$1,150", private2: "$1,350-$1,850" },
  },

  /* ================================================================== *
   * MOUNTAIN EXPEDITIONS - HIGH-ALTITUDE CLIMBING (1)
   * Strict IFMGA alpine climbing safety ratio: max 3 climbers per guide (1:3)
   * ================================================================== */

  "mount-kazbek-5054m-climb": {
    category: "expedition",
    days: 7,
    nights: 6,
    skiDays: 7, // 7 active alpine guide days (briefing, approach, glacier training, summit, reserve, descent)
    guideMaxPax: 3, // Strict IFMGA 1:3 glacier & summit rope safety ratio
    meals: 0,
    guesthouseNights: 2, // 2 nights Stepantsminda guesthouse (Days 1 & 6, half-board)
    guesthouseHalfBoard: true,
    hutNights: 4, // 4 nights Bethlemi Hut / Meteo Station (3,653 m) base
    campingNights: 0,
    transportDays: 2, // Tbilisi <-> Stepantsminda round-trip + local Gergeti Trinity 4x4 shuttle
    driverOvernights: 0,
    km: 320,
    roadType: "mixed",
    minGroup: 2,
    maxGroup: 9,
    groupSizes: [2, 3, 4, 6, 9],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Starting point", ka: "დაწყების წერტილი" },
    variants: [
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (Base)", ka: "თბილისიდან (საბაზისო)" },
        description: { en: "320 km round-trip transfer + Gergeti 4x4", ka: "320 კმ ორივე გზა + გერგეტის 4x4" },
      },
      {
        id: "stepantsminda",
        label: { en: "Meet in Stepantsminda", ka: "შეხვედრა სტეფანწმინდაში" },
        description: { en: "Join directly in Kazbegi (no Tbilisi transfer)", ka: "შეხვედრა ყაზბეგში (თბილისის ტრანსფერის გარეშე)" },
        skipBaseTransfer: true,
      },
    ],
    accommodationOptions: [
      {
        id: "classic-bethlemi",
        label: { en: "Classic Bethlemi Hut (3,653 m)", ka: "კლასიკური ბეთლემის ქოხი (3,653 მ)" },
        description: { en: "4 nights historic Meteo Station bunk rooms", ka: "4 ღამე მეტეოსადგურში (საბაზისო)" },
        perPersonDeltaGel: 0,
      },
      {
        id: "altihut-comfort",
        label: { en: "Altihut (3,014 m) + Bethlemi Hut", ka: "ალტიჰათი (3,014 მ) + ბეთლემის ქოხი" },
        description: { en: "Modern alpine lodge comfort & gradual acclimatization", ka: "თანამედროვე ალპური კომფორტი და ეტაპობრივი აკლიმატიზაცია ალტიჰათში" },
        perPersonDeltaGel: 420,
      },
    ],
    addons: [
      {
        id: "horse-luggage",
        label: { en: "Horse luggage transport (up to 15 kg)", ka: "ბარგის გადატანა ცხენით (15 კგ-მდე)" },
        description: { en: "Carry main duffle up to Altihut / Bethlemi Hut", ka: "ძირითადი ბარგის ატანა ალტიჰათამდე / მეტეომდე" },
        perPersonGel: 220,
      },
      {
        id: "climbing-gear",
        label: { en: "Technical climbing kit (crampons, ice axe, harness, helmet)", ka: "ტექნიკური ეკიპირება (წრიაპები, წერაყინი, ქამარი, ჩაფხუტი)" },
        perPersonGel: 350,
      },
      {
        id: "mountain-boots",
        label: { en: "Mountaineering boots rental (B2/B3)", ka: "სამთო ალპინისტური ფეხსაცმლის ქირაობა (B2/B3)" },
        perPersonGel: 240,
      },
      {
        id: "mountain-meals",
        label: { en: "High-altitude mountain meals (Days 2-6)", ka: "კვების პაკეტი მთაში (დღეები 2-6)" },
        perPersonGel: 550,
      },
    ],
    marketAvgNoteUsd: { group: "$1,150-$1,450", private2: "$1,500-$1,900" },
  },

  "mount-tetnuldi-4858m-climb": {
    category: "expedition",
    days: 6,
    nights: 5,
    skiDays: 6, // 6 active IFMGA alpine guide days
    guideMaxPax: 3, // Strict IFMGA 1:3 glacier & summit rope safety ratio
    meals: 0,
    guesthouseNights: 2, // 2 nights Mestia guesthouse (Days 1 & 5, half-board)
    guesthouseHalfBoard: true,
    campingNights: 3, // 3 nights high-altitude tents (Camp 1 & High Camp 3,800 m)
    transportDays: 2, // Local Mestia <-> Tetnuldi upper 4x4 trailhead (2 trips)
    driverOvernights: 0,
    km: 60,
    roadType: "mountain",
    minGroup: 2,
    maxGroup: 6,
    groupSizes: [2, 3, 4, 6],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Starting point", ka: "დაწყების წერტილი" },
    variants: [
      {
        id: "mestia",
        label: { en: "Meet in Mestia (Base)", ka: "შეხვედრა მესტიაში (საბაზისო)" },
        description: { en: "Includes local Tetnuldi 4x4 transfers", ka: "შედის ადგილობრივი 4x4 თეთნულდამდე" },
      },
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (+460 km)", ka: "ქუთაისიდან (+460 კმ)" },
        description: { en: "Round-trip private transfer Kutaisi - Mestia", ka: "ორმხრივი ტრანსფერი ქუთაისი - მესტია" },
        extraTransferKm: 460,
        extraTransferDays: 2,
        extraRoadType: "mixed",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (+920 km)", ka: "თბილისიდან (+920 კმ)" },
        description: { en: "Round-trip private transfer Tbilisi - Mestia", ka: "ორმხრივი ტრანსფერი თბილისი - მესტია" },
        extraTransferKm: 920,
        extraTransferDays: 2,
        extraRoadType: "mixed",
      },
    ],
    addons: [
      {
        id: "climbing-gear",
        label: { en: "Technical climbing kit (crampons, ice axe, harness, helmet)", ka: "ტექნიკური ეკიპირება (წრიაპები, წერაყინი, ქამარი, ჩაფხუტი)" },
        perPersonGel: 320,
      },
      {
        id: "mountain-boots",
        label: { en: "Mountaineering boots rental (B2/B3)", ka: "სამთო ბათინკების ქირაობა (B2/B3)" },
        perPersonGel: 220,
      },
      {
        id: "mountain-meals",
        label: { en: "High-altitude mountain meals (Days 2-5)", ka: "კვების პაკეტი მთაში (დღეები 2-5)" },
        perPersonGel: 420,
      },
    ],
    marketAvgNoteUsd: { group: "$950-$1,250", private2: "$1,350-$1,700" },
  },

  "mount-laila-4008m-climb": {
    category: "expedition",
    days: 4,
    nights: 3,
    skiDays: 4, // 4 active IFMGA alpine guide days
    guideMaxPax: 3, // Strict IFMGA 1:3 glacier safety ratio
    meals: 0,
    guesthouseNights: 0,
    campingNights: 3, // 3 nights alpine tent camp (Chizdi Pass & Laila Base Camp)
    transportDays: 2, // Local 4x4 Mestia <-> Tskhumari drop-off & pick-up
    driverOvernights: 0,
    km: 70,
    roadType: "mountain",
    minGroup: 2,
    maxGroup: 6,
    groupSizes: [2, 3, 4, 6],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Starting point", ka: "დაწყების წერტილი" },
    variants: [
      {
        id: "mestia",
        label: { en: "Meet in Mestia (Base)", ka: "შეხვედრა მესტიაში (საბაზისო)" },
        description: { en: "Includes local 4x4 to Tskhumari trailhead", ka: "შედის ადგილობრივი 4x4 ცხუმარამდე" },
      },
      {
        id: "kutaisi",
        label: { en: "From Kutaisi (+460 km)", ka: "ქუთაისიდან (+460 კმ)" },
        description: { en: "Round-trip private transfer Kutaisi - Mestia", ka: "ორმხრივი ტრანსფერი ქუთაისი - მესტია" },
        extraTransferKm: 460,
        extraTransferDays: 2,
        extraRoadType: "mixed",
      },
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (+920 km)", ka: "თბილისიდან (+920 კმ)" },
        description: { en: "Round-trip private transfer Tbilisi - Mestia", ka: "ორმხრივი ტრანსფერი თბილისი - მესტია" },
        extraTransferKm: 920,
        extraTransferDays: 2,
        extraRoadType: "mixed",
      },
    ],
    addons: [
      {
        id: "horse-luggage",
        label: { en: "Horse luggage support to Chizdi Pass (up to 15 kg)", ka: "ბარგის ცხენით ატანა ჩიზდის უღელტეხილამდე (15 კგ-მდე)" },
        perPersonGel: 180,
      },
      {
        id: "climbing-gear",
        label: { en: "Technical climbing kit (crampons, ice axe, harness, helmet)", ka: "ტექნიკური ეკიპირება (წრიაპები, წერაყინი, ქამარი, ჩაფხუტი)" },
        perPersonGel: 240,
      },
      {
        id: "mountain-meals",
        label: { en: "Expedition camp meals (Days 1-4)", ka: "სალაშქრო კვების პაკეტი (დღეები 1-4)" },
        perPersonGel: 320,
      },
    ],
    marketAvgNoteUsd: { group: "$580-$780", private2: "$820-$1,080" },
  },

  "chaukhi-massif-juta-climbing": {
    category: "expedition",
    days: 3,
    nights: 2,
    skiDays: 3, // 3 active IFMGA alpine guide days
    guideMaxPax: 3, // Strict IFMGA 1:3 alpine rock ratio
    meals: 0,
    guesthouseNights: 0,
    campingNights: 2, // 2 nights Chaukhi alpine lake base camp (2,600 m)
    transportDays: 2, // Tbilisi <-> Juta round-trip 4x4 transfer
    driverOvernights: 0,
    km: 370,
    roadType: "mixed",
    minGroup: 2,
    maxGroup: 6,
    groupSizes: [2, 3, 4, 6],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Starting point", ka: "დაწყების წერტილი" },
    variants: [
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (Base)", ka: "თბილისიდან (საბაზისო)" },
        description: { en: "370 km round-trip 4x4 transfer to Juta", ka: "370 კმ ორმხრივი 4x4 ტრანსფერი ჯუთამდე" },
      },
      {
        id: "juta",
        label: { en: "Meet in Juta / Kazbegi", ka: "შეხვედრა ჯუთაში / ყაზბეგში" },
        description: { en: "Join directly in Juta (no Tbilisi transfer)", ka: "შეხვედრა ჯუთაში (თბილისის ტრანსფერის გარეშე)" },
        skipBaseTransfer: true,
      },
    ],
    accommodationOptions: [
      {
        id: "alpine-camp",
        label: { en: "Chaukhi Lake Tent Camp (2,600 m)", ka: "ჭაუხის ტბის ბანაკი კარვებში (2,600 მ)" },
        description: { en: "2 nights expedition tents beneath the spires", ka: "2 ღამე კარვებში კლდეების ძირში" },
        perPersonDeltaGel: 0,
      },
      {
        id: "juta-hut",
        label: { en: "Fifth Season / Zeta Mountain Hut", ka: "მეხუთე სეზონი / ზეტა ქემფის კოტეჯი" },
        description: { en: "Warm mountain hut bunk & lodge comfort", ka: "კომფორტული ალპური ქოხი ჯუთაში" },
        perPersonDeltaGel: 280,
      },
    ],
    addons: [
      {
        id: "climbing-gear",
        label: { en: "Alpine rock kit (helmet, harness, belay gear & carabiners)", ka: "კლდის ეკიპირება (ჩაფხუტი, ქამარი, სადაზღვევო სისტემა)" },
        perPersonGel: 160,
      },
      {
        id: "mountain-meals",
        label: { en: "Expedition meals (Days 1-3)", ka: "კვების პაკეტი (დღეები 1-3)" },
        perPersonGel: 240,
      },
    ],
    marketAvgNoteUsd: { group: "$480-$680", private2: "$690-$920" },
  },

  /* ================================================================== *
   * SKI TOUR / BACKCOUNTRY SKIING (3)
   * IFMGA ski guide (550 GEL/ski day, max 1:4 safety ratio), winter 4x4,
   * optional ski touring set, avalanche safety kit, ski pass & intercity transfers.
   * ================================================================== */

  "one-day-ski-tour-in-gudauri": {
    category: "expedition",
    days: 1,
    skiDays: 1,
    nights: 0,
    transportDays: 1,
    driverOvernights: 0,
    km: 230, // Tbilisi - Gudauri - Tbilisi (230 km actual road distance)
    roadType: "highway",
    meals: 0,
    guesthouseNights: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 8,
    groupSizes: [2, 3, 4, 6, 8],
    allowWithoutGuide: false, // Backcountry avalanche terrain always requires certified ski guide
    allowsHorse: false,
    variantLabel: { en: "Transfer option", ka: "ტრანსფერის არჩევა" },
    variants: [
      {
        id: "tbilisi",
        label: { en: "From Tbilisi (Base)", ka: "თბილისიდან (საბაზისო)" },
        description: { en: "Private 250 km winter 4x4 round-trip", ka: "250 კმ ორივე გზის ზამთრის 4x4 ტრანსფერი" },
      },
      {
        id: "gudauri",
        label: { en: "Meet in Gudauri", ka: "შეხვედრა გუდაურში" },
        description: { en: "Certified ski guide only (no Tbilisi transfer)", ka: "მხოლოდ სქი-გიდი (თბილისის ტრანსფერის გარეშე)" },
        skipBaseTransfer: true,
      },
    ],
    addons: [
      {
        id: "ski-pass",
        label: { en: "Gudauri 1-day ski pass", ka: "გუდაურის 1-დღიანი სქი-პასი" },
        perPersonGel: PRICING_CONFIG.gearRental.skiPassPerDay,
      },
      {
        id: "ski-set",
        label: { en: "Ski touring / splitboard set rental (1 day)", ka: "სქი-ტურის / სპლიტბორდის ქირაობა (1 დღე)" },
        description: { en: "Skis/splitboard, touring boots, skins & poles", ka: "თხილამურები/სპლიტბორდი, ფეხსაცმელი, ქამუსები" },
        perPersonGel: PRICING_CONFIG.gearRental.skiTourSetPerDay,
      },
      {
        id: "avy-kit",
        label: { en: "Avalanche safety kit (beacon, shovel, probe)", ka: "ზვავსაწინააღმდეგო კომპლექტი (ბიპერი, ნიჩაბი, ზონდი)" },
        perPersonGel: PRICING_CONFIG.gearRental.avalancheKitPerDay,
      },
      {
        id: "avy-airbag",
        label: { en: "Avalanche airbag backpack", ka: "ზვავსაწინააღმდეგო აირბეგ-ზურგჩანთა" },
        perPersonGel: PRICING_CONFIG.gearRental.avalancheAirbagPerDay,
      },
    ],
    marketAvgNoteUsd: { group: "$80-$150", private2: "$140-$280" },
  },

  "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure": {
    category: "expedition",
    days: 8,
    skiDays: 6,
    nights: 7,
    transportDays: 6,
    driverOvernights: 6,
    km: 300, // Local Svaneti winter 4x4 shuttle (Mestia, Tetnuldi, Ushguli, Tskhumari)
    roadType: "mountain",
    guesthouseNights: 7,
    guesthouseHalfBoard: true, // Mestia / Ushguli / mountain hut winter half-board
    meals: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Transfer to Svaneti", ka: "ტრანსფერი სვანეთამდე" },
    variants: svanetiTransferVariants,
    addons: [
      {
        id: "ski-set",
        label: { en: "Ski touring / splitboard rental (6 ski days)", ka: "სქი-ტურის აღჭურვილობის ქირაობა (6 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.skiTourSetMultiDay * 6,
      },
      {
        id: "avy-kit",
        label: { en: "Avalanche safety kit (6 ski days)", ka: "ზვავსაწინააღმდეგო კომპლექტი (6 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.avalancheKitMultiDay * 6,
      },
      {
        id: "lift-pass",
        label: { en: "Tetnuldi / Hatsvali ski pass (2 days)", ka: "თეთნულდი / ჰაწვალის სქი-პასი (2 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.skiPassPerDay * 2,
      },
      {
        id: "lunches",
        label: { en: "Packed mountain lunches (6 days)", ka: "სალაშქრო ლანჩ-ბოქსები (6 დღე)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 6,
      },
    ],
    marketAvgNoteUsd: { group: "$1,300-$1,800", private2: "$2,000-$2,600" },
  },

  "9-day-ski-tour-in-svaneti": {
    category: "expedition",
    days: 9,
    skiDays: 7,
    nights: 8,
    transportDays: 7,
    driverOvernights: 7,
    km: 360, // Extended Svaneti 4x4 shuttle (Mestia, Tetnuldi, Ushguli, Latpari)
    roadType: "mountain",
    guesthouseNights: 8,
    guesthouseHalfBoard: true,
    meals: 0,
    campingNights: 0,
    minGroup: 2,
    maxGroup: 12,
    groupSizes: [2, 4, 6, 8, 10, 12],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Transfer to Svaneti", ka: "ტრანსფერი სვანეთამდე" },
    variants: svanetiTransferVariants,
    addons: [
      {
        id: "ski-set",
        label: { en: "Ski touring / splitboard rental (7 ski days)", ka: "სქი-ტურის აღჭურვილობის ქირაობა (7 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.skiTourSetMultiDay * 7,
      },
      {
        id: "avy-kit",
        label: { en: "Avalanche safety kit (7 ski days)", ka: "ზვავსაწინააღმდეგო კომპლექტი (7 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.avalancheKitMultiDay * 7,
      },
      {
        id: "lift-pass",
        label: { en: "Tetnuldi / Hatsvali ski pass (2 days)", ka: "თეთნულდი / ჰაწვალის სქი-პასი (2 დღე)" },
        perPersonGel: PRICING_CONFIG.gearRental.skiPassPerDay * 2,
      },
      {
        id: "lunches",
        label: { en: "Packed mountain lunches (7 days)", ka: "სალაშქრო ლანჩ-ბოქსები (7 დღე)" },
        perPersonGel: PRICING_CONFIG.mealPrice * 7,
      },
    ],
    marketAvgNoteUsd: { group: "$1,500-$2,500", private2: "$2,400-$3,200" },
  },

  /* ---------------- SPELEOLOGY & WILD CAVING ---------------- */
  "muradi-wild-cave-speleology-tour": {
    category: "trekking",
    days: 1,
    nights: 0,
    transportDays: 1,
    driverOvernights: 0,
    km: 145, // Kutaisi <-> Tkibuli <-> Nakerala Pass / Muradi Cave 4x4 round-trip
    roadType: "mountain",
    guesthouseNights: 0,
    meals: 0,
    campingNights: 0,
    extraPerPersonGel: 85, // Full vertical SRT rope kit, harness, caving suit, helmet, headlamp, boots & gloves
    minGroup: 2,
    maxGroup: 6,
    groupSizes: [2, 3, 4, 5, 6],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "from-kutaisi",
        label: { en: "From Kutaisi / Racha", ka: "ქუთაისიდან / რაჭიდან" },
        description: { en: "4x4 via Nakerala Pass (~1.5 hr)", ka: "4x4 ნაქერალას უღელტეხილით (~1.5 სთ)" },
        extraTransferKm: 0,
        extraRoadType: "mountain",
      },
      {
        id: "from-batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "Round-trip transfer (+280 km)", ka: "ორმხრივი ტრანსფერი (+280 კმ)" },
        extraTransferKm: 280,
        extraRoadType: "highway",
      },
      {
        id: "from-tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "Round-trip transfer (+460 km)", ka: "ორმხრივი ტრანსფერი (+460 კმ)" },
        extraTransferKm: 460,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "picnic-lunch",
        label: { en: "Packed lunch & hot tea after cave", ka: "ლანჩ-ბოქსი და ცხელი ჩაი მღვიმის შემდეგ" },
        perPersonGel: 45,
      },
      {
        id: "gopro-media",
        label: { en: "Waterproof GoPro photo & video package", ka: "წყალგაუმტარი GoPro ფოტო და ვიდეო" },
        groupGel: () => 80,
      },
    ],
    marketAvgNoteUsd: { group: "$115-$150", private2: "$170-$220" },
  },

  "melouri-wild-cave-speleology-tour": {
    category: "trekking",
    days: 1,
    nights: 0,
    transportDays: 1,
    driverOvernights: 0,
    km: 55, // Kutaisi <-> Kvilishori / Melouri Cave round-trip
    roadType: "mixed",
    guesthouseNights: 0,
    meals: 0,
    campingNights: 0,
    extraPerPersonGel: 55, // Full caving suit, helmet, headlamp, boots, gloves & park fee
    minGroup: 2,
    maxGroup: 8,
    groupSizes: [2, 3, 4, 6, 8],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "from-kutaisi",
        label: { en: "From Kutaisi / Tskaltubo", ka: "ქუთაისიდან / წყალტუბოდან" },
        description: { en: "~30 min drive to Melouri Cave", ka: "~30 წთ მგზავრობა მღვიმემდე" },
        extraTransferKm: 0,
        extraRoadType: "mixed",
      },
      {
        id: "from-batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "Round-trip private transfer (+280 km)", ka: "ორმხრივი ტრანსფერი (+280 კმ)" },
        extraTransferKm: 280,
        extraRoadType: "highway",
      },
      {
        id: "from-tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "Round-trip private transfer (+460 km)", ka: "ორმხრივი ტრანსფერი (+460 კმ)" },
        extraTransferKm: 460,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "picnic-lunch",
        label: { en: "Packed lunch & hot tea after cave", ka: "ლანჩ-ბოქსი და ცხელი ჩაი მღვიმის შემდეგ" },
        perPersonGel: 40,
      },
      {
        id: "gopro-media",
        label: { en: "Waterproof GoPro photo & video package", ka: "წყალგაუმტარი GoPro ფოტო და ვიდეო" },
        groupGel: () => 80,
      },
    ],
    marketAvgNoteUsd: { group: "$85-$105", private2: "$130-$170" },
  },

  "shurubumu-wild-cave-colchis-forest-tour": {
    category: "trekking",
    days: 1,
    nights: 0,
    transportDays: 1,
    driverOvernights: 0,
    km: 185, // Kutaisi <-> Mukhuri (Chkhorotsku) round-trip
    roadType: "mixed",
    guesthouseNights: 0,
    meals: 0,
    campingNights: 0,
    extraPerPersonGel: 50, // Full caving overalls, helmet, headlamp, waterproof boots & gloves
    minGroup: 2,
    maxGroup: 8,
    groupSizes: [2, 3, 4, 6, 8],
    allowWithoutGuide: false,
    allowsHorse: false,
    variantLabel: { en: "Departure city", ka: "გასვლის ქალაქი" },
    variants: [
      {
        id: "from-kutaisi",
        label: { en: "From Kutaisi", ka: "ქუთაისიდან" },
        description: { en: "~1.5 hr scenic drive to Mukhuri", ka: "~1.5 სთ მგზავრობა მუხურამდე" },
        extraTransferKm: 0,
        extraRoadType: "mixed",
      },
      {
        id: "from-batumi",
        label: { en: "From Batumi", ka: "ბათუმიდან" },
        description: { en: "Round-trip private transfer (+110 km)", ka: "ორმხრივი ტრანსფერი (+110 კმ)" },
        extraTransferKm: 110,
        extraRoadType: "highway",
      },
      {
        id: "from-tbilisi",
        label: { en: "From Tbilisi", ka: "თბილისიდან" },
        description: { en: "Full-day round-trip transfer (+540 km)", ka: "ორმხრივი ტრანსფერი (+540 კმ)" },
        extraTransferKm: 540,
        extraRoadType: "highway",
      },
    ],
    addons: [
      {
        id: "megrelian-lunch",
        label: { en: "Traditional Megrelian lunch in Mukhuri", ka: "ტრადიციული მეგრული სადილი მუხურში" },
        perPersonGel: 55,
      },
    ],
    marketAvgNoteUsd: { group: "$90-$120", private2: "$150-$200" },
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
  accommodationId?: string;
  addonIds?: string[];
  /** Customer checked "Without guide" (Self-Guided on trekking / Driver-only on overland) */
  withoutGuide?: boolean;
  /** Overland: customer checked "Add dedicated GMGA mountain guide" */
  withExtraGuide?: boolean;
  /** Customer explicitly toggled horse ON (true) or OFF / "Without horse" (false) */
  withHorse?: boolean;
}

export interface PriceRow {
  participants: number;
  guides: number;
  vehicles?: number;
  withoutGuide: boolean;
  withExtraGuide: boolean;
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

  const activeVariant =
    selection?.variantId && input.variants?.length
      ? input.variants.find((v) => v.id === selection.variantId)
      : input.variants?.[0];

  const activeAccom =
    selection?.accommodationId && input.accommodationOptions?.length
      ? input.accommodationOptions.find((a) => a.id === selection.accommodationId)
      : input.accommodationOptions?.[0];

  const defaultHorse = Boolean(input.includedHorseDays || activeVariant?.usesHorse);
  const withHorse = input.allowsHorse ? (selection?.withHorse ?? defaultHorse) : false;

  /* ---------------- SKI TOUR & MOUNTAIN EXPEDITIONS FORMULA ---------------- */
  if (input.category === "expedition") {
    const ratio = input.guideMaxPax ?? c.skiGuideMaxPax;
    const guides = Math.ceil(n / ratio);
    const activeSkiDays = input.skiDays ?? input.days;
    const guideGel = guides * (c.skiGuidePerDay * activeSkiDays + c.staffExpensesPerNight * input.nights);

    let transportGel = 0;
    const vehicles = activeVariant?.skipBaseTransfer ? 0 : Math.ceil(n / c.svanetiLocal4x4Capacity);
    if (!activeVariant?.skipBaseTransfer && (input.transportDays ?? 0) > 0) {
      const road = input.roadType ?? "mountain";
      const fuel = ((input.km ?? 0) / 100) * c.fuelLitersPer100Km[road] * c.fuelPricePerLiter;
      const wear = c.overlandWearPerDay * (input.transportDays ?? 0);
      const driver =
        c.driverFeePerDay * (input.transportDays ?? 0) +
        c.staffExpensesPerNight * (input.driverOvernights ?? 0);
      transportGel += vehicles * (fuel + wear + driver);
    }

    if (activeVariant && (activeVariant.extraTransferKm || activeVariant.extraTransferDays)) {
      transportGel += calcTransferBlockGel(
        Math.max(0, activeVariant.extraTransferKm ?? 0),
        activeVariant.extraTransferDays ?? 0,
        activeVariant.extraDriverOvernights ?? 0,
        activeVariant.extraRoadType ?? "mixed",
        n,
        false,
      );
    }

    let groupGel = guideGel + transportGel;

    const ghRate = input.guesthouseHalfBoard ? c.guesthouseNightHalfBoard : c.guesthouseNightPeak;
    const hutRate = 80; // High-altitude mountain hut bunk (e.g., Bethlemi Hut / Meteo Station)
    let perPersonGelRaw =
      ghRate * input.guesthouseNights +
      hutRate * (input.hutNights ?? 0) +
      c.mealPrice * input.meals +
      c.otherPerPersonPerDay * input.days +
      (activeAccom?.perPersonDeltaGel ?? 0);

    const selectedAddons = selection?.addonIds ?? [];
    if (selectedAddons.length && input.addons?.length) {
      for (const addonId of selectedAddons) {
        const addon = input.addons.find((a) => a.id === addonId);
        if (!addon) continue;
        if (addon.perPersonGel) perPersonGelRaw += addon.perPersonGel;
        if (addon.groupGel) groupGel += addon.groupGel(n);
      }
    }

    const sellGel = (groupGel / n + perPersonGelRaw) * (1 + c.markup);
    const perPersonGel = convertFromGel(sellGel, "GEL");
    const perPersonUsd = convertFromGel(sellGel, "USD");
    const perPersonEur = convertFromGel(sellGel, "EUR");

    const isAlpineClimb = ratio === 3;
    const transportMode: BilingualText | undefined = activeVariant?.skipBaseTransfer
      ? isAlpineClimb
        ? { en: "Meet at mountain base (guide & camp)", ka: "შეხვედრა ადგილზე (გიდი და ბანაკი)" }
        : { en: "Meet at resort (ski guide only)", ka: "შეხვედრა კურორტზე (მხოლოდ სქი-გიდი)" }
      : isAlpineClimb
        ? { en: `${vehicles} × Private Transfer + Mountain 4x4`, ka: `${vehicles} × კერძო ტრანსფერი + სამთო 4x4` }
        : {
            en: `${vehicles} × Winter 4x4`,
            ka: `${vehicles} × ზამთრის 4x4`,
          };

    return {
      participants: n,
      guides,
      vehicles,
      withoutGuide: false,
      withExtraGuide: false,
      withHorse: false,
      transportMode,
      perPersonGel,
      totalGel: perPersonGel * n,
      perPersonUsd,
      totalUsd: perPersonUsd * n,
      perPersonEur,
      totalEur: perPersonEur * n,
    };
  }

  /* ---------------- CULTURAL & WINE FORMULA ---------------- */
  if (input.category === "cultural") {
    const withoutGuide = Boolean(input.allowWithoutGuide && selection?.withoutGuide);
    const vehicle =
      n <= 4
        ? {
            wear: 80,
            l100: 14,
            splitStaff: false,
            label: { en: "Comfort Sedan / Minivan", ka: "კომფორტული სედანი / მინივენი" },
          }
        : n <= 6
          ? {
              wear: 100,
              l100: 18,
              splitStaff: true,
              label: { en: "A/C Minivan", ka: "A/C მინივენი" },
            }
          : n <= 15
            ? {
                wear: 150,
                l100: 20,
                splitStaff: true,
                label: { en: "A/C Minibus (Sprinter)", ka: "A/C მიკროავტობუსი (Sprinter)" },
              }
            : {
                wear: 240,
                l100: 24,
                splitStaff: true,
                label: { en: "A/C Tour Coach", ka: "A/C ტურისტული ავტობუსი" },
              };

    const km = input.km ?? 0;
    const fuel = (km / 100) * vehicle.l100 * c.fuelPricePerLiter;
    const wear = vehicle.wear * input.days;
    const staffNights = input.staffOvernights ?? input.nights;

    let staffGel = 0;
    if (withoutGuide) {
      staffGel = c.driverFeePerDay * input.days + c.staffExpensesPerNight * staffNights;
    } else if (!vehicle.splitStaff) {
      staffGel = c.culturalDriverGuidePerDay * input.days + c.staffExpensesPerNight * staffNights;
    } else {
      staffGel =
        (c.driverFeePerDay + c.culturalGuidePerDay) * input.days +
        c.staffExpensesPerNight * 2 * staffNights;
    }

    const local4wd =
      (input.local4wdExcursionPerCar ?? 0) * Math.ceil(n / c.svanetiLocal4x4Capacity);
    const airport = input.airportTransferIncluded ? c.airportTransferGroup : 0;

    let groupGel = fuel + wear + staffGel + local4wd + airport;

    let perPersonGelRaw =
      c.hotel3StarNight * input.nights +
      (input.includedTicketsPerPerson ?? 0) +
      c.culturalOtherPerPersonPerDay * input.days +
      (activeAccom?.perPersonDeltaGel ?? 0);

    const selectedAddons = selection?.addonIds ?? [];
    if (selectedAddons.length && input.addons?.length) {
      for (const addonId of selectedAddons) {
        const addon = input.addons.find((a) => a.id === addonId);
        if (!addon) continue;
        if (addon.perPersonGel) perPersonGelRaw += addon.perPersonGel;
        if (addon.groupGel) groupGel += addon.groupGel(n);
      }
    }

    const sellGel = (groupGel / n + perPersonGelRaw) * (1 + c.markup);
    const perPersonGel = convertFromGel(sellGel, "GEL");
    const perPersonUsd = convertFromGel(sellGel, "USD");
    const perPersonEur = convertFromGel(sellGel, "EUR");

    return {
      participants: n,
      guides: withoutGuide ? 0 : 1,
      vehicles: 1,
      withoutGuide,
      withExtraGuide: false,
      withHorse: false,
      transportMode: vehicle.label,
      perPersonGel,
      totalGel: perPersonGel * n,
      perPersonUsd,
      totalUsd: perPersonUsd * n,
      perPersonEur,
      totalEur: perPersonEur * n,
    };
  }

  /* ---------------- OVERLAND 4x4 FORMULA ---------------- */
  if (input.category === "overland") {
    const cap = input.premium4x4 ? c.overlandPremiumCapacity : c.overlandDelicaCapacity;
    const vehicles = Math.ceil(n / cap);
    const wearRate = input.premium4x4 ? c.overlandPremiumWearPerDay : c.overlandWearPerDay;
    const driveDays = input.transportDays ?? input.days;
    const withoutGuide = Boolean(input.allowWithoutGuide && selection?.withoutGuide);
    const withExtraGuide = Boolean(input.allowExtraGuide && !withoutGuide && selection?.withExtraGuide);

    // Base km + departure city delta (clamped >= 0)
    const baseKm = input.km ?? 0;
    const deltaKm = activeVariant?.extraTransferKm ?? 0;
    const baseRoad = input.roadType ?? "mountain";
    const extraRoad = activeVariant?.extraRoadType ?? "highway";

    let fuelPerCar = 0;
    if (deltaKm >= 0) {
      fuelPerCar =
        (baseKm / 100) * c.fuelLitersPer100Km[baseRoad] * c.fuelPricePerLiter +
        (deltaKm / 100) * c.fuelLitersPer100Km[extraRoad] * c.fuelPricePerLiter;
    } else {
      const effectiveKm = Math.max(0, baseKm + deltaKm);
      fuelPerCar = (effectiveKm / 100) * c.fuelLitersPer100Km[baseRoad] * c.fuelPricePerLiter;
    }

    const staffRate = withoutGuide ? c.driverFeePerDay : c.overlandDriverGuidePerDay;
    const staffFee = staffRate * input.days;
    const staffExp = c.staffExpensesPerNight * input.nights;
    const wear = wearRate * driveDays;
    const park = input.parkFeePerCar ?? 0;

    let groupGel = vehicles * (wear + fuelPerCar + staffFee + staffExp + park);

    // Optional extra dedicated GMGA mountain guide
    const extraGuides = withExtraGuide ? guidesFor(n) : 0;
    if (extraGuides > 0) {
      groupGel += extraGuides * (c.guideFeePerDay * input.days + c.staffExpensesPerNight * input.nights);
    }

    // Optional horse support (e.g. Tusheti)
    if (withHorse) {
      const horseDays = input.includedHorseDays ?? input.optionalHorseDays ?? 1;
      groupGel += horseCostFor(n, horseDays, input.optionalHorseMultiplier ?? 1);
    }

    const ghRate = input.guesthouseHalfBoard
      ? c.guesthouseNightHalfBoard
      : input.peakGuesthouse
        ? c.guesthouseNightPeak
        : c.guesthouseNight;

    let perPersonGelRaw =
      c.mealPrice * input.meals +
      ghRate * input.guesthouseNights +
      c.boutiqueHotelNight * (input.boutiqueNights ?? 0) +
      c.campingNight * input.campingNights +
      c.otherPerPersonPerDay * input.days +
      (activeAccom?.perPersonDeltaGel ?? 0);

    const selectedAddons = selection?.addonIds ?? [];
    if (selectedAddons.length && input.addons?.length) {
      for (const addonId of selectedAddons) {
        const addon = input.addons.find((a) => a.id === addonId);
        if (!addon) continue;
        if (addon.perPersonGel) perPersonGelRaw += addon.perPersonGel;
        if (addon.groupGel) groupGel += addon.groupGel(n);
      }
    }

    const sellGel = (groupGel / n + perPersonGelRaw) * (1 + c.markup);
    const perPersonGel = convertFromGel(sellGel, "GEL");
    const perPersonUsd = convertFromGel(sellGel, "USD");
    const perPersonEur = convertFromGel(sellGel, "EUR");

    const vehicleNameEn = input.premium4x4 ? "Premium 4x4 SUV" : "4x4 / Delica";
    const vehicleNameKa = input.premium4x4 ? "პრემიუმ 4x4 SUV" : "4x4 / Delica";
    const transportMode: BilingualText = {
      en: `${vehicles} × ${vehicleNameEn}`,
      ka: `${vehicles} × ${vehicleNameKa}`,
    };

    return {
      participants: n,
      guides: withoutGuide ? 0 : vehicles + extraGuides,
      vehicles,
      withoutGuide,
      withExtraGuide,
      withHorse,
      transportMode,
      perPersonGel,
      totalGel: perPersonGel * n,
      perPersonUsd,
      totalUsd: perPersonUsd * n,
      perPersonEur,
      totalEur: perPersonEur * n,
    };
  }

  /* ---------------- TREKKING FORMULA ---------------- */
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
    c.otherPerPersonPerDay * input.days +
    (activeAccom?.perPersonDeltaGel ?? 0);

  if (input.bakhmaroSnowcat) perPersonGelRaw += c.bakhmaroSnowcatPerPerson;
  if (input.snowshoesIncludedDays) {
    perPersonGelRaw += c.gearRental.snowshoesPerDay * input.snowshoesIncludedDays;
  }

  let extraGroupGel = 0;
  if (activeVariant) {
    if (activeVariant.extraGroupGel && (!activeVariant.usesHorse || withHorse)) {
      extraGroupGel += activeVariant.extraGroupGel(n);
    }
    if (activeVariant.extraPerPersonGel) perPersonGelRaw += activeVariant.extraPerPersonGel;
    if (activeVariant.extraTransferKm || activeVariant.extraTransferDays) {
      extraGroupGel += calcTransferBlockGel(
        Math.max(0, activeVariant.extraTransferKm ?? 0),
        activeVariant.extraTransferDays ?? 0,
        activeVariant.extraDriverOvernights ?? 0,
        activeVariant.extraRoadType ?? "mixed",
        n,
        false,
      );
    }
  }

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
    withExtraGuide: false,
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
