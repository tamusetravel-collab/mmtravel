/** Local image assets from mmtravelgeorgia.com - bundled for reliable loading */

import { tobavarchkhiliImages } from "@/data/tobavarchkhiliImages";
import {
  koruldiLakesTourImages,
  mestiaUshguliImages,
  svanetiCulturalImages,
  svanetiTenDayImages,
  chalaadiGlacierImages,
  kelitsadiLakeImages,
  tushetiImages,
} from "@/data/svanetiTourImages";
import { gudauriSkiImages, kazbegiSnowshoeImages } from "@/data/winterTourImages";
import { vashlovaniImages } from "@/data/vashlovaniTourImages";
import { guriaAdjaraImages } from "@/data/guriaAdjaraTourImages";
import { kakhisiImages } from "@/data/kakhisiTourImages";
import { rachaRaftingImages } from "@/data/rachaRaftingTourImages";
import { kutaisiRaftingImages } from "@/data/kutaisiRaftingTourImages";
import { winterActivitiesImages } from "@/data/winterActivitiesTourImages";
import { shkhmeriCanyoningImages } from "@/data/shkhmeriCanyoningTourImages";
import { bakhmaroSnowshoeingImages } from "@/data/bakhmaroSnowshoeingTourImages";
import { authenticRachaGhebiImages } from "@/data/authenticRachaGhebiImages";
import { akhalchalaTsekuriImages } from "@/data/akhalchalaTsekuriImages";
import { mtiralaImages } from "@/data/mtiralaTourImages";
import { okrotskaliImages } from "@/data/okrotskaliTourImages";
import { blackRockLakeImages } from "@/data/blackRockLakeTourImages";
import { mountKazbekImages } from "@/data/mountKazbekTourImages";
import { chaukhiPeaksImages, mountLailaImages, mountTetnuldiImages } from "@/data/alpineExpeditionsImages";
import {
  melouriCaveCover,
  melouriCaveImages,
  muradiCaveCover,
  muradiCaveImages,
  shurubumuCaveCover,
  shurubumuCaveImages,
} from "@/data/speleologyTourImages";
import { georgiaFourByFourImages } from "@/data/georgiaFourByFourTourImages";
import { svanetiSevenDaySkiImages, svanetiNineDaySkiImages } from "@/data/svanetiSkiTourImages";
import {
  tbilisiKakhetiExpandedImages,
  kutaisiBakurianiBatumiImages,
  kutaisiMartviliBatumiImages,
  tbilisiKazbegiImages,
  tbilisiKazbegiBorjomiBakurianiImages,
  batumiMestiaImages,
  batumiBorjomiBakurianiImages,
  batumiSvanetiImages,
  grandGeorgiaTourImages,
} from "@/data/culturalToursImages";

export const images = {
  logo: "/images/logo-mark.png",
  hero: "/images/hero.png",
  aboutHiker: "/images/about-hiker.png",
  kazbegi: "/images/kazbegi.png",
  gudauriSki: "/images/gudauri-ski.png",
  svanetiSki: "/images/svaneti-ski.png",
  skiFreeride: "/images/ski-freeride.png",
  koruldiLakes: "/images/koruldi-lakes.png",
  ushguli: "/images/ushguli.png",
  mountainLake: "/images/mountain-lake.png",
  svanetiPanorama: "/images/svaneti-panorama.png",
  generalHero: "/images/general/general-hero.webp",
  categoryTrekking: "/images/general/category-trekking.webp",
  categoryExpeditions: "/images/general/category-expeditions.webp",
  categoryOverland: "/images/general/category-overland.webp",
  categoryRafting: "/images/general/category-rafting.webp",
  categoryCulture: "/images/general/category-culture.webp",
  categorySpeleology: "/images/general/category-speleology.webp",
  aboutCommunity: "/images/general/about-community.webp",
  aboutGuides: "/images/general/about-guides.webp",
  aboutJoy: "/images/general/about-joy.webp",
  academyHeader: "/images/general/academy-header.webp",
  contactWelcome: "/images/general/contact-welcome.webp",
} as const;

export const FALLBACK_IMAGE = images.hero;

/** Featured image per tour slug - matches mmtravelgeorgia.com homepage cards */
export const tourImageMap: Record<string, string> = {
  "muradi-wild-cave-speleology-tour": muradiCaveCover,
  "melouri-wild-cave-speleology-tour": melouriCaveCover,
  "shurubumu-wild-cave-colchis-forest-tour": shurubumuCaveCover,
  "mount-kazbek-5054m-climb": mountKazbekImages[0],
  "mount-tetnuldi-4858m-climb": mountTetnuldiImages[0],
  "mount-laila-4008m-climb": mountLailaImages[0],
  "chaukhi-massif-juta-climbing": chaukhiPeaksImages[0],
  "black-rock-lake-3-day-trek": blackRockLakeImages[0],
  "okrotskali-lakes-3-day-trek": okrotskaliImages[0],
  "mtirala-national-park-2-day-trek": mtiralaImages[0],
  "authentic-racha-village-life-in-ghebi": authenticRachaGhebiImages[0],
  "akhalchala-tsekuri": akhalchalaTsekuriImages[0],
  "kakhisi-lake-trek": kakhisiImages[0],
  "snowshoeing-bakhmaro-sunset-hill": bakhmaroSnowshoeingImages[0],
  "overland-guria-to-upper-adjara": guriaAdjaraImages[0],
  "vashlovani-2-day-4x4-semi-desert-tour": vashlovaniImages[0],
  "snowshoeing-hike-in-kazbegi": kazbegiSnowshoeImages[0],
  "one-day-ski-tour-in-gudauri": gudauriSkiImages[0],
  "9-day-ski-tour-in-svaneti": svanetiNineDaySkiImages[0],
  "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure": svanetiSevenDaySkiImages[0],
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": koruldiLakesTourImages[0],
  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": svanetiCulturalImages[0],
  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": chalaadiGlacierImages[0],
  "10-day-svaneti-trekking-tour": svanetiTenDayImages[0],
  "mestia-to-ushguli-4-day-classical-trek": mestiaUshguliImages[0],
  "trek-to-kelitsadi-lake": kelitsadiLakeImages[0],
  "trek-to-tobavarchkhili-lake": tobavarchkhiliImages[0],
  "tusheti-4-day-overland-adventure": tushetiImages[0],
  "tbilisi-kakheti": tbilisiKakhetiExpandedImages[0],
  "kutaisi-bakuriani-batumi": kutaisiBakurianiBatumiImages[0],
  "kutaisi-martvili-batumi": kutaisiMartviliBatumiImages[0],
  "tbilisi-kazbegi": tbilisiKazbegiImages[0],
  "tbilisi-kazbegi-borjomi-bakuriani": tbilisiKazbegiBorjomiBakurianiImages[0],
  "batumi-mestia": batumiMestiaImages[0],
  "batumi-borjomi-bakuriani": batumiBorjomiBakurianiImages[0],
  "batumi-svaneti": batumiSvanetiImages[0],
  "10-day-georgia-tour": grandGeorgiaTourImages[0],
  "winter-activities-in-georgia": winterActivitiesImages[0],
  "rafting-in-kutaisi-city": kutaisiRaftingImages[0],
  "rafting-in-racha-lechkhumi": rachaRaftingImages[0],
  "canyoning-dzmuisi-canyon": shkhmeriCanyoningImages[2],
  "canyoning-lekhidari-canyon": shkhmeriCanyoningImages[1],
  "canyoning-shkhmeri-canyon": shkhmeriCanyoningImages[0],
  "9-day-georgia-4x4-off-road-tour": georgiaFourByFourImages[0],
};

/** Gallery extras per tour (excluding featured) */
export const tourGalleryMap: Record<string, string[]> = {
  "muradi-wild-cave-speleology-tour": [...muradiCaveImages.slice(1)],
  "melouri-wild-cave-speleology-tour": [...melouriCaveImages.slice(1)],
  "shurubumu-wild-cave-colchis-forest-tour": [...shurubumuCaveImages.slice(1)],
  "mount-kazbek-5054m-climb": [...mountKazbekImages.slice(1)],
  "mount-tetnuldi-4858m-climb": [...mountTetnuldiImages.slice(1)],
  "mount-laila-4008m-climb": [...mountLailaImages.slice(1)],
  "chaukhi-massif-juta-climbing": [...chaukhiPeaksImages.slice(1)],
  "black-rock-lake-3-day-trek": [...blackRockLakeImages.slice(1)],
  "okrotskali-lakes-3-day-trek": [...okrotskaliImages.slice(1)],
  "mtirala-national-park-2-day-trek": [...mtiralaImages.slice(1)],
  "authentic-racha-village-life-in-ghebi": [...authenticRachaGhebiImages.slice(1)],
  "akhalchala-tsekuri": [...akhalchalaTsekuriImages.slice(1)],
  "tbilisi-kakheti": [...tbilisiKakhetiExpandedImages.slice(1)],
  "kutaisi-bakuriani-batumi": [...kutaisiBakurianiBatumiImages.slice(1)],
  "kutaisi-martvili-batumi": [...kutaisiMartviliBatumiImages.slice(1)],
  "tbilisi-kazbegi": [...tbilisiKazbegiImages.slice(1)],
  "tbilisi-kazbegi-borjomi-bakuriani": [...tbilisiKazbegiBorjomiBakurianiImages.slice(1)],
  "batumi-mestia": [...batumiMestiaImages.slice(1)],
  "batumi-borjomi-bakuriani": [...batumiBorjomiBakurianiImages.slice(1)],
  "batumi-svaneti": [...batumiSvanetiImages.slice(1)],
  "kakhisi-lake-trek": [...kakhisiImages.slice(1)],
  "snowshoeing-bakhmaro-sunset-hill": [...bakhmaroSnowshoeingImages.slice(1)],
  "overland-guria-to-upper-adjara": [...guriaAdjaraImages.slice(1)],
  "vashlovani-2-day-4x4-semi-desert-tour": [...vashlovaniImages.slice(1)],
  "snowshoeing-hike-in-kazbegi": [...kazbegiSnowshoeImages.slice(1)],
  "one-day-ski-tour-in-gudauri": [...gudauriSkiImages.slice(1)],
  "9-day-ski-tour-in-svaneti": [...svanetiNineDaySkiImages.slice(1)],
  "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure": [...svanetiSevenDaySkiImages.slice(1)],
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": [...koruldiLakesTourImages.slice(1)],
  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": [...svanetiCulturalImages.slice(1)],
  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": [...chalaadiGlacierImages.slice(1)],
  "10-day-svaneti-trekking-tour": [...svanetiTenDayImages.slice(1)],
  "mestia-to-ushguli-4-day-classical-trek": [...mestiaUshguliImages.slice(1)],
  "trek-to-kelitsadi-lake": [...kelitsadiLakeImages.slice(1)],
  "trek-to-tobavarchkhili-lake": tobavarchkhiliImages.slice(1),
  "10-day-georgia-tour": [...grandGeorgiaTourImages.slice(1)],
  "winter-activities-in-georgia": [...winterActivitiesImages.slice(1)],
  "rafting-in-kutaisi-city": [...kutaisiRaftingImages.slice(1)],
  "rafting-in-racha-lechkhumi": [...rachaRaftingImages.slice(1)],
  "canyoning-dzmuisi-canyon": [],
  "canyoning-shkhmeri-canyon": [],
  "canyoning-lekhidari-canyon": [],
  "9-day-georgia-4x4-off-road-tour": [...georgiaFourByFourImages.slice(1)],
  "tusheti-4-day-overland-adventure": [...tushetiImages.slice(1)],
};

export const destinationImages = {
  svaneti: images.ushguli,
  kazbegi: images.kazbegi,
  kakheti: images.mountainLake,
  adjara: images.gudauriSki,
  about: images.aboutCommunity,
  aboutGuides: images.aboutGuides,
  academy: images.academyHeader,
  contact: images.contactWelcome,
  experiences: images.svanetiPanorama,
} as const;

export const getTourImage = (slug: string, fallback?: string) =>
  tourImageMap[slug] ?? fallback ?? FALLBACK_IMAGE;

export const getTourGallery = (slug: string, fallbackFeatured?: string) => {
  const featured = getTourImage(slug, fallbackFeatured);
  const extras = tourGalleryMap[slug] ?? [images.hero, images.ushguli, images.kazbegi];
  const limit = extras.length > 7 ? 16 : 6;
  return [featured, ...extras.filter((u) => u !== featured)].slice(0, limit);
};
