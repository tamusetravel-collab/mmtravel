const SKI_SLUGS = [
  "svaneti-ski-01",
  "svaneti-ski-02",
  "svaneti-ski-03",
  "svaneti-ski-06",
  "svaneti-ski-07",
  "svaneti-ski-08",
  "svaneti-ski-09",
  "svaneti-ski-10",
  "svaneti-ski-11",
  "svaneti-ski-12",
  "svaneti-ski-13",
  "svaneti-ski-14",
  "svaneti-ski-15",
] as const;

type SkiSlug = (typeof SKI_SLUGS)[number];

const img = (slug: SkiSlug) => `/images/tours/svaneti-ski/${slug}.webp`;
const prev = (slug: SkiSlug) => `/images/tours/svaneti-ski/${slug}-preview.webp`;

export const svanetiSkiPreviewMap: Record<string, string> = Object.fromEntries(
  SKI_SLUGS.map((slug) => [img(slug), prev(slug)]),
);

/** 7-Day Svaneti Freeride & Backcountry Ski Tour (10 curated frames) */
export const svanetiSevenDaySkiImages: string[] = [
  img("svaneti-ski-12"),
  img("svaneti-ski-13"),
  img("svaneti-ski-02"),
  img("svaneti-ski-07"),
  img("svaneti-ski-14"),
  img("svaneti-ski-09"),
  img("svaneti-ski-01"),
  img("svaneti-ski-03"),
  img("svaneti-ski-10"),
  img("svaneti-ski-11"),
];

/** 9-Day Svaneti Ski Touring Expedition (10 curated frames, distinct hero & flow) */
export const svanetiNineDaySkiImages: string[] = [
  img("svaneti-ski-13"),
  img("svaneti-ski-06"),
  img("svaneti-ski-14"),
  img("svaneti-ski-02"),
  img("svaneti-ski-11"),
  img("svaneti-ski-15"),
  img("svaneti-ski-08"),
  img("svaneti-ski-03"),
  img("svaneti-ski-09"),
  img("svaneti-ski-12"),
];
