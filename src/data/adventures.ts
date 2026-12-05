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
      en: "Discover scenic trails, alpine lakes, and pristine mountain wilderness.",
      ka: "მთის ბილიკები, ალპური ტბები და ხელუხლებელი ბუნება.",
    },
    icon: Compass,
    image: images.categoryTrekking,
    keywords: ["trek", "hike", "hiking", "trekking", "lakes", "trail"],
  },
  {
    slug: "mountain-expeditions",
    title: { en: "Mountain Expeditions", ka: "სამთო ექსპედიციები" },
    description: {
      en: "Conquer majestic high peaks with expert mountain guides.",
      ka: "ასვლები მაღალ მწვერვალებზე გამოცდილ მთის გიდებთან ერთად.",
    },
    icon: Mountain,
    image: images.categoryExpeditions,
    keywords: ["expedition", "summit", "peak", "ski", "freeride", "snowshoe", "glacier", "everest", "kazbek"],
  },
  {
    slug: "overland-tours",
    title: { en: "Overland Tours", ka: "ოვერლენდ (4x4) ტურები" },
    description: {
      en: "Off-road journeys exploring remote landscapes and hidden gems.",
      ka: "ოფროუდ მოგზაურობები შორეულ მთიან კუთხეებში, სადაც ჩვეულებრივი მანქანით ვერ მიხვალთ.",
    },
    icon: Truck,
    image: images.categoryOverland,
    keywords: ["jeep", "4x4", "overland", "off-road", "road trip", "drive"],
  },
  {
    slug: "rafting",
    title: { en: "Rafting", ka: "რაფტინგი" },
    description: {
      en: "Thrilling whitewater rapids and breathtaking river canyon adventures.",
      ka: "ჩქარი მთის მდინარეები და კანიონები - ადრენალინის მოყვარულთათვის.",
    },
    icon: Waves,
    image: raftingCategoryCover,
    keywords: ["raft", "rafting", "kayak", "river", "canyon", "boating"],
  },
  {
    slug: "canyoning",
    title: { en: "Canyoning", ka: "კანიონინგი" },
    description: {
      en: "Descend narrow gorges, waterfalls and natural pools with experienced guides.",
      ka: "ვიწრო ხეობები, ჩანჩქერები და ბუნებრივი აუზები - გამოცდილ გიდებთან ერთად.",
    },
    icon: Mountain,
    image: canyoningCategoryCover,
    keywords: ["canyoning", "canyon", "waterfall", "gorge"],
  },
  {
    slug: "cultural-wine-tours",
    title: { en: "Cultural & Wine Tours", ka: "კულტურული და საღვინო ტურები" },
    description: {
      en: "Immerse in ancient heritage, authentic traditions, and world-class wine.",
      ka: "ისტორიული ძეგლები, ადგილობრივი ტრადიციები და ქართული ღვინო.",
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
