import { getToursByCategory } from "@/data/tourMeta";
import { Mountain, Compass, Truck, Waves, Grape, type LucideIcon } from "lucide-react";
import { images } from "@/data/images";
import { raftingCategoryCover } from "@/data/rachaRaftingTourImages";
import { canyoningCategoryCover } from "@/data/shkhmeriCanyoningTourImages";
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
    slug: "mountain-expeditions",
    title: { en: "Mountain Expeditions", ka: "სამთო ექსპედიციები" },
    description: {
      en: "Guided 3000m+ summit ascents with GMGA-certified mountaineering guides.",
      ka: "ასვლები 3000მ+ მწვერვალებზე GMGA-ს სერტიფიცირებულ მთის გიდებთან ერთად.",
    },
    icon: Mountain,
    image: images.categoryExpeditions,
    keywords: ["expedition", "summit", "peak", "ski", "freeride", "snowshoe", "glacier", "everest", "kazbek"],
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
    icon: Mountain,
    image: canyoningCategoryCover,
    keywords: ["canyoning", "canyon", "waterfall", "gorge"],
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

export const getTotalAdventureTourCount = () =>
  adventureCategories.reduce((total, category) => total + getToursForCategory(category.slug).length, 0);
