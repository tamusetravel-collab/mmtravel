import { images } from "@/data/images";
import type { Lang } from "@/i18n/translations";

export type BlogCategory = "winter" | "trekking" | "canyoning-rafting" | "travel-tips";

export interface BlogPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface BlogGalleryPhoto {
  src: string;
  orientation: "landscape" | "portrait";
  alt: { en: string; ka: string };
  caption: { en: string; ka: string };
}

export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | {
      type: "photo-grid";
      images: BlogPhoto[];
      aspect?: "portrait" | "landscape";
      caption?: string;
    };

export interface QuickFactItem {
  label: string;
  value: string;
}

export interface BlogLocalizedContent {
  title: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  quickFacts?: QuickFactItem[];
  blocks: BlogBlock[];
}

export interface BlogPost {
  slug: string;
  category: BlogCategory;
  publishedAt: string; // ISO date: YYYY-MM-DD
  readingTimeMinutes: number;
  author: {
    en: string;
    ka: string;
  };
  coverImage: string;
  coverImageFallback?: string;
  coverImageAlt: {
    en: string;
    ka: string;
  };
  relatedTourSlugs: string[];
  priceHighlight?: { en: string; ka: string };
  galleryTitle?: { en: string; ka: string };
  gallery?: BlogGalleryPhoto[];
  en: BlogLocalizedContent;
  ka: BlogLocalizedContent;
}

export const BLOG_DEFAULT_AUTHOR = {
  en: "MM Travel Georgia - GMGA Guides",
  ka: "MM Travel Georgia - GMGA გიდები",
} as const;

export const blogCategories: { id: BlogCategory; label: { en: string; ka: string } }[] = [
  { id: "winter", label: { en: "Winter", ka: "ზამთარი" } },
  { id: "trekking", label: { en: "Trekking", ka: "ტრეკინგი" } },
  { id: "canyoning-rafting", label: { en: "Canyoning & Rafting", ka: "კანიონინგი და რაფტინგი" } },
  { id: "travel-tips", label: { en: "Travel Tips", ka: "სამოგზაურო რჩევები" } },
];

/**
 * Add new blog articles to this array.
 * Every article automatically appears on /blog, gets its own /blog/:slug page,
 * generates BlogPosting JSON-LD metadata, and is added to public/sitemap.xml.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "georgia-hiking-trail-markers-and-mountaineering-grades-guide",
    category: "trekking",
    publishedAt: "2026-12-09",
    readingTimeMinutes: 7,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/tours/mestia-ushguli/hero.webp",
    coverImageFallback: images.categoryTrekking,
    coverImageAlt: {
      en: "Mountain hiking trail winding through the alpine valleys of Upper Svaneti in Georgia",
      ka: "სალაშქრო ბილიკი ზემო სვანეთის ალპურ ხეობებში, საქართველო",
    },
    relatedTourSlugs: [
      "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek",
      "mestia-to-ushguli-4-day-classical-trek",
      "trek-to-kelitsadi-lake",
      "mount-kazbek-5054m-climb",
    ],
    galleryTitle: {
      en: "Trails, Passes & Glaciers Across the Georgian Caucasus",
      ka: "ბილიკები, უღელტეხილები და მყინვარები კავკასიონზე",
    },
    gallery: [
      {
        src: "/images/tours/mestia-ushguli/gallery-06.webp",
        orientation: "landscape",
        alt: {
          en: "Well-defined mountain footpath along green valleys in Svaneti",
          ka: "მკაფიო სალაშქრო ბილიკი სვანეთის მთებში",
        },
        caption: {
          en: "Classic valley-to-valley trekking routes in Upper Svaneti.",
          ka: "ზემო სვანეთის კლასიკური სალაშქრო ბილიკები.",
        },
      },
      {
        src: "/images/tours/mestia-ushguli/gallery-08.webp",
        orientation: "landscape",
        alt: {
          en: "Alpine pass traverse with panoramic views of snow-capped Caucasus peaks",
          ka: "ალპური უღელტეხილი კავკასიონის თოვლიანი მწვერვალების ფონზე",
        },
        caption: {
          en: "Above the treeline, stone cairns and GPS tracks become essential.",
          ka: "ტყის ზონის ზემოთ ქვის პირამიდები (ტურები) და ოფლაინ რუკა მთავარი ორიენტირია.",
        },
      },
      {
        src: "/images/tours/mount-kazbek/gallery-03.webp",
        orientation: "landscape",
        alt: {
          en: "Climbers moving across snowy glacier slopes toward Mount Kazbek",
          ka: "მთამსვლელები მყინვარწვერის თოვლიან მყინვარზე",
        },
        caption: {
          en: "Mount Kazbek normal route (2A): glacier travel with crampons, ice axe, and rope team.",
          ka: "მყინვარწვერის კლასიკური მარშრუტი (2A): მყინვარზე გადაადგილება წრიაპებითა და თოკით.",
        },
      },
      {
        src: "/images/tours/mount-kazbek/gallery-05.webp",
        orientation: "landscape",
        alt: {
          en: "High-altitude alpine ridge in the Georgian Caucasus at sunrise",
          ka: "მაღალმთიანი ალპური ქედი კავკასიონზე განთიადისას",
        },
        caption: {
          en: "High-altitude mountaineering routes (1A-6B) demand certified IFMGA leadership.",
          ka: "ალპინისტური მარშრუტები (1A-6B) IFMGA სერტიფიცირებულ გიდსა და სპეც-აღჭურვილობას მოითხოვს.",
        },
      },
    ],
    en: {
      title: "Trail Markers & Alpine Grades in Georgia: Yellow, Red, Blue & 1A-6B Explained",
      excerpt:
        "Ever wondered what the yellow, red, and blue stripes on Georgian trails mean - or what makes Mount Kazbek a 2A while South Ushba is 5A-5B? Here is your complete guide to reading trails and mountaineering routes in the Caucasus.",
      seoTitle: "Georgia Hiking Trail Markers (Yellow, Red, Blue) & 1A-6B Alpine Grades | MM Travel",
      seoDescription:
        "Complete guide to Georgia's official hiking trail colors (yellow, red, blue), signposts, cairns, and Caucasus mountaineering grades from 1A to 6B.",
      quickFacts: [
        { label: "Hiking Trail Colors", value: "Yellow (Easy), Red (Moderate), Blue (Hard)" },
        { label: "Alpine Grading", value: "1A to 6B (Caucasus scale)" },
        { label: "Kazbek Normal Route", value: "Grade 2A (5,054 m)" },
        { label: "Emergency Number", value: "112 (nationwide)" },
      ],
      blocks: [
        {
          type: "p",
          text: "If you have ever hiked in Svaneti, Lagodekhi, Kazbegi, or Racha, you have probably noticed painted stripes on pine trunks and boulders - white-yellow-white, white-red-white, or white-blue-white. And if you have looked into climbing peaks like Kazbek, Tetnuldi, or Ushba, you have seen mysterious codes like 2A, 2B, 4A, or 5B.",
        },
        {
          type: "p",
          text: "Understanding both systems takes five minutes and can save you from accidentally walking onto a technical alpine route you did not sign up for. Let us break down how trail marking and mountaineering grades actually work in Georgia.",
        },
        {
          type: "h2",
          text: "1. Official Hiking Trail Colors in Georgia (Yellow, Red, Blue)",
        },
        {
          type: "p",
          text: "Georgia's state technical regulation for hiking trail planning and marking follows a clear three-color difficulty scale inspired by European alpine standards. The painted markers (usually a colored stripe flanked by white bars) and the tips of wooden or metal signposts tell you immediately what terrain lies ahead:",
        },
        {
          type: "ul",
          items: [
            "Yellow (Easy): Designed for beginners and casual walkers. Clear, well-defined footpaths with gentle grades, no exposure, and minimal technical demand. Great for families and relaxed day hikes.",
            "Red (Moderate / Mountain Trail): Requires normal everyday fitness and sturdy hiking boots. Expect longer ascents, steeper forest or alpine switchbacks, uneven rocky ground, and mountain passes.",
            "Blue (Hard / Alpine Trail): Built for experienced, well-conditioned hikers. Trails may cross loose scree, steep exposed slopes, snow patches early in the season, or unbridged glacial streams where balance and mountain judgment matter.",
          ],
        },
        {
          type: "callout",
          title: "Watch out for a common mix-up!",
          text: "Many visitors from Central Europe assume red means 'longest main trail' and blue means 'easy'. Under Georgia's official difficulty standard, the order from easiest to hardest is Yellow -> Red -> Blue (just like Switzerland's hiking scale). Always check the elevation gain and distance on the signpost, not just the color.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "How official Georgian trail markers look on the ground: color-coded signpost arrows (Yellow, Red, Blue) with the 112 badge, painted rock blazes, and alpine stone cairns above the treeline.",
          images: [
            {
              src: "/images/blog/trail-markers/signpost-markers.webp",
              alt: "Wooden hiking trail signpost with yellow, red, and blue arrow tips, 112 emergency badge, and white-red-white painted rock blaze in the Caucasus",
              caption: "Color-coded signpost arrows (Yellow / Red / Blue), 112 emergency badge & white-red-white rock blaze",
            },
            {
              src: "/images/blog/trail-markers/alpine-cairn-blaze.webp",
              alt: "Stacked stone cairn beside a boulder painted with a horizontal white-blue-white alpine trail blaze in the Georgian Caucasus",
              caption: "Above the treeline: stacked stone cairn ('turi') & white-blue-white alpine trail blaze",
            },
          ],
        },
        {
          type: "h2",
          text: "2. Signposts, Cairns & Why Paint Alone Is Not Enough",
        },
        {
          type: "p",
          text: "At major trail junctions across Georgia's national parks and trekking hubs, standardized signposts display the destination name (in Georgian and English), estimated walking time, distance in kilometers, altitude, and the universal Georgian emergency number: 112.",
        },
        {
          type: "p",
          text: "Above the treeline (around 2,200 m in the Caucasus), there are no trees to paint. Instead, routes rely on painted rocks, tall wooden poles, and stacked stone pyramids called cairns (in Georgian: 'turebi'). However, winter avalanches, grazing cattle, fog, and early-summer snowfields can easily hide markers. Never rely on paint alone - always carry an offline GPS track (OsmAnd, Organic Maps, or Gaia GPS) or hike with a GMGA-certified local guide.",
        },
        {
          type: "h2",
          text: "3. Caucasus Mountaineering Grades: What 1A to 6B Means",
        },
        {
          type: "p",
          text: "Once a route leaves hiking trails behind and enters glaciers, steep snow, rock pitches, or 4,000-5,000 m peaks, trail colors stop and the Caucasus (Russian) Alpine Grading System begins. Every route gets a number from 1 to 6 plus a letter A (lower half of the grade) or B (upper, harder half of the grade). Unlike rock-climbing grades that only measure the hardest single move, this scale measures the entire mountain commitment: steepness, altitude, length, objective hazards, and technical gear required.",
        },
        {
          type: "ul",
          items: [
            "1A - 1B (Introductory Mountaineering): Easy rocky ridges or gentle glacier/snow peaks with minimal technical difficulty, though altitude and weather still require mountain awareness. Example: Mount Layla (4,008 m) normal route (1B), introductory Chaukhi summits.",
            "2A - 2B (Classic Glacier & Snow-Ice Routes): True alpine climbs involving roped glacier travel, crampons, ice axes, crevasse awareness, and steady snow/ice slopes up to 35-45 degrees. Examples: Mount Kazbek (5,054 m) normal route from Bethlemi Hut is 2A; Mount Tetnuldi (4,858 m) normal route is 2B.",
            "3A - 3B (Technical Alpine Ridges): Steeper snow, ice, or rock sections requiring multi-pitch belaying, confident crampon front-pointing, rappelling, and solid prior mountaineering experience. Examples: Technical routes in Chaukhi massif and Svaneti.",
            "4A - 4B (Serious Alpine Faces & Ridges): Sustained, demanding rock, ice, or mixed climbing at high altitude with high physical and technical commitment. Examples: North Ushba (4,690 m) classic route is 4A; Shkhara (5,193 m) classic route is 4B-5A.",
            "5A - 5B (High-Commitment Big Walls & Mixed Routes): Long, steep, technically severe routes often requiring bivouacs on the wall and expert alpine teamwork. Examples: South Ushba (4,710 m) classic routes are 5A-5B.",
            "6A - 6B (Extreme Big-Wall Mountaineering): Multi-day vertical rock and mixed faces at the limit of human endurance - reserved strictly for elite alpinists. Examples: Ushba West Wall and Shkhara South Wall.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/mount-kazbek/gallery-04.webp",
          alt: "Glaciated slopes of Mount Kazbek 5054m along the classic 2A route",
          caption: "Mount Kazbek (5,054 m) via the classic 2A route: the ideal first 5,000-meter glacier expedition when led by an IFMGA guide.",
        },
        {
          type: "h2",
          text: "4. Trekking vs. Mountaineering: Which Guide Certification Matters?",
        },
        {
          type: "p",
          text: "Knowing the difference between a Blue hiking trail and a 2A alpine climb is also about safety and guide qualifications:",
        },
        {
          type: "ul",
          items: [
            "Yellow, Red, and Blue hiking trails: Guided by GMGA-certified trekking guides who know local weather, river crossings, shelters, and trail conditions.",
            "1A to 6B mountaineering and glaciated peaks (like Kazbek, Tetnuldi, or Ushba): Always climb with an IFMGA-certified mountain guide - the highest international qualification for glacier travel, crevasse rescue, and technical rope systems.",
          ],
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "When hiking ends and glacier rope travel begins, specialized equipment and IFMGA expertise keep the ascent safe.",
          images: [
            {
              src: "/images/tours/mount-kazbek/gallery-06.webp",
              alt: "Mountaineers ascending high snowfield above Bethlemi Hut on Mount Kazbek",
              caption: "Glacier discipline above 3,653 m on Mount Kazbek",
            },
            {
              src: "/images/tours/mount-kazbek/gallery-08.webp",
              alt: "Caucasus alpine summit panorama in Georgia",
              caption: "High Caucasus alpine terrain (2A and above)",
            },
          ],
        },
        {
          type: "callout",
          title: "Planning a trek or your first 5,000 m peak in Georgia?",
          text: "Tell us your experience level on WhatsApp and we will match you with the right route - whether that is a scenic Yellow/Red valley trek with a GMGA guide or a 2A glacier expedition on Mount Kazbek with our IFMGA team.",
        },
      ],
    },
    ka: {
      title: "სალაშქრო ბილიკების მარკირება და ალპინისტური კატეგორიები საქართველოში: ყვითელი, წითელი, ლურჯი და 1A-6B",
      excerpt:
        "რას ნიშნავს ხეებსა და ქვებზე დახატული ყვითელი, წითელი და ლურჯი ხაზები საქართველოს ბილიკებზე - და რით განსხვავდება ალპინისტური 2A მყინვარწვერი 5A-5B უშბისგან? სრული და გასაგები გზამკვლევი მოლაშქრეებისთვის.",
      seoTitle: "ბილიკების მარკირება (ყვითელი, წითელი, ლურჯი) და ალპინისტური 1A-6B კატეგორიები | MM Travel",
      seoDescription:
        "საქართველოს სალაშქრო ბილიკების ოფიციალური მარკირების ფერები (ყვითელი, წითელი, ლურჯი), ქვის ტურები და კავკასიონის ალპინისტური მარშრუტების კლასიფიკაცია 1A-დან 6B-მდე.",
      quickFacts: [
        { label: "სალაშქრო ბილიკები", value: "ყვითელი (მარტივი), წითელი (საშუალო), ლურჯი (რთული)" },
        { label: "ალპინისტური სკალა", value: "1A-დან 6B-მდე (კავკასიონის სისტემა)" },
        { label: "მყინვარწვერი (კლასიკა)", value: "კატეგორია 2A (5,054 მ)" },
        { label: "გადაუდებელი დახმარება", value: "112 (მთელ საქართველოში)" },
      ],
      blocks: [
        {
          type: "p",
          text: "თუ ოდესმე გილაშქრია სვანეთში, ლაგოდეხში, ყაზბეგში ან რაჭაში, აუცილებლად შეგინიშნავს ხეებსა და ლოდებზე დახატული ფერადი ზოლები - თეთრ-ყვითელი, თეთრ-წითელი ან თეთრ-ლურჯი. ხოლო თუ მყინვარწვერით, თეთნულდით ან უშბით დაინტერესებულხარ, შეგხვდებოდა ალპინისტური კოდები: 1B, 2A, 4A, 5B.",
        },
        {
          type: "p",
          text: "ორივე სისტემის წაკითხვა სულ 5 წუთში ისწავლება და მთაში უსაფრთხო გადაწყვეტილების მიღებაში დაგეხმარება. მოდი, მარტივად და ზუსტად გავარჩიოთ, რას ნიშნავს თითოეული ფერი და კატეგორია საქართველოში.",
        },
        {
          type: "h2",
          text: "1. სალაშქრო ბილიკების მარკირების ფერები საქართველოში",
        },
        {
          type: "p",
          text: "საქართველოს სახელმწიფო ტექნიკური რეგლამენტის მიხედვით (რომელიც ევროპულ, კერძოდ შვეიცარიულ სტანდარტს ეყრდნობა), ბილიკის ფერადი ზოლები და მიმართულების დაფების წვერები პირდაპირ მარშრუტის სირთულეს გვაჩვენებს:",
        },
        {
          type: "ul",
          items: [
            "ყვითელი (მარტივი ბილიკი): განკუთვნილია დამწყები მოგზაურებისთვის და ოჯახებისთვის. ბილიკი კარგად გამოკვეთილია, ტექნიკურად უმარტივესი და არ საჭიროებს განსაკუთრებულ ფიზიკურ მომზადებას.",
            "წითელი (საშუალო სირთულის მთის ბილიკი): მოითხოვს ნორმალურ ფიზიკურ ფორმას და კარგ სალაშქრო ფეხსაცმელს. გვხვდება შედარებით ციცაბო ან გრძელი აღმართები, ტყისა და ალპური უღელტეხილები.",
            "ლურჯი (რთული / ალპური ბილიკი): გამოცდილი და ძალიან კარგ ფიზიკურ ფორმაში მყოფი მოლაშქრეებისთვის. შეიძლება მოიცავდეს ნაშალებს, ციცაბო ფერდობებს, მდინარის კვეთას ან სეზონის დასაწყისში თოვლიან მონაკვეთებს, სადაც მაქსიმალური სიფრთხილეა საჭირო.",
          ],
        },
        {
          type: "callout",
          title: "ხშირი შეცდომა, რომელსაც ყურადღება უნდა მიაქციო",
          text: "ბევრს ჰგონია, რომ წითელი ყველაზე რთულია და ლურჯი - მარტივი. საქართველოს ოფიციალურ სტანდარტში პირიქითაა: სირთულე იზრდება თანმიმდევრობით ყვითელი -> წითელი -> ლურჯი. გარდა ფერისა, ყოველთვის შეამოწმე მიმართულების დაფაზე მითითებული მანძილი, დრო და სიმაღლის მატება.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "როგორ გამოიყურება სალაშქრო ნიშნულები მთაში: ყვითელ, წითელ და ლურჯწვერიანი მიმართულების დაფა 112-ით, ქვაზე დახატული ზოლები და ალპური ქვის ტური.",
          images: [
            {
              src: "/images/blog/trail-markers/signpost-markers.webp",
              alt: "ხის მიმართულების დაფა ყვითელი, წითელი და ლურჯი წვერებით, 112 ნიშნულით და თეთრ-წითელი ზოლით ქვაზე",
              caption: "მიმართულების დაფა (ყვითელი / წითელი / ლურჯი), 112 ნიშნული და თეთრ-წითელი ზოლი",
            },
            {
              src: "/images/blog/trail-markers/alpine-cairn-blaze.webp",
              alt: "ქვის ტური (პირამიდა) და თეთრ-ლურჯი ალპური ბილიკის ნიშნული კავკასიონის უღელტეხილზე",
              caption: "ტყის ზონის ზემოთ: ქვის ტური (პირამიდა) და თეთრ-ლურჯი ალპური ნიშნული",
            },
          ],
        },
        {
          type: "h2",
          text: "2. მიმართულების დაფები, ქვის ტურები და რატომ არ კმარა მარტო საღებავი",
        },
        {
          type: "p",
          text: "გზაჯვარედინებზე დამონტაჟებულია მიმართულების მაჩვენებელი დაფები, სადაც ქართულად და ინგლისურად წერია დანიშნულების ადგილი, სავარაუდო სავალი დრო, მანძილი, სიმაღლე ზღვის დონიდან და გადაუდებელი დახმარების ნომერი - 112.",
        },
        {
          type: "p",
          text: "ტყის ზონის ზემოთ (დაახლოებით 2,200 მეტრიდან), სადაც ხეები აღარ არის, ბილიკს აღნიშნავენ ქვებზე დახატული ზოლებით, მაღალი ხის ძელებით და ერთმანეთზე დაწყობილი ქვის პირამიდებით - 'ტურებით' (cairns). თუმცა ნისლში, ზვავის შემდეგ ან ადრეულ ზაფხულში თოვლის ქვეშ ნიშნულები ხშირად იმალება. ამიტომ არასდროს დაეყრდნო მხოლოდ საღებავს - აუცილებლად იქონიე ოფლაინ რუკა (OsmAnd, Organic Maps) ან იარე GMGA გიდთან ერთად.",
        },
        {
          type: "h2",
          text: "3. ალპინისტური მარშრუტების კლასიფიკაცია კავკასიონზე: 1A-დან 6B-მდე",
        },
        {
          type: "p",
          text: "იქ, სადაც ჩვეულებრივი სალაშქრო ბილიკი მთავრდება და იწყება მყინვარები, ციცაბო თოვლი, ყინული, კლდე და 4,000-5,000 მეტრიანი მწვერვალები, მოქმედებს კავკასიონის ალპინისტური სკალა - 1-დან 6-მდე ციფრი და ასოები A (შედარებით მარტივი ქვეკატეგორია) ან B (უფრო რთული ქვეკატეგორია). ეს სკალა აფასებს არა ერთ ცალკეულ რთულ მონაკვეთს, არამედ მთლიანი ასვლის სირთულეს, სიგრძეს, სიმაღლესა და ტექნიკურ რისკებს:",
        },
        {
          type: "ul",
          items: [
            "1A - 1B (საწყისი ალპინიზმი): მარტივი თოვლიანი ან კლდოვანი მწვერვალები მინიმალური ტექნიკური დაბრკოლებით, სადაც მაინც აუცილებელია მთის გამოცდილება და აკლიმატიზაცია. მაგალითი: ლაილა (4,008 მ) კლასიკური გზით (1B), ჭაუხის მარტივი მწვერვალები.",
            "2A - 2B (კლასიკური მყინვარული და თოვლ-ყინულოვანი მარშრუტები): ნამდვილი ალპინისტური ასვლები, სადაც საჭიროა წრიაპები, ყინულის ცული, თოკში შეკვრა და ნაპრალების უსაფრთხოება. მაგალითი: მყინვარწვერი (5,054 მ) ბეთლემის ქოხიდან კლასიკური გზით არის 2A; თეთნულდი (4,858 მ) კლასიკური გზით - 2B.",
            "3A - 3B (ტექნიკური ალპური ქედები): უფრო ციცაბო ყინული, კლდე და ქედები, სადაც საჭიროა მრავალთოკიანი დაზღვევა, თოკით დაშვება (აბსეილი) და წინასწარი ალპინისტური გამოცდილება. მაგალითი: ჭაუხისა და სვანეთის ტექნიკური მარშრუტები.",
            "4A - 4B (სერიოზული ტექნიკური კედლები და ქედები): გრძელი, მაღალმთიანი კლდოვან-ყინულოვანი და მიქსტ მარშრუტები მაღალი ფიზიკური და ტექნიკური დატვირთვით. მაგალითი: ჩრდილოეთ უშბა (4,690 მ) კლასიკური გზით - 4A; შხარას (5,193 მ) კლასიკური მარშრუტი - 4B-5A.",
            "5A - 5B (მაღალი სირთულის დიდი კედლები): ხანგრძლივი, ციცაბო და ტექნიკურად ურთულესი მარშრუტები, ხშირად კედელზე ღამისთევით (ბივუაკით). მაგალითი: სამხრეთ უშბის (4,710 მ) კლასიკური გზები - 5A-5B.",
            "6A - 6B (ექსტრემალური, მსოფლიო დონის ალპინიზმი): მრავალდღიანი ვერტიკალური კედლები ადამიანური შესაძლებლობების ზღვარზე - მხოლოდ პროფესიონალი ალპინისტებისთვის. მაგალითი: უშბის დასავლეთის კედელი და შხარას სამხრეთის კედელი.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/mount-kazbek/gallery-04.webp",
          alt: "მყინვარწვერის 2A კლასიკური მარშრუტის მყინვარული ფერდობი",
          caption: "მყინვარწვერი (5,054 მ) კლასიკური 2A მარშრუტით: იდეალური პირველი 5,000-მეტრიანი მწვერვალი IFMGA გიდთან ერთად.",
        },
        {
          type: "h2",
          text: "4. როდის გჭირდება GMGA და როდის IFMGA გიდი?",
        },
        {
          type: "p",
          text: "ბილიკებისა და ალპინისტური კატეგორიების ცოდნა პირდაპირ უკავშირდება გიდის კვალიფიკაციასა და შენს უსაფრთხოებას:",
        },
        {
          type: "ul",
          items: [
            "ყვითელი, წითელი და ლურჯი სალაშქრო ბილიკები: ტურებს უძღვებიან GMGA სერტიფიცირებული სამთო-სალაშქრო გიდები.",
            "1A-დან 6B-მდე ალპინისტური და მყინვარული ასვლები (მყინვარწვერი, თეთნულდი, უშბა): აუცილებელია IFMGA სერტიფიცირებული სამთო გიდი - უმაღლესი საერთაშორისო კვალიფიკაცია მყინვარზე, თოკებთან და ტექნიკურ რელიეფზე მუშაობისთვის.",
          ],
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "სადაც ლაშქრობა მთავრდება და მყინვარზე თოკში შეკვრა იწყება, უსაფრთხოებას IFMGA სტანდარტი უზრუნველყოფს.",
          images: [
            {
              src: "/images/tours/mount-kazbek/gallery-06.webp",
              alt: "მთამსვლელები ბეთლემის ქოხის ზემოთ თოვლიან ფერდობზე",
              caption: "მყინვარზე მოძრაობა 3,653 მეტრის ზემოთ, მყინვარწვერზე",
            },
            {
              src: "/images/tours/mount-kazbek/gallery-08.webp",
              alt: "კავკასიონის მაღალმთიანი მწვერვალების პანორამა",
              caption: "კავკასიონის ალპური ზონა (2A და ზემოთ კატეგორიები)",
            },
          ],
        },
        {
          type: "callout",
          title: "გეგმავ ლაშქრობას ან პირველ 5,000-მეტრიან მწვერვალს?",
          text: "მოგვწერე WhatsApp-ზე შენი გამოცდილების შესახებ და ჩვენი გუნდი ზუსტად შეგირჩევს მარშრუტს - იქნება ეს სვანეთის ყვითელი/წითელი ბილიკი GMGA გიდთან, თუ მყინვარწვერის 2A ექსპედიცია IFMGA გიდთან ერთად.",
        },
      ],
    },
  },
  {
    slug: "how-to-choose-your-tour-fitness-and-packing-guide-georgia",
    category: "travel-tips",
    publishedAt: "2026-12-09",
    readingTimeMinutes: 7,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/tours/okrotskali/hero.webp",
    coverImageFallback: images.categoryTrekking,
    coverImageAlt: {
      en: "Hikers admiring turquoise alpine lakes in Svaneti during a guided mountain trek in Georgia",
      ka: "მოლაშქრეები ალპური ტბების ხედით სვანეთის მთებში, MM Travel-ის ტურზე",
    },
    relatedTourSlugs: [
      "mtirala-national-park-2-day-trek",
      "mestia-to-ushguli-4-day-classical-trek",
      "okrotskali-lakes-3-day-trek",
      "mount-kazbek-5054m-climb",
    ],
    galleryTitle: {
      en: "From Forest Trails to High Passes - Moments from the Field",
      ka: "ტყის ბილიკებიდან მაღალ უღელტეხილებამდე - კადრები ტურებიდან",
    },
    gallery: [
      {
        src: "/images/general/category-trekking.webp",
        orientation: "landscape",
        alt: {
          en: "Hiker silhouette reflected in alpine lake water in Upper Svaneti",
          ka: "მოლაშქრის სილუეტი ალპური ტბის ანარეკლში ზემო სვანეთში",
        },
        caption: {
          en: "When your pace, boots, and layers match the route, you finish the day with energy to spare.",
          ka: "როცა მარშრუტი, ფეხსაცმელი და ჩაცმულობა სწორად არის შერჩეული, დღის ბოლოსაც ენერგიით სავსე ხარ.",
        },
      },
      {
        src: "/images/tours/okrotskali/gallery-03.webp",
        orientation: "landscape",
        alt: {
          en: "Trekking group moving steadily along an alpine ridge in Svaneti",
          ka: "მოლაშქრეების ჯგუფი სვანეთის ალპურ ქედზე",
        },
        caption: {
          en: "Steady rhythm beats speed on multi-day alpine climbs.",
          ka: "მრავალდღიან მთის მარშრუტზე მთავარი სიჩქარე არაა - მთავარია სწორი ტემპი.",
        },
      },
      {
        src: "/images/tours/melouri-cave/gallery-06.webp",
        orientation: "landscape",
        alt: {
          en: "Caver in helmet and headlamp exploring limestone stalactites in Melouri Cave",
          ka: "სპელეო ტურის მონაწილე ჩაფხუტითა და ფანრით მელოურის მღვიმეში",
        },
        caption: {
          en: "Technical gear such as helmets, headlamps, and wetsuits is provided by our team.",
          ka: "ტექნიკურ აღჭურვილობას - ჩაფხუტებს, ფანრებს, კომბინეზონებს - ჩვენი გუნდი გახვედრებთ.",
        },
      },
      {
        src: "/images/general/category-overland.webp",
        orientation: "landscape",
        alt: {
          en: "4x4 expedition vehicles parked across the wide steppe of Vashlovani",
          ka: "4x4 ავტომობილები ვაშლოვნის სტეპებში",
        },
        caption: {
          en: "Want wild Caucasus landscapes with light walking? 4x4 overland routes are built for that.",
          ka: "გინდა ველური ბუნება დიდი ფიზიკური დატვირთვის გარეშე? 4x4 ტურები სწორედ ამისთვისაა.",
        },
      },
    ],
    en: {
      title: "How to Choose the Right Tour in Georgia: Fitness, Layering & Packing Guide",
      excerpt:
        "Not sure if you are ready for Mestia-Ushguli, a wild cave, or Mount Kazbek? Here is our guides' honest handbook on matching routes to your fitness, dressing in 3 smart layers, and packing light without forgetting the essentials.",
      seoTitle: "How to Choose a Tour in Georgia: Fitness & Packing Guide | MM Travel",
      seoDescription:
        "Honest guide from Georgian mountain guides on choosing Easy, Moderate, Challenging, or Hard tours, what to wear in the Caucasus, and how to pack smart.",
      quickFacts: [
        { label: "Difficulty Levels", value: "4 tiers (Easy to Expedition)" },
        { label: "Clothing Rule", value: "3-layer system (no cotton!)" },
        { label: "Footwear", value: "Broken-in grip boots" },
        { label: "Prep Window", value: "3-4 weeks before departure" },
      ],
      blocks: [
        {
          type: "p",
          text: "One of the best things about Georgia is how dramatically the terrain changes in a single afternoon. You can drink morning coffee in a subtropical forest, stand on a windy 2,700-meter pass by lunch, and watch snowfields glow at sunset. That variety is also why choosing the right difficulty level and packing the right layers makes the difference between a trip you remember forever and a day spent counting the kilometers to the finish.",
        },
        {
          type: "p",
          text: "Over 15+ years of guiding in the Caucasus, we have noticed something simple: most travelers do not struggle because they are out of shape - they struggle because they picked a route whose elevation profile surprised them, wore cotton on a windy ridge, or carried twice as much weight as they needed. Here is how to get it right on your first try.",
        },
        {
          type: "h2",
          text: "1. Why 10 km in the Mountains Is Not 10 km in the City",
        },
        {
          type: "p",
          text: "When people look at a tour description and see '12 km', they naturally compare it to a relaxed Saturday walk around town. In the Caucasus, distance is only half the story - elevation gain (how many vertical meters you climb) and trail surface matter far more.",
        },
        {
          type: "ul",
          items: [
            "Every +500 m of vertical climb feels roughly like adding another 5 km of flat walking.",
            "Steep downhills are actually harder on your knees and thighs than the climb up - trekking poles save up to 25% of joint load.",
            "Above 2,500 m, the air holds noticeably less oxygen, so even fit runners feel their breathing speed up on the first day.",
          ],
        },
        {
          type: "callout",
          title: "The 2-minute honest self-check",
          text: "Ask yourself: Can you walk briskly for 3-4 hours with a 6 kg daypack, or climb 5 flights of stairs without needing to stop and catch your breath? If yes, you are already ready for Easy and Moderate routes. If you hike regularly on weekends or train 3+ times a week, Challenging alpine passes are well within reach.",
        },
        {
          type: "h2",
          text: "2. Matching Your Fitness to Our 4 Difficulty Levels",
        },
        {
          type: "h3",
          text: "Easy - Scenery First, Gentle Walking",
        },
        {
          type: "p",
          text: "Ideal for families, first-time hikers, photographers, and anyone who wants deep nature without steep climbs. Expect short walks of 2 to 6 km on clear paths, or 4x4 overland journeys where vehicles handle the climbs. Great picks: Chalaadi Glacier hike, Vashlovani 4x4 semi-desert, Kutaisi city rafting, or our cultural and wine journeys.",
        },
        {
          type: "h3",
          text: "Moderate - Active Days, Cozy Evenings",
        },
        {
          type: "p",
          text: "Built for travelers with normal everyday fitness who enjoy moving for 4 to 6 hours a day with +400 to +700 m of elevation gain. You do not need technical skills - just steady legs and good boots. Great picks: Mtirala National Park (2 days), Mestia to Ushguli (4-day classic with luggage transfer), Kakhisi Lake, or Shurubumu Cave and Colchis Forest.",
        },
        {
          type: "h3",
          text: "Challenging - High Passes & Wild Terrain",
        },
        {
          type: "p",
          text: "Longer 6 to 8 hour days, steeper climbs (+800 to +1,200 m), remote camps or shelters, and rougher trails where weather can shift quickly. Best if you already walk or work out regularly. Great picks: Black Rock Lake (Lagodekhi), Okrotskali Lakes, Tobavarchkhili, Melouri Wild Cave, or Bakhmaro winter snowshoeing.",
        },
        {
          type: "h3",
          text: "Hard / Expedition - Summits & Technical Routes",
        },
        {
          type: "p",
          text: "Designed for experienced mountain lovers ready for high altitude, glacier travel, crampons, ropes, or demanding multi-day endurance. Great picks: Mount Kazbek (5,054 m) with IFMGA guides, Muradi Cave vertical speleology, or Svaneti backcountry ski touring.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "From lush subtropical trails in Mtirala to glacier camps at 3,653 m on Mount Kazbek - picking the right tier makes every trip enjoyable.",
          images: [
            {
              src: "/images/tours/mtirala/hero.webp",
              alt: "Cozy wooden cabins surrounded by lush green forest in Mtirala National Park",
              caption: "Moderate forest trails & cozy overnight stays in Mtirala",
            },
            {
              src: "/images/tours/mount-kazbek/hero.webp",
              alt: "Mountaineers approaching the glaciated slopes of Mount Kazbek at 5,054m",
              caption: "Hard / Expedition: Mount Kazbek 5,054 m with IFMGA guides",
            },
          ],
        },
        {
          type: "h2",
          text: "3. What to Wear: The 3-Layer System That Works in Every Season",
        },
        {
          type: "p",
          text: "Even in July and August, a sunny 26 C morning in the valley can turn into a 7 C windy rain shower on a 2,600 m pass within twenty minutes. Instead of one thick jacket, dress like an onion so you can add or remove a layer in 30 seconds:",
        },
        {
          type: "ol",
          items: [
            "Base Layer (next to skin): Breathable synthetic or merino wool T-shirt / long sleeve. Avoid cotton - cotton absorbs sweat, stays wet, and chills you the moment you stop walking.",
            "Mid Layer (warmth): Lightweight fleece pullover or packable down/synthetic vest. Keeps core warmth during ridge breaks and cool evenings.",
            "Outer Shell (protection): A true waterproof, windproof jacket with a hood (rain poncho is okay for forest trails, but a fitted shell is much better on windy passes).",
            "Bottoms: Quick-dry trekking pants or hiking shorts. Leave heavy blue jeans at home - they restrict movement and take forever to dry if caught in rain.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/black-rock-lake/hero.webp",
          alt: "High mountain ridge above Black Rock Lake in Lagodekhi National Park",
          caption: "High ridges like Lagodekhi and Svaneti can be sunny at noon and misty an hour later - a light windproof shell in your daypack is non-negotiable.",
        },
        {
          type: "h2",
          text: "4. Footwear: The One Thing You Should Never Improvise",
        },
        {
          type: "p",
          text: "If there is a single item that decides how happy you feel on Day 2, it is your shoes. Smooth city sneakers slip on wet grass, mud, and loose limestone scree.",
        },
        {
          type: "ul",
          items: [
            "Choose trail-running shoes with deep lugs for Easy/Moderate day hikes, or mid-cut waterproof trekking boots with ankle support for multi-day treks with a heavier pack.",
            "Never wear brand-new boots straight onto a multi-day trek - walk at least 20-30 km in them beforehand so they mold to your feet.",
            "Pair them with merino wool or synthetic hiking socks, and pack one spare dry pair in a zip bag inside your backpack.",
          ],
        },
        {
          type: "h2",
          text: "5. What to Pack in Your Daypack (and What to Leave Behind)",
        },
        {
          type: "p",
          text: "For day hikes and guesthouse-to-guesthouse treks (like Mestia-Ushguli where luggage transfers separately), a comfortable 20-30 L daypack is all you need. Aim to keep it under 6-7 kg:",
        },
        {
          type: "ul",
          items: [
            "Water: 1.5 to 2 L reusable bottle or hydration bladder (mountain springs are abundant on many routes, and your guide will tell you where to refill).",
            "Sun protection: SPF 50 sunscreen, lip balm, UV sunglasses, and a cap - UV rays are much stronger above 2,000 m even on cloudy days.",
            "Light headlamp + power bank: Cold mountain air drains phone batteries faster than usual.",
            "Snacks & personal meds: Nuts, dried fruit, chocolate, electrolyte sachets, blister plasters (Compeed), and any personal prescriptions.",
            "Leave behind: Heavy denim, multiple 'just in case' sweaters, laptops, and glass bottles.",
          ],
        },
        {
          type: "h2",
          text: "6. Specialized Gear: What MM Travel Provides for You",
        },
        {
          type: "p",
          text: "You do not need to fly to Georgia with technical equipment. Depending on the tour you book, our team supplies and fits all specialized safety gear:",
        },
        {
          type: "ul",
          items: [
            "Speleology & Canyoning: Waterproof caving suits or 5 mm neoprene wetsuits, helmets, dual-beam headlamps, harnesses, and technical ropes.",
            "Rafting: Life jackets, helmets, paddles, wetsuits, and splash jackets.",
            "Camping Treks: Mountain tents, sleeping pads, cooking gear, and shared group safety equipment (sleeping bags and trekking poles can also be arranged on request).",
          ],
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "Different adventures call for different prep - from helmeted wild caves in Imereti to relaxed 4x4 overland routes across Vashlovani.",
          images: [
            {
              src: "/images/tours/melouri-cave/gallery-02.webp",
              alt: "Cavers wearing helmets and headlamps at the mossy entrance of Melouri Cave",
              caption: "Wild cave speleology: bring spare dry socks & clothes, we provide the caving kit",
            },
            {
              src: "/images/tours/vashlovani/hero.webp",
              alt: "4x4 expedition driving through Vashlovani semi-desert canyons in Kakheti",
              caption: "4x4 Overland: minimal physical strain, ideal for any fitness level",
            },
          ],
        },
        {
          type: "h2",
          text: "7. A Simple 4-Week Prep Routine Before You Fly",
        },
        {
          type: "p",
          text: "You do not need a gym membership to get mountain-ready. Four weeks of light consistency makes climbs feel twice as easy:",
        },
        {
          type: "ol",
          items: [
            "Week 1-2: Walk 45-60 minutes 3 times a week at a brisk pace, choosing stairs or uphill streets whenever possible.",
            "Week 2-3: Add 2 short sessions of bodyweight squats, lunges, and step-ups - these specifically protect your knees on long mountain descents.",
            "Week 3-4: Do two 2-3 hour weekend walks wearing the exact boots and a 5-7 kg backpack you plan to bring to Georgia.",
            "Final 3 days: Rest well, hydrate, and trim your toenails short (a classic mountain guide trick that prevents painful downhill bruising!).",
          ],
        },
        {
          type: "callout",
          title: "Still not sure which route fits you best?",
          text: "Message us on WhatsApp with your travel dates, group size, and how active you like to be. Our local guides know every trail personally and will recommend the exact route - and adjust the pace or luggage transfer so you enjoy every kilometer.",
        },
      ],
    },
    ka: {
      title: "როგორ შეარჩიო ტური ფიზიკური მზაობის მიხედვით: ჩაცმისა და ჩალაგების გზამკვლევი",
      excerpt:
        "არ ხარ დარწმუნებული, მესტია-უშგული გირჩევნია, ველური მღვიმე თუ მყინვარწვერი? ჩვენი გიდების პრაქტიკული რჩევები: როგორ შეაფასო საკუთარი ძალები, რა ჩაიცვა 3 ფენის პრინციპით და რა ჩაალაგო ზურგჩანთაში ზედმეტი ტვირთის გარეშე.",
      seoTitle: "როგორ შეარჩიო ტური და რა ჩაიცვა მთაში | MM Travel Georgia",
      seoDescription:
        "MM Travel-ის გიდების პრაქტიკული გზამკვლევი: ტურის სირთულის დონეები, ფიზიკური მომზადება, 3 ფენის ჩაცმის წესი, ფეხსაცმელი და ზურგჩანთის სია.",
      quickFacts: [
        { label: "სირთულის დონეები", value: "4 საფეხური (მარტივიდან ექსპედიციამდე)" },
        { label: "ჩაცმის წესი", value: "3 ფენის პრინციპი (ბამბის გარეშე)" },
        { label: "ფეხსაცმელი", value: "მოჭიდებიანი, წინასწარ მორგებული" },
        { label: "მოსამზადებელი დრო", value: "ტურამდე 3-4 კვირა" },
      ],
      blocks: [
        {
          type: "p",
          text: "საქართველოს მთავარი ხიბლი ისაა, რომ ერთ დღეში შეიძლება სუბტროპიკული ტყიდან 2,700 მეტრზე ქარიან უღელტეხილზე აღმოჩნდე, საღამოს კი თოვლიან მწვერვალებს უყურო. სწორედ ამ მრავალფეროვნების გამო, ტურის სწორად შერჩევა და გამართული ეკიპირება წყვეტს, მოგზაურობა სიამოვნებად დაგამახსოვრდება თუ ფინიშამდე კილომეტრების თვლაში გაატარებ დღეს.",
        },
        {
          type: "p",
          text: "კავკასიონზე 15 წელზე მეტი გამოცდილებით ერთი რამ ზუსტად ვიცით: მოგზაურებს იშვიათად უჭირთ ფიზიკური ფორმის გამო - ყველაზე ხშირი შეცდომა არასწორად შეფასებული სიმაღლის მატება, ბამბის მაისური ქარიან ქედზე ან ზედმეტად მძიმე ზურგჩანთაა. ეს გზამკვლევი დაგეხმარება ყველაფერი პირველივე ჯერზე სწორად დაგეგმო.",
        },
        {
          type: "h2",
          text: "1. რატომ არ არის მთაში 10 კმ იგივე, რაც ქალაქში 10 კმ",
        },
        {
          type: "p",
          text: "ტურის აღწერაში '12 კმ'-ს რომ ვხედავთ, ბუნებრივად ქალაქში სეირნობას ვადარებთ. მთაში კი მხოლოდ მანძილი არაფერს ნიშნავს - მთავარია სიმაღლის მატება (რამდენ მეტრს ავდივართ აღმართზე) და ბილიკის ზედაპირი.",
        },
        {
          type: "ul",
          items: [
            "ყოველი +500 მეტრი აღმართი დატვირთვით დაახლოებით 5 კმ სწორ გზაზე სიარულს უდრის.",
            "ციცაბო დაღმართი მუხლებისთვის ხშირად აღმართზე რთულია - სალაშქრო ჯოხები სახსრებზე დატვირთვას 25%-მდე ამცირებს.",
            "2,500 მეტრის ზემოთ ჰაერი უფრო გაიშვიათებულია, ამიტომ პირველ დღეს მშვიდი ტემპი ყველასთვის მნიშვნელოვანია.",
          ],
        },
        {
          type: "callout",
          title: "2-წუთიანი გულწრფელი თვითშემოწმება",
          text: "ჰკითხე საკუთარ თავს: შეგიძლია 3-4 საათი ენერგიულად იარო 6 კგ ზურგჩანთით, ან 5 სართულზე შეუსვენებლად ახვიდე? თუ კი - მარტივი და საშუალო ტურებისთვის უკვე მზად ხარ. თუ კვირაში 3-ჯერ მაინც ვარჯიშობ ან შაბათ-კვირას ლაშქრობებში დადიხარ, რთული ალპური უღელტეხილებიც თავისუფლად გამოგივა.",
        },
        {
          type: "h2",
          text: "2. სირთულის 4 დონე MM Travel-ზე - რომელია შენი?",
        },
        {
          type: "h3",
          text: "მარტივი (Easy) - მაქსიმალური ხედები, მსუბუქი სიარული",
        },
        {
          type: "p",
          text: "იდეალურია ოჯახებისთვის, დამწყებებისთვის და მათთვის, ვისაც ველური ბუნება დიდი დაღლის გარეშე უნდა. ფეხით სავალი მოკლეა (2-6 კმ) ან ძირითად აღმართებს 4x4 ავტომობილი გადის. საუკეთესო არჩევანი: ჭალაადის მყინვარი, ვაშლოვნის 4x4 ტური, ქუთაისის რაფტინგი და კულტურული მარშრუტები.",
        },
        {
          type: "h3",
          text: "საშუალო (Moderate) - აქტიური დღეები, კომფორტული საღამოები",
        },
        {
          type: "p",
          text: "ჩვეულებრივი ყოველდღიური ფიზიკური ფორმის ადამიანებისთვის, ვისაც დღეში 4-6 საათი სიარული (+400-700 მ აღმართი) სიამოვნებს. ტექნიკური გამოცდილება არ სჭირდება - მხოლოდ კარგი ფეხსაცმელი და სწორი ტემპი. საუკეთესო არჩევანი: მტირალას ეროვნული პარკი (2 დღე), მესტია-უშგული (4 დღე, ბარგის ტრანსფერით), კახისის ტბა, შურუბუმუს მღვიმე.",
        },
        {
          type: "h3",
          text: "რთული (Challenging) - მაღალი უღელტეხილები და ველური ბილიკები",
        },
        {
          type: "p",
          text: "უფრო გრძელი, 6-8 საათიანი დღეები, ციცაბო აღმართები (+800-1,200 მ), კარვები ან მთის თავშესაფრები და სწრაფად ცვალებადი ამინდი. რეკომენდებულია, თუ რეგულარულად მოძრაობ და ვარჯიშობ. საუკეთესო არჩევანი: შავი კლდეების ტბა (ლაგოდეხი), ოქროწყლის ტბები, ტობავარჩხილი, მელოურის ველური მღვიმე, ბახმაროს ზამთრის ტური.",
        },
        {
          type: "h3",
          text: "ექსპედიცია (Hard) - მწვერვალები და ტექნიკური მარშრუტები",
        },
        {
          type: "p",
          text: "მათთვის, ვინც მზადაა მაღალმთიანი სიმაღლისთვის, მყინვარისთვის, თოკებისა და წრიაპებისთვის ან მრავალდღიანი გამძლეობისთვის. საუკეთესო არჩევანი: მყინვარწვერზე ასვლა (5,054 მ) IFMGA გიდებთან, მურადის მღვიმის ვერტიკალური სპელეო ტური, სვანეთის სკიტური.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "მტირალას მწვანე ბილიკებიდან მყინვარწვერის 3,653 მ ბანაკამდე - სწორად შერჩეული დონე ნებისმიერ ტურს სასიამოვნოს ხდის.",
          images: [
            {
              src: "/images/tours/mtirala/hero.webp",
              alt: "ხის კოტეჯები მტირალას ეროვნული პარკის მწვანე ტყეში",
              caption: "საშუალო სირთულე: ტყის ბილიკები და მყუდრო ღამისთევა მტირალაზე",
            },
            {
              src: "/images/tours/mount-kazbek/hero.webp",
              alt: "მთამსვლელები მყინვარწვერის (5,054 მ) მყინვარულ ფერდობზე",
              caption: "ექსპედიცია: მყინვარწვერი 5,054 მ IFMGA გიდებთან ერთად",
            },
          ],
        },
        {
          type: "h2",
          text: "3. რა ჩაიცვა მთაში: 3 ფენის ოქროს წესი",
        },
        {
          type: "p",
          text: "ივლისსა და აგვისტოშიც კი, ბარში მზიანი 26 გრადუსი შეიძლება 2,600 მეტრზე 20 წუთში 7-გრადუსიან ქარსა და წვიმად იქცეს. ერთი სქელი ქურთუკის ნაცვლად ჩაიცვი ფენებად, რომ 30 წამში შეძლო ტემპერატურის რეგულირება:",
        },
        {
          type: "ol",
          items: [
            "პირველი ფენა (ტანზე): სუნთქვადი სინთეტიკური ან მერინოს მატყლის მაისური. მოერიდე ბამბას - ბამბა ოფლს იწოვს, სველი რჩება და გაჩერებისთანავე გაციებს.",
            "მეორე ფენა (სითბო): მსუბუქი ფლისი (fleece) ან თხელი ბუმბულის ჟილეტი/ქურთუკი შესვენებებისა და გრილი საღამოებისთვის.",
            "მესამე ფენა (დაცვა): წყალგაუმტარი და ქარგაუმტარი კაპიუშონიანი ქურთუკი (ტყეში საწვიმარი ლაბადაც გამოდგება, მაგრამ ქარიან ქედზე მემბრანიანი ქურთუკი ბევრად საიმედოა).",
            "შარვალი: სწრაფად გაშრობადი სალაშქრო შარვალი ან შორტი. ჯინსი სახლში დატოვე - მოძრაობას ზღუდავს და დასველებისას ძალიან ნელა შრება.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/black-rock-lake/hero.webp",
          alt: "მაღალმთიანი ქედი შავი კლდეების ტბის თავზე ლაგოდეხში",
          caption: "ლაგოდეხისა და სვანეთის ქედებზე ამინდი საათში რამდენჯერმე იცვლება - მსუბუქი ქარგაუმტარი ქურთუკი ზურგჩანთაში ყოველთვის უნდა გედოს.",
        },
        {
          type: "h2",
          text: "4. ფეხსაცმელი - მთავარი ინვესტიცია შენს კომფორტში",
        },
        {
          type: "p",
          text: "თუ ერთი ნივთი არსებობს, რომელიც ტურის მეორე დღეს შენს განწყობას განსაზღვრავს, ეს ფეხსაცმელია. გლუვძირიანი ქალაქის ბოტასი სველ ბალახზე, ტალახზე და კენჭებზე ადვილად სრიალებს.",
        },
        {
          type: "ul",
          items: [
            "ერთდღიანი და მსუბუქი ლაშქრობებისთვის საკმარისია კარგი მოჭიდების მქონე თრეილ-ბოტასი (trail runners), ხოლო მრავალდღიან მარშრუტებზე - კოჭის დამცავი წყალგაუმტარი სალაშქრო ბათინკი.",
            "არასოდეს წახვიდე მრავალდღიან ტურზე სულ ახალი, გაუცვეთელი ბათინკით - წინასწარ გაიარე მასში მინიმუმ 20-30 კმ, რომ ფეხს მოერგოს.",
            "ჩაიცვი სალაშქრო (მერინოს ან სინთეტიკის) წინდა და ზურგჩანთაში ყოველთვის გქონდეს ერთი სათადარიგო მშრალი წყვილი.",
          ],
        },
        {
          type: "h2",
          text: "5. რა ჩაალაგო ზურგჩანთაში (და რა დატოვო სახლში)",
        },
        {
          type: "p",
          text: "ერთდღიან ტურებზე და საოჯახო სასტუმროებს შორის ლაშქრობებზე (მაგ. მესტია-უშგული, სადაც მთავარი ბარგი მანქანით გადაგვაქვს) 20-30 ლიტრიანი დღის ზურგჩანთა სრულიად საკმარისია. ეცადე წონა 6-7 კგ-ს არ ასცდეს:",
        },
        {
          type: "ul",
          items: [
            "წყალი: 1.5-2 ლიტრიანი ბოთლი ან ჰიდრატორი (მთის ბევრ მარშრუტზე წყაროები გვხვდება და გიდი წინასწარ გეტყვის, სად შეავსო).",
            "მზისგან დაცვა: SPF 50 კრემი, მზის სათვალე და კეპი - 2,000 მეტრის ზემოთ ულტრაიისფერი სხივები ღრუბლიან დღესაც ძლიერია.",
            "პატარა შუბლის ფანარი და Power Bank: სიცივეში ტელეფონის ელემენტი ჩვეულებრივზე სწრაფად ჯდება.",
            "წასახემსებელი და მინი-აფთიაქი: თხილეული, ჩირი, შოკოლადი, ელექტროლიტები, კოჟრის პლასტირები და შენი პირადი მედიკამენტები.",
            "დატოვე სახლში: მძიმე ჯინსები, 3-4 'ყოველი შემთხვევისთვის' სვიტრი, ლეპტოპი და შუშის ბოთლები.",
          ],
        },
        {
          type: "h2",
          text: "6. სპეციალური აღჭურვილობა - რას გახვედრებს MM Travel",
        },
        {
          type: "p",
          text: "ტექნიკური ეკიპირების თრევა საერთოდ არ გჭირდება. ტურის მიხედვით ჩვენი გუნდი ყველა სპეციალურ აღჭურვილობას ადგილზე გაწვდის:",
        },
        {
          type: "ul",
          items: [
            "სპელეო და კანიონინგი: წყალგაუმტარი კომბინეზონები ან 5 მმ ნეოპრენის ჰიდროკოსტიუმები, ჩაფხუტები, მძლავრი ფანრები, სისტემები და თოკები.",
            "რაფტინგი: სამაშველო ჟილეტები, ჩაფხუტები, ნიჩბები და ჰიდრო-ეკიპირება.",
            "კარვებიანი ლაშქრობები: მთის კარვები, პარალონები, სამზარეულოს აღჭურვილობა და ჯგუფური უსაფრთხოების ინვენტარი (საძილე ტომარა და სალაშქრო ჯოხები მოთხოვნით).",
          ],
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "სხვადასხვა ტურს სხვადასხვა მომზადება სჭირდება - იმერეთის ველური მღვიმეებიდან ვაშლოვნის 4x4 მოგზაურობამდე.",
          images: [
            {
              src: "/images/tours/melouri-cave/gallery-02.webp",
              alt: "სპელეო ტურის მონაწილეები ჩაფხუტებით მელოურის მღვიმის შესასვლელთან",
              caption: "სპელეო ტურები: წამოიღე სათადარიგო მშრალი ტანსაცმელი, სპეც-აღჭურვილობა ჩვენზეა",
            },
            {
              src: "/images/tours/vashlovani/hero.webp",
              alt: "4x4 ექსპედიცია ვაშლოვნის ნახევარუდაბნოს კანიონებში",
              caption: "4x4 ავტოტურები: მინიმალური ფიზიკური დატვირთვა, ყველასთვის ხელმისაწვდომი",
            },
          ],
        },
        {
          type: "h2",
          text: "7. მარტივი 4-კვირიანი მომზადება ტურამდე",
        },
        {
          type: "p",
          text: "მთისთვის მოსამზადებლად სპორტდარბაზი აუცილებელი არ არის. ტურამდე 4 კვირაში მცირე რეგულარული აქტივობა აღმართებს ორჯერ გაგიადვილებს:",
        },
        {
          type: "ol",
          items: [
            "1-2 კვირა: კვირაში 3-ჯერ 45-60 წუთი სწრაფი სიარული, შეძლებისდაგვარად აღმართებზე ან კიბეებზე.",
            "2-3 კვირა: დაამატე კვირაში 2-ჯერ მსუბუქი ჩაჯდომები (squats) და ნაბიჯები (lunges) - ეს საუკეთესოდ იცავს მუხლებს დაღმართზე.",
            "3-4 კვირა: გააკეთე ორი 2-3 საათიანი გასეირნება ზუსტად იმ ფეხსაცმლით და 5-7 კგ ზურგჩანთით, რომლითაც ტურზე მოდიხარ.",
            "ბოლო 3 დღე: კარგად გამოიძინე, დალიე საკმარისი წყალი და ფეხის ფრჩხილები მოკლედ დაიჭერი (გიდების გამოცდილი რჩევა, რომელიც დაღმართზე ტკივილს თავიდან აგარიდებს).",
          ],
        },
        {
          type: "callout",
          title: "კიდევ ყოყმანობ, რომელი ტური აირჩიო?",
          text: "მოგვწერე WhatsApp-ზე შენი თარიღები, რამდენი ადამიანი ხართ და რამდენად აქტიური დასვენება გირჩევნია. ჩვენი გიდები ყველა ბილიკს პირადად იცნობენ და ზუსტად შენზე მორგებულ მარშრუტს შეგირჩევენ.",
        },
      ],
    },
  },
  {
    slug: "winter-racha-and-sairme-day-trips-from-kutaisi",
    category: "winter",
    publishedAt: "2026-12-05",
    readingTimeMinutes: 5,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/blog/winter-racha-sairme/racha-01.webp",
    coverImageFallback: images.svanetiSki,
    coverImageAlt: {
      en: "Frozen snow-covered Shaori Lake and snowy Racha mountains under crisp winter blue sky in Georgia",
      ka: "ყინულით დაფარული შაორის ტბა და თოვლიანი რაჭის მთები ზამთრის მოწმენდილი ცის ქვეშ",
    },
    relatedTourSlugs: ["winter-activities-in-georgia"],
    priceHighlight: {
      en: "From $55",
      ka: "55$-დან",
    },
    galleryTitle: {
      en: "More Moments from Winter Racha & Sairme",
      ka: "ზამთრის რაჭისა და საირმის ფოტოგალერეა",
    },
    gallery: [
      {
        src: "/images/blog/winter-racha-sairme/racha-02.webp",
        orientation: "landscape",
        alt: {
          en: "Traveler overlooking partially frozen Shaori Lake and snow-dusted evergreen ridges at dusk",
          ka: "მოგზაური თოვლიანი შაორის ტბისა და წიწვოვანი ტყეების ფონზე",
        },
        caption: {
          en: "Quiet winter reflections along the icy shoreline of Shaori Lake.",
          ka: "ზამთრის სიმშვიდე და ანარეკლები შაორის ტბის ნაპირზე.",
        },
      },
      {
        src: "/images/blog/winter-racha-sairme/racha-12.webp",
        orientation: "landscape",
        alt: {
          en: "MM Travel group smiling along the lakeside embankment in Racha",
          ka: "MM Travel-ის ჯგუფი შაორის ტბის ნაპირთან",
        },
        caption: {
          en: "Small-group day trip stop along the scenic lakeside viewpoint in Racha.",
          ka: "ჯგუფური გაჩერება შაორის ტბის პანორამულ ხედთან.",
        },
      },
      {
        src: "/images/blog/winter-racha-sairme/racha-05.webp",
        orientation: "portrait",
        alt: {
          en: "Snow-covered ice sheet on Shaori Lake beneath towering pine forest slopes",
          ka: "ყინულითა და თოვლით დაფარული შაორის ტბის ნაპირი ნაძვნარის ქვეშ",
        },
        caption: {
          en: "Frozen ice shelf meeting the snowy forest edge at Shaori Lake.",
          ka: "გაყინული ტბის ზედაპირი და თოვლიანი ტყე რაჭაში.",
        },
      },
      {
        src: "/images/blog/winter-racha-sairme/racha-07.webp",
        orientation: "portrait",
        alt: {
          en: "Mirror reflection of snowy conifers and winter clouds on calm Shaori Lake",
          ka: "თოვლიანი ნაძვნარისა და ღრუბლების ანარეკლი შაორის ტბაში",
        },
        caption: {
          en: "Still winter water mirroring Racha's snow-dusted slopes.",
          ka: "მშვიდი ტბის ზედაპირი და თოვლიანი ფერდობების ანარეკლი.",
        },
      },
      {
        src: "/images/blog/winter-racha-sairme/racha-09.webp",
        orientation: "portrait",
        alt: {
          en: "Silver twilight clouds reflected in icy Shaori Lake framed by snowbanks",
          ka: "ზამთრის ღრუბლები და ყინულიანი სანაპირო შაორის ტბაზე",
        },
        caption: {
          en: "Late-afternoon winter light across Shaori Lake.",
          ka: "საღამოს ზამთრის შუქი შაორის ტბაზე.",
        },
      },
      {
        src: "/images/blog/winter-racha-sairme/racha-08.webp",
        orientation: "portrait",
        alt: {
          en: "Group of friends posing by the lakeside viewpoint in Racha under dramatic sky",
          ka: "მოგზაურები შაორის ტბის ხედის ფონზე",
        },
        caption: {
          en: "Relaxed photo stop overlooking the open expanse of Shaori Lake.",
          ka: "შესვენება და ფოტოსესია შაორის ტბის სანაპიროზე.",
        },
      },
      {
        src: "/images/blog/winter-racha-sairme/racha-10.webp",
        orientation: "portrait",
        alt: {
          en: "Travelers celebrating on the scenic mountain bridge surrounded by forest in Racha",
          ka: "მოგზაურები რაჭის ხიდზე ტყიანი მთების ფონზე",
        },
        caption: {
          en: "Scenic bridge stop along the picturesque Racha mountain road.",
          ka: "გაჩერება რაჭის თვალწარმტაც ხიდზე.",
        },
      },
      {
        src: "/images/blog/winter-racha-sairme/racha-11.webp",
        orientation: "portrait",
        alt: {
          en: "Full tour group posing along the mountain bridge in Racha under clear blue sky",
          ka: "ტურის მონაწილეები რაჭის ხიდზე მოწმენდილი ცის ქვეშ",
        },
        caption: {
          en: "Unforgettable day-trip memories just over an hour from Kutaisi.",
          ka: "დაუვიწყარი ერთდღიანი გასვლა ქუთაისიდან სულ ერთ საათში.",
        },
      },
    ],
    en: {
      seoTitle: "Winter Racha & Sairme: Best 1-Day Trips from Kutaisi | MM Travel Georgia",
      seoDescription:
        "Nakerala Pass, Tskhrajvari, frozen Shaori Lake, Nikortsminda Cathedral, and Sairme thermal pools - complete winter 1-day trip guide from Kutaisi starting from $55.",
      title: "Winter Racha & Sairme: Best 1-Day Routes from Kutaisi",
      excerpt:
        "Nakerala Pass, Tskhrajvari, Shaori Lake, Nikortsminda Cathedral, and Sairme's outdoor thermal pools - your complete guide to the best winter day trips from Kutaisi.",
      quickFacts: [
        { label: "Departure", value: "Kutaisi (1 - 1.5 hours drive)" },
        { label: "Format", value: "1-Day Winter Trip (08:00 - 18:00)" },
        { label: "Top Stops", value: "Nakerala, Tskhrajvari, Shaori, Nikortsminda, Sairme" },
        { label: "Price", value: "From $55" },
      ],
      blocks: [
        {
          type: "p",
          text: "Kutaisi is the best starting point in western Georgia for winter day trips. Even when high-mountain resort roads close due to heavy snowfall, Racha and Sairme remain accessible, safe, and breathtaking all winter long. Both destinations are just 1 to 1.5 hours from Kutaisi and deliver a complete winter adventure in a single day.",
        },
        {
          type: "h2",
          text: "Route 1: Winter Racha - Nakerala Pass, Tskhrajvari, Shaori Lake & Nikortsminda",
        },
        {
          type: "p",
          text: "This route is ideal if you love snow-draped coniferous forests, sweeping panoramic views, and a quiet, fairytale winter atmosphere.",
        },
        {
          type: "ul",
          items: [
            "Nakerala Pass: As soon as you climb past Tkibuli from Kutaisi, the landscape transforms completely - in winter, Nakerala feels like a tunnel carved through snow-laden spruce trees.",
            "Tskhrajvari: Above the pass at roughly 1,569 meters above sea level stands the Tskhrajvari shrine. On clear days, the panorama stretches across the entire Colchis Lowland all the way to the Black Sea horizon. In deep snow, reaching the ridge requires a 4x4 vehicle or a short snowy walk.",
            "Shaori Lake: In winter, Shaori often freezes over while snowy mountain peaks rise all around it. The shoreline is the ideal spot for a warm break with hot tea or mulled wine.",
            "Nikortsminda Cathedral: This 11th-century architectural masterpiece looks extraordinary surrounded by snow. Its intricate stone carvings and peaceful courtyard bring the route to a memorable close.",
          ],
        },
        {
          type: "p",
          text: "Best for: Travelers of all ages, photography lovers, and relaxed family day trips.",
        },
        {
          type: "image",
          src: "/images/blog/winter-racha-sairme/racha-04.webp",
          alt: "Snow-blanketed evergreen mountainside along Nakerala Pass in winter Racha",
          caption:
            "Climbing Nakerala Pass reveals dense coniferous slopes blanketed in fresh winter snow.",
        },
        {
          type: "photo-grid",
          aspect: "portrait",
          images: [
            {
              src: "/images/blog/winter-racha-sairme/racha-03.webp",
              alt: "Snowy 4x4 mountain road winding up toward Tskhrajvari in winter Racha",
              caption: "Snowy mountain track climbing above Nakerala Pass.",
            },
            {
              src: "/images/blog/winter-racha-sairme/racha-13.webp",
              alt: "Travelers walking toward the 11th-century Nikortsminda Cathedral in Racha",
              caption: "Approaching the 11th-century Nikortsminda Cathedral.",
            },
          ],
          caption:
            "From snowy mountain tracks near Tskhrajvari to the timeless stone reliefs of Nikortsminda Cathedral.",
        },
        {
          type: "image",
          src: "/images/blog/winter-racha-sairme/racha-06.webp",
          alt: "Partially frozen Shaori Lake reflecting winter clouds and snow-covered forests in Racha",
          caption:
            "Frozen edges and mirror-still water make Shaori Lake a highlight of every winter Racha itinerary.",
        },
        {
          type: "h2",
          text: "Route 2: Winter Sairme - Snowy Forests & Outdoor Thermal Pool",
        },
        {
          type: "p",
          text: "If you prefer the contrast of crisp winter air and steaming hot mineral water over active hiking, Sairme is the ultimate choice.",
        },
        {
          type: "ul",
          items: [
            "Drive & Scenery: Sairme sits about 1 hour from Kutaisi via Baghdati. Tucked inside a deep forested gorge, the resort offers pure mountain air and total winter tranquility.",
            "Sairme Thermal Waters (Sairme Thermal Spa & Wellness): The highlight that makes winter Sairme unforgettable is its outdoor thermal pool. Soaking in warm mineral water while snow falls or frost coats the trees is a magical experience. (Be sure to check outdoor pool hours and entry rates ahead of your visit.)",
            "Towards Zekari Pass: In good weather with a 4x4 vehicle, you can also drive a short stretch up from Sairme toward Zekari Pass for sweeping views across the snowy valley.",
          ],
        },
        {
          type: "p",
          text: "Best for: Relaxation seekers, thermal spa lovers, and gentle winter forest walks.",
        },
        {
          type: "image",
          src: "/images/blog/winter-racha-sairme/sairme-05.webp",
          alt: "Sairme Resort illuminated warmly amid fresh winter snow in a forested mountain valley",
          caption:
            "Warm lights glowing across snow-covered Sairme Resort nestled deep in its forested valley.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/winter-racha-sairme/sairme-03.webp",
              alt: "Nighttime winter lights reflecting across fresh snow at Sairme Resort",
              caption: "Atmospheric winter evening lights at Sairme Resort.",
            },
            {
              src: "/images/blog/winter-racha-sairme/sairme-01.webp",
              alt: "Snow-streaked mountain ridges above Sairme along the Zekari Pass direction",
              caption: "Snowy mountain peaks rising toward Zekari Pass above Sairme.",
            },
          ],
          caption:
            "Combine cozy evening lights in the resort gorge with snowy alpine panoramas above Sairme.",
        },
        {
          type: "photo-grid",
          aspect: "portrait",
          images: [
            {
              src: "/images/blog/winter-racha-sairme/sairme-04.webp",
              alt: "Red-roofed church along the forested mountain road near Sairme",
              caption: "Scenic church nestled along the forested road to Sairme.",
            },
            {
              src: "/images/blog/winter-racha-sairme/sairme-02.webp",
              alt: "Illuminated deer statues surrounded by evergreen trees in winter Sairme park",
              caption: "Peaceful winter evening stroll through Sairme's wooded park.",
            },
          ],
          caption:
            "Quiet forested roads, mountain landmarks, and peaceful winter walks in Sairme.",
        },
        {
          type: "h2",
          text: "Practical Tips for a Winter Day Trip",
        },
        {
          type: "ol",
          items: [
            "Transport: Ice is common on Nakerala Pass and in the Sairme gorge during winter. Reliable winter tires are essential, and a 4x4 vehicle is needed for Tskhrajvari or deeper snow sections.",
            "Clothing: Dress in layers - thermal base layer, warm fleece, and a windproof/waterproof jacket. Bring waterproof hiking boots, a warm hat, and gloves.",
            "For Sairme: Pack a swimsuit, towel, and flip-flops for the outdoor thermal pool.",
            "Timing: Winter daylight is short (sunset is around 17:30), so departing Kutaisi early between 08:00 and 09:00 gives you the most out of the day.",
          ],
        },
        {
          type: "h2",
          text: "Travel With MM Travel Georgia",
        },
        {
          type: "p",
          text: "Want to experience winter Racha or Sairme completely stress-free with reliable 4x4 transport and an experienced local guide, starting from $55? Message us on WhatsApp or explore our upcoming winter tours from Kutaisi.",
        },
      ],
    },
    ka: {
      seoTitle: "ზამთრის რაჭა და საირმე: საუკეთესო 1-დღიანი მარშრუტები ქუთაისიდან | MM Travel Georgia",
      seoDescription:
        "ნაქერალას უღელტეხილი, ცხრაჯვარი, შაორის ტბა, ნიკორწმინდა და საირმის თერმული წყლები - სრული გზამკვლევი, სად წავიდეთ ზამთარში ერთი დღით ქუთაისიდან. ფასი 55$-დან.",
      title: "ზამთრის რაჭა და საირმე: საუკეთესო 1-დღიანი მარშრუტები ქუთაისიდან",
      excerpt:
        "ნაქერალას უღელტეხილი, ცხრაჯვარი, შაორის ტბა, ნიკორწმინდა და საირმის თერმული წყლები - სრული გზამკვლევი, სად წავიდეთ ზამთარში ერთი დღით ქუთაისიდან.",
      quickFacts: [
        { label: "საწყისი წერტილი", value: "ქუთაისი (1 - 1.5 სთ სავალზე)" },
        { label: "ფორმატი", value: "1-დღიანი ზამთრის გასვლა (08:00 - 18:00)" },
        { label: "ლოკაციები", value: "ნაქერალა, ცხრაჯვარი, შაორი, ნიკორწმინდა, საირმე" },
        { label: "ფასი", value: "55$-დან" },
      ],
      blocks: [
        {
          type: "p",
          text: "ქუთაისი ზამთრის ერთდღიანი გასვლებისთვის დასავლეთ საქართველოს საუკეთესო საწყისი წერტილია. მაშინაც კი, როცა მაღალმთიანი კურორტებისკენ მიმავალი გზები დიდთოვლობის გამო იკეტება, რაჭა და საირმე მთელი ზამთარი ხელმისაწვდომი, უსაფრთხო და შთამბეჭდავი რჩება. ორივე მიმართულება ქუთაისიდან სულ 1-1.5 საათის სავალზეა და ერთ დღეში სრულფასოვან ზამთრის თავგადასავალს გთავაზობთ.",
        },
        {
          type: "h2",
          text: "მარშრუტი 1: ზამთრის რაჭა - ნაქერალა, ცხრაჯვარი, შაორი და ნიკორწმინდა",
        },
        {
          type: "p",
          text: "ეს მარშრუტი იდეალურია მათთვის, ვისაც თოვლიანი წიწვოვანი ტყეები, პანორამული ხედები და მშვიდი, ზღაპრული ატმოსფერო უყვარს.",
        },
        {
          type: "ul",
          items: [
            "ნაქერალას უღელტეხილი: ქუთაისიდან ტყიბულის გავლით ასვლისთანავე პეიზაჟი რადიკალურად იცვლება - ზამთარში ნაქერალა თოვლით დაფარული ნაძვნარის გვირაბს ჰგავს.",
            "ცხრაჯვარი: უღელტეხილიდან ზემოთ, ზღვის დონიდან დაახლოებით 1,569 მეტრზე მდებარეობს ცხრაჯვარის სალოცავი. მოწმენდილ ამინდში აქედან მთელი კოლხეთის დაბლობი და შავი ზღვის ჰორიზონტიც კი ჩანს. დიდთოვლობისას მწვერვალზე ასასვლელად 4x4 ტრანსპორტი ან მოკლე ფეხით გასეირნებაა საჭირო.",
            "შაორის ტბა: ზამთარში შაორი ხშირად ყინულით იფარება, გარშემო კი თოვლიანი მთები აკრავს. ტბის ნაპირი საუკეთესო ადგილია მცირე შესვენებისთვის, ცხელი ჩაისა თუ გლინტვეინის დასალევად.",
            "ნიკორწმინდის ტაძარი: XI საუკუნის ეს შედევრი თოვლიან გარემოში განსაკუთრებით შთამბეჭდავია. ტაძრის უნიკალური ჩუქურთმები და ეზოს სიჩუმე მარშრუტს იდეალურ დასასრულს აძლევს.",
          ],
        },
        {
          type: "p",
          text: "ვისთვისაა: ყველა ასაკის მოგზაურისთვის, ფოტოგრაფიის მოყვარულებისთვის და ოჯახური გასვლებისთვის.",
        },
        {
          type: "image",
          src: "/images/blog/winter-racha-sairme/racha-04.webp",
          alt: "თოვლით დაფარული წიწვოვანი ტყე ნაქერალას უღელტეხილზე ზამთრის რაჭაში",
          caption:
            "ნაქერალას უღელტეხილის თოვლიანი წიწვოვანი ფერდობები ზამთრის რაჭაში.",
        },
        {
          type: "photo-grid",
          aspect: "portrait",
          images: [
            {
              src: "/images/blog/winter-racha-sairme/racha-03.webp",
              alt: "თოვლიანი მთის გზა ცხრაჯვარისა და ნაქერალას მიმართულებით",
              caption: "თოვლიანი 4x4 გზა ცხრაჯვარის მიმართულებით.",
            },
            {
              src: "/images/blog/winter-racha-sairme/racha-13.webp",
              alt: "XI საუკუნის ნიკორწმინდის ტაძარი რაჭაში",
              caption: "XI საუკუნის ნიკორწმინდის ტაძარი.",
            },
          ],
          caption:
            "ნაქერალასა და ცხრაჯვარის თოვლიანი გზებიდან XI საუკუნის ნიკორწმინდის ტაძრამდე.",
        },
        {
          type: "image",
          src: "/images/blog/winter-racha-sairme/racha-06.webp",
          alt: "ყინულით ნაწილობრივ დაფარული შაორის ტბა და თოვლიანი ნაძვნარი",
          caption:
            "ზამთრის შაორის ტბა - ყინულიანი სანაპირო და თოვლიანი მთების ანარეკლი.",
        },
        {
          type: "h2",
          text: "მარშრუტი 2: ზამთრის საირმე - თოვლიანი ტყეები და ღია თერმული აუზი",
        },
        {
          type: "p",
          text: "თუ აქტიური სიარულის ნაცვლად ზამთრის სუსხისა და ცხელი თერმული წყლების კონტრასტი გირჩევნიათ, საირმე საუკეთესო არჩევანია.",
        },
        {
          type: "ul",
          items: [
            "გზა და ბუნება: ქუთაისიდან ბაღდათის გავლით საირმემდე დაახლოებით 1 საათია. კურორტი ღრმა, ტყიან ხეობაშია მოქცეული, სადაც ზამთარში სუფთა მთის ჰაერი და სრული სიმშვიდეა.",
            "საირმის თერმული წყლები (Sairme Thermal Spa & Wellness): მთავარი მიზეზი, რის გამოც საირმე ზამთარში განსაკუთრებულია, ღია თერმული აუზია. როცა გარეთ თოვს ან ყინვაა, თბილ მინერალურ წყალში ბანაობა დაუვიწყარი გამოცდილებაა. (გასვლამდე სასურველია წინასწარ გადაამოწმოთ ღია აუზის სამუშაო საათები და ფასები.)",
            "ზეკარის მიმართულება: თუ კარგი ამინდია და 4x4 ავტომობილით ხართ, საირმიდან ზეკარის უღელტეხილისკენ მცირე მონაკვეთზე ასვლაც შეიძლება, საიდანაც ულამაზესი თოვლიანი ხეობა იშლება.",
          ],
        },
        {
          type: "p",
          text: "ვისთვისაა: განტვირთვის, სპა-დასვენების და მსუბუქი ზამთრის გასეირნების მოყვარულებისთვის.",
        },
        {
          type: "image",
          src: "/images/blog/winter-racha-sairme/sairme-05.webp",
          alt: "ზამთრის თოვლში განათებული კურორტი საირმე ტყიან ხეობაში",
          caption:
            "თოვლიან ხეობაში განათებული საირმის კურორტი ზამთრის საღამოს.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/winter-racha-sairme/sairme-03.webp",
              alt: "საირმის კურორტის ზამთრის საღამოს განათება თოვლზე",
              caption: "ზამთრის საღამოს განათებული ეზო საირმეში.",
            },
            {
              src: "/images/blog/winter-racha-sairme/sairme-01.webp",
              alt: "თოვლიანი მწვერვალები საირმის ზემოთ, ზეკარის უღელტეხილის მიმართულებით",
              caption: "თოვლიანი ქედები ზეკარის მიმართულებით.",
            },
          ],
          caption:
            "საირმის მშვიდი ტყიანი ხეობა და თოვლიანი მთები ზეკარის უღელტეხილისკენ.",
        },
        {
          type: "photo-grid",
          aspect: "portrait",
          images: [
            {
              src: "/images/blog/winter-racha-sairme/sairme-04.webp",
              alt: "ეკლესია საირმისკენ მიმავალ ტყიან გზაზე",
              caption: "ტყიანი გზა და ეკლესია საირმის ხეობაში.",
            },
            {
              src: "/images/blog/winter-racha-sairme/sairme-02.webp",
              alt: "განათებული ირმის სკულპტურები საირმის ზამთრის პარკში",
              caption: "საღამოს გასეირნება საირმის ზამთრის პარკში.",
            },
          ],
          caption:
            "ზამთრის სეირნობა საირმის ნაძვნარსა და მშვიდ ხეობაში.",
        },
        {
          type: "h2",
          text: "პრაქტიკული რჩევები ზამთრის გასვლისთვის",
        },
        {
          type: "ol",
          items: [
            "ტრანსპორტი: ნაქერალას უღელტეხილზე და საირმის ხეობაში ზამთარში ხშირია მოყინვა. აუცილებელია გამართული ზამთრის საბურავები, ხოლო ცხრაჯვარზე ან თოვლიან მონაკვეთებზე გადასასვლელად - 4x4 ავტომობილი.",
            "ჩაცმულობა: ჩაიცვით ფენებად - თერმოტანსაცმელი, თბილი ფლისი და ქარგაუმტარი/წყალგაუმტარი ქურთუკი. არ დაგავიწყდეთ წყალგაუმტარი სალაშქრო ფეხსაცმელი, ქუდი და ხელთათმანები.",
            "საირმისთვის: თან იქონიეთ საცურაო კოსტიუმი, პირსახოცი და ჩუსტები თერმული აუზისთვის.",
            "დროის დაგეგმვა: ზამთარში დღე მოკლეა (მზე 17:30-ისთვის ჩადის), ამიტომ ქუთაისიდან დილით ადრე - 08:00-09:00 საათზე გასვლა საუკეთესოა.",
          ],
        },
        {
          type: "h2",
          text: "იმოგზაურე MM Travel-თან ერთად",
        },
        {
          type: "p",
          text: "გინდა ზამთრის რაჭა ან საირმე ზედმეტი საზრუნავის გარეშე, გამართული 4x4 ტრანსპორტითა და გამოცდილი გიდით ნახო? დაგვიკავშირდი WhatsApp-ზე ან დაათვალიერე ჩვენი უახლოესი ზამთრის ტურები ქუთაისიდან.",
        },
      ],
    },
  },
  {
    slug: "bakhmaro-in-winter-snowshoeing-guide",
    category: "winter",
    publishedAt: "2026-12-05",
    readingTimeMinutes: 5,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/blog/bakhmaro/bakhmaro-03.webp",
    coverImageFallback: images.svanetiSki,
    coverImageAlt: {
      en: "Golden-hour sunset over Sunset Hill ridge with fresh snowcat tracks in winter Bakhmaro, Georgia",
      ka: "მზის ჩასვლა ზამთრის ბახმაროში, მზის ჩასვლის გორის ქედზე თოვლმავლის კვალთან ერთად",
    },
    relatedTourSlugs: ["snowshoeing-bakhmaro-sunset-hill"],
    galleryTitle: {
      en: "More Moments from Winter Bakhmaro",
      ka: "ზამთრის ბახმაროს ფოტოგალერეა",
    },
    gallery: [
      {
        src: "/images/blog/bakhmaro/bakhmaro-11.webp",
        orientation: "landscape",
        alt: {
          en: "High panoramic dawn view overlooking the entire snow-blanketed Bakhmaro valley",
          ka: "ზამთრის ბახმაროს ხეობის პანორამული ხედი ნაძვნარიდან",
        },
        caption: {
          en: "Dawn light over the entire Bakhmaro amphitheater, blanketed in winter snow.",
          ka: "ზამთრის ბახმაროს თოვლიანი ხეობა დილის შუქზე.",
        },
      },
      {
        src: "/images/blog/bakhmaro/bakhmaro-01.webp",
        orientation: "landscape",
        alt: {
          en: "Wooden A-frame cottages in Bakhmaro surrounded by deep winter snowdrifts and evergreens",
          ka: "ბახმაროს ხის კოტეჯები ღრმა თოვლსა და ნაძვნარში მზიან ზამთრის დღეს",
        },
        caption: {
          en: "Sunny winter morning in Bakhmaro village beneath the evergreen treeline.",
          ka: "მზიანი ზამთრის დილა ბახმაროს დასახლებაში.",
        },
      },
      {
        src: "/images/blog/bakhmaro/bakhmaro-17.webp",
        orientation: "portrait",
        alt: {
          en: "Close-up of the blue Bakhmaro 2,050m above sea level sign in deep winter snow",
          ka: "ბახმაროს 2050 მეტრის ნიშნული ღრმა თოვლში",
        },
        caption: {
          en: "2,050 meters above sea level - where Guria's mountain air meets the Black Sea.",
          ka: "2050 მეტრი ზღვის დონიდან - ბახმაროს ზამთრის ნიშნული.",
        },
      },
      {
        src: "/images/blog/bakhmaro/bakhmaro-12.webp",
        orientation: "portrait",
        alt: {
          en: "Three hikers standing on a wide snow-covered alpine plateau under clear blue skies",
          ka: "მოლაშქრეების ჯგუფი ბახმაროს თოვლიან პლატოზე მოწმენდილი ცის ქვეშ",
        },
        caption: {
          en: "Crisp bluebird skies across the upper plateau above Bakhmaro.",
          ka: "მოწმენდილი ცა და თოვლიანი სივრცე ბახმაროს პლატოზე.",
        },
      },
      {
        src: "/images/blog/bakhmaro/bakhmaro-16.webp",
        orientation: "portrait",
        alt: {
          en: "Two travelers on the snowcat-tracked ridge surrounded by winter peaks",
          ka: "ორი მოგზაური თოვლიან ქედზე კავკასიონის ხედების ფონზე",
        },
        caption: {
          en: "Pausing on the ridge for 360-degree views of the surrounding peaks.",
          ka: "შესვენება ქედზე ზამთრის პანორამული ხედებით.",
        },
      },
      {
        src: "/images/blog/bakhmaro/bakhmaro-18.webp",
        orientation: "portrait",
        alt: {
          en: "Traveler with arms outstretched enjoying the winter silence on the Bakhmaro plateau",
          ka: "მოგზაური გაშლილი ხელებით ზამთრის ბახმაროს თოვლიან პლატოზე",
        },
        caption: {
          en: "Wide open snowfields and total alpine quiet - far from busy ski resorts.",
          ka: "გაშლილი თოვლიანი სივრცე და სრული სიჩუმე - ხალხმრავალი კურორტების მიღმა.",
        },
      },
      {
        src: "/images/blog/bakhmaro/bakhmaro-15.webp",
        orientation: "portrait",
        alt: {
          en: "Golden-hour sunset straight down the snowcat tracks on the ridge",
          ka: "ოქროსფერი მზის ჩასვლა თოვლმავლის კვალის გასწვრივ",
        },
        caption: {
          en: "Walking straight toward the setting sun along the ridge track.",
          ka: "ბილიკი პირდაპირ მზის ჩასვლისკენ.",
        },
      },
      {
        src: "/images/blog/bakhmaro/bakhmaro-04.webp",
        orientation: "portrait",
        alt: {
          en: "Hiker standing beside a snow-buried wooden cabin roof under bright afternoon sun",
          ka: "მოლაშქრე თოვლში ჩაფლული ხის კოტეჯის სახურავთან მზიან დღეს",
        },
        caption: {
          en: "Standing eye-level with cottage rooftops buried under winter snow.",
          ka: "თოვლში ჩაფლული ხის კოტეჯების სახურავები მზის შუქზე.",
        },
      },
    ],
    en: {
      seoTitle: "Bakhmaro in Winter: Snowshoeing, Snowcats & Sunset Hill Guide | MM Travel Georgia",
      seoDescription:
        "Complete winter guide to Bakhmaro, Georgia - snowcat transfer from Chkhakoura, 2.8 km snowshoeing trail to Sunset Hill (2,148 m), wooden cottages, and packing tips.",
      title: "Bakhmaro in Winter: Complete Guide to Snowshoeing, Snowcats & Sunset Hill",
      excerpt:
        "Buried under 4-5 meters of snow in the Guria mountains, Bakhmaro is Georgia's most magical winter escape - and you do not need skiing skills to explore it.",
      quickFacts: [
        { label: "Elevation", value: "2,050 m (Sunset Hill: 2,148 m)" },
        { label: "Snow Depth", value: "4 - 5 meters" },
        { label: "Snowshoe Trail", value: "2.8 km (1 - 1.5 hours one way)" },
        {
          label: "Access",
          value: "Car to Chkhakoura (910 m), then 10 km by snowcat/snowmobile (30 min)",
        },
        { label: "Best Format", value: "2 Days / 1 Night" },
      ],
      blocks: [
        {
          type: "p",
          text: "In winter, Bakhmaro transforms into one of the most untouched and atmospheric places in Georgia. Hidden in the Guria mountains under 4 to 5 meters of snow, its wooden summer cottages, absolute silence, and panoramic sunsets over the Black Sea offer an experience you simply cannot find at crowded ski resorts. While many travelers assume winter Bakhmaro is only for backcountry skiers and freeriders, guided snowshoeing makes this alpine wonderland accessible to anyone with basic fitness and no skiing experience.",
        },
        {
          type: "h2",
          text: "Location & Winter Climate",
        },
        {
          type: "p",
          text: "The climatic resort of Bakhmaro sits on the Adjara-Guria mountain range in Chokhatauri municipality at 2,050 meters above sea level. Where sea air meets high alpine peaks, a unique microclimate forms:",
        },
        {
          type: "ul",
          items: [
            "Snow cover regularly reaches 4 to 5 meters in winter.",
            "Snow stays on the ground for up to 6 months a year.",
            "Despite the deep snow, sunny winter days are often crisp and mild, creating ideal conditions for snowshoe hiking.",
          ],
        },
        {
          type: "image",
          src: "/images/blog/bakhmaro/bakhmaro-10.webp",
          alt: "Sunlit wooden A-frame cottages nestled among snow-covered pines in Bakhmaro, Georgia",
          caption:
            "At 2,050 m, deep snowdrifts surround Bakhmaro's wooden cottages while clear winter days stay bright and mild.",
        },
        {
          type: "h2",
          text: "How to Reach Bakhmaro in Winter",
        },
        {
          type: "p",
          text: "The regular mountain road to Bakhmaro closes completely due to heavy snow during winter.",
        },
        {
          type: "ul",
          items: [
            "Last point accessible by car: Chkhakoura village (910 m), about 1.5 to 2 hours from Kutaisi.",
            "Final ascent: From Chkhakoura, the remaining 10 km up to Bakhmaro is covered by snowcat or snowmobile in about 30 minutes - a thrilling winter ride through snow-laden forests.",
          ],
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-14.webp",
              alt: "Orange snowcat parked behind the snow-buried Bakhmaro 2,050 m elevation sign",
              caption: "Arriving by snowcat at the iconic 2,050 m Bakhmaro sign.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-09.webp",
              alt: "Snow-covered village road curving up toward wooden houses in winter Bakhmaro",
              caption: "Winter tracks wind past signs half-buried in fresh snow.",
            },
          ],
          caption:
            "Once the winter road closes above Chkhakoura, snowcats become the only lifeline into the snowy settlement.",
        },
        {
          type: "h2",
          text: "What Is Snowshoeing & Who Can Join?",
        },
        {
          type: "p",
          text: "Snowshoes attach directly to winter hiking boots, distributing your weight so you can walk smoothly across deep powder without sinking. This tour is ideal if you do not ski or snowboard, do not own ski-touring gear, or simply want a peaceful, scenic winter hike in the Georgian mountains. No technical skills are required.",
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-06.webp",
              alt: "Two hikers climbing a tracked snowy ridge trail in Bakhmaro under clear blue sky",
              caption: "Steady, unhurried pace along the sunlit ridge trail.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-08.webp",
              alt: "Hikers descending a wide snowy path overlooking wooden cottages and alpine peaks",
              caption: "Descending back toward the wooden cottages in the valley below.",
            },
          ],
          caption:
            "Guided snowshoeing opens Bakhmaro's winter ridges to hikers with basic fitness - no ski skills needed.",
        },
        {
          type: "h2",
          text: "The Sunset Hill Trail (2,148 m)",
        },
        {
          type: "p",
          text: "Bakhmaro's signature highlight is the peak of Little Bakhmaro, known locally as Sunset Hill. On clear winter evenings, you can watch the sun dip directly into the Black Sea while surrounded by snow-covered Caucasian peaks.",
        },
        {
          type: "ul",
          items: [
            "Start: Bakhmaro settlement (1,928 m), following Bukhnari Street through the old wooden quarter.",
            "Summit: Sunset Hill (2,148 m).",
            "Distance: 2.8 km one way (1 to 1.5 hours).",
            "Difficulty: Easy to Moderate.",
          ],
        },
        {
          type: "image",
          src: "/images/blog/bakhmaro/bakhmaro-13.webp",
          alt: "Wide golden sunset glowing over snow-covered mountain ridges from Sunset Hill in Bakhmaro",
          caption:
            "Evening light spills across the snowy ridges from Sunset Hill (2,148 m) looking west toward the Black Sea.",
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-02.webp",
              alt: "Snowcat-tracked ridge trail leading directly toward the glowing winter sun",
              caption: "The final ridge approach as the sun drops toward the horizon.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-07.webp",
              alt: "Silhouette of the Sunset Hill summit cross backlit by golden evening sunlight",
              caption: "Backlit summit cross atop Sunset Hill at golden hour.",
            },
          ],
          caption:
            "Catching the golden hour on Little Bakhmaro is the unforgettable climax of the 2.8 km trail.",
        },
        {
          type: "h2",
          text: "Overnight Stay & Practical Tips",
        },
        {
          type: "p",
          text: "Because of the snowcat schedule and sunset timing, Bakhmaro is best experienced as a 2-day, 1-night trip.",
        },
        {
          type: "ul",
          items: [
            "Accommodation: Traditional wooden cottages heated by wood-burning stoves create a warm, authentic mountain atmosphere.",
            "Food & Supplies: No shops operate in Bakhmaro during winter and water is stored from nearby sources, so all food and supplies must be brought in advance.",
            "What to Pack: Waterproof high-ankle winter boots, gaiters, thermal base layers, warm insulated jacket, gloves, hat, and sunglasses (snow glare is strong).",
          ],
        },
        {
          type: "image",
          src: "/images/blog/bakhmaro/bakhmaro-20.webp",
          alt: "Traveler sitting on a massive snowdrift ramping right onto the roof of a weathered wooden Bakhmaro cottage",
          caption:
            "Real 4-5 meter winter snowpack - snowdrifts slope straight onto the rooftops of Bakhmaro's wooden cottages.",
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-05.webp",
              alt: "Pink and lavender twilight alpenglow behind pine trees and snow-buried cottage roofs",
              caption: "Alpenglow twilight settling over the silent village after sunset.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-19.webp",
              alt: "Late-afternoon sun filtering through tall pines above snow-covered wooden cottages",
              caption: "Quiet winter light among Bakhmaro's evergreen slopes and cabins.",
            },
          ],
          caption:
            "Staying overnight lets you witness twilight alpenglow, starry alpine skies, and a hushed winter morning.",
        },
        {
          type: "callout",
          title: "Mountain Safety Note - GMGA Guides",
          text: "Winter mountain weather shifts quickly and certain slopes carry avalanche risk - always hike with a GMGA-certified mountain guide.",
        },
      ],
    },
    ka: {
      seoTitle: "ზამთრის ბახმარო: თხილმარის ტური, თოვლმავალი და მზის ჩასვლის გორა | MM Travel Georgia",
      seoDescription:
        "სრული გიდი ზამთრის ბახმაროში მოგზაურობისთვის - როგორ ახვიდე ჩხაკოურადან თოვლმავლით, თხილმარის მარშრუტი მზის ჩასვლის გორაზე (2148 მ) და რა წაიღო თან.",
      title: "ზამთრის ბახმარო: სრული გზამკვლევი - თხილმარის ტური, თოვლმავალი და მზის ჩასვლის გორა",
      excerpt:
        "4-5 მეტრიან თოვლში ჩაფლული ხის კოტეჯები, სრული სიჩუმე და შავ ზღვაში მზის ჩასვლის ხედი - როგორ იმოგზაურო ზამთრის ბახმაროში თხილამურების გარეშე.",
      quickFacts: [
        { label: "სიმაღლე", value: "2050 მ (მზის ჩასვლის გორა: 2148 მ)" },
        { label: "თოვლის საფარი", value: "4 - 5 მეტრი" },
        { label: "თხილმარის ბილიკი", value: "2.8 კმ (1 - 1.5 სთ ერთი გზა)" },
        {
          label: "მისასვლელი",
          value: "მანქანით ჩხაკოურამდე (910 მ), შემდეგ 10 კმ თოვლმავლით (30 წთ)",
        },
        { label: "ფორმატი", value: "2 დღე / 1 ღამე" },
      ],
      blocks: [
        {
          type: "p",
          text: "ზამთარში ბახმარო საქართველოს ერთ-ერთ ყველაზე ხელშეუხებელ და შთამბეჭდავ ადგილად იქცევა. გურიის მთებში, 4-5 მეტრიან თოვლში ჩაფლული ხის კოტეჯები, სრული სიჩუმე და შავ ზღვაში მზის ჩასვლის ხედი ისეთ გამოცდილებას ქმნის, რომელსაც ხალხმრავალ სათხილამურო კურორტებზე ვერ ნახავ. თოვლფეხსაცმელების - იგივე თხილმარის ტურის წყალობით, აქ ლაშქრობა ნებისმიერ მსურველს შეუძლია, ყოველგვარი სათხილამურო გამოცდილების გარეშე.",
        },
        {
          type: "h2",
          text: "სად მდებარეობს ბახმარო და როგორია ზამთრის კლიმატი?",
        },
        {
          type: "p",
          text: "კლიმატური კურორტი ბახმარო აჭარა-გურიის ქედზე, ჩოხატაურის მუნიციპალიტეტში, ზღვის დონიდან 2050 მეტრ სიმაღლეზე მდებარეობს. ზღვისა და მთის ჰაერის შერწყმის გამო აქ უნიკალური მიკროკლიმატია:",
        },
        {
          type: "ul",
          items: [
            "თოვლის საფარი ზამთარში ხშირად 4-დან 5 მეტრამდე აღწევს.",
            "თოვლი კურორტზე დაახლოებით 6 თვის განმავლობაში დევს.",
            "მზიან დღეებში ტემპერატურა საკმაოდ რბილია და ლაშქრობისთვის კომფორტული პირობები იქმნება.",
          ],
        },
        {
          type: "image",
          src: "/images/blog/bakhmaro/bakhmaro-10.webp",
          alt: "მზიან ზამთრის დღეს ღრმა თოვლსა და ნაძვნარში ჩაფლული ბახმაროს ხის კოტეჯები",
          caption:
            "ზღვის დონიდან 2050 მეტრზე, ნაძვნარში ჩაფლული ბახმაროს ხის კოტეჯები მზიან ზამთრის დღეს.",
        },
        {
          type: "h2",
          text: "როგორ მოვხვდეთ ბახმაროში ზამთარში?",
        },
        {
          type: "p",
          text: "ზამთრის სეზონზე ბახმარომდე მიმავალი საავტომობილო გზა დიდთოვლობის გამო იკეტება.",
        },
        {
          type: "ul",
          items: [
            "ავტომობილით მისასვლელი ბოლო წერტილი: სოფელი ჩხაკოურა (910 მ), ქუთაისიდან დაახლოებით 1.5 - 2 საათის სავალზე.",
            "ასვლა კურორტზე: ჩხაკოურადან ბახმარომდე 10 კილომეტრია, რომლის გავლაც მხოლოდ თოვლმავლით ან ბურანით არის შესაძლებელი (30 წუთი).",
          ],
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-14.webp",
              alt: "ნარინჯისფერი თოვლმავალი ბახმაროს 2050 მეტრის ნიშნულთან ღრმა თოვლში",
              caption: "თოვლმავლით ასვლა ბახმაროს 2050 მეტრის ნიშნულთან.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-09.webp",
              alt: "თოვლში ჩაფლული ბახმაროს ქუჩა ხის სახლებისკენ",
              caption: "თოვლიანი გზა ბახმაროს დასახლებაში.",
            },
          ],
          caption:
            "ჩხაკოურას ზემოთ გზის ჩაკეტვის შემდეგ ბახმაროში ასვლის ერთადერთი გზა თოვლმავალია.",
        },
        {
          type: "h2",
          text: "რა არის თხილმარის ტური და ვისთვის არის განკუთვნილი?",
        },
        {
          type: "p",
          text: "თხილმარი (Snowshoes) ფეხსაცმელზე დასამაგრებელი მოწყობილობაა, რომელიც ღრმა, გაუკვალავ თოვლში ჩაფლობის გარეშე სიარულის საშუალებას იძლევა. იდეალურია მათთვის, ვინც არ სრიალებს თხილამურებით, არ აქვს სკიტურის აღჭურვილობა და სურს უსაფრთხოდ, მშვიდ ტემპში დაათვალიეროს ზამთრის მაღალმთიანი საქართველო.",
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-06.webp",
              alt: "ორი მოლაშქრე ბახმაროს მზიან თოვლიან ქედზე",
              caption: "მშვიდი ტემპი ბახმაროს მზიან თოვლიან ბილიკზე.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-08.webp",
              alt: "მოლაშქრეები თოვლიანი ბილიკით ხეობაში მდებარე ხის კოტეჯებისკენ ეშვებიან",
              caption: "დაშვება ხეობაში ჩაფლული ხის კოტეჯებისკენ.",
            },
          ],
          caption:
            "თხილმარით ლაშქრობა ხელმისაწვდომია ნებისმიერი საბაზისო ფიზიკური მომზადების მქონე მოგზაურისთვის.",
        },
        {
          type: "h2",
          text: "მარშრუტი მზის ჩასვლის გორაზე (2148 მ)",
        },
        {
          type: "p",
          text: "ბახმაროს მთავარი სანახაობა პატარა ბახმაროს მწვერვალია - მზის ჩასვლის გორა, საიდანაც ერთდროულად ჩანს კავკასიონის ქედები და შავ ზღვაში ჩამავალი მზე.",
        },
        {
          type: "ul",
          items: [
            "სტარტი: ბახმაროს დასახლება (1928 მ), ბუხნარის ქუჩისა და ძველი ნაწილის გავლით.",
            "ფინიში: მზის ჩასვლის გორა (2148 მ).",
            "მანძილი: 2.8 კმ (1 საათი - 1 საათი და 20 წუთი).",
            "სირთულე: მარტივი - საშუალო.",
          ],
        },
        {
          type: "image",
          src: "/images/blog/bakhmaro/bakhmaro-13.webp",
          alt: "მზის ჩასვლის პანორამული ხედი მზის ჩასვლის გორიდან თოვლიან ქედებზე",
          caption:
            "ოქროსფერი მზის ჩასვლა მზის ჩასვლის გორიდან (2148 მ) შავი ზღვის მიმართულებით.",
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-02.webp",
              alt: "თოვლმავლის კვალი ქედზე პირდაპირ მზის ჩასვლისკენ",
              caption: "ქედის ბილიკი მზის ჩასვლის წინ.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-07.webp",
              alt: "მზის ჩასვლის გორის ჯვრის სილუეტი მზის შუქზე",
              caption: "მზის ჩასვლის გორის ჯვარი საღამოს შუქზე.",
            },
          ],
          caption:
            "2.8-კილომეტრიანი ბილიკის კულმინაცია - საღამოს მზის ჩასვლა პატარა ბახმაროს მწვერვალზე.",
        },
        {
          type: "h2",
          text: "ღამისთევა და პრაქტიკული რჩევები",
        },
        {
          type: "p",
          text: "ბახმაროს თხილმარის ტური საუკეთესოა 2-დღიან ფორმატში (1 ღამისთევით).",
        },
        {
          type: "ul",
          items: [
            "საცხოვრებელი: ტრადიციული ხის კოტეჯები შეშის ღუმელის გათბობით.",
            "მაღაზიები და წყალი: ზამთარში სავაჭრო ობიექტები არ მუშაობს, ამიტომ საკვები და სასმელი წინასწარ მიგვაქვს.",
            "რა ჩაიცვა: წყალგაუმტარი მაღალყელიანი ზამთრის ფეხსაცმელი, გამაშები, თერმოტანსაცმელი, თბილი ქურთუკი, ხელთათმანი, ქუდი და მზის სათვალე.",
          ],
        },
        {
          type: "image",
          src: "/images/blog/bakhmaro/bakhmaro-20.webp",
          alt: "4-5 მეტრიან თოვლის ნამქერზე ასული მოგზაური ხის კოტეჯის სახურავთან ბახმაროში",
          caption:
            "ნამდვილი 4-5 მეტრიანი თოვლის საფარი - ნამქერები პირდაპირ ხის კოტეჯების სახურავებამდე ადის.",
        },
        {
          type: "photo-grid",
          images: [
            {
              src: "/images/blog/bakhmaro/bakhmaro-05.webp",
              alt: "ვარდისფერი საღამოს ცა ნაძვნარისა და თოვლში ჩაფლული კოტეჯების თავზე",
              caption: "საღამოს შუქი და სიმშვიდე ბახმაროს კოტეჯებთან.",
            },
            {
              src: "/images/blog/bakhmaro/bakhmaro-19.webp",
              alt: "ზამთრის მზის სხივები მაღალ ნაძვებსა და თოვლიან სახურავებს შორის",
              caption: "ზამთრის ნაძვნარი და თოვლიანი ბილიკები დასახლებაში.",
            },
          ],
          caption:
            "ღამისთევა საშუალებას გაძლევს ნახო ბახმაროს საღამოს ფერები, ვარსკვლავებიანი ცა და თოვლიანი დილა.",
        },
        {
          type: "callout",
          title: "უსაფრთხოება - GMGA გიდების რჩევა",
          text: "ზამთრის მთებში ამინდი სწრაფად იცვლება - მარშრუტზე აუცილებლად იარე GMGA-ს სერტიფიცირებულ სამთო გიდთან ერთად.",
        },
      ],
    },
  },
  {
    slug: "best-time-for-trekking-in-georgia",
    category: "trekking",
    publishedAt: "2026-05-15",
    readingTimeMinutes: 7,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/blog/trekking-georgia/trekking-10.webp",
    coverImageFallback: images.svanetiPanorama,
    coverImageAlt: {
      en: "Trekkers celebrating on a high Caucasus mountain ridge overlooking glaciated peaks and deep alpine valleys in Georgia",
      ka: "მოლაშქრეების ჯგუფი კავკასიონის მაღალმთიან ქედზე მყინვარებისა და ხეობების ფონზე",
    },
    relatedTourSlugs: [
      "mestia-to-ushguli-4-day-classical-trek",
      "trek-to-tobavarchkhili-lake",
      "trek-to-kelitsadi-lake",
    ],
    galleryTitle: {
      en: "More Moments from Georgia's Trails",
      ka: "ფოტოგალერეა საქართველოს სალაშქრო ბილიკებიდან",
    },
    gallery: [
      {
        src: "/images/blog/trekking-georgia/trekking-01.webp",
        orientation: "landscape",
        alt: {
          en: "Hikers climbing a mossy boulder trail across a mountain pass in Georgia",
          ka: "მოლაშქრეები მთის უღელტეხილის კლდოვან ბილიკზე ასვლისას",
        },
        caption: {
          en: "Ascending a rocky alpine pass on a multi-day Caucasus trek.",
          ka: "ალპურ უღელტეხილზე ასვლა მრავალდღიანი ტრეკინგისას.",
        },
      },
      {
        src: "/images/blog/trekking-georgia/trekking-02.webp",
        orientation: "landscape",
        alt: {
          en: "Trekking group standing together below misty high-mountain cliffs in Georgia",
          ka: "მოლაშქრეთა ჯგუფი ნისლით მოცული კლდოვანი მწვერვალების ფონზე",
        },
        caption: {
          en: "Dramatic morning mist lifting off the Caucasus walls.",
          ka: "დილის ნისლი და მწვანე მთის ფერდობები კავკასიონზე.",
        },
      },
      {
        src: "/images/blog/trekking-georgia/trekking-14.webp",
        orientation: "landscape",
        alt: {
          en: "Hikers spread along a sweeping alpine scree and meadow slope",
          ka: "მოლაშქრეები მაღალმთიანი უღელტეხილის ქვიან ბილიკზე",
        },
        caption: {
          en: "Steady switchbacks across high alpine scree above the treeline.",
          ka: "ალპური ზონის ბილიკი უღელტეხილისკენ.",
        },
      },
      {
        src: "/images/blog/trekking-georgia/trekking-06.webp",
        orientation: "portrait",
        alt: {
          en: "Traveler riding a local mountain horse through a tall spruce forest clearing",
          ka: "მოგზაური ცხენით მაღალ ნაძვნარში გამავალ ბილიკზე",
        },
        caption: {
          en: "Spruce forest glades and local pack-horse support along classic routes.",
          ka: "ნაძვნარის ბილიკები და ცხენებით მხარდაჭერა მრავალდღიან მარშრუტებზე.",
        },
      },
      {
        src: "/images/blog/trekking-georgia/trekking-07.webp",
        orientation: "portrait",
        alt: {
          en: "Hikers pausing by a cascading mountain waterfall in an autumn forest",
          ka: "მოლაშქრეები ტყეში მოჩუხჩუხე მთის ჩანჩქერთან",
        },
        caption: {
          en: "Forest trails winding right beside cascading mountain waterfalls.",
          ka: "ტყის ბილიკი ჩანჩქერის გასწვრივ.",
        },
      },
      {
        src: "/images/blog/trekking-georgia/trekking-11.webp",
        orientation: "portrait",
        alt: {
          en: "Single-file line of trekkers winding up a lush green mountain hillside",
          ka: "მოლაშქრეები მწვანე ფერდობზე გამავალ ვიწრო სალაშქრო ბილიკზე",
        },
        caption: {
          en: "Following narrow hillside trails through Georgia's green highlands.",
          ka: "მთის ფერდობზე გამავალი სალაშქრო ბილიკი.",
        },
      },
    ],
    en: {
      title: "Best Time for Trekking in Georgia - A Month-by-Month Guide from Local Guides",
      excerpt:
        "Planning a hike in Svaneti, Kazbegi, or Tobavarchkhili? Learn when high mountain passes open, what weather to expect each month, and how to pick the ideal trekking window in Georgia.",
      seoTitle: "Best Time for Trekking in Georgia - Season Guide | MM Travel Georgia",
      seoDescription:
        "Discover the best months for trekking in Georgia from GMGA-certified local guides. Seasonal trail conditions for Svaneti, Kazbegi, Tobavarchkhili, and the Lesser Caucasus.",
      quickFacts: [
        { label: "Peak Alpine Window", value: "Mid-July - Mid-September" },
        { label: "Svaneti Village Trails", value: "Mid-June - Early October" },
        { label: "Lesser Caucasus", value: "May - November" },
        { label: "Winter Snowshoeing", value: "January - March" },
      ],
      blocks: [
        {
          type: "p",
          text: "Georgia packs dramatic elevation changes into a compact country - from subtropical valleys in western Imereti to glaciated 5,000-meter peaks in the Greater Caucasus. Because trail conditions vary sharply by altitude and region, choosing the right month is the single most important decision when planning a trek here.",
        },
        {
          type: "h2",
          text: "Quick Overview of Georgia's Trekking Seasons",
        },
        {
          type: "ul",
          items: [
            "Peak alpine trekking (2,500 m - 3,400 m passes): Mid-July to mid-September.",
            "Classic village-to-village trekking (Svaneti, Kazbegi valleys): Mid-June to early October.",
            "Lower mountains and forest trails (Borjomi, Imereti, Adjara, Kakhisi Lake): May to November.",
            "Winter snowshoeing and backcountry ski touring (Bakhmaro, Kazbegi, Svaneti): January to March.",
          ],
        },
        {
          type: "h2",
          text: "Month-by-Month Trail Conditions",
        },
        {
          type: "h3",
          text: "April - May: Green Valleys and Lower Mountain Trails",
        },
        {
          type: "p",
          text: "While high passes above 2,400 meters are still buried under winter snowpack, spring is wonderful in the Lesser Caucasus and western Georgia. Wildflowers cover the meadows around Borjomi, Samtskhe-Javakheti, and lower Racha, and daytime temperatures are comfortable for full-day hikes.",
        },
        {
          type: "image",
          src: "/images/blog/trekking-georgia/trekking-09.webp",
          alt: "Trekkers walking along a vibrant green alpine hillside trail in Georgia",
          caption:
            "Emerald-green slopes and comfortable daytime temperatures define spring and early-season hiking in Georgia.",
        },
        {
          type: "h3",
          text: "June: Early Summer and Opening Trails",
        },
        {
          type: "p",
          text: "By mid-June, classic routes such as the 4-day Mestia to Ushguli trek in Svaneti and lower Kazbegi valley hikes begin to open. Expect lush green slopes, full waterfalls, residual snow patches above 2,600 meters, and quieter trails than in August.",
        },
        {
          type: "image",
          src: "/images/blog/trekking-georgia/trekking-12.webp",
          alt: "Long line of hikers crossing a late-spring snowfield on a high mountain pass in Georgia",
          caption:
            "In June and early July, high mountain passes above 2,600 m still hold dramatic snowfields that make guided navigation essential.",
        },
        {
          type: "h3",
          text: "July - August: Peak Alpine Trekking Window",
        },
        {
          type: "p",
          text: "July and August are the prime months for high-mountain trekking across the entire Greater Caucasus. Every major pass opens, including the Egrisi Range passes to Tobavarchkhili Lake (2,650 m) and the volcanic plateau around Kelitsadi Lake (3,081 m).",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/trekking-georgia/trekking-08.webp",
              alt: "Hikers ascending a dramatic rocky mountain ridge during peak summer trekking season",
              caption: "Climbing rocky alpine ridges when high passes open in July and August.",
            },
            {
              src: "/images/blog/trekking-georgia/trekking-15.webp",
              alt: "Multi-day trekking group standing in front of pitched tents in a high alpine meadow",
              caption: "High-mountain tent camps on multi-day routes like Tobavarchkhili and Kelitsadi.",
            },
          ],
          caption:
            "July and August unlock Georgia's highest rocky passes and alpine tent camps.",
        },
        {
          type: "h3",
          text: "September - Mid-October: Golden Autumn and Stable Skies",
        },
        {
          type: "p",
          text: "September is the favorite trekking month for most local guides. Summer haze clears out, afternoon storms become rare, and birch and beech forests across Svaneti, Racha, and Tusheti turn vivid gold and red.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/trekking-georgia/trekking-13.webp",
              alt: "Hikers walking through golden autumn trees beside a flowing mountain waterfall",
              caption: "Golden autumn foliage and crystal-clear streams in late September and October.",
            },
            {
              src: "/images/blog/trekking-georgia/trekking-05.webp",
              alt: "Trekkers resting on a sunlit ridge overlooking a wide golden-green Caucasus valley",
              caption: "Crisp visibility and warm autumn colors across the Caucasus valleys.",
            },
          ],
          caption:
            "Clear skies, quiet trails, and golden mountain valleys make early autumn a dream season for hikers.",
        },
        {
          type: "h3",
          text: "January - March: Winter Snowshoeing and Alpine Snowfields",
        },
        {
          type: "p",
          text: "When high trekking passes sleep under meters of winter powder, the season shifts to guided snowshoeing and backcountry ski tours in Bakhmaro, Kazbegi, and Upper Svaneti - offering serene white landscapes far from resort crowds.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/trekking-georgia/trekking-03.webp",
              alt: "Small group of hikers traversing a vast snow-covered winter ridge in Georgia",
              caption: "Guided winter snowshoe traverses across untouched Georgian ridges.",
            },
            {
              src: "/images/blog/trekking-georgia/trekking-04.webp",
              alt: "Winter hikers silhouetted against bright sun over deep alpine powder",
              caption: "Sunny mid-winter powder days from January through March.",
            },
          ],
          caption:
            "Winter does not stop mountain adventures in Georgia - it simply transforms them into snowshoeing and ski-touring routes.",
        },
        {
          type: "h2",
          text: "Best Time by Region",
        },
        {
          type: "ul",
          items: [
            "Upper Svaneti (Mestia - Ushguli, Koruldi Lakes, Chalaadi Glacier): Mid-June to early October.",
            "Samegrelo / Egrisi Range (Tobavarchkhili Silver Lakes): Mid-July to mid-September.",
            "Kazbegi & Keli Highland (Kelitsadi Lake, Gergeti, Truso): July to September for high passes.",
            "Lesser Caucasus (Kakhisi Lake, Borjomi, Guria - Adjara highlands): Late May to October.",
          ],
        },
        {
          type: "callout",
          title: "GMGA Guide Tip - Plan Around Weather Windows",
          text: "Mountain weather in the Caucasus can shift within an hour. Even in July and August, always pack a reliable waterproof shell, synthetic trekking trousers, and a warm fleece layer.",
        },
      ],
    },
    ka: {
      title: "როდის არის საუკეთესო დრო საქართველოში ტრეკინგისთვის - გიდების სეზონური გზამკვლევი",
      excerpt:
        "გეგმავ ლაშქრობას სვანეთში, ყაზბეგში ან ტობავარჩხილზე? გაიგე, როდის იხსნება მაღალმთიანი უღელტეხილები, როგორი ამინდია თვეების მიხედვით და როგორ შეარჩიო საუკეთესო სეზონი.",
      seoTitle: "საუკეთესო დრო ტრეკინგისთვის საქართველოში - სეზონური გზამკვლევი | MM Travel Georgia",
      seoDescription:
        "GMGA-ს სერტიფიცირებული გიდების პრაქტიკული გზამკვლევი საქართველოში ლაშქრობისა და ტრეკინგის სეზონებზე - სვანეთი, ყაზბეგი, ტობავარჩხილი და მცირე კავკასიონი.",
      quickFacts: [
        { label: "ალპური პიკი", value: "ივლისის შუა რიცხვები - სექტემბრის შუა რიცხვები" },
        { label: "სვანეთის ბილიკები", value: "ივნისის შუა რიცხვები - ოქტომბრის დასაწყისი" },
        { label: "მცირე კავკასიონი", value: "მაისი - ნოემბერი" },
        { label: "ზამთრის თხილმარი", value: "იანვარი - მარტი" },
      ],
      blocks: [
        {
          type: "p",
          text: "საქართველო მცირე ტერიტორიაზე სიმაღლეებისა და კლიმატური ზონების საოცარ მრავალფეროვნებას აერთიანებს - დასავლეთ საქართველოს მწვანე ხეობებიდან დიდი კავკასიონის 5 000-მეტრიან მყინვარულ მწვერვალებამდე. ვინაიდან ბილიკების მდგომარეობა რეგიონისა და სიმაღლის მიხედვით მკვეთრად განსხვავდება, სწორი თვის შერჩევა უსაფრთხო და შთამბეჭდავი ლაშქრობის მთავარი წინაპირობაა.",
        },
        {
          type: "h2",
          text: "საქართველოში ტრეკინგის სეზონების მოკლე მიმოხილვა",
        },
        {
          type: "ul",
          items: [
            "მაღალმთიანი ალპური ტრეკინგი (2 500 - 3 400 მ უღელტეხილები): ივლისის შუა რიცხვებიდან სექტემბრის შუა რიცხვებამდე.",
            "კლასიკური მარშრუტები სოფლიდან სოფელში (სვანეთი, ყაზბეგის ხეობები): ივნისის შუა რიცხვებიდან ოქტომბრის დასაწყისამდე.",
            "საშუალო სიმაღლის მთები და ტყის ბილიკები (ბორჯომი, იმერეთი, აჭარა, კახისის ტბა): მაისიდან ნოემბრის ჩათვლით.",
            "ზამთრის თხილმარის ტურები და სკიტური (ბახმარო, ყაზბეგი, სვანეთი): იანვრიდან მარტის ჩათვლით.",
          ],
        },
        {
          type: "h2",
          text: "ბილიკების მდგომარეობა თვეების მიხედვით",
        },
        {
          type: "h3",
          text: "აპრილი - მაისი: აყვავებული ხეობები და მცირე კავკასიონი",
        },
        {
          type: "p",
          text: "სანამ 2 400 მეტრზე მაღალი უღელტეხილები ჯერ კიდევ თოვლითაა დაფარული, გაზაფხული საუკეთესო პერიოდია მცირე კავკასიონისა და დასავლეთ საქართველოს ბილიკებისთვის. ბორჯომის, სამცხე-ჯავახეთისა და ქვემო რაჭის მდელოები მწვანეა, დღის ტემპერატურა კი ერთდღიანი და ორდღიანი ლაშქრობებისთვის განსაკუთრებით სასიამოვნოა.",
        },
        {
          type: "image",
          src: "/images/blog/trekking-georgia/trekking-09.webp",
          alt: "მოლაშქრეები მწვანე მთის ფერდობზე გამავალ სალაშქრო ბილიკზე",
          caption:
            "ხასხასა მწვანე ფერდობები და რბილი დღის ტემპერატურა - გაზაფხულისა და ადრეული სეზონის საუკეთესო ხიბლი.",
        },
        {
          type: "h3",
          text: "ივნისი: ზაფხულის დასაწყისი და პირველი გახსნილი მარშრუტები",
        },
        {
          type: "p",
          text: "ივნისის შუა რიცხვებიდან იხსნება კლასიკური 4-დღიანი მესტია-უშგულის მარშრუტი და ყაზბეგის ხეობების ბილიკები. მთები განსაკუთრებით მწვანეა, ჩანჩქერები - წყალუხვი, ხოლო 2 600 მეტრზე ზემოთ თოვლის საფარი ჯერ კიდევ შემორჩენილია, რის გამოც გამოცდილ გიდთან ერთად მოძრაობა აუცილებელია.",
        },
        {
          type: "image",
          src: "/images/blog/trekking-georgia/trekking-12.webp",
          alt: "მოლაშქრეთა ჯგუფი მაღალმთიან თოვლიან მონაკვეთზე გადასვლისას",
          caption:
            "ივნისსა და ივლისის დასაწყისში 2 600 მეტრს ზემოთ თოვლის საფარი ხშირად კვლავ დევს, რაც ბილიკს განსაკუთრებულ ხიბლს სძენს.",
        },
        {
          type: "h3",
          text: "ივლისი - აგვისტო: ალპური ტრეკინგის პიკი",
        },
        {
          type: "p",
          text: "ივლისი და აგვისტო მთელი დიდი კავკასიონის მთავარი სალაშქრო თვეებია. ამ პერიოდში იხსნება ყველა მაღალმთიანი უღელტეხილი, მათ შორის ეგრისის ქედი და ტობავარჩხილის ტბები (2 650 მ), ასევე ყელის ზეგანი და ყელიწადის ტბა (3 081 მ).",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/trekking-georgia/trekking-08.webp",
              alt: "მოლაშქრეები მაღალმთიან კლდოვან ქედზე ასვლისას ზაფხულში",
              caption: "მაღალმთიანი კლდოვანი ქედები ზაფხულის პიკის სეზონზე.",
            },
            {
              src: "/images/blog/trekking-georgia/trekking-15.webp",
              alt: "მოლაშქრეთა ჯგუფი კარვების ბანაკთან ალპურ მდელოზე",
              caption: "ალპური ბანაკები მრავალდღიან სალაშქრო მარშრუტებზე.",
            },
          ],
          caption:
            "ივლისსა და აგვისტოში საქართველოს ყველაზე მაღალი უღელტეხილები და კარვებით ლაშქრობის სეზონი სრულად იხსნება.",
        },
        {
          type: "h3",
          text: "სექტემბერი - ოქტომბრის შუა რიცხვები: ოქროს შემოდგომა და სტაბილური ამინდი",
        },
        {
          type: "p",
          text: "სექტემბერი ადგილობრივი მთის გიდების გამორჩეულად საყვარელი თვეა: ზაფხულის ნისლი ქრება, შუადღის ჭექა-ქუხილი იშვიათდება, ხოლო სვანეთის, რაჭისა და თუშეთის ტყეები ოქროსფერ და მეწამულ ფერებში იმოსება.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/trekking-georgia/trekking-13.webp",
              alt: "მოლაშქრეები ოქროსფერ შემოდგომის ტყეში მთის ჩანჩქერის გასწვრივ",
              caption: "შემოდგომის ოქროსფერი ტყეები და გამჭვირვალე მთის ჩანჩქერები.",
            },
            {
              src: "/images/blog/trekking-georgia/trekking-05.webp",
              alt: "მოლაშქრეები მზიან ქედზე კავკასიონის ფართო ხეობის ხედის ფონზე",
              caption: "სუფთა ჰორიზონტი და შემოდგომის ფერები კავკასიონის ხეობებში.",
            },
          ],
          caption:
            "სტაბილური ამინდი, მშვიდი ბილიკები და შემოდგომის ფერები სექტემბერსა და ოქტომბერს განსაკუთრებულს ხდის.",
        },
        {
          type: "h3",
          text: "იანვარი - მარტი: ზამთრის თხილმარი და თოვლიანი ფერდობები",
        },
        {
          type: "p",
          text: "როდესაც მაღალმთიანი საფეხმავლო უღელტეხილები ღრმა თოვლით იფარება, სალაშქრო სეზონი ზამთრის ფორმატში გადადის - ბახმაროში, ყაზბეგსა და სვანეთში თხილმარით ლაშქრობა და სკიტური სრულიად სხვა, თოვლიან საქართველოს გაგაცნობთ.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          images: [
            {
              src: "/images/blog/trekking-georgia/trekking-03.webp",
              alt: "მოლაშქრეთა მცირე ჯგუფი თოვლით დაფარულ ზამთრის ქედზე",
              caption: "თხილმარით ლაშქრობა გაუკვალავ ზამთრის ფერდობებზე.",
            },
            {
              src: "/images/blog/trekking-georgia/trekking-04.webp",
              alt: "მოლაშქრეები ზამთრის მზიან ფერდობზე ღრმა თოვლში",
              caption: "მზიანი ზამთრის დღეები იანვრიდან მარტის ჩათვლით.",
            },
          ],
          caption:
            "ზამთარში მთის თავგადასავლები არ ჩერდება - თხილმარით ლაშქრობა და სკიტური მთელ სეზონს აცოცხლებს.",
        },
        {
          type: "h2",
          text: "საუკეთესო პერიოდი რეგიონების მიხედვით",
        },
        {
          type: "ul",
          items: [
            "ზემო სვანეთი (მესტია - უშგული, ქორულდის ტბები, ჭალაადის მყინვარი): ივნისის შუა რიცხვებიდან ოქტომბრის დასაწყისამდე.",
            "სამეგრელო / ეგრისის ქედი (ტობავარჩხილის ტბები): ივლისის შუა რიცხვებიდან სექტემბრის შუა რიცხვებამდე.",
            "ყაზბეგი და ყელის ზეგანი (ყელიწადის ტბა, გერგეთი, თრუსო): ივლისი - სექტემბერი მაღალი უღელტეხილებისთვის.",
            "მცირე კავკასიონი (კახისის ტბა, ბორჯომი, გურია - აჭარის მთიანეთი): მაისის ბოლოდან ოქტომბრის ჩათვლით.",
          ],
        },
        {
          type: "callout",
          title: "GMGA გიდის რჩევა - ყოველთვის მოემზადე მთის ცვალებადი ამინდისთვის",
          text: "კავკასიონზე ამინდი ერთ საათში შეიძლება შეიცვალოს. ივლისსა და აგვისტოშიც კი თან იქონიე წყალგაუმტარი საწვიმარი ქურთუკი, სწრაფადშრობადი სალაშქრო შარვალი და თბილი ფლისი.",
        },
      ],
    },
  },
  {
    slug: "canyoning-and-rafting-in-racha-and-kutaisi-guide",
    category: "canyoning-rafting",
    publishedAt: "2026-12-06",
    readingTimeMinutes: 6,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/tours/shkhmeri-canyoning/hero.webp",
    coverImageFallback: images.categoryRafting,
    coverImageAlt: {
      en: "Rappelling down a mossy limestone waterfall during a guided canyoning descent in Shkhmeri Canyon, Racha, Georgia",
      ka: "ჩანჩქერზე დაშვება შქმერის კანიონში, რაჭა, საქართველო",
    },
    relatedTourSlugs: [
      "canyoning-shkhmeri-canyon",
      "canyoning-lekhidari-canyon",
      "rafting-in-racha-lechkhumi",
      "rafting-in-kutaisi-city",
    ],
    en: {
      title: "Canyoning & Whitewater Rafting in Racha and Kutaisi: A Practical Guide",
      excerpt:
        "From beginner-friendly emerald gorges near Kutaisi to 7-waterfall limestone caves in Racha and Rioni River rapids - how to choose the right water adventure in western Georgia.",
      seoTitle: "Canyoning & Rafting in Georgia (Racha & Kutaisi) | MM Travel Georgia",
      seoDescription:
        "Plan a guided canyoning or whitewater rafting day trip from Kutaisi to Racha and Imereti: difficulty levels, gear included, best seasons, and safety tips.",
      quickFacts: [
        { label: "Base city", value: "Kutaisi (45 min - 3 hrs drive)" },
        { label: "Canyoning routes", value: "Lekhidari (Easy), Shkhmeri (Medium), Dzmuisi (Hard)" },
        { label: "Rafting rivers", value: "Rioni River - Kutaisi & Racha-Lechkhumi" },
        { label: "Gear provided", value: "5 mm wetsuit, helmet, harness, life jacket" },
      ],
      blocks: [
        {
          type: "p",
          text: "Most international travelers know Georgia for high-altitude trekking in Svaneti and Kazbegi, yet western Georgia hides some of the Caucasus's best water adventures. Within 45 minutes to 3 hours of Kutaisi, limestone canyons carved by clear mountain streams and the glacial Rioni River offer thrilling day trips for both adventurous beginners and experienced outdoor travelers.",
        },
        {
          type: "h2",
          text: "Choosing the Right Canyon Near Kutaisi & Racha",
        },
        {
          type: "p",
          text: "No prior rappelling experience is required for our beginner and intermediate canyons - certified guides manage all ropes, anchors, and safety briefings before you step into the water.",
        },
        {
          type: "ul",
          items: [
            "Lekhidari Canyon (Imereti - Easy / Family-Friendly): 45 km from Kutaisi, featuring 8 waterfalls, 5 rappels up to 15 m, a natural rock slide, and optional jumps that can always be bypassed by rope.",
            "Shkhmeri Canyon & 300 m Cave (Racha - Medium): Starts at 1,700 m elevation with a scenic Shaori Lake stop, combining 7 waterfalls (up to 20 m) and a wild limestone cave explored with headlamps.",
            "Dzmuisi Canyon (Imereti - Hard): A steeper, technical gorge built for active travelers who want higher drops and continuous water action.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/racha-rafting/category-cover.webp",
          alt: "Whitewater rafting team navigating rapids on the Rioni River in Racha, Georgia",
          caption: "Whitewater rafting on the Rioni River in Racha combines emerald mountain scenery with exciting Class II-III rapids.",
        },
        {
          type: "h2",
          text: "Whitewater Rafting on the Rioni River: Kutaisi vs. Racha",
        },
        {
          type: "p",
          text: "If you prefer paddling as a team over rappelling down waterfalls, rafting on the Rioni River gives you two distinct options depending on your schedule and thrill level:",
        },
        {
          type: "ol",
          items: [
            "Kutaisi City Rafting (Easy, Mar 15 - Aug 1): A relaxed, family-friendly run right from Kutaisi that fits easily into a half-day western Georgia itinerary.",
            "Racha-Lechkhumi Rafting (Easy-Medium, Year-Round): A longer, livelier alpine river section surrounded by dramatic cliffs and forest valleys, with transfers from Kutaisi.",
          ],
        },
        {
          type: "h2",
          text: "What to Pack for a Canyoning or Rafting Day",
        },
        {
          type: "ul",
          items: [
            "Swimwear to wear underneath your 5 mm neoprene wetsuit.",
            "Sturdy closed-toe sneakers or water shoes with good grip (no flip-flops).",
            "A towel and a full change of dry clothes and dry shoes for the return transfer.",
            "Basic comfort in water - full safety gear, helmets, wetsuits, and energy snacks are provided by our team.",
          ],
        },
        {
          type: "callout",
          title: "Safety & Weather Guarantee",
          text: "Mountain water levels can change quickly after heavy rain. Our certified canyoning and rafting guides inspect conditions before every departure and will safely adjust the section or reschedule if water flow is too high.",
        },
      ],
    },
    ka: {
      title: "კანიონინგი და რაფტინგი რაჭასა და ქუთაისში: სრული გზამკვლევი",
      excerpt:
        "დამწყებთათვის მარტივი ლეხიდარის კანიონიდან შქმერის 7 ჩანჩქერამდე და რიონის ჩქერებამდე - როგორ ავირჩიოთ საუკეთესო წყლის თავგადასავალი დასავლეთ საქართველოში.",
      seoTitle: "კანიონინგი და რაფტინგი რაჭასა და ქუთაისში | MM Travel Georgia",
      seoDescription:
        "გზამკვლევი კანიონინგისა და რაფტინგის ტურებისთვის ქუთაისიდან რაჭასა და იმერეთში: სირთულე, ეკიპირება, სეზონი და უსაფრთხოება.",
      quickFacts: [
        { label: "საწყისი ქალაქი", value: "ქუთაისი (45 წთ - 3 სთ მგზავრობა)" },
        { label: "კანიონინგის მარშრუტები", value: "ლეხიდარი (მარტივი), შქმერი (საშუალო), ძმუისი (რთული)" },
        { label: "რაფტინგის მდინარე", value: "რიონი - ქუთაისი და რაჭა-ლეჩხუმი" },
        { label: "ეკიპირება", value: "5 მმ ნეოპრენი, ჩაფხუტი, ქამარი, ჟილეტი" },
      ],
      blocks: [
        {
          type: "p",
          text: "დასავლეთ საქართველო კავკასიის ერთ-ერთი საუკეთესო რეგიონია წყლის თავგადასავლებისთვის. ქუთაისიდან 45 წუთიდან 3 საათამდე სავალზე განლაგებულია კირქვის კანიონები, ჩანჩქერები და მდინარე რიონის დინამიური ჩქერები.",
        },
        {
          type: "h2",
          text: "რომელი კანიონი ავირჩიოთ?",
        },
        {
          type: "ul",
          items: [
            "ლეხიდარის კანიონი (იმერეთი - მარტივი): იდეალურია დამწყებებისა და ოჯახებისთვის, 8 ჩანჩქერით, ბუნებრივი სასრიალოთი და 5 თოკით დაშვებით.",
            "შქმერის კანიონი და 300-მეტრიანი მღვიმე (რაჭა - საშუალო): 1,700 მ სიმაღლეზე, შაორის ტბაზე გაჩერებით, 7 ჩანჩქერითა და ფანრებით მღვიმის დათვალიერებით.",
            "ძმუისის კანიონი (იმერეთი - რთული): ადრენალინის მოყვარულთათვის, უფრო ტექნიკური დაშვებებით.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/racha-rafting/category-cover.webp",
          alt: "რაფტინგი მდინარე რიონზე რაჭაში",
          caption: "რაფტინგი მდინარე რიონზე რაჭაში - ულამაზესი ხეობა და დინამიური ჩქერები.",
        },
        {
          type: "h2",
          text: "რაფტინგი რიონზე: ქუთაისი თუ რაჭა-ლეჩხუმი?",
        },
        {
          type: "ol",
          items: [
            "ქუთაისის რაფტინგი (მარტივი, 15 მარტი - 1 აგვისტო): მშვიდი და საოჯახო მარშრუტი ქუთაისიდან.",
            "რაჭა-ლეჩხუმის რაფტინგი (მარტივი-საშუალო, მთელი წელი): უფრო ხანგრძლივი და ემოციური მთის მდინარის მონაკვეთი.",
          ],
        },
        {
          type: "callout",
          title: "უსაფრთხოება და ეკიპირება",
          text: "ყველა ტურში შედის 5 მმ ნეოპრენის კოსტიუმი, ჩაფხუტი, დამცავი ქამარი და სერტიფიცირებული გიდების ინსტრუქტაჟი. თან იქონიეთ საცურაო კოსტიუმი, დახურული სპორტული ფეხსაცმელი და მშრალი გამოსაცვლელი ტანსაცმელი.",
        },
      ],
    },
  },
  {
    slug: "mestia-to-ushguli-trek-complete-planning-guide",
    category: "travel-tips",
    publishedAt: "2026-12-06",
    readingTimeMinutes: 10,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/blog/mestia-ushguli/ushguli-shkhara-morning.jpg",
    coverImageFallback: images.ushguli,
    coverImageAlt: {
      en: "Morning view across Ushguli toward Lamaria Church on the grassy ridge and snow-covered Mount Shkhara under a clear blue sky",
      ka: "დილის ხედი უშგულზე, ბორცვზე მდგარ ლამარიას ეკლესიასა და თოვლიან შხარაზე მოწმენდილი ცის ქვეშ",
    },
    relatedTourSlugs: [
      "mestia-to-ushguli-4-day-classical-trek",
      "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem",
      "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek",
    ],
    galleryTitle: {
      en: "Frames from Svaneti: Through the Seasons",
      ka: "კადრები სვანეთიდან: ოთხი სეზონი მთაში",
    },
    gallery: [
      {
        src: "/images/blog/mestia-ushguli/koruldi-lakes-autumn.jpg",
        orientation: "landscape",
        alt: {
          en: "High-altitude Koruldi Lakes reflecting white clouds with two hikers walking along the dirt footpath beside the water",
          ka: "ქორულდის ტბები, რომლებშიც ღრუბლები ირეკლება, და ბილიკზე მიმავალი მოლაშქრეები",
        },
        caption: {
          en: "Koruldi Lakes above Mestia - a rewarding acclimatization walk before starting the four-day trek.",
          ka: "ქორულდის ტბები მესტიის ზემოთ - შესანიშნავი აკლიმატიზაციის გასვლა ოთხდღიანი ტრეკის წინ.",
        },
      },
      {
        src: "/images/blog/mestia-ushguli/ushguli-sign-snow.jpg",
        orientation: "landscape",
        alt: {
          en: "Bilingual Ushguli road sign standing above deep winter snowbanks with medieval stone towers behind in falling snow",
          ka: "უშგულის აბრა ღრმა თოვლში, უკან კი ნისლში გახვეული სვანური კოშკები",
        },
        caption: {
          en: "Ushguli in February - deep snowbanks remind you why Svaneti stayed cut off for half the year.",
          ka: "უშგული თებერვალში - ღრმა თოვლით დაფარული სოფელი და ნისლიდან ამომართული კოშკები.",
        },
      },
      {
        src: "/images/blog/mestia-ushguli/ridge-hikers-trail.jpg",
        orientation: "landscape",
        alt: {
          en: "Three hikers with trekking poles walking along a narrow dark-slate ridge trail above blue Svaneti valleys",
          ka: "სამი მოლაშქრე სალაშქრო ჯოხებით ვიწრო ფიქლოვან ქედზე, ღრუბლიანი ცის ქვეშ",
        },
        caption: {
          en: "Walking the high slate ridge with trekking poles as mountain clouds shift overhead.",
          ka: "მაღალი ფიქლოვანი ქედის ბილიკი - სალაშქრო ჯოხები ასეთ მონაკვეთებზე ნამდვილი შვებაა.",
        },
      },
      {
        src: "/images/blog/mestia-ushguli/caucasus-glacier-wall.jpg",
        orientation: "landscape",
        alt: {
          en: "Crevassed Caucasus valley glacier descending between steep rocky moraine walls beneath cloud-veiled granite peaks",
          ka: "დაბზარული მყინვარი კავკასიონის ციცაბო კლდოვან კედლებს შორის",
        },
        caption: {
          en: "Crevassed glacier ice spilling straight down from the main Caucasus watershed.",
          ka: "მყინვარის ყინულოვანი ენა მთავარი კავკასიონის ციცაბო კლდეებს შორის.",
        },
      },
      {
        src: "/images/blog/mestia-ushguli/lamaria-golden-hour.jpg",
        orientation: "landscape",
        alt: {
          en: "Lamaria Church and its tall stone Svan tower glowing in warm golden-hour sunlight against autumn slopes",
          ka: "ლამარიას ეკლესია და სვანური კოშკი მზის ჩასვლის ოქროსფერ შუქზე, შემოდგომის ფერდობების ფონზე",
        },
        caption: {
          en: "Late September gold on Lamaria Church and its medieval defensive tower in Zhibiani.",
          ka: "სექტემბრის ოქროსფერი საღამო ლამარიას ეკლესიასა და კოშკზე, ჟიბიანში.",
        },
      },
      {
        src: "/images/blog/mestia-ushguli/ushba-winter-peaks.jpg",
        orientation: "landscape",
        alt: {
          en: "Snow-covered twin granite spires of Mount Ushba rising above evergreen pine ridges against a bright blue sky",
          ka: "დათოვლილი ორთავა უშბა მწვანე წიწვოვან ქედებსა და ლურჯ ცას ზემოთ",
        },
        caption: {
          en: "The unmistakable twin granite horns of Mount Ushba towering above Upper Svaneti.",
          ka: "ორთავა უშბა - მწვერვალი, რომელსაც ვერც ერთ სხვა მთაში ვერ აურევ.",
        },
      },
    ],
    en: {
      title: "Mestia to Ushguli: The Living History Behind Georgia's 4-Day Svaneti Trek",
      excerpt:
        "Walking from Mestia to Ushguli is more than four days between glaciers. Here is the real story of Svaneti - its 9th-century towers, hidden manuscripts, winter Lamproba fires, and honest trail notes from our own walks.",
      seoTitle: "Mestia to Ushguli Trek & Svaneti History Guide | MM Travel Georgia",
      seoDescription:
        "Walk from Mestia to Ushguli with context: verified Svaneti history, Svan towers and machubi homes, the 897 AD Adishi Gospels, Chkhunderi Pass, Ushguli's four villages, Lamproba, and practical trail advice.",
      quickFacts: [
        { label: "Total distance", value: "~60 km over 4 walking days" },
        { label: "Highest pass", value: "Chkhunderi Pass (~2,720-2,740 m)" },
        { label: "UNESCO status", value: "Upper Svaneti inscribed in 1996" },
        { label: "Best months", value: "Mid-June to early October" },
      ],
      blocks: [
        {
          type: "p",
          text: "If you ask hikers why the four-day walk from Mestia to Ushguli stays with them long after they fly home, most will start by mentioning the glaciers. Give them another minute, though, and they talk about something quieter: waking up to cowbells in Adishi, stepping through a doorway made of hand-split slate, or sitting around a kitchen table in a family guesthouse while steam rises from a fresh kubdari. You are not walking through an empty national park here. You are walking along old footpaths that connected real mountain communities for more than a thousand years.",
        },
        {
          type: "h2",
          text: "Why Svaneti Became Georgia's Safe House",
        },
        {
          type: "p",
          text: "Look at a map of northwestern Georgia and you immediately understand why Svaneti developed a character all its own. Upper Svaneti sits deep in the upper Enguri valley, ringed by 4,000- and 5,000-meter peaks including Mount Shkhara (5,193 m, Georgia's highest mountain), Tetnuldi (4,858 m), and the sharp twin summits of Ushba. For centuries, deep snow sealed the passes for nearly half the year, and narrow rocky gorges made the region almost impossible for large foreign armies to enter.",
        },
        {
          type: "p",
          text: "Because of that isolation, whenever Mongol, Persian, or Ottoman invasions swept through the Georgian lowlands, churches and royal families carried their most precious manuscripts, silver-chased icons, and crosses up into Svaneti for safekeeping. The Svans kept them guarded in village churches for generations. Many of those treasures now rest in the Svaneti Museum of History and Ethnography in Mestia - including the Adishi Gospels of 897 AD, the oldest dated Georgian copy of the Four Gospels, which was originally copied at Shatberdi Monastery and preserved for centuries in the tiny village of Adishi right on this trek.",
        },
        {
          type: "p",
          text: "Even the local speech reflects that long isolation. Svans speak Svanuri alongside Georgian. Linguists place Svan in the Kartvelian (South Caucasian) language family together with Georgian, Mingrelian, and Laz, and consider it the oldest and most distinct branch of the family, preserving archaic sounds and grammar that vanished elsewhere centuries ago.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/svan-tower-snow-mist.jpg",
          alt: "A solitary snow-capped medieval Svan defensive tower and traditional houses on a misty snowy hillside",
          caption: "When winter snow seals the upper Enguri valley, it is easy to see why Svaneti stayed isolated - and safe - for centuries.",
        },
        {
          type: "h2",
          text: "Towers, Winter Houses, and Life Inside a Machubi",
        },
        {
          type: "p",
          text: "Almost every village you pass between Mestia and Ushguli is punctuated by tall, tapering stone towers called koshkebi. Most surviving towers were built between the 9th and 12th centuries, rising three to five storeys (roughly 20 to 25 meters) from a square base. Their walls narrow slightly as they climb, giving them stability during earthquakes and heavy snows. There was never a ground-level door; families climbed up to a raised second-floor entrance using a wooden ladder and pulled it up behind them in times of danger.",
        },
        {
          type: "p",
          text: "Foreign raiders rarely made it this high, so the towers mostly protected families during local clan feuds and served as a visible sign of a household's strength. Directly beside or attached to the tower stood the machubi - the stone winter home. Inside, people and livestock lived under the same timber roof during brutal mountain winters, separated by a low, intricately carved wooden partition. The warmth of the animals helped heat the room alongside the central open hearth, where a heavy iron chain hung down to hold the family cauldron.",
        },
        {
          type: "image",
          src: "/images/tours/mestia-ushguli/gallery-03.webp",
          alt: "Interior of a traditional Svan machubi house showing carved wooden cattle partitions, central hearth, iron cauldron, and wooden cradle",
          caption: "Inside a traditional Svan machubi: carved wooden stalls lined the back wall while family life centered around the hearth, iron cauldron, and wooden cradle.",
        },
        {
          type: "h2",
          text: "Four Days on Foot: What the Route Actually Feels Like",
        },
        {
          type: "p",
          text: "The classic trek covers roughly 60 kilometers across four steady days. You carry only a daypack, stay in family-run village guesthouses, and eat dinner and breakfast with your hosts.",
        },
        {
          type: "h3",
          text: "Day 1 - Mestia to Zhabeshi (~18 km, +700 m / -400 m, 6-7 hours)",
        },
        {
          type: "p",
          text: "Leaving Mestia in the morning, the path climbs steadily out of town through pine and birch forest until the Mulakhi valley opens wide in front of you. Turn around on a clear morning and the twin horns of Ushba stand behind you; look ahead and the white pyramid of Tetnuldi (4,858 m) draws you toward Zhabeshi, a peaceful cluster of stone towers and hayfields where you spend your first night.",
        },
        {
          type: "h3",
          text: "Day 2 - Zhabeshi to Adishi (~12 km, +800 m / -500 m, 5-6 hours)",
        },
        {
          type: "p",
          text: "A shorter distance, but a real climb up the flank of Tetnuldi through fragrant rhododendron bushes and summer pasture. Once you crest the ridge, the trail drops into a completely separate valley and arrives in Adishi (around 2,040-2,100 m). Only a handful of families stay here through winter, and in the evening you hear little besides the roar of the Adishchala River. It is hard to believe this quiet village guarded the 897 AD Adishi Gospels for so many centuries.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "Mount Ushba rising above the forest and hikers crossing a narrow slate ridge high above Svaneti's valleys.",
          images: [
            {
              src: "/images/blog/mestia-ushguli/ushba-winter-peaks.jpg",
              alt: "Snow-covered twin granite spires of Mount Ushba rising above evergreen pine ridges",
            },
            {
              src: "/images/blog/mestia-ushguli/ridge-hikers-trail.jpg",
              alt: "Three hikers with trekking poles walking along a narrow dark-slate ridge trail under overcast clouds",
            },
          ],
        },
        {
          type: "h3",
          text: "Day 3 - Adishi to Iprari via Chkhunderi Pass (~19 km, +850 m / -950 m, 7-8 hours)",
        },
        {
          type: "p",
          text: "This is the day everyone remembers. Following the glacial river upstream toward the ice tongue of the Adishi Glacier, you reach the famous river crossing. Because snowmelt swells the water by midday, we leave Adishi early; when the current runs fast and cold, local villagers wait on the bank with sturdy horses to carry hikers safely across. From the far shore, a steep, steady climb brings you up to Chkhunderi Pass (around 2,720-2,740 m), where the cracked ice wall of Adishi Glacier sits almost close enough to touch.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/caucasus-glacier-wall.jpg",
          alt: "Wide view of a crevassed white-and-grey Caucasus valley glacier descending between steep rocky moraines",
          caption: "High-altitude glacial terrain in Upper Svaneti - raw rock, moraine ridges, and crevassed ice spilling from the main Caucasus chain.",
        },
        {
          type: "p",
          text: "The long descent leads down into the Kala valley. Just above the trail lies the quiet valley of Khalde - a village remembered across Georgia for the 1875-1876 Svaneti uprising, when local residents resisted heavy Tsarist taxes and imperial forces leveled the settlement after a fierce final stand. Walking through these valleys with that history in mind changes how you see every ruined stone wall. By late afternoon you reach the guesthouses of Iprari or neighboring Lalkhori.",
        },
        {
          type: "h3",
          text: "Day 4 - Iprari to Ushguli (~11 km, +400 m / -350 m, 4-5 hours)",
        },
        {
          type: "p",
          text: "Your final morning feels gentler. Climbing briefly to the hilltop hamlet of Davberi, the footpath winds through shady forest and open pastures above the Enguri River. Then the valley opens and Ushguli appears ahead - four distinct villages (Murqmeli, Chvibiani, Chazhashi, and Zhibiani) clustered at roughly 2,100 to 2,200 meters, making it one of the highest continuously inhabited communities in Europe.",
        },
        {
          type: "p",
          text: "Chazhashi, the core of Upper Svaneti's 1996 UNESCO World Heritage site, preserves more than 200 medieval stone buildings beneath the hilltop ruins locally called Queen Tamar's Castle (linked by tradition to Georgia's Golden Age monarch, who reigned from 1184 to 1213). Walk a little further up past Zhibiani to the small fortified 9th-to-10th-century Lamaria Church. Standing by its stone wall with Mount Shkhara's 5,193-meter wall of ice right in front of you is a fitting place to take off your boots before our 4x4 drive back to Mestia.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/lamaria-golden-hour.jpg",
          alt: "Stone-walled Lamaria Church complex and its medieval Svan tower in golden evening sunlight against autumn slopes",
          caption: "Lamaria Church and its stone watchtower in Zhibiani catching the last golden light of the afternoon.",
        },
        {
          type: "h2",
          text: "Traditions That Still Live Here: From Svan Tables to Lamproba",
        },
        {
          type: "p",
          text: "Half the joy of village-to-village hiking in Svaneti is what waits for you after a seven-hour walk. Every region in Georgia has its own kitchen, and Svaneti's is hearty, fragrant, and built for mountain air. You will almost certainly be served kubdari - warm bread stuffed with hand-chopped spiced beef or pork seasoned with Svanetian salt (a local blend of wild caraway, blue fenugreek, coriander, garlic, and red pepper). Alongside it come bowls of tashmijabi (creamy mashed potatoes beaten with stretchy fresh Sulguni cheese), crispy cornmeal chvishtari, fresh herbs, and homemade yogurt.",
        },
        {
          type: "p",
          text: "And Svaneti's culture does not pack up when hiking season ends. Every February, while snow lies deep over Mestia and Ushguli, villages gather after dark for Lamproba (Limpiari in Svan) - an ancient winter torch festival honoring departed ancestors and praying for spring, fertile harvests, and protection. Families carve dried birch branches into torches (lampari) - traditionally one for each man in the household - carry them to the churchyard in snow, light bonfires beside family graves, bake ritual cheese breads called lemziri, and sing Svaneti's haunting polyphonic songs into the night air.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/lamproba-winter-fires.jpg",
          alt: "Winter night during the Lamproba festival in Svaneti with bonfires glowing in deep snow and illuminated stone towers on the hill above",
          caption: "Lamproba night in February - bonfires glowing in the snow beneath illuminated Svan towers.",
        },
        {
          type: "h2",
          text: "Practical Notes Before You Pack",
        },
        {
          type: "ul",
          items: [
            "Best window: Mid-June to early October. Snow lingers on Chkhunderi Pass into early June; July and August bring wildflowers and lively villages, while September offers crisp skies and golden birch trees.",
            "Fitness: No technical climbing is involved, but you should be comfortable walking 5 to 8 hours on mountain trails with 700-950 m of daily elevation change.",
            "Footwear & poles: Bring broken-in waterproof hiking boots with ankle support - trails get muddy quickly after summer rain - and trekking poles for the descent off Chkhunderi Pass.",
            "Layers & rain gear: Mountain weather shifts fast even in July. Pack a real waterproof shell, a warm fleece for cool evenings at 2,100 m, sun protection, and a 1.5-2 L water bottle.",
            "Insurance & pacing: Carry personal outdoor travel insurance covering hiking up to 3,000 m, and let your guide pace the river crossing and weather calls.",
          ],
        },
        {
          type: "callout",
          title: "Walking With Local Guides Who Know Every Turn",
          text: "When you walk Mestia to Ushguli with our GMGA-certified local guides, guesthouses, meals, safe timing for the Adishi river crossing, and your return 4x4 transfer from Ushguli to Mestia are all taken care of - leaving you free to listen to the stories of the villages and enjoy every kilometer at your own rhythm.",
        },
      ],
    },
    ka: {
      title: "მესტიიდან უშგულამდე: სვანეთის ცოცხალი ისტორია და 4-დღიანი ბილიკის გზამკვლევი",
      excerpt:
        "მესტია-უშგულის ლაშქრობა მხოლოდ ოთხდღიანი სიარული არ არის მყინვარებს შორის. ეს არის შეხვედრა საუკუნოვან კოშკებთან, მაჩუბის კერასთან, ადიშის ოთხთავის სოფელთან, ზამთრის ლამპრობის ტრადიციასთან და იმ ხალხთან, ვინც ეს მთები დღემდე ცოცხლად შემოინახა.",
      seoTitle: "მესტია-უშგულის ლაშქრობა და სვანეთის ისტორია | MM Travel Georgia",
      seoDescription:
        "დაზუსტებული გზამკვლევი მესტია-უშგულის 4-დღიან ლაშქრობაზე: სვანეთის ისტორია, კოშკები და მაჩუბი, ადიშის ოთხთავი (897 წ.), ჩხუტნერის უღელტეხილი, უშგულის 4 სოფელი, ლამპრობა და პრაქტიკული რჩევები.",
      quickFacts: [
        { label: "სრული მანძილი", value: "~60 კმ (4 სალაშქრო დღე)" },
        { label: "უმაღლესი უღელტეხილი", value: "ჩხუტნერი (~2,720-2,740 მ)" },
        { label: "UNESCO-ს სტატუსი", value: "ზემო სვანეთი (1996 წლიდან)" },
        { label: "საუკეთესო სეზონი", value: "ივნისის შუა რიცხვები - ოქტომბრის დასაწყისი" },
      ],
      blocks: [
        {
          type: "p",
          text: "ვისაც ერთხელ მაინც გაუვლია ფეხით მესტიიდან უშგულამდე, იცის - ამ გზას მხოლოდ მყინვარებისა და მწვერვალების გამო არ იმახსოვრებენ. რა თქმა უნდა, შხარასა და თეთნულდის ყურება დაუვიწყარია, მაგრამ შინ დაბრუნებულებს სულ სხვა დეტალებიც ამოუტივტივდებათ ხოლმე: დილის ნისლში გაღვიძებული ადიში, ქვის ვიწრო შარა, საოჯახო სასტუმროს აივანზე ჩაის ჭიქა და ახლად გამომცხვარი კუბდარის სუნი. ამ ბილიკზე ცარიელ ნაკრძალში კი არ დადიხარ - იმ ძველ გზებზე მიაბიჯებ, რომლებიც საუკუნეების მანძილზე სვანურ თემებს ერთმანეთთან აკავშირებდა.",
        },
        {
          type: "h2",
          text: "რატომ იქცა სვანეთი საქართველოს საგანძურის მცველად",
        },
        {
          type: "p",
          text: "სვანეთის გეოგრაფიას რომ შეხედავ, მაშინვე გასაგები ხდება მისი ხასიათი. ზემო სვანეთი ენგურის ზემო ხეობაშია მოქცეული და გარშემო ოთხი და ხუთიათასიანი მთებითაა შემოზღუდული - მათ შორისაა საქართველოს უმაღლესი მწვერვალი შხარა (5,193 მ), თეთნულდი (4,858 მ) და ორთავა უშბა. საუკუნეების განმავლობაში წლის თითქმის ნახევარი უღელტეხილები თოვლით იყო ჩაკეტილი, ვიწრო კლდოვან ხეობებში კი დიდი მტრის ჯარი თითქმის ვერ აღწევდა.",
        },
        {
          type: "p",
          text: "სწორედ ამ მიუვალობის გამო, როცა ბარის საქართველოს მონღოლების, სპარსელების თუ ოსმალების შემოსევები ემუქრებოდა, მეფეები და ეკლესია-მონასტრები ყველაზე ძვირფას სიწმინდეებს - ჭედურ ხატებს, ჯვრებსა და ხელნაწერებს - სვანეთში ხიზნავდნენ. სვანური თემები მათ თაობიდან თაობას უფრთხილდებოდნენ. დღეს ამ საგანძურის დიდი ნაწილი მესტიაში, სვანეთის ისტორიისა და ეთნოგრაფიის მუზეუმში ინახება. მათ შორის გამორჩეულია 897 წელს შატბერდის მონასტერში გადაწერილი ადიშის ოთხთავი - უძველესი დათარიღებული ქართული სახარება, რომელიც საუკუნეების განმავლობაში სწორედ იმ პატარა სოფელ ადიშში იყო დაცული, სადაც ამ ლაშქრობის მეორე ღამეს ვათევთ.",
        },
        {
          type: "p",
          text: "ამ მრავალსაუკუნოვანმა იზოლაციამ ენაც განსაკუთრებულად შემოინახა: სვანური ენა ქართულთან, მეგრულთან და ლაზურთან ერთად ქართველურ ენათა ოჯახს ეკუთვნის და მის ყველაზე არქაულ შტოდ მიიჩნევა.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/svan-tower-snow-mist.jpg",
          alt: "თოვლიან ფერდობზე მდგარი სვანური კოშკი და ქვის სახლები თოვაში",
          caption: "ზამთრის თოვლში ჩაფლული სვანური კოშკი - ასეთი იყო სვანეთი წლის თითქმის ნახევარი, სწორედ ამ მიუვალობამ შემოუნახა მას სიწმინდეები.",
        },
        {
          type: "h2",
          text: "კოშკები და მაჩუბი - როგორ ცხოვრობდა სვანური ოჯახი",
        },
        {
          type: "p",
          text: "მესტიიდან უშგულამდე თითქმის ყველა სოფელში შეგხვდებათ ქვის კოშკები. შემორჩენილი კოშკების უმეტესობა IX-XII საუკუნეებშია ნაგები; ისინი ჩვეულებრივ 3-დან 5 სართულამდეა (დაახლოებით 20-25 მეტრი) და ზემოთკენ ოდნავ ვიწროვდება, რაც მიწისძვრებისა და მძიმე თოვლის დროს სიმყარეს მატებდა. პირველ სართულზე კარი არასდროს კეთდებოდა - კოშკში მეორე სართულიდან ხის კიბით ადიოდნენ, საფრთხის დროს კი კიბეს შიგნით ითრევდნენ. რადგან გარეშე მტერი აქ იშვიათად ამოდიოდა, კოშკი ხშირად გვარებს შორის დაპირისპირების დროს იცავდა ოჯახს და ამავე დროს საგვარეულოს სიძლიერის ნიშანიც იყო.",
        },
        {
          type: "p",
          text: "კოშკის გვერდით ან მასზე მიდგმული იდგა მაჩუბი - სვანური ზამთრის საცხოვრებელი სახლი. ექვსთვიან მკაცრ ზამთარში ადამიანები და საქონელი ერთ დიდ ქვის დარბაზში ცხოვრობდნენ, ერთმანეთისგან ხის ჩუქურთმებიანი ტიხრით (ბოგით) გამოყოფილნი. შუაში კერა ენთო, ზემოდან რკინის ჯაჭვზე ქვაბი ეკიდა, ცხოველების სითბო კი მთელ სახლს ათბობდა. იქვე იდგა ხის აკვანი და სვანური საკარცხული - ოჯახის უფროსის ჩუქურთმებიანი სავარძელი.",
        },
        {
          type: "image",
          src: "/images/tours/mestia-ushguli/gallery-03.webp",
          alt: "ტრადიციული სვანური მაჩუბის ინტერიერი ხის ჩუქურთმებიანი ბაგით, კერით, ქვაბითა და აკვნით",
          caption: "ავთენტური სვანური მაჩუბის ინტერიერი: უკანა კედელზე ხის ჩუქურთმებიანი საქონლის სადგომი, წინ კი კერა, ქვაბი და ხის აკვანი.",
        },
        {
          type: "h2",
          text: "ოთხი დღე ფეხით: რას ნახავთ თითოეულ ეტაპზე",
        },
        {
          type: "p",
          text: "მთლიანი მარშრუტი დაახლოებით 60 კილომეტრია. ზურგზე მხოლოდ დღის მსუბუქი ჩანთა გკიდიათ, ღამეს კი სოფლის საოჯახო სასტუმროებში ათევთ, სადაც საღამოს ვახშამი და დილის საუზმე გხვდებათ.",
        },
        {
          type: "h3",
          text: "დღე 1 - მესტია → ჟაბეში (~18 კმ, +700 მ / -400 მ, 6-7 საათი)",
        },
        {
          type: "p",
          text: "დილით მესტიიდან გავდივართ და ტყის ბილიკით ნელ-ნელა ზემოთ ავდივართ, სანამ მულახის თემის ფართო ხეობა არ გადაიშლება. უკან მოიხედავ და მოწმენდილ ცაზე უშბას ორი მწვერვალი დგას; წინ კი თეთნულდის თეთრი პირამიდა (4,858 მ) გაცილებს ჟაბეშამდე - მშვიდ, კოშკებიან სოფლამდე.",
        },
        {
          type: "h3",
          text: "დღე 2 - ჟაბეში → ადიში (~12 კმ, +800 მ / -500 მ, 5-6 საათი)",
        },
        {
          type: "p",
          text: "მანძილი მოკლეა, მაგრამ აღმართი ნამდვილი მთისაა - თეთნულდის ფერდობებზე დეკისა და ალპური მდელოების გავლით. ქედს რომ გადააბიჯებ, სრულიად სხვა, ჩაკეტილ ხეობაში ეშვები და ადიშში (დაახლოებით 2,040-2,100 მ) ჩადიხარ. აქ ზამთარში მხოლოდ რამდენიმე ოჯახი რჩება. საღამოს სოფელში მხოლოდ მდინარე ადიშჭალას ხმა ისმის და უცნაურად თბილი შეგრძნება გეუფლება, როცა იცი, რომ სწორედ აქ ინახებოდა 897 წლის ადიშის ოთხთავი.",
        },
        {
          type: "photo-grid",
          aspect: "landscape",
          caption: "წიწვოვან ტყეებს ზემოთ აღმართული უშბა და მოლაშქრეები მაღალმთიან ფიქლოვან ქედზე.",
          images: [
            {
              src: "/images/blog/mestia-ushguli/ushba-winter-peaks.jpg",
              alt: "დათოვლილი ორთავა მწვერვალი უშბა მწვანე წიწვოვან ქედებს ზემოთ",
            },
            {
              src: "/images/blog/mestia-ushguli/ridge-hikers-trail.jpg",
              alt: "სამი მოლაშქრე სალაშქრო ჯოხებით ვიწრო ფიქლოვან ქედზე",
            },
          ],
        },
        {
          type: "h3",
          text: "დღე 3 - ადიში → იფრარი ჩხუტნერის უღელტეხილით (~19 კმ, +850 მ / -950 მ, 7-8 საათი)",
        },
        {
          type: "p",
          text: "ეს მთელი ლაშქრობის მთავარი დღეა. დილით ადრე ავუყვებით ადიშჭალას ხეობას, სანამ მყინვარის ნადნობი წყალი აიწევს. მდინარის გადაკვეთაზე, როცა დინება სწრაფი და ცივია, ადგილობრივი მეცხენეები ცხენებით გვეხმარებიან. მეორე ნაპირიდან კი ციცაბო ბილიკი ჩხუტნერის უღელტეხილზე (~2,720-2,740 მ) აგვიყვანს - იქიდან ადიშის მყინვარის დაბზარული ყინულის კედელი თითქოს ხელის გაწვდენაზეა.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/caucasus-glacier-wall.jpg",
          alt: "დაბზარული მყინვარი კავკასიონის კლდოვან კედლებს შორის ზემო სვანეთში",
          caption: "კავკასიონის მაღალმთიანი მყინვარები - ყინულოვანი ნაპრალები და მორენები მთავარი ქედის ძირში.",
        },
        {
          type: "p",
          text: "უღელტეხილიდან კალას ხეობაში ვეშვებით. გზად გავივლით ხალდეს ხეობის სიახლოვეს - იმ სოფლის, რომელიც 1875-1876 წლებში მეფის რუსეთის გადასახადების წინააღმდეგ აჯანყდა და უთანასწორო ბრძოლის შემდეგ იმპერიის ჯარმა მიწასთან გაასწორა. ამ ისტორიის ცოდნისას ყოველ დანგრეულ ქვის კედელს სხვა თვალით უყურებ. საღამოს იფრარის ან ლალხორის საოჯახო სასტუმროში ვჩერდებით.",
        },
        {
          type: "h3",
          text: "დღე 4 - იფრარი → უშგული (~11 კმ, +400 მ / -350 მ, 4-5 საათი)",
        },
        {
          type: "p",
          text: "ბოლო დღე შედარებით მსუბუქი და მშვიდია. დავბერის გავლით არყის ტყეებსა და საძოვრებზე მივდივართ, სანამ ხეობა გაიხსნება და წინ უშგული გამოჩნდება. უშგული ოთხი სოფლისგან შედგება - მურყმელი, ჩვიბიანი, ჩაჟაში და ჟიბიანი - და ზღვის დონიდან დაახლოებით 2,100-2,200 მეტრზე მდებარეობს, რაც მას ევროპის ერთ-ერთ უმაღლეს მუდმივად დასახლებულ თემად აქცევს.",
        },
        {
          type: "p",
          text: "ჩაჟაში 1996 წლიდან UNESCO-ს მსოფლიო მემკვიდრეობის მუზეუმ-ნაკრძალია და 200-ზე მეტ შუა საუკუნეების ნაგებობას აერთიანებს; მის თავზე ბორცვზე თამარ მეფის ციხედ წოდებული ნანგრევებია (ხალხური გადმოცემა მას XII-XIII საუკუნეების თამარ მეფეს უკავშირებს). ჟიბიანის ზემოთ კი IX-X საუკუნეების ლამარიას გამაგრებული ეკლესია დგას. ლამარიას გალავანთან ჩამოჯდომა და წინ აღმართული 5,193-მეტრიანი შხარას ყურება საუკეთესო წერტილია ოთხდღიანი გზის დასასრულებლად, სანამ 4x4 მანქანით მესტიაში დავბრუნდებით.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/lamaria-golden-hour.jpg",
          alt: "ლამარიას გამაგრებული ეკლესია და სვანური კოშკი მზის ჩასვლის ოქროსფერ შუქზე, უშგული",
          caption: "უშგულის ლამარიას ეკლესია და კოშკი სექტემბრის ოქროსფერ საღამოს შუქზე.",
        },
        {
          type: "h2",
          text: "ცოცხალი ტრადიციები: სვანური სუფრიდან ზამთრის ლამპრობამდე",
        },
        {
          type: "p",
          text: "სვანეთში სოფლიდან სოფელში სიარულის ნახევარი სიამოვნება საღამოს სუფრაა. შვიდსაათიანი ბილიკის შემდეგ მაგიდაზე დაგხვდებათ ცხელი კუბდარი - წვრილად დაჭრილი ხორცითა და სვანური მარილით (გიცრული, უცხო სუნელი, ქინძი, ნიორი, წიწაკა) შეზავებული ღვეზელი; გვერდით - თაშმიჯაბი (ყველით აზელილი ცხელი კარტოფილის პიურე), ჭვიშტარი, სოფლის მაწონი და მთის ბალახების ჩაი.",
        },
        {
          type: "p",
          text: "სვანეთის ცხოვრება არც ზამთარში ჩერდება. ყოველ თებერვალში, როცა მესტიასა და უშგულში ღრმა თოვლი დევს, აქ უძველესი დღესასწაული ლამპრობა (სვანურად - ლიმპიარი) იმართება. ოჯახები წინასწარ გამომშრალი არყის ხის ტოტებისგან ჩირაღდნებს (ლამპრებს) ამზადებენ - ტრადიციულად ოჯახის თითოეული მამაკაცის სახელზე - საღამოს კი წინაპართა საფლავებთან ანთებენ ცეცხლს, სულების გასათბობად, მშვიდობიანი გაზაფხულისა და ბარაქიანი წლის სათხოვნელად. იცხობა რიტუალური პური ლემზირი და თოვლიან ღამეში სვანური მრავალხმიანი სიმღერა ისმის.",
        },
        {
          type: "image",
          src: "/images/blog/mestia-ushguli/lamproba-winter-fires.jpg",
          alt: "ლამპრობის ზამთრის ღამე სვანეთში - თოვლში ანთებული კოცონები და განათებული კოშკები ბორცვზე",
          caption: "ლამპრობის ღამე თებერვალში - თოვლში ანთებული ჩირაღდნები და ბორცვზე განათებული სვანური კოშკები.",
        },
        {
          type: "h2",
          text: "რა გაითვალისწინოთ გამგზავრებამდე",
        },
        {
          type: "ul",
          items: [
            "როდის წავიდეთ: ივნისის შუა რიცხვებიდან ოქტომბრის დასაწყისამდე. ივნისის დასაწყისში ჩხუტნერზე ჯერ კიდევ დევს თოვლი; ივლის-აგვისტო ყვავილობისა და ყველაზე თბილი დღეების დროა, სექტემბერში კი ჰაერი კრისტალურად სუფთაა და ტყეები ოქროსფრად იფერება.",
            "მომზადება: ტექნიკური მთამსვლელობა არ სჭირდება, მაგრამ საჭიროა დღეში 5-8 საათი მთის ბილიკზე სიარულის გამოცდილება (+700-950 მ აღმართებით).",
            "ფეხსაცმელი და ჯოხები: უკვე გატეხილი, წყალგაუმტარი სალაშქრო ფეხსაცმელი კოჭის დაცვით და სალაშქრო ჯოხები (ჩხუტნერიდან დაშვებაზე ძალიან დაგეხმარებათ).",
            "ტანსაცმელი: ივლისშიც კი აუცილებელია წყალგაუმტარი საწვიმარი, თბილი ფლისი საღამოებისთვის (2,100 მ-ზე გრილა), მზისგან დაცვა და 1.5-2 ლ წყლის ბოთლი.",
          ],
        },
        {
          type: "callout",
          title: "გაიარე გზა ადგილობრივ GMGA გიდებთან ერთად",
          text: "ჩვენთან ერთად მესტია-უშგულზე წასვლისას წინასწარ არის დაგეგმილი საოჯახო სასტუმროები, კვება, ადიშის მდინარის უსაფრთხო გადაკვეთა და უშგულიდან მესტიაში 4x4 ტრანსფერი - თქვენ მხოლოდ ბილიკით, ისტორიითა და სვანეთის სტუმართმოყვარეობით ტკბებით.",
        },
      ],
    },
  },
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

export const getRelatedBlogPosts = (slug: string, limit = 3): BlogPost[] => {
  const current = getBlogPostBySlug(slug);
  const others = blogPosts.filter((post) => post.slug !== slug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((post) => post.category === current.category);
  const otherCategories = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...otherCategories].slice(0, limit);
};

export const getCategoryLabel = (category: BlogCategory, lang: Lang): string => {
  const found = blogCategories.find((item) => item.id === category);
  return found ? found.label[lang] : category;
};

export const formatReadingTime = (minutes: number, lang: Lang): string =>
  lang === "ka" ? `${minutes} წთ წასაკითხი` : `${minutes} min read`;

export const formatBlogDate = (isoDate: string, lang: Lang): string => {
  const [yearStr, monthStr, dayStr] = isoDate.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (!year || !month || !day) return isoDate;

  const kaMonths = [
    "იანვარი",
    "თებერვალი",
    "მარტი",
    "აპრილი",
    "მაისი",
    "ივნისი",
    "ივლისი",
    "აგვისტო",
    "სექტემბერი",
    "ოქტომბერი",
    "ნოემბერი",
    "დეკემბერი",
  ];
  const enMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (lang === "ka") {
    return `${day} ${kaMonths[month - 1] ?? monthStr}, ${year}`;
  }
  return `${enMonths[month - 1] ?? monthStr} ${day}, ${year}`;
};

export const slugifyHeading = (text: string, index: number): string => {
  const ascii = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 48);
  return ascii ? `section-${index}-${ascii}` : `section-${index}`;
};
