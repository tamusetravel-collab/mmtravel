import { getToursByCategory } from "@/data/tourMeta";
import { Mountain, Compass, Truck, Waves, Grape, Snowflake, Flashlight, Droplets, type LucideIcon } from "lucide-react";
import { images } from "@/data/images";
import { raftingCategoryCover } from "@/data/rachaRaftingTourImages";
import { canyoningCategoryCover } from "@/data/shkhmeriCanyoningTourImages";
import { mountainExpeditionsCover } from "@/data/mountKazbekTourImages";
import { svanetiSevenDaySkiImages } from "@/data/svanetiSkiTourImages";
import { tours, type Tour } from "@/data/tours";

export interface AdventureCategory {
  slug: string;
  title: { en: string; ka: string };
  description: { en: string; ka: string };
  icon: LucideIcon;
  image: string;
  keywords: string[];
}

export const adventureCategories: AdventureCategory[] = [
  {
    slug: "trekking",
    title: { en: "Trekking", ka: "ტრეკინგი" },
    description: {
      en: "Multi-day mountain trails, alpine lakes, and remote passes across the Caucasus.",
      ka: "მრავალდღიანი ბილიკები, ალპური ტბები და უღელტეხილები კავკასიონზე.",
    },
    icon: Compass,
    image: images.categoryTrekking,
    keywords: ["trek", "hike", "hiking", "trekking", "lakes", "trail"],
  },
  {
    slug: "ski-tour",
    title: { en: "Ski Tour", ka: "სკიტური" },
    description: {
      en: "Guided backcountry ski touring, splitboarding, and deep Caucasus powder in Svaneti and Gudauri with IFMGA ski guides.",
      ka: "ბექქანთრი სკიტური, სპლიტბორდინგი და გაუკვალავი თოვლი სვანეთსა და გუდაურში IFMGA სქი-გიდებთან ერთად.",
    },
    icon: Snowflake,
    image: svanetiSevenDaySkiImages[0],
    keywords: ["ski", "ski tour", "freeride", "backcountry", "splitboard", "powder", "gudauri", "svaneti"],
  },
  {
    slug: "mountain-expeditions",
    title: { en: "Mountain Expeditions", ka: "სამთო ექსპედიციები" },
    description: {
      en: "High-altitude glacier ascents and 4,000m-5,000m+ Caucasian summits led by IFMGA mountain guides with structured acclimatization.",
      ka: "მაღალმთიანი მყინვარული ასვლები და 4,000-5,000 მ+ კავკასიონის მწვერვალები IFMGA სერტიფიცირებულ სამთო გიდებთან ერთად.",
    },
    icon: Mountain,
    image: mountainExpeditionsCover,
    keywords: ["expedition", "summit", "peak", "glacier", "kazbek", "climb", "mountaineering", "5054"],
  },
  {
    slug: "overland-tours",
    title: { en: "Overland Tours", ka: "ოვერლენდ (4x4) ტურები" },
    description: {
      en: "4x4 off-road routes into remote mountain valleys and semi-desert landscapes.",
      ka: "4x4 ოფროუდ მარშრუტები შორეულ მთის ხეობებსა და ნახევარუდაბნოში.",
    },
    icon: Truck,
    image: images.categoryOverland,
    keywords: ["jeep", "4x4", "overland", "off-road", "road trip", "drive"],
  },
  {
    slug: "rafting",
    title: { en: "Rafting", ka: "რაფტინგი" },
    description: {
      en: "Guided whitewater rafting on Georgia's mountain rivers for beginners and experienced paddlers.",
      ka: "რაფტინგი საქართველოს მთის მდინარეებზე დამწყებთათვის და გამოცდილთათვის.",
    },
    icon: Waves,
    image: raftingCategoryCover,
    keywords: ["raft", "rafting", "kayak", "river", "canyon", "boating"],
  },
  {
    slug: "canyoning",
    title: { en: "Canyoning", ka: "კანიონინგი" },
    description: {
      en: "Abseiling down waterfalls, narrow gorges, and natural rock pools with certified guides.",
      ka: "ჩანჩქერებზე დაშვება, ვიწრო კანიონები და ბუნებრივი აუზები სერტიფიცირებულ გიდებთან.",
    },
    icon: Droplets,
    image: canyoningCategoryCover,
    keywords: ["canyoning", "canyon", "waterfall", "gorge"],
  },
  {
    slug: "speleology",
    title: { en: "Speleology", ka: "სპელეო ტურები" },
    description: {
      en: "Wild karst caves, subterranean rivers, and unlit limestone galleries across Imereti and Samegrelo with full caving gear.",
      ka: "ველური კარსტული მღვიმეები, მიწისქვეშა მდინარეები და გაუნათებელი დარბაზები იმერეთსა და სამეგრელოში სრული ეკიპირებით.",
    },
    icon: Flashlight,
    image: images.categorySpeleology,
    keywords: ["speleology", "caving", "cave", "karst", "underground", "spelunking"],
  },
  {
    slug: "cultural-wine-tours",
    title: { en: "Cultural & Wine Tours", ka: "კულტურული და საღვინო ტურები" },
    description: {
      en: "Historic villages, local family wineries, and regional Georgian cuisine.",
      ka: "ისტორიული სოფლები, საოჯახო მარნები და რეგიონული ქართული სამზარეულო.",
    },
    icon: Grape,
    image: images.categoryCulture,
    keywords: ["wine", "cultural", "culture", "heritage", "kakheti", "city", "taj", "paris"],
  },
];

export const getCategory = (slug?: string) =>
  adventureCategories.find((c) => c.slug === slug);

export const getToursForCategory = (slug: string): Tour[] => getToursByCategory(slug);

export const getTotalAdventureTourCount = () => tours.length;
