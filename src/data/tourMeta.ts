import { tours, type Tour } from "@/data/tours";
import { localizeTour } from "@/data/toursKa";
import { localizeTourExtra } from "@/data/toursKaExtra";
import { getTourEditorial } from "@/data/tourEditorial";
import type { Lang } from "@/i18n/translations";

/* ------------------------------------------------------------------ *
 * Types
 * ------------------------------------------------------------------ */

export type CategorySlug =
  | "trekking"
  | "ski-tour"
  | "mountain-expeditions"
  | "overland-tours"
  | "rafting"
  | "canyoning"
  | "speleology"
  | "cultural-wine-tours";

export type DifficultyKey = "easy" | "moderate" | "challenging" | "hard";
export type DurationKey = "1-day" | "2-4-days" | "5-plus-days";
export type SeasonKey = "spring" | "summer" | "autumn" | "winter";
export type TourTypeKey = "private" | "group";

export interface TourMeta {
  slug: string;
  categories: CategorySlug[];
  difficulty: DifficultyKey | null;
  days: number | null;
  durationKey: DurationKey | null;
  regions: string[];
  seasons: SeasonKey[];
  tourType: TourTypeKey[];
  familyFriendly: boolean;
  gmga: boolean;
  ifmga?: boolean;
  irf?: boolean;
  price: number | null;
  groupSize: string;
  startEnd: string;
}

export interface ItineraryStep {
  label: string;
  title: string;
  body: string;
}

export interface ParsedTourContent {
  title: string;
  subtitle: string;
  overview: string;
  highlights: string[];
  itinerary: ItineraryStep[];
  includes: string[];
  excludes: string[];
  gear: string[];
  faqs: { q: string; a: string }[];
  duration: string;
  difficultyLabel: string;
}

/* ------------------------------------------------------------------ *
 * Bilingual dictionaries for filters / badges
 * ------------------------------------------------------------------ */

export const difficultyLabels: Record<DifficultyKey, { en: string; ka: string }> = {
  easy: { en: "Easy", ka: "მარტივი" },
  moderate: { en: "Moderate", ka: "საშუალო" },
  challenging: { en: "Challenging", ka: "მომთხოვნი" },
  hard: { en: "Hard", ka: "რთული" },
};

export const durationLabels: Record<DurationKey, { en: string; ka: string }> = {
  "1-day": { en: "1 Day", ka: "1 დღე" },
  "2-4-days": { en: "2-4 Days", ka: "2-4 დღე" },
  "5-plus-days": { en: "5+ Days", ka: "5+ დღე" },
};

export const seasonLabels: Record<SeasonKey, { en: string; ka: string }> = {
  spring: { en: "Spring", ka: "გაზაფხული" },
  summer: { en: "Summer", ka: "ზაფხული" },
  autumn: { en: "Autumn", ka: "შემოდგომა" },
  winter: { en: "Winter", ka: "ზამთარი" },
};

export const tourTypeLabels: Record<TourTypeKey, { en: string; ka: string }> = {
  private: { en: "Private", ka: "ინდივიდუალური" },
  group: { en: "Group", ka: "ჯგუფური" },
};

export const activityLabels: Record<CategorySlug, { en: string; ka: string }> = {
  trekking: { en: "Trekking", ka: "ტრეკინგი" },
  "ski-tour": { en: "Ski Tour", ka: "სკიტური" },
  "mountain-expeditions": { en: "Mountain Expeditions", ka: "სამთო ექსპედიციები" },
  "overland-tours": { en: "Overland Tours", ka: "ოვერლენდ (4x4) ტურები" },
  rafting: { en: "Rafting", ka: "რაფტინგი" },
  canyoning: { en: "Canyoning", ka: "კანიონინგი" },
  speleology: { en: "Speleology", ka: "სპელეო ტურები" },
  "cultural-wine-tours": { en: "Cultural & Wine Tours", ka: "კულტურული და საღვინო ტურები" },
};

export const badgeLabels = {
  familyFriendly: { en: "Family Friendly", ka: "ოჯახისთვის შესაფერისი" },
  gmga: { en: "GMGA Certified Guide", ka: "GMGA-ს სერტიფიცირებული გიდი" },
  ifmga: { en: "IFMGA Certified Guide", ka: "IFMGA სერტიფიცირებული გიდი" },
  irf: { en: "IRF Certified Guide", ka: "IRF სერტიფიცირებული გიდი" },
};

/* ------------------------------------------------------------------ *
 * Category assignment (parsed from titles, tags, trip types, content)
 * ------------------------------------------------------------------ */

const categoryOverrides: Record<string, CategorySlug[]> = {
  "muradi-wild-cave-speleology-tour": ["speleology"],
  "melouri-wild-cave-speleology-tour": ["speleology"],
  "shurubumu-wild-cave-colchis-forest-tour": ["speleology"],
  "black-rock-lake-3-day-trek": ["trekking"],
  "okrotskali-lakes-3-day-trek": ["trekking"],
  "mtirala-national-park-2-day-trek": ["trekking"],
  "akhalchala-tsekuri": ["overland-tours", "trekking"],
  "authentic-racha-village-life-in-ghebi": [
    "cultural-wine-tours",
    "trekking",
    "overland-tours",
  ],
  "kakhisi-lake-trek": ["trekking"],
  "snowshoeing-bakhmaro-sunset-hill": ["trekking"],
  // Trekking - hiking / trekking tours
  "snowshoeing-hike-in-kazbegi": ["trekking"],
  "trek-to-tobavarchkhili-lake": ["trekking"],
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": ["trekking"],
  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": ["trekking"],
  "10-day-svaneti-trekking-tour": ["trekking"],
  "mestia-to-ushguli-4-day-classical-trek": ["trekking"],
  "trek-to-kelitsadi-lake": ["trekking"],
  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": ["trekking"],

  // Ski Tour - backcountry ski touring / freeride
  "one-day-ski-tour-in-gudauri": ["ski-tour"],
  "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure": ["ski-tour"],
  "9-day-ski-tour-in-svaneti": ["ski-tour"],

  // Mountain Expeditions - high-altitude peak climbs & glacier ascents
  "mount-kazbek-5054m-climb": ["mountain-expeditions"],
  "mount-tetnuldi-4858m-climb": ["mountain-expeditions"],
  "mount-laila-4008m-climb": ["mountain-expeditions"],
  "chaukhi-massif-juta-climbing": ["mountain-expeditions"],

  // Overland Tours - car / 4x4 road trips
  "overland-guria-to-upper-adjara": ["overland-tours"],
  "9-day-georgia-4x4-off-road-tour": ["overland-tours"],
  "vashlovani-2-day-4x4-semi-desert-tour": ["overland-tours"],
  "tusheti-4-day-overland-adventure": ["overland-tours"],

  // Cultural & Wine Tours - city / heritage / wine / sightseeing tours
  "winter-activities-in-georgia": ["rafting"],
  "rafting-in-kutaisi-city": ["rafting"],
  "rafting-in-racha-lechkhumi": ["rafting"],
  "canyoning-dzmuisi-canyon": ["canyoning"],
  "canyoning-shkhmeri-canyon": ["canyoning"],
  "canyoning-lekhidari-canyon": ["canyoning"],
  "batumi-borjomi-bakuriani": ["cultural-wine-tours"],
  "tbilisi-kazbegi": ["cultural-wine-tours"],
  "tbilisi-kazbegi-borjomi-bakuriani": ["cultural-wine-tours"],
  "batumi-mestia": ["cultural-wine-tours"],
  "batumi-svaneti": ["cultural-wine-tours"],
  "tbilisi-kakheti": ["cultural-wine-tours"],
  "kutaisi-bakuriani-batumi": ["cultural-wine-tours"],
  "kutaisi-martvili-batumi": ["cultural-wine-tours"],
  "10-day-georgia-tour": ["cultural-wine-tours"],
};

const keywordCategories: [CategorySlug, string[]][] = [
  ["ski-tour", ["ski", "freeride", "backcountry", "splitboard"]],
  ["mountain-expeditions", ["summit", "expedition", "glacier", "peak", "alpine climb", "kazbek", "mountaineering"]],
  ["rafting", ["raft", "kayak", "canyon boat", "boating", "river cruise"]],
  ["trekking", ["trek", "hike", "hiking", "trail", "walk"]],
  ["overland-tours", ["4x4", "off-road", "offroad", "jeep", "overland", "road trip", "car/tours", "drive"]],
  ["cultural-wine-tours", ["wine", "cultural", "culture", "heritage", "kakheti", "tasting", "monastery", "museum"]],
];

const deriveCategories = (tour: Tour): CategorySlug[] => {
  const override = categoryOverrides[tour.slug];
  if (override) return override;
  const hay = [tour.title, tour.excerpt, tour.overview, ...(tour.tags ?? []), ...(tour.tripTypes ?? [])]
    .join(" ")
    .toLowerCase();
  const found = keywordCategories
    .filter(([, kws]) => kws.some((k) => hay.includes(k)))
    .map(([c]) => c);
  return found.length ? Array.from(new Set(found)) : ["cultural-wine-tours"];
};

/* ------------------------------------------------------------------ *
 * Region / season / difficulty derivation
 * ------------------------------------------------------------------ */

const regionKeywords: Record<string, string[]> = {
  Guria: ["guria", "bakhmaro"],
  Kazbegi: ["kazbegi", "stepantsminda", "gergeti", "truso", "juta", "chaukhi"],
  Gudauri: ["gudauri"],
  Svaneti: ["svaneti", "mestia", "ushguli", "chalaadi", "koruldi", "hatsvali"],
  Tusheti: ["tusheti", "omalo"],
  Khevsureti: ["khevsureti", "abudelauri", "roshka"],
  Kakheti: ["kakheti", "signagi", "sighnaghi", "telavi"],
  Racha: ["racha", "shovi", "oni", "ghebi", "chiora", "gona", "rioni"],
  Imereti: ["imereti", "kutaisi", "gelati", "prometheus", "sataplia", "okatse", "kinchkha"],
  Samegrelo: ["samegrelo", "martvili", "zugdidi"],
  Adjara: ["adjara", "batumi", "adjarian"],
  "Samtskhe-Javakheti": ["borjomi", "bakuriani", "vardzia", "samtskhe"],
  Tbilisi: ["tbilisi", "mtskheta", "ananuri", "jvari"],
  Lechkhumi: ["lechkhumi", "tsageri"],
};

export const filterRegions = [
  "Guria",
  "Kazbegi",
  "Svaneti",
  "Tusheti",
  "Khevsureti",
  "Kakheti",
  "Racha",
  "Imereti",
  "Samegrelo",
  "Adjara",
  "Samtskhe-Javakheti",
  "Tbilisi",
  "Gudauri",
  "Lechkhumi",
];

const deriveRegions = (tour: Tour): string[] => {
  const hay = [tour.title, tour.excerpt, tour.overview, tour.itinerary, ...tour.destinations].join(" ");
  const out = new Set<string>();
  for (const [region, kws] of Object.entries(regionKeywords)) {
    if (kws.some((k) => new RegExp(`\\b${k}\\b`, "i").test(hay))) out.add(region);
  }
  tour.destinations.forEach((d) => {
    if (filterRegions.includes(d)) out.add(d);
  });
  return Array.from(out);
};

const deriveDifficulty = (tour: Tour, days: number, cats: CategorySlug[]): DifficultyKey => {
  const raw = (tour.difficulty || "").toLowerCase();
  if (raw.includes("easy")) return "easy";
  if (raw.includes("hard")) return "hard";
  if (raw.includes("challeng")) return "challenging";
  if (raw.includes("medium") || raw.includes("moderate")) return "moderate";

  const hay = `${tour.title} ${tour.excerpt} ${tour.overview}`.toLowerCase();
  if (/\bhard\b|strenuous|technical climb|high altitude/.test(hay)) return "hard";
  if (/challenging|freeride|backcountry|expedition/.test(hay)) return "challenging";
  if (/beginner-friendly|beginner friendly|\beasy\b|family/.test(hay)) return "easy";
  if (/moderate/.test(hay)) return "moderate";
  if (cats.includes("mountain-expeditions") || cats.includes("ski-tour")) return "challenging";
  if (cats.includes("trekking")) return days >= 5 ? "challenging" : "moderate";
  return days >= 7 ? "moderate" : "easy";
};

const deriveSeasons = (tour: Tour, cats: CategorySlug[]): SeasonKey[] => {
  const hay = `${tour.title} ${tour.excerpt} ${tour.overview}`.toLowerCase();
  const out = new Set<SeasonKey>();
  if (/snow|ski|winter|freeride|snowshoe/.test(hay)) out.add("winter");
  if (/wine|harvest|vintage/.test(hay)) out.add("autumn");
  if (out.has("winter") && out.size === 1) return ["winter"];
  out.add("summer");
  out.add("autumn");
  if (cats.includes("cultural-wine-tours") || cats.includes("overland-tours") || cats.includes("rafting")) {
    out.add("spring");
  }
  if (cats.includes("rafting")) out.add("spring");
  return (["spring", "summer", "autumn", "winter"] as SeasonKey[]).filter((s) => out.has(s));
};

const parseDays = (duration: string): number => {
  const m = duration.match(/(\d+)\s*day/i);
  return m ? parseInt(m[1], 10) : 1;
};

const durationKeyOf = (days: number): DurationKey =>
  days <= 1 ? "1-day" : days <= 4 ? "2-4-days" : "5-plus-days";

const deriveGroupSize = (tour: Tour): string => {
  if (tour.minPax && tour.maxPax) return `${tour.minPax}-${tour.maxPax}`;
  if (tour.maxPax) return `1-${tour.maxPax}`;
  const m = tour.overview.match(/(\d+)\s*-\s*(\d+)\s*(?:people|pax|travellers|travelers)/i);
  if (m) return `${m[1]}-${m[2]}`;
  return "2-10";
};

const deriveStartEnd = (tour: Tour): string => {
  const first = tour.itinerary.split(":")[0]?.split("\n")[0] ?? "";
  const parts = first.split(" - ").map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) return `${parts[0]} - ${parts[parts.length - 1]}`;
  if (tour.destinations.length) return tour.destinations[0];
  return "Tbilisi - Tbilisi";
};

const buildMeta = (tour: Tour): TourMeta => {
  const categories = deriveCategories(tour);
  const days = parseDays(tour.duration);
  const hay = `${tour.title} ${tour.excerpt} ${tour.overview} ${tour.costIncludes.join(" ")}`.toLowerCase();
  return {
    slug: tour.slug,
    categories,
    difficulty: deriveDifficulty(tour, days, categories),
    days,
    durationKey: durationKeyOf(days),
    regions: deriveRegions(tour),
    seasons: deriveSeasons(tour, categories),
    tourType: /group departure|shared group/.test(hay) ? ["private", "group"] : ["private"],
    familyFriendly:
      /family|children|kids|beginner-friendly|beginner friendly/.test(hay) ||
      (deriveDifficulty(tour, days, categories) === "easy" && !categories.includes("mountain-expeditions") && !categories.includes("ski-tour")),
    gmga: /gmga/.test(hay) && !categories.includes("mountain-expeditions") && !categories.includes("ski-tour") && !categories.includes("rafting"),
    ifmga: categories.includes("mountain-expeditions") || categories.includes("ski-tour"),
    irf: categories.includes("rafting"),
    price: tour.price,
    groupSize: deriveGroupSize(tour),
    startEnd: deriveStartEnd(tour),
  };
};

export const tourMetaMap: Record<string, TourMeta> = Object.fromEntries(
  tours.map((t) => [t.slug, buildMeta(t)]),
);

const akhalchalaMeta = tourMetaMap["akhalchala-tsekuri"];
if (akhalchalaMeta) {
  akhalchalaMeta.difficulty = "challenging";
  akhalchalaMeta.days = 4;
  akhalchalaMeta.durationKey = "2-4-days";
  akhalchalaMeta.regions = ["Lechkhumi"];
  akhalchalaMeta.seasons = ["summer", "autumn"];
  akhalchalaMeta.tourType = ["private"];
  akhalchalaMeta.groupSize = "2-12";
  akhalchalaMeta.startEnd = "Kutaisi - Kutaisi";
  akhalchalaMeta.familyFriendly = false;
  akhalchalaMeta.gmga = true;
}

const mestiaUshguliMeta = tourMetaMap["mestia-to-ushguli-4-day-classical-trek"];
if (mestiaUshguliMeta) {
  mestiaUshguliMeta.regions = ["Svaneti"];
  mestiaUshguliMeta.startEnd = "Mestia - Mestia";
  mestiaUshguliMeta.groupSize = "2-18";
}

const kakhisiMeta = tourMetaMap["kakhisi-lake-trek"];
if (kakhisiMeta) {
  kakhisiMeta.difficulty = "moderate";
  kakhisiMeta.days = 2;
  kakhisiMeta.durationKey = "2-4-days";
  kakhisiMeta.regions = ["Samtskhe-Javakheti"];
  kakhisiMeta.seasons = ["summer", "autumn"];
  kakhisiMeta.tourType = ["private", "group"];
  kakhisiMeta.groupSize = "2-18";
  kakhisiMeta.startEnd = "Borjomi - Chobiskhevi";
  kakhisiMeta.familyFriendly = false;
  kakhisiMeta.gmga = true;
}

const trekkingMetaOverrides: Record<string, Partial<TourMeta>> = {
  "muradi-wild-cave-speleology-tour": {
    difficulty: "hard",
    days: 1,
    durationKey: "1-day",
    regions: ["Racha", "Imereti"],
    seasons: ["spring", "summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-6",
    startEnd: "Kutaisi / Ambrolauri",
    familyFriendly: false,
    gmga: false,
    ifmga: false,
    irf: false,
  },
  "melouri-wild-cave-speleology-tour": {
    difficulty: "challenging",
    days: 1,
    durationKey: "1-day",
    regions: ["Imereti"],
    seasons: ["spring", "summer", "autumn", "winter"],
    tourType: ["private", "group"],
    groupSize: "2-8",
    startEnd: "Kutaisi - Kutaisi",
    familyFriendly: false,
    gmga: false,
    ifmga: false,
    irf: false,
  },
  "shurubumu-wild-cave-colchis-forest-tour": {
    difficulty: "moderate",
    days: 1,
    durationKey: "1-day",
    regions: ["Samegrelo"],
    seasons: ["spring", "summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-8",
    startEnd: "Kutaisi / Batumi",
    familyFriendly: false,
    gmga: false,
    ifmga: false,
    irf: false,
  },
  "mount-kazbek-5054m-climb": {
    difficulty: "hard",
    days: 7,
    durationKey: "5-plus-days",
    regions: ["Kazbegi"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-9",
    startEnd: "Tbilisi / Stepantsminda",
    familyFriendly: false,
    gmga: false,
    ifmga: true,
  },
  "mount-tetnuldi-4858m-climb": {
    difficulty: "hard",
    days: 6,
    durationKey: "5-plus-days",
    regions: ["Svaneti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-6",
    startEnd: "Mestia / Kutaisi / Tbilisi",
    familyFriendly: false,
    gmga: false,
    ifmga: true,
  },
  "mount-laila-4008m-climb": {
    difficulty: "challenging",
    days: 4,
    durationKey: "2-4-days",
    regions: ["Svaneti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-6",
    startEnd: "Mestia / Kutaisi / Tbilisi",
    familyFriendly: false,
    gmga: false,
    ifmga: true,
  },
  "chaukhi-massif-juta-climbing": {
    difficulty: "hard",
    days: 3,
    durationKey: "2-4-days",
    regions: ["Kazbegi"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-6",
    startEnd: "Tbilisi / Juta",
    familyFriendly: false,
    gmga: false,
    ifmga: true,
  },
  "black-rock-lake-3-day-trek": {
    difficulty: "hard",
    days: 3,
    durationKey: "2-4-days",
    regions: ["Kakheti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-12",
    startEnd: "Tbilisi / Kutaisi / Batumi",
    familyFriendly: false,
    gmga: true,
  },
  "okrotskali-lakes-3-day-trek": {
    difficulty: "hard",
    days: 3,
    durationKey: "2-4-days",
    regions: ["Svaneti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-12",
    startEnd: "Kutaisi / Batumi / Tbilisi",
    familyFriendly: false,
    gmga: true,
  },
  "mtirala-national-park-2-day-trek": {
    difficulty: "moderate",
    days: 2,
    durationKey: "2-4-days",
    regions: ["Adjara"],
    seasons: ["spring", "summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-12",
    startEnd: "Batumi - Batumi",
    familyFriendly: false,
    gmga: true,
  },
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": {
    difficulty: "hard",
    days: 1,
    durationKey: "1-day",
    regions: ["Svaneti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-12",
    startEnd: "Mestia - Mestia",
    familyFriendly: false,
    gmga: true,
  },
  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": {
    difficulty: "easy",
    days: 1,
    durationKey: "1-day",
    regions: ["Svaneti"],
    seasons: ["spring", "summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-12",
    startEnd: "Mestia - Mestia",
    familyFriendly: true,
    gmga: true,
  },
  "trek-to-kelitsadi-lake": {
    difficulty: "hard",
    days: 3,
    durationKey: "2-4-days",
    regions: ["Kazbegi"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-18",
    startEnd: "Tbilisi - Kazbegi (Truso)",
    familyFriendly: false,
    gmga: true,
  },
  "snowshoeing-bakhmaro-sunset-hill": {
    difficulty: "easy",
    days: 2,
    durationKey: "2-4-days",
    regions: ["Guria"],
    seasons: ["winter"],
    tourType: ["private", "group"],
    groupSize: "2-12",
    startEnd: "Kutaisi - Kutaisi",
    familyFriendly: false,
    gmga: true,
  },
  "snowshoeing-hike-in-kazbegi": {
    difficulty: "moderate",
    days: 2,
    durationKey: "2-4-days",
    regions: ["Kazbegi", "Gudauri"],
    seasons: ["winter"],
    tourType: ["private", "group"],
    groupSize: "2-18",
    startEnd: "Tbilisi - Kazbegi",
    familyFriendly: false,
    gmga: true,
  },
  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": {
    difficulty: "easy",
    days: 5,
    durationKey: "5-plus-days",
    regions: ["Svaneti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-18",
    startEnd: "Mestia - Mestia",
    familyFriendly: true,
    gmga: true,
  },
  "trek-to-tobavarchkhili-lake": {
    difficulty: "hard",
    days: 5,
    durationKey: "5-plus-days",
    regions: ["Samegrelo", "Svaneti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-18",
    startEnd: "Kutaisi - Kutaisi",
    familyFriendly: false,
    gmga: true,
  },
  "10-day-svaneti-trekking-tour": {
    difficulty: "challenging",
    days: 10,
    durationKey: "5-plus-days",
    regions: ["Svaneti"],
    seasons: ["summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-18",
    startEnd: "Etseri - Mestia",
    familyFriendly: false,
    gmga: true,
  },
};

for (const [slug, patch] of Object.entries(trekkingMetaOverrides)) {
  const m = tourMetaMap[slug];
  if (m) Object.assign(m, patch);
}

// The 10-day brief supplies group limits, but no difficulty, season, start/end label or tour format.
const grandGeorgiaMeta = tourMetaMap["10-day-georgia-tour"];
if (grandGeorgiaMeta) {
  grandGeorgiaMeta.difficulty = null;
  grandGeorgiaMeta.seasons = [];
  grandGeorgiaMeta.tourType = [];
  grandGeorgiaMeta.groupSize = "2-15";
  grandGeorgiaMeta.startEnd = "";
  grandGeorgiaMeta.familyFriendly = false;
}

// The Dzmuisi canyoning brief gives hard difficulty, one day and group prices for 2-8 people, but no season or format.
const dzmuisiMeta = tourMetaMap["canyoning-dzmuisi-canyon"];
if (dzmuisiMeta) {
  dzmuisiMeta.difficulty = "hard";
  dzmuisiMeta.days = 1;
  dzmuisiMeta.durationKey = "1-day";
  dzmuisiMeta.regions = ["Imereti"];
  dzmuisiMeta.seasons = [];
  dzmuisiMeta.tourType = [];
  dzmuisiMeta.groupSize = "";
  dzmuisiMeta.startEnd = "Kutaisi - Kutaisi";
  dzmuisiMeta.familyFriendly = false;
}

// The Shkhmeri brief gives medium difficulty, one day and group prices for 2-8 people, but no season or format.
const shkhmeriMeta = tourMetaMap["canyoning-shkhmeri-canyon"];
if (shkhmeriMeta) {
  shkhmeriMeta.difficulty = "moderate";
  shkhmeriMeta.days = 1;
  shkhmeriMeta.durationKey = "1-day";
  shkhmeriMeta.regions = ["Racha"];
  shkhmeriMeta.seasons = [];
  shkhmeriMeta.tourType = [];
  shkhmeriMeta.groupSize = "";
  shkhmeriMeta.startEnd = "Kutaisi - Kutaisi";
  shkhmeriMeta.familyFriendly = false;
}

// The Lekhidari brief specifies one easy, family-friendly day, but no season, format or group limit.
const lekhidariMeta = tourMetaMap["canyoning-lekhidari-canyon"];
if (lekhidariMeta) {
  lekhidariMeta.difficulty = "easy";
  lekhidariMeta.days = 1;
  lekhidariMeta.durationKey = "1-day";
  lekhidariMeta.regions = ["Imereti"];
  lekhidariMeta.seasons = [];
  lekhidariMeta.tourType = [];
  lekhidariMeta.groupSize = "";
  lekhidariMeta.startEnd = "Kutaisi - Kutaisi";
  lekhidariMeta.familyFriendly = true;
}

// The Racha rafting brief gives easy-medium difficulty, one day and year-round departures, but no group limit or format.
const rachaRaftingMeta = tourMetaMap["rafting-in-racha-lechkhumi"];
if (rachaRaftingMeta) {
  rachaRaftingMeta.difficulty = "easy";
  rachaRaftingMeta.days = 1;
  rachaRaftingMeta.durationKey = "1-day";
  rachaRaftingMeta.regions = ["Racha"];
  rachaRaftingMeta.seasons = ["spring", "summer", "autumn", "winter"];
  rachaRaftingMeta.tourType = [];
  rachaRaftingMeta.groupSize = "";
  rachaRaftingMeta.startEnd = "Kutaisi - Kutaisi";
  rachaRaftingMeta.familyFriendly = false;
}

// The Kutaisi rafting brief gives easy difficulty, one day, Imereti and a Mar 15 - Aug 1 season, but no group limit or format.
const kutaisiRaftingMeta = tourMetaMap["rafting-in-kutaisi-city"];
if (kutaisiRaftingMeta) {
  kutaisiRaftingMeta.difficulty = "easy";
  kutaisiRaftingMeta.days = 1;
  kutaisiRaftingMeta.durationKey = "1-day";
  kutaisiRaftingMeta.regions = ["Imereti"];
  kutaisiRaftingMeta.seasons = ["spring", "summer"];
  kutaisiRaftingMeta.tourType = [];
  kutaisiRaftingMeta.groupSize = "";
  kutaisiRaftingMeta.startEnd = "Kutaisi - Kutaisi";
  kutaisiRaftingMeta.familyFriendly = true;
}

// The winter brief gives duration and regions, but no difficulty, group limit, season or tour format.
const winterActivitiesMeta = tourMetaMap["winter-activities-in-georgia"];
if (winterActivitiesMeta) {
  winterActivitiesMeta.difficulty = null;
  winterActivitiesMeta.regions = ["Svaneti", "Racha", "Samegrelo"];
  winterActivitiesMeta.seasons = [];
  winterActivitiesMeta.tourType = [];
  winterActivitiesMeta.groupSize = "";
  winterActivitiesMeta.startEnd = "";
  winterActivitiesMeta.familyFriendly = false;
}

// The Bakhmaro brief specifies two winter days and Kutaisi return, but no group limit or private/group format.
const bakhmaroSnowshoeingMeta = tourMetaMap["snowshoeing-bakhmaro-sunset-hill"];
if (bakhmaroSnowshoeingMeta) {
  bakhmaroSnowshoeingMeta.difficulty = "easy";
  bakhmaroSnowshoeingMeta.days = 2;
  bakhmaroSnowshoeingMeta.durationKey = "2-4-days";
  bakhmaroSnowshoeingMeta.regions = ["Guria"];
  bakhmaroSnowshoeingMeta.seasons = ["winter"];
  bakhmaroSnowshoeingMeta.tourType = [];
  bakhmaroSnowshoeingMeta.groupSize = "";
  bakhmaroSnowshoeingMeta.startEnd = "Kutaisi - Kutaisi";
  bakhmaroSnowshoeingMeta.familyFriendly = false;
}

// This brief specifies Kutaisi departure, but no group limit, season or private/group format.
const guriaAdjaraMeta = tourMetaMap["overland-guria-to-upper-adjara"];
if (guriaAdjaraMeta) {
  guriaAdjaraMeta.regions = ["Guria", "Adjara", "Samtskhe-Javakheti"];
  guriaAdjaraMeta.startEnd = "Kutaisi - Kutaisi";
  guriaAdjaraMeta.groupSize = "";
  guriaAdjaraMeta.seasons = [];
  guriaAdjaraMeta.tourType = [];
}

// The Authentic Racha Ghebi brief specifies 7 days, Upper Racha (Ghebi, 1,350 m), 6-30 group size, light trekking, and private/semi-private format, without restricting seasons.
const ghebiMeta = tourMetaMap["authentic-racha-village-life-in-ghebi"];
if (ghebiMeta) {
  ghebiMeta.difficulty = "easy";
  ghebiMeta.days = 7;
  ghebiMeta.durationKey = "5-plus-days";
  ghebiMeta.regions = ["Racha"];
  ghebiMeta.seasons = [];
  ghebiMeta.tourType = ["private", "group"];
  ghebiMeta.groupSize = "6-30";
  ghebiMeta.startEnd = "Ghebi";
  ghebiMeta.familyFriendly = true;
}

const tbilisiKakhetiMeta = tourMetaMap["tbilisi-kakheti"];
if (tbilisiKakhetiMeta) {
  tbilisiKakhetiMeta.difficulty = "easy";
  tbilisiKakhetiMeta.days = 4;
  tbilisiKakhetiMeta.durationKey = "2-4-days";
  tbilisiKakhetiMeta.regions = ["Tbilisi", "Kakheti"];
  tbilisiKakhetiMeta.seasons = ["spring", "summer", "autumn", "winter"];
  tbilisiKakhetiMeta.tourType = ["private", "group"];
  tbilisiKakhetiMeta.groupSize = "1-10";
  tbilisiKakhetiMeta.startEnd = "Tbilisi - Tbilisi";
  tbilisiKakhetiMeta.familyFriendly = true;
}

const culturalMetaOverrides: Record<string, Partial<TourMeta>> = {
  "kutaisi-bakuriani-batumi": {
    difficulty: "easy",
    days: 7,
    durationKey: "5-plus-days",
    regions: ["Imereti", "Samtskhe-Javakheti", "Adjara", "Samegrelo"],
    seasons: ["spring", "summer", "autumn", "winter"],
    tourType: ["private", "group"],
    groupSize: "1-6",
    startEnd: "Kutaisi - Kutaisi",
    familyFriendly: true,
  },
  "kutaisi-martvili-batumi": {
    difficulty: "easy",
    days: 3,
    durationKey: "2-4-days",
    regions: ["Imereti", "Samegrelo", "Adjara"],
    seasons: ["spring", "summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "2-10",
    startEnd: "Kutaisi - Kutaisi",
    familyFriendly: true,
  },
  "tbilisi-kazbegi": {
    difficulty: "easy",
    days: 5,
    durationKey: "5-plus-days",
    regions: ["Tbilisi", "Kazbegi", "Gudauri"],
    seasons: ["spring", "summer", "autumn", "winter"],
    tourType: ["private", "group"],
    groupSize: "1-10",
    startEnd: "Tbilisi - Tbilisi",
    familyFriendly: true,
  },
  "tbilisi-kazbegi-borjomi-bakuriani": {
    difficulty: "easy",
    days: 7,
    durationKey: "5-plus-days",
    regions: ["Tbilisi", "Kazbegi", "Samtskhe-Javakheti"],
    seasons: ["spring", "summer", "autumn", "winter"],
    tourType: ["private", "group"],
    groupSize: "1-8",
    startEnd: "Tbilisi - Tbilisi",
    familyFriendly: true,
  },
  "batumi-mestia": {
    difficulty: "easy",
    days: 7,
    durationKey: "5-plus-days",
    regions: ["Adjara", "Svaneti"],
    seasons: ["spring", "summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "1-6",
    startEnd: "Batumi - Batumi",
    familyFriendly: true,
  },
  "batumi-borjomi-bakuriani": {
    difficulty: "easy",
    days: 7,
    durationKey: "5-plus-days",
    regions: ["Adjara", "Imereti", "Samegrelo", "Samtskhe-Javakheti"],
    seasons: ["spring", "summer", "autumn", "winter"],
    tourType: ["private", "group"],
    groupSize: "2-8",
    startEnd: "Batumi - Batumi",
    familyFriendly: true,
  },
  "batumi-svaneti": {
    difficulty: "easy",
    days: 5,
    durationKey: "5-plus-days",
    regions: ["Adjara", "Svaneti"],
    seasons: ["spring", "summer", "autumn"],
    tourType: ["private", "group"],
    groupSize: "1-10",
    startEnd: "Batumi - Batumi",
    familyFriendly: true,
  },
};

for (const [slug, patch] of Object.entries(culturalMetaOverrides)) {
  if (tourMetaMap[slug]) Object.assign(tourMetaMap[slug], patch);
}

export const getTourMeta = (slug: string): TourMeta =>
  tourMetaMap[slug] ?? {
    slug,
    categories: ["cultural-wine-tours"],
    difficulty: "moderate",
    days: 1,
    durationKey: "1-day",
    regions: [],
    seasons: ["summer"],
    tourType: ["private"],
    familyFriendly: false,
    gmga: false,
    price: null,
    groupSize: "2-10",
    startEnd: "Tbilisi - Tbilisi",
  };

export const getToursByCategory = (slug: string): Tour[] =>
  tours.filter((t) => getTourMeta(t.slug).categories.includes(slug as CategorySlug));

/* ------------------------------------------------------------------ *
 * Content parsing (works on the localized text, so EN + KA both work)
 * ------------------------------------------------------------------ */

const isHeadingLine = (line: string) =>
  line.length <= 64 && !/[.,;]$/.test(line) && !/^[-•✓]/.test(line);

const gearHeading = /what to bring|what to pack|gear|equipment|აღჭურვილობ|თან იქონი|რა წავიღ|რა წაიღ|რას წაიღ/i;
const highlightHeading =
  /why choose|highlights|what makes|who is this tour for|რატომ|მთავარი|ღირსშესანიშნა|ვისთვის/i;
const skipHeading = /difficulty & terrain|safety first|სირთულე|უსაფრთხოებ/i;

/** Headings whose content is already rendered in dedicated blocks (price, difficulty,
 *  included / excluded, gear, highlights) - they get cut from the overview text. */
const overviewCutHeading =
  /^(?:.{0,70})(what to bring|what to pack|gear list|equipment list|why choose|highlights|what makes|who is this tour for|difficulty|terrain|safety first|price|cost|what'?s included|what is included|included|excluded|not included|itinerary|აღჭურვილობ|თან იქონი|რა წავიღ|რა წაიღ|რას წაიღ|რატომ|მთავარი მომენტ|ღირსშესანიშნა|ვისთვის|სირთულე|რელიეფ|უსაფრთხოებ|ფასი|ღირებულებ|რა შედის|არ შედის|მარშრუტ)/i;

/** Sentences/lines that begin a "meta" block even when they are long paragraphs. */
const overviewCutStart =
  /^\s*(what to bring|what to pack|why choose|highlights|who is this tour for|difficulty|safety first|price|cost|what'?s included|what is included|included|excluded|not included|რა უნდა წამოიღ|რა წავიღ|რა წაიღ|რას წაიღ|რა უნდა იქონი|თან იქონი|აღჭურვილობ|ვისთვის|სირთულე|უსაფრთხოებ|ფასი|ფასში|ღირებულებ|რა შედის|რა არ შედის|არ შედის|რატომ)/i;

/** Keeps only the descriptive intro of the overview. */
export const parseOverviewText = (overview: string): string => {
  const lines = overview.split("\n");
  const out: string[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      out.push("");
      continue;
    }
    if (overviewCutStart.test(line)) break;
    if (line.length <= 80 && overviewCutHeading.test(line)) break;
    out.push(line);
  }
  const text = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  return text || overview.split("\n").map((l) => l.trim()).filter(Boolean)[0] || overview;
};


const sectionLines = (text: string, headingRe: RegExp): string[] => {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const out: string[] = [];
  let capture = false;
  for (const line of lines) {
    if (headingRe.test(line) && line.length <= 80) {
      capture = true;
      continue;
    }
    if (capture) {
      if (isHeadingLine(line) && (gearHeading.test(line) || highlightHeading.test(line) || skipHeading.test(line))) {
        capture = false;
        continue;
      }
      if (line.length > 180) {
        capture = false;
        continue;
      }
      out.push(line.replace(/^[-•✓]\s*/, ""));
    }
  }
  return out;
};

const dedupe = (arr: string[]) => Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));

/** Overview text with every dedicated-block section (gear list, difficulty, inclusions,
 *  price...) removed - list items from those blocks must never leak into highlights. */
const overviewIntro = (overview: string): string => {
  const out: string[] = [];
  for (const raw of overview.split("\n")) {
    const line = raw.trim();
    if (overviewCutStart.test(line)) break;
    if (line.length <= 80 && overviewCutHeading.test(line)) break;
    out.push(line);
  }
  return out.join("\n");
};

export const parseHighlights = (overview: string, excerpt: string): string[] => {
  let picked = sectionLines(overview, highlightHeading);
  if (picked.length < 3) {
    const lines = overviewIntro(overview).split("\n").map((l) => l.trim()).filter(Boolean);
    const short = lines.filter((l) => l.length > 12 && l.length <= 120 && !/[:]$/.test(l));
    picked = picked.concat(short.slice(0, 8));
  }
  const out = dedupe(picked).filter((l) => !gearHeading.test(l));
  if (!out.length && excerpt) return [excerpt];
  return out.slice(0, 8);
};

export const parseGear = (overview: string): string[] =>
  dedupe(sectionLines(overview, gearHeading)).slice(0, 12);

export const parseItinerary = (itinerary: string, lang: Lang, isSingleDay = false): ItineraryStep[] => {
  if (!itinerary?.trim()) return [];
  const blocks = itinerary.split(/\n\s*\n+/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block, i) => {
    const firstBreak = block.indexOf("\n");
    const head = (firstBreak === -1 ? block : block.slice(0, firstBreak)).trim();
    const rest = firstBreak === -1 ? "" : block.slice(firstBreak + 1).trim();
    const colon = head.indexOf(":");
    let title = head;
    let body = rest;
    if (colon > 0 && colon < 110) {
      title = head.slice(0, colon).trim();
      body = [head.slice(colon + 1).trim(), rest].filter(Boolean).join("\n");
    }
    const usesStage = isSingleDay && blocks.length > 1 && !/^(day|დღე)\s*\d+/i.test(title);
    return {
      label: usesStage
        ? (lang === "ka" ? `ეტაპი ${i + 1}` : `Stage ${i + 1}`)
        : (lang === "ka" ? `დღე ${i + 1}` : `Day ${i + 1}`),
      title,
      body,
    };
  });
};

export const parseTourContent = (tour: Tour, lang: Lang): ParsedTourContent => {
  const editorial = getTourEditorial(tour.slug);
  if (editorial) {
    return {
      title: editorial.title[lang],
      subtitle: editorial.excerpt[lang],
      overview: editorial.overview[lang],
      highlights: editorial.highlights[lang],
      itinerary: editorial.itinerary[lang],
      includes: editorial.includes[lang],
      excludes: editorial.excludes[lang],
      gear: editorial.gear[lang],
      faqs: editorial.faqs[lang],
      duration: editorial.duration[lang],
      difficultyLabel: editorial.difficultyLabel[lang],
    };
  }
  const L = localizeTour(tour, lang);
  const X = localizeTourExtra(tour, lang);
  const meta = getTourMeta(tour.slug);
  return {
    title: L.title,
    subtitle: L.excerpt,
    overview: tour.slug === "kakhisi-lake-trek" ? L.overview : parseOverviewText(L.overview),
    highlights: parseHighlights(L.overview, L.excerpt),
    itinerary: parseItinerary(X.itinerary, lang, meta.days === 1),
    includes: X.costIncludes ?? [],
    excludes: X.costExcludes ?? [],
    gear: tour.slug === "kakhisi-lake-trek"
      ? [lang === "ka" ? "ეკიპირება- სრული სალაშქრო აღჭურვილობა !" : "Equipment - full hiking equipment!"]
      : parseGear(L.overview),
    faqs: X.faqs ?? [],
    duration: L.duration || (meta.days === null ? "" : lang === "ka" ? `${meta.days} დღე` : `${meta.days} days`),
    difficultyLabel: tour.slug === "snowshoeing-bakhmaro-sunset-hill"
      ? L.difficulty
      : meta.difficulty === null ? "" : difficultyLabels[meta.difficulty][lang],
  };
};

/* ------------------------------------------------------------------ *
 * Related tours by geographic proximity / shared tags
 * ------------------------------------------------------------------ */

export const getRelatedTours = (slug: string, limit = 4): Tour[] => {
  const base = getTourMeta(slug);
  return tours
    .filter((t) => t.slug !== slug)
    .map((t) => {
      const m = getTourMeta(t.slug);
      const regionScore = m.regions.filter((r) => base.regions.includes(r)).length * 3;
      const catScore = m.categories.filter((c) => base.categories.includes(c)).length * 2;
      const durScore = m.durationKey === base.durationKey ? 1 : 0;
      return { tour: t, score: regionScore + catScore + durScore };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.tour);
};

export const priceBounds = (() => {
  const priced = tours.map((t) => t.price).filter((p): p is number => typeof p === "number");
  if (!priced.length) return { min: 0, max: 5000, hasPrices: false };
  return { min: Math.min(...priced), max: Math.max(...priced), hasPrices: true };
})();
