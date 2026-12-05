import { images } from "@/data/images";
import type { Lang } from "@/i18n/translations";

export type BlogCategory = "trekking" | "canyoning-rafting" | "winter" | "travel-tips";

export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface BlogLocalizedContent {
  title: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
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
  coverImageAlt: {
    en: string;
    ka: string;
  };
  relatedTourSlugs: string[];
  en: BlogLocalizedContent;
  ka: BlogLocalizedContent;
}

export const BLOG_DEFAULT_AUTHOR = {
  en: "MM Travel Georgia - GMGA Guides",
  ka: "MM Travel Georgia - GMGA გიდები",
} as const;

export const blogCategories: { id: BlogCategory; label: { en: string; ka: string } }[] = [
  { id: "trekking", label: { en: "Trekking", ka: "ტრეკინგი" } },
  { id: "canyoning-rafting", label: { en: "Canyoning & Rafting", ka: "კანიონინგი და რაფტინგი" } },
  { id: "winter", label: { en: "Winter", ka: "ზამთარი" } },
  { id: "travel-tips", label: { en: "Travel Tips", ka: "სამოგზაურო რჩევები" } },
];

/**
 * Add new blog articles to this array.
 * Every article automatically appears on /blog, gets its own /blog/:slug page,
 * generates BlogPosting JSON-LD metadata, and is added to public/sitemap.xml.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "best-time-for-trekking-in-georgia",
    category: "trekking",
    publishedAt: "2026-05-15",
    readingTimeMinutes: 7,
    author: { ...BLOG_DEFAULT_AUTHOR },
    coverImage: images.svanetiPanorama,
    coverImageAlt: {
      en: "High alpine ridge panorama in Svaneti, Georgia during summer trekking season",
      ka: "სვანეთის ალპური ქედის პანორამა ზაფხულის ტრეკინგის სეზონზე",
    },
    relatedTourSlugs: [
      "mestia-to-ushguli-4-day-classical-trek",
      "trek-to-tobavarchkhili-lake",
      "trek-to-kelitsadi-lake",
    ],
    en: {
      title: "Best Time for Trekking in Georgia - A Month-by-Month Guide from Local Guides",
      excerpt:
        "Planning a hike in Svaneti, Kazbegi, or Tobavarchkhili? Learn when high mountain passes open, what weather to expect each month, and how to pick the ideal trekking window in Georgia.",
      seoTitle: "Best Time for Trekking in Georgia - Season Guide | MM Travel Georgia",
      seoDescription:
        "Discover the best months for trekking in Georgia from GMGA-certified local guides. Seasonal trail conditions for Svaneti, Kazbegi, Tobavarchkhili, and the Lesser Caucasus.",
      blocks: [
        {
          type: "p",
          text: "Georgia packs dramatic elevation changes into a compact country - from subtropical valleys in western Imereti to glaciated 5,000-meter peaks in the Greater Caucasus. Because trail conditions vary sharply by altitude and region, choosing the right month is the single most important decision when planning a trek here.",
        },
        {
          type: "p",
          text: "As GMGA-certified local mountain guides based in Kutaisi, we hike these routes from early spring to late autumn every year. Below is our practical, field-tested breakdown of Georgia's trekking seasons so you can match your travel dates to the trails that are actually open and safe.",
        },
        {
          type: "h2",
          text: "Quick Overview of Georgia's Trekking Seasons",
        },
        {
          type: "ul",
          items: [
            "Peak alpine trekking (2,500m - 3,400m passes): Mid-July to mid-September.",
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
          type: "p",
          text: "Expect muddy forest tracks after spring rain and fast-flowing rivers fueled by snowmelt. High-altitude routes like Mestia to Ushguli or Tobavarchkhili Lake are still closed during this period.",
        },
        {
          type: "h3",
          text: "June: Early Summer and Opening Trails",
        },
        {
          type: "p",
          text: "By mid-June, classic routes such as the 4-day Mestia to Ushguli trek in Svaneti and lower Kazbegi valley hikes begin to open. The mountains are lush green, waterfalls are at full volume, and trails are noticeably quieter than in August.",
        },
        {
          type: "p",
          text: "However, June is also Georgia's most changeable summer month. Expect residual snow patches on north-facing passes above 2,600 meters, high river crossings in the afternoon, and frequent brief showers. Remote 3,000-meter routes like Kelitsadi Lake and Tobavarchkhili usually remain snowbound until early July.",
        },
        {
          type: "h3",
          text: "July - August: Peak Alpine Trekking Window",
        },
        {
          type: "p",
          text: "July and August are the prime months for high-mountain trekking across the entire Greater Caucasus. Every major pass opens, including the Egrisi Range passes to Tobavarchkhili Lake (2,650m), the volcanic plateau around Kelitsadi Lake (3,081m), Chaukhi Pass, and the full 10-day Svaneti circuit.",
        },
        {
          type: "p",
          text: "Mornings are typically clear and crisp, which is why our guides start early on long ridge days. Afternoon convective clouds and short thunderstorms can build after 14:00, especially in western regions like Samegrelo and Upper Svaneti. Because August is the busiest month in Mestia and Ushguli, booking family guesthouses and certified guides in advance is essential.",
        },
        {
          type: "h3",
          text: "September - Mid-October: Golden Autumn and Stable Skies",
        },
        {
          type: "p",
          text: "Ask most Georgian mountain guides for their favorite month on the trail and they will say September. Summer haze clears out, afternoon storms become rare, and the birch and beech forests of Svaneti, Racha, and Tusheti turn vivid gold and red.",
        },
        {
          type: "p",
          text: "Temperatures drop sharply after sunset - expect near-freezing nights above 2,200 meters - so a warm down layer and a proper comfort-rated sleeping bag are necessary for tent treks. By mid-October, the first autumn snowfall can dust the high passes and close remote routes such as Tobavarchkhili and Tusheti for the season.",
        },
        {
          type: "h2",
          text: "Best Time by Region",
        },
        {
          type: "ul",
          items: [
            "Upper Svaneti (Mestia - Ushguli, Koruldi Lakes, Chalaadi Glacier): Mid-June to early October. Best balance of clear views and trail conditions in July and September.",
            "Samegrelo / Egrisi Range (Tobavarchkhili Silver Lakes): Mid-July to mid-September. Snow lingers late on the passes, and early autumn storms arrive quickly here.",
            "Kazbegi & Keli Highland (Kelitsadi Lake, Gergeti, Truso): July to September for high passes; June and October work well for valley day hikes.",
            "Lesser Caucasus (Kakhisi Lake, Borjomi, Guria - Adjara highlands): Late May to October, with stunning autumn colors throughout October.",
          ],
        },
        {
          type: "callout",
          title: "GMGA Guide Tip - Plan Around Weather Windows, Not Just Dates",
          text: "Mountain weather in the Caucasus can shift within an hour. Even in July and August, always pack a reliable waterproof shell, synthetic trekking trousers, and a warm fleece layer. On multi-day routes, starting early in the morning gives you the clearest views of Ushba, Shkhara, and Kazbek before afternoon clouds build.",
        },
        {
          type: "h2",
          text: "Ready to Choose Your Trail?",
        },
        {
          type: "p",
          text: "Whether you have four days for the classic Mestia to Ushguli trek or want an off-the-beaten-path alpine expedition to Tobavarchkhili or Kelitsadi Lake, our Kutaisi-based team checks current trail and snow reports directly with local rangers and guides before every departure. Reach out with your travel dates and fitness level, and we will help you pick the safest and most rewarding route for that week.",
        },
      ],
    },
    ka: {
      title: "როდის არის საუკეთესო დრო საქართველოში ტრეკინგისთვის - გიდების სეზონური გზამკვლევი",
      excerpt:
        "გეგმავ ლაშქრობას სვანეთში, ყაზბეგში ან ტობავარჩხილზე? გაიგე, როდის იხსნება მაღალმთიანი უღელტეხილები, როგორი ამინდია თვეების მიხედვით და როგორ შეარჩიო იდეალური სეზონი.",
      seoTitle: "საუკეთესო დრო ტრეკინგისთვის საქართველოში - სეზონური გიდი | MM Travel Georgia",
      seoDescription:
        "GMGA-ს სერტიფიცირებული გიდების პრაქტიკული გზამკვლევი საქართველოში ლაშქრობისა და ტრეკინგის სეზონებზე - სვანეთი, ყაზბეგი, ტობავარჩხილი და მცირე კავკასიონი.",
      blocks: [
        {
          type: "p",
          text: "საქართველო პატარა ტერიტორიაზე საოცარ სიმაღლით სხვაობას აერთიანებს - იმერეთის მწვანე ხეობებიდან დიდი კავკასიონის 5,000-მეტრიან მყინვარულ მწვერვალებამდე. სწორედ ამიტომ ბილიკების მდგომარეობა რეგიონისა და სიმაღლის მიხედვით მკვეთრად განსხვავდება, სწორი თვის არჩევა კი უსაფრთხო და სასიამოვნო ტრეკინგის მთავარი პირობაა.",
        },
        {
          type: "p",
          text: "ქუთაისში დაფუძნებული GMGA-ს სერტიფიცირებული გიდები ამ მარშრუტებზე ყოველწლიურად გაზაფხულიდან გვიან შემოდგომამდე დავდივართ. ქვემოთ გაგიზიარებთ პრაქტიკულ, ველზე გამოცდილ მიმოხილვას, რომელიც დაგეხმარებათ თქვენი მოგზაურობის თარიღები გახსნილ და უსაფრთხო ბილიკებს დაამთხვიოთ.",
        },
        {
          type: "h2",
          text: "საქართველოს ტრეკინგის სეზონების მოკლე მიმოხილვა",
        },
        {
          type: "ul",
          items: [
            "მაღალმთიანი ალპური ტრეკინგი (2,500მ - 3,400მ უღელტეხილები): ივლისის შუა რიცხვებიდან სექტემბრის შუამდე.",
            "კლასიკური საფეხმავლო მარშრუტები სოფლიდან სოფელში (სვანეთი, ყაზბეგის ხეობები): ივნისის შუიდან ოქტომბრის დასაწყისამდე.",
            "საშუალო მთები და ტყის ბილიკები (ბორჯომი, იმერეთი, აჭარა, კახისის ტბა): მაისიდან ნოემბრამდე.",
            "ზამთრის თოვლფეხსაცმლით ლაშქრობა და სკიტური (ბახმარო, ყაზბეგი, სვანეთი): იანვრიდან მარტის ჩათვლით.",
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
          text: "სანამ 2,400 მეტრზე მაღალი უღელტეხილები ჯერ კიდევ თოვლითაა დაფარული, გაზაფხული იდეალურია მცირე კავკასიონისა და დასავლეთ საქართველოს ბილიკებისთვის. ბორჯომის, სამცხე-ჯავახეთისა და ქვემო რაჭის მდელოები მწვანეა, დღის ტემპერატურა კი მთელი დღის სასიარულოდ ძალიან კომფორტულია.",
        },
        {
          type: "p",
          text: "გაითვალისწინეთ, რომ გაზაფხულის წვიმების შემდეგ ტყის ბილიკები ხშირად ტალახიანია, მდინარეები კი წყალუხვი. მაღალმთიანი მარშრუტები, როგორიცაა მესტია-უშგული ან ტობავარჩხილი, ამ პერიოდში ჯერ კიდევ დაკეტილია.",
        },
        {
          type: "h3",
          text: "ივნისი: ზაფხულის დასაწყისი და პირველი გახსნილი მარშრუტები",
        },
        {
          type: "p",
          text: "ივნისის შუა რიცხვებიდან იხსნება კლასიკური 4-დღიანი მესტია-უშგულის მარშრუტი და ყაზბეგის ხეობების ბილიკები. მთები განსაკუთრებით მწვანეა, ჩანჩქერები წყალუხვი, ბილიკებზე კი აგვისტოსთან შედარებით გაცილებით ნაკლები ხალხია.",
        },
        {
          type: "p",
          text: "ამავე დროს, ივნისი ზაფხულის ყველაზე ცვალებადი თვეა: ჩრდილოეთ ფერდობებზე 2,600 მეტრს ზემოთ თოვლის ნარჩენები კვლავ გვხვდება და მოკლე წვიმებიც ხშირია. 3,000-მეტრიანი ალპური მარშრუტები, როგორიცაა ყელიწადის ტბა და ტობავარჩხილი, ჩვეულებრივ ივლისის დასაწყისამდე თოვლითაა დაფარული.",
        },
        {
          type: "h3",
          text: "ივლისი - აგვისტო: ალპური ტრეკინგის პიკი",
        },
        {
          type: "p",
          text: "ივლისი და აგვისტო მთელი დიდი კავკასიონის მთავარი სალაშქრო თვეებია. ამ დროს გახსნილია ყველა მაღალი უღელტეხილი - ეგრისის ქედი და ტობავარჩხილის ტბები (2,650მ), ყელის ზეგანი და ყელიწადის ტბა (3,081მ), ჭაუხის უღელტეხილი და 10-დღიანი სვანეთის ტრეკინგი.",
        },
        {
          type: "p",
          text: "დილა უმეტესად მზიანი და სუფთაა, ამიტომ გიდები გრძელ საუღელტეხილო დღეებზე ადრე გავდივართ. 14:00 საათის შემდეგ, განსაკუთრებით სამეგრელოსა და ზემო სვანეთში, შესაძლებელია ღრუბლიანობა და ხანმოკლე ჭექა-ქუხილი. აგვისტო ყველაზე დატვირთული თვეა, ამიტომ მესტიასა და უშგულში საოჯახო სასტუმროებისა და გიდის წინასწარ დაჯავშნა აუცილებელია.",
        },
        {
          type: "h3",
          text: "სექტემბერი - ოქტომბრის შუა რიცხვები: ოქროს შემოდგომა და სტაბილური ამინდი",
        },
        {
          type: "p",
          text: "ქართველი მთის გიდების უმეტესობას თუ ჰკითხავთ, რომელი თვე უყვარს ყველაზე მეტად, გიპასუხებენ - სექტემბერი. ზაფხულის ნისლი ქრება, შუადღის ჭექა-ქუხილი იშვიათდება, სვანეთის, რაჭისა და თუშეთის ტყეები კი ოქროსფერ და წითელ ფერებში იმოსება.",
        },
        {
          type: "p",
          text: "მზის ჩასვლის შემდეგ ტემპერატურა მკვეთრად ეცემა - 2,200 მეტრზე ღამით ყინვაც მოსალოდნელია, ამიტომ კარვით ლაშქრობისთვის თბილი ქურთუკი და შესაბამისი კომფორტის ტემპერატურის საძილე ტომარა აუცილებელია. ოქტომბრის შუა რიცხვებიდან პირველი თოვლი უღელტეხილებს კეტავს.",
        },
        {
          type: "h2",
          text: "საუკეთესო პერიოდი რეგიონების მიხედვით",
        },
        {
          type: "ul",
          items: [
            "ზემო სვანეთი (მესტია - უშგული, ქორულდის ტბები, ჭალაადის მყინვარი): ივნისის შუა რიცხვებიდან ოქტომბრის დასაწყისამდე. საუკეთესო ბალანსი - ივლისი და სექტემბერი.",
            "სამეგრელო / ეგრისის ქედი (ტობავარჩხილის ტბები): ივლისის შუა რიცხვებიდან სექტემბრის შუამდე. უღელტეხილებზე თოვლი გვიან დნება.",
            "ყაზბეგი და ყელის ზეგანი (ყელიწადის ტბა, გერგეთი, თრუსო): ივლისი - სექტემბერი მაღალი უღელტეხილებისთვის; ივნისი და ოქტომბერი ხეობის ერთდღიანი მარშრუტებისთვის.",
            "მცირე კავკასიონი (კახისის ტბა, ბორჯომი, გურია - აჭარის მთიანეთი): მაისის ბოლოდან ოქტომბრის ჩათვლით, ულამაზესი შემოდგომის ფერებით.",
          ],
        },
        {
          type: "callout",
          title: "GMGA გიდის რჩევა - მოემზადეთ მთის ცვალებადი ამინდისთვის",
          text: "კავკასიონზე ამინდი ერთ საათში შეიძლება შეიცვალოს. ივლისსა და აგვისტოშიც კი თან იქონიეთ წყალგაუმტარი საწვიმარი ქურთუკი, სწრაფადშრობადი სალაშქრო შარვალი და თბილი ფლისი. დილით ადრე გასვლა უშბის, შხარასა და მყინვარწვერის ყველაზე სუფთა ხედებს გაძლევთ.",
        },
        {
          type: "h2",
          text: "მზად ხარ შენი მარშრუტის ასარჩევად?",
        },
        {
          type: "p",
          text: "იქნება ეს 4-დღიანი კლასიკური მესტია-უშგული თუ ალპური ექსპედიცია ტობავარჩხილსა და ყელიწადის ტბაზე, ჩვენი გუნდი ყოველი გასვლის წინ უშუალოდ ადგილობრივ გიდებთან ამოწმებს ბილიკებისა და თოვლის მდგომარეობას. მოგვწერე შენი თარიღები და ფიზიკური მომზადება - ერთად შევარჩევთ იმ კვირისთვის ყველაზე უსაფრთხო და შთამბეჭდავ მარშრუტს.",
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
  lang === "ka" ? `${minutes} წთ საკითხავი` : `${minutes} min read`;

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
