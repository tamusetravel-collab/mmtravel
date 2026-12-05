import { tbilisiKakhetiImages } from "@/data/tbilisiKakhetiImages";

const LANDMARKS = [
  "rabati-day",
  "rabati-dusk",
  "martvili-canyon",
  "bagrati-cathedral",
  "prometheus-cave",
  "batumi-skyline",
  "batumi-botanical",
  "batumi-ali-nino",
  "batumi-boulevard",
  "makhuntseti-bridge",
  "petra-fortress",
  "gergeti-kazbek",
  "ananuri-zhinvali",
  "gudauri-panorama",
  "gveleti-waterfall",
  "dariali-gorge",
  "borjomi-park",
  "borjomi-forest",
  "bakuriani-pines",
  "uplistsikhe-caves",
  "mestia-twilight",
  "mestia-towers",
  "ushguli-shkhara",
  "ushguli-valley",
] as const;

type Landmark = (typeof LANDMARKS)[number];

const img = (slug: Landmark) => `/images/tours/georgia-cultural/${slug}.webp`;
const prev = (slug: Landmark) => `/images/tours/georgia-cultural/${slug}-preview.webp`;

export const culturalToursPreviewMap: Record<string, string> = Object.fromEntries(
  LANDMARKS.map((slug) => [img(slug), prev(slug)]),
);

export const kutaisiBakurianiBatumiImages: string[] = [
  img("rabati-day"),
  img("borjomi-park"),
  img("bakuriani-pines"),
  img("makhuntseti-bridge"),
  img("martvili-canyon"),
];

export const kutaisiMartviliBatumiImages: string[] = [
  img("martvili-canyon"),
  img("prometheus-cave"),
  img("batumi-botanical"),
  img("batumi-ali-nino"),
  img("bagrati-cathedral"),
];

export const tbilisiKazbegiImages: string[] = [
  img("gergeti-kazbek"),
  img("ananuri-zhinvali"),
  img("gudauri-panorama"),
  img("gveleti-waterfall"),
  img("dariali-gorge"),
];

export const tbilisiKazbegiBorjomiBakurianiImages: string[] = [
  img("ananuri-zhinvali"),
  img("gergeti-kazbek"),
  img("borjomi-forest"),
  img("bakuriani-pines"),
  img("uplistsikhe-caves"),
];

export const batumiMestiaImages: string[] = [
  img("mestia-twilight"),
  img("batumi-skyline"),
  img("makhuntseti-bridge"),
  img("mestia-towers"),
  img("ushguli-shkhara"),
];

export const batumiBorjomiBakurianiImages: string[] = [
  img("batumi-skyline"),
  img("petra-fortress"),
  img("borjomi-park"),
  img("bakuriani-pines"),
  img("rabati-dusk"),
];

export const batumiSvanetiImages: string[] = [
  img("ushguli-shkhara"),
  img("batumi-boulevard"),
  img("mestia-towers"),
  img("mestia-twilight"),
  img("ushguli-valley"),
];

export const grandGeorgiaTourImages: string[] = [
  img("rabati-dusk"),
  img("gergeti-kazbek"),
  tbilisiKakhetiImages[1],
  img("batumi-ali-nino"),
  img("martvili-canyon"),
];
