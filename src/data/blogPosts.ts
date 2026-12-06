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
    readingTimeMinutes: 7,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: "/images/tours/mestia-ushguli/hero.webp",
    coverImageFallback: images.ushguli,
    coverImageAlt: {
      en: "Medieval Svan stone watchtowers along the 4-day Mestia to Ushguli mountain trek in Upper Svaneti, Georgia",
      ka: "სვანური კოშკები და მთის ბილიკი მესტია-უშგულის 4-დღიან ლაშქრობაზე, ზემო სვანეთი",
    },
    relatedTourSlugs: [
      "mestia-to-ushguli-4-day-classical-trek",
      "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem",
      "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek",
    ],
    en: {
      title: "Mestia to Ushguli 4-Day Trek: Complete Planning, Season & Packing Guide",
      excerpt:
        "Everything international hikers need to know before walking Georgia's flagship UNESCO village-to-village trek: daily distances, Chkhunderi Pass, guesthouses, river crossings, and packing tips.",
      seoTitle: "Mestia to Ushguli 4-Day Trek Planning Guide | MM Travel Georgia",
      seoDescription:
        "Complete planning guide to the 4-day Mestia to Ushguli trek in Svaneti, Georgia: best months, daily elevation and distances, Adishi river crossing, guesthouses, and gear.",
      quickFacts: [
        { label: "Total distance", value: "~60 km over 4 hiking days" },
        { label: "Highest point", value: "Chkhunderi Pass (~2,740 m)" },
        { label: "Best months", value: "Mid-June to early October" },
        { label: "Accommodation", value: "Family guesthouses (half-board)" },
      ],
      blocks: [
        {
          type: "p",
          text: "The 4-day trek from Mestia to Ushguli in Upper Svaneti is widely considered the signature multi-day hike of the Greater Caucasus. Unlike remote camping expeditions, you walk village-to-village between medieval stone watchtowers, sleep in warm family guesthouses, and enjoy home-cooked Svan dinners every night - all beneath 5,000-meter glaciers like Mount Shkhara.",
        },
        {
          type: "h2",
          text: "Day-by-Day Route Breakdown",
        },
        {
          type: "ol",
          items: [
            "Day 1 - Mestia to Zhabeshi (~18 km, +700 m / -400 m, 6-7 hrs): Forest trails, open meadows, and expanding views across the Mulakhi valley.",
            "Day 2 - Zhabeshi to Adishi (~12 km, +800 m / -500 m, 5-6 hrs): Climbing past the Tetnuldi slopes before descending into remote Adishi village.",
            "Day 3 - Adishi to Iprari via Chkhunderi Pass (~19 km, +850 m / -950 m, 7-8 hrs): The highlight day, starting with the glacial Adishi River crossing (assisted by local horses when needed) followed by 360-degree glacier views from Chkhunderi Pass (~2,740 m).",
            "Day 4 - Iprari to Ushguli (~11 km, +400 m / -350 m, 4-5 hrs): A gentle finale into UNESCO-listed Ushguli beneath Mount Shkhara, followed by a 4x4 transfer back to Mestia.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/mestia-ushguli/gallery-02.webp",
          alt: "Alpine valley views along the trail from Mestia to Ushguli in Svaneti",
          caption: "High alpine meadows and glacier panoramas along the Mestia-Ushguli route.",
        },
        {
          type: "h2",
          text: "When to Go & How Fit Do You Need to Be?",
        },
        {
          type: "p",
          text: "The trail typically opens in mid-June once snow clears on Chkhunderi Pass and stays prime until early October. July and August bring wildflowers and the warmest weather, while September offers crisp skies, golden birch forests, and quieter villages. You do not need technical mountaineering skills, but comfortable daily hiking fitness for 5-8 hours with a daypack is essential.",
        },
        {
          type: "h2",
          text: "Smart Packing Tips for International Hikers",
        },
        {
          type: "ul",
          items: [
            "Broken-in waterproof hiking boots with ankle support - trails can be muddy after afternoon showers.",
            "Layered clothing: breathable base layer, warm fleece, and a reliable waterproof shell jacket.",
            "Trekking poles - hugely helpful for the steep descent from Chkhunderi Pass.",
            "Sun protection (high-SPF sunscreen, sunglasses, hat) and a 1.5-2 L refillable water bottle.",
            "Personal outdoor travel insurance covering mountain trekking up to 3,000 m.",
          ],
        },
        {
          type: "callout",
          title: "Why Trek With a GMGA-Certified Local Guide?",
          text: "A certified local guide handles guesthouse reservations, safe timing for the Adishi glacial river crossing, weather adjustments, and the return 4x4 transfer from Ushguli to Mestia - while introducing you to real Svan families along the way.",
        },
      ],
    },
    ka: {
      title: "მესტია-უშგულის 4-დღიანი ლაშქრობა: დაგეგმვის სრული გზამკვლევი",
      excerpt:
        "ყველაფერი, რაც უნდა იცოდეთ საქართველოს ყველაზე ცნობილ სალაშქრო მარშრუტზე: დღიური მანძილები, ჩხუტნერის უღელტეხილი, საოჯახო სასტუმროები, სეზონი და აღჭურვილობა.",
      seoTitle: "მესტია-უშგულის 4-დღიანი ლაშქრობის გზამკვლევი | MM Travel Georgia",
      seoDescription:
        "სრული გზამკვლევი მესტია-უშგულის 4-დღიანი ტრეკინგისთვის: მარშრუტი დღეების მიხედვით, საუკეთესო სეზონი, ადიშის მდინარის გადაკვეთა და ეკიპირება.",
      quickFacts: [
        { label: "სრული მანძილი", value: "~60 კმ (4 სალაშქრო დღე)" },
        { label: "უმაღლესი წერტილი", value: "ჩხუტნერის უღელტეხილი (~2,740 მ)" },
        { label: "საუკეთესო სეზონი", value: "ივნისის შუა რიცხვები - ოქტომბრის დასაწყისი" },
        { label: "განთავსება", value: "საოჯახო სასტუმროები (ორჯერადი კვებით)" },
      ],
      blocks: [
        {
          type: "p",
          text: "მესტია-უშგულის 4-დღიანი ლაშქრობა ზემო სვანეთში კავკასიონის ყველაზე პოპულარული მრავალდღიანი მარშრუტია. სოფლიდან სოფელში სიარული, სვანური კოშკები, ადგილობრივი სტუმართმოყვარეობა და შხარას მყინვარების პანორამები ამ გზას დაუვიწყარს ხდის.",
        },
        {
          type: "h2",
          text: "მარშრუტი დღეების მიხედვით",
        },
        {
          type: "ol",
          items: [
            "დღე 1 - მესტია → ჟაბეში (~18 კმ, 6-7 სთ): ტყის ბილიკები და ხედები მულახის ხეობაზე.",
            "დღე 2 - ჟაბეში → ადიში (~12 კმ, 5-6 სთ): თეთნულდის ფერდობები და ადიშის ულამაზესი ხეობა.",
            "დღე 3 - ადიში → იფრარი ჩხუტნერის უღელტეხილით (~19 კმ, 7-8 სთ): ადიშის მდინარის გადაკვეთა და 360-გრადუსიანი მყინვარების ხედები (~2,740 მ).",
            "დღე 4 - იფრარი → უშგული (~11 კმ, 4-5 სთ): მშვიდი ფინალი უშგულში შხარას ფონზე და 4x4 ტრანსფერი მესტიაში.",
          ],
        },
        {
          type: "image",
          src: "/images/tours/mestia-ushguli/gallery-02.webp",
          alt: "ალპური ხეობის ხედი მესტია-უშგულის ბილიკიდან",
          caption: "ალპური მდელოები და მყინვარების ხედები მესტია-უშგულის მარშრუტზე.",
        },
        {
          type: "callout",
          title: "GMGA გიდის რჩევა",
          text: "ბილიკი ივნისის შუა რიცხვებიდან ოქტომბრის დასაწყისამდეა საუკეთესო. აუცილებლად იქონიეთ წყალგაუმტარი სალაშქრო ფეხსაცმელი, სალაშქრო ჯოხები და წვიმის ქურთუკი.",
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
