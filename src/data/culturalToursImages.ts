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
  // Expanded curated landmarks & user Svaneti frames
  "old-tbilisi-abanotubani",
  "tbilisi-peace-narikala",
  "tbilisi-sunset-skyline",
  "sameba-tbilisi-dusk",
  "mtskheta-jvari-confluence",
  "svetitskhoveli-cathedral",
  "sighnaghi-alazani-view",
  "sighnaghi-town-hills",
  "kakheti-mosmieri-vineyard",
  "alaverdi-monastery",
  "vardzia-cave-city",
  "khertvisi-fortress",
  "gelati-monastery",
  "makhuntseti-waterfall",
  "batumi-black-sea-sunset",
  "martvili-emerald-boats",
  "borjomi-central-park",
  "svaneti-ushguli-morning",
  "svaneti-lamaria-gold",
  "svaneti-koruldi-autumn",
] as const;

type Landmark = (typeof LANDMARKS)[number];

const img = (slug: Landmark) => `/images/tours/georgia-cultural/${slug}.webp`;
const prev = (slug: Landmark) => `/images/tours/georgia-cultural/${slug}-preview.webp`;

export const culturalToursPreviewMap: Record<string, string> = Object.fromEntries(
  LANDMARKS.map((slug) => [img(slug), prev(slug)]),
);

export const tbilisiKakhetiExpandedImages: string[] = [
  ...tbilisiKakhetiImages,
  img("sighnaghi-alazani-view"),
  img("kakheti-mosmieri-vineyard"),
  img("old-tbilisi-abanotubani"),
  img("alaverdi-monastery"),
  img("tbilisi-peace-narikala"),
  img("mtskheta-jvari-confluence"),
  img("sighnaghi-town-hills"),
];

export const kutaisiBakurianiBatumiImages: string[] = [
  img("rabati-day"),
  img("borjomi-central-park"),
  img("vardzia-cave-city"),
  img("bakuriani-pines"),
  img("makhuntseti-bridge"),
  img("makhuntseti-waterfall"),
  img("martvili-emerald-boats"),
  img("gelati-monastery"),
  img("batumi-black-sea-sunset"),
  img("borjomi-park"),
];

export const kutaisiMartviliBatumiImages: string[] = [
  img("martvili-emerald-boats"),
  img("martvili-canyon"),
  img("prometheus-cave"),
  img("gelati-monastery"),
  img("bagrati-cathedral"),
  img("batumi-botanical"),
  img("batumi-ali-nino"),
  img("batumi-black-sea-sunset"),
  img("makhuntseti-waterfall"),
  img("batumi-boulevard"),
];

export const tbilisiKazbegiImages: string[] = [
  img("gergeti-kazbek"),
  img("ananuri-zhinvali"),
  img("mtskheta-jvari-confluence"),
  img("svetitskhoveli-cathedral"),
  img("gudauri-panorama"),
  img("gveleti-waterfall"),
  img("dariali-gorge"),
  img("tbilisi-sunset-skyline"),
  img("old-tbilisi-abanotubani"),
  img("tbilisi-peace-narikala"),
];

export const tbilisiKazbegiBorjomiBakurianiImages: string[] = [
  img("ananuri-zhinvali"),
  img("gergeti-kazbek"),
  img("borjomi-central-park"),
  img("borjomi-forest"),
  img("bakuriani-pines"),
  img("uplistsikhe-caves"),
  img("mtskheta-jvari-confluence"),
  img("svetitskhoveli-cathedral"),
  img("tbilisi-sunset-skyline"),
  img("rabati-day"),
];

export const batumiMestiaImages: string[] = [
  img("svaneti-ushguli-morning"),
  img("batumi-skyline"),
  img("svaneti-lamaria-gold"),
  img("makhuntseti-bridge"),
  img("mestia-towers"),
  img("svaneti-koruldi-autumn"),
  img("batumi-black-sea-sunset"),
  img("makhuntseti-waterfall"),
  img("mestia-twilight"),
  img("ushguli-shkhara"),
];

export const batumiBorjomiBakurianiImages: string[] = [
  img("batumi-black-sea-sunset"),
  img("petra-fortress"),
  img("borjomi-central-park"),
  img("vardzia-cave-city"),
  img("khertvisi-fortress"),
  img("bakuriani-pines"),
  img("rabati-dusk"),
  img("borjomi-park"),
  img("batumi-skyline"),
  img("martvili-emerald-boats"),
];

export const batumiSvanetiImages: string[] = [
  img("svaneti-lamaria-gold"),
  img("svaneti-ushguli-morning"),
  img("batumi-boulevard"),
  img("svaneti-koruldi-autumn"),
  img("mestia-towers"),
  img("batumi-black-sea-sunset"),
  img("mestia-twilight"),
  img("ushguli-shkhara"),
  img("ushguli-valley"),
  img("batumi-botanical"),
];

export const grandGeorgiaTourImages: string[] = [
  img("tbilisi-sunset-skyline"),
  img("gergeti-kazbek"),
  img("sighnaghi-alazani-view"),
  img("mtskheta-jvari-confluence"),
  img("rabati-dusk"),
  img("vardzia-cave-city"),
  img("martvili-emerald-boats"),
  img("gelati-monastery"),
  img("batumi-ali-nino"),
  img("kakheti-mosmieri-vineyard"),
  tbilisiKakhetiImages[1],
  img("sameba-tbilisi-dusk"),
];
