import type { BilingualText } from "@/data/pricing";
import type { ItineraryStep } from "@/data/tourMeta";

export interface TrekkingSpecs {
  distance: BilingualText;
  maxAltitude: BilingualText;
  elevationGain: BilingualText;
  bestWindow: BilingualText;
  stayStyle: BilingualText;
  /** Optional custom headings for the 5 telemetry cards (defaults to trekking labels) */
  labels?: [BilingualText, BilingualText, BilingualText, BilingualText, BilingualText];
  /** Optional custom heading for the specs section */
  sectionHeading?: BilingualText;
  /** 1 = Easy, 2 = Moderate, 3 = Challenging, 4 = Hard / Expedition */
  fitnessLevel: 1 | 2 | 3 | 4;
  whoIsItFor: BilingualText;
  /** Short compact badge for TourCard (e.g. "58 km · 2,720 m") */
  cardChip: BilingualText;
}

export type TourSpecs = TrekkingSpecs;

export interface TrekkingEditorialContent {
  specs: TrekkingSpecs;
  title: BilingualText;
  excerpt: BilingualText;
  duration: BilingualText;
  difficultyLabel: BilingualText;
  overview: BilingualText;
  highlights: { en: string[]; ka: string[] };
  itinerary: { en: ItineraryStep[]; ka: ItineraryStep[] };
  includes: { en: string[]; ka: string[] };
  excludes: { en: string[]; ka: string[] };
  gear: { en: string[]; ka: string[] };
  faqs: { en: { q: string; a: string }[]; ka: { q: string; a: string }[] };
}

export type TourEditorialContent = TrekkingEditorialContent;

export const trekkingEditorial: Record<string, TrekkingEditorialContent> = {
  /* ------------------------------------------------------------------ *
   * -2. BLACK ROCK LAKE (3 Days - Lagodekhi Protected Areas, Kakheti)
   * ------------------------------------------------------------------ */
  "black-rock-lake-3-day-trek": {
    specs: {
      distance: { en: "42-45 km loop", ka: "42-45 კმ წრიული" },
      maxAltitude: { en: "2,800 m", ka: "2,800 მ" },
      elevationGain: { en: "+2,450 m / -2,450 m", ka: "+2,450 მ / -2,450 მ" },
      bestWindow: { en: "Late Jun - Sep", ka: "ივნისი - სექტემბერი" },
      stayStyle: { en: "Mountain shelters (2N)", ka: "მთის თავშესაფრები (2ღ)" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Fit, experienced trekkers ready for big vertical days (+1,450 m climb on Day 1, -2,100 m descent on Day 3) who want dry mountain shelters instead of carrying tents.",
        ka: "კარგი ფიზიკური მომზადების მოლაშქრეებისთვის, ვინც მზადაა დიდი სიმაღლის სხვაობისთვის (+1,450 მ ასვლა, -2,100 მ დაშვება) და კარვების ნაცვლად მთის თავშესაფრებში ღამისთევა ურჩევნია.",
      },
      cardChip: { en: "43 km · 2,800 m · Shelters", ka: "43 კმ · 2,800 მ · თავშესაფარი" },
    },
    title: {
      en: "Black Rock Lake 3-Day Shelter Trek (Lagodekhi Protected Areas)",
      ka: "შავი კლდეების ტბა - 3-დღიანი ლაშქრობა ლაგოდეხში (თავშესაფრებით)",
    },
    excerpt: {
      en: "Georgia's classic 42-45 km alpine loop in Lagodekhi Protected Areas: climb from old-growth beech forest (550 m) to glacial Black Rock Lake (2,800 m) with 2 nights in Meteo and Demidovi mountain shelters.",
      ka: "ლაგოდეხის ნაკრძალის 42-45 კმ-იანი წრიული ლაშქრობა: წიფლის ტყიდან (550 მ) 2,800 მ სიმაღლის შავი კლდეების ტბამდე, 2 ღამით მეტეოსა და დემიდოვის ტურისტულ თავშესაფრებში.",
    },
    duration: { en: "3 Days / 2 Nights", ka: "3 დღე / 2 ღამე" },
    difficultyLabel: { en: "Hard (Long Vertical Days)", ka: "რთული (დიდი სიმაღლის სხვაობა)" },
    overview: {
      en: "Established in 1912, Lagodekhi is Georgia's oldest nature reserve, and the three-day Black Rock Lake (Shavi Kldeebis Tba) loop is its finest mountain journey. Starting at 550 meters in humid Kakheti hornbeam and beech woodland, the trail climbs steadily above the clouds to a 2,800-meter glacial basin set directly on the natural watershed crest between Georgia and Dagestan.\n\nThis route earns its Hard rating through sustained elevation rather than technical rock climbing: Day 1 climbs roughly 1,450 vertical meters up to Meteo Shelter (2,000 m), Day 2 crosses the wide alpine pastures of Kochalo Ridge past Black Rock Lake to Demidovi Shelter (2,650 m), and Day 3 drops 2,100 meters back down to the reserve entrance. Sleeping inside the two official wooden mountain shelters keeps backpacks much lighter than a full tent trek, while optional pack horses can lighten the load even further. Keep your eyes on the dark slate cliffs along the ridge - Lagodekhi holds healthy populations of East Caucasian tur, chamois, and red deer.",
      ka: "1912 წელს დაარსებული ლაგოდეხის ნაკრძალი საქართველოს უძველესი დაცული ტერიტორიაა, შავი კლდეების ტბის 3-დღიანი წრიული ბილიკი კი მისი ყველაზე შთამბეჭდავი მაღალმთიანი მარშრუტია. 550 მეტრის სიმაღლიდან, ტენიანი რცხილნარ-წიფლნარიდან ბილიკი ადის 2,800 მეტრამდე, სადაც მუქი ფიქლის კლდეებს შორის შავი კლდეების მყინვარული ტბაა ჩამალული.\n\nმარშრუტი რთული კატეგორიისაა დიდი ვერტიკალური აღმართ-დაღმართების გამო: პირველ დღეს 1,450 მეტრი სიმაღლეა ასაკრეფი მეტეოს თავშესაფრამდე (2,000 მ), მეორე დღეს ქოჩალოს ქედით გავდივართ შავი კლდეების ტბაზე და ვრჩებით დემიდოვის ბინაში (2,650 მ), მესამე დღეს კი 2,100 მეტრიან დაღმართს ვეშვებით უკან ლაგოდეხში. ორივე ღამე დაცული ტერიტორიების ხის ტურისტულ თავშესაფრებშია, რის გამოც კარვის ტარება არ გიწევთ, სურვილის შემთხვევაში კი კალკულატორში ბარგის ცხენის დამატებაც შეგიძლიათ. ქედზე სიარულისას დიდი შანსია ჯიხვების, არჩვებისა და ირმების ნახვის.",
    },
    highlights: {
      en: [
        "Walk the full 42-45 km circular alpine loop through Georgia's oldest nature reserve (est. 1912)",
        "Spend 2 dry nights in official wooden mountain shelters: Meteo (2,000 m) and Demidovi (2,650 m)",
        "Stand at glacial Black Rock Lake (2,800 m) on the Greater Caucasus border ridge with huge Alazani Valley views",
        "High chance to spot East Caucasian tur, chamois, red deer, and bearded vultures along Kochalo Ridge",
        "Cross untouched hornbeam-beech canopy, rushing log bridges, and wildflower-covered alpine ridges",
        "Departures from Tbilisi, Kutaisi, or Batumi calculated transparently by distance, with optional pack-horse support",
      ],
      ka: [
        "სრული 42-45 კმ წრიული ალპური მარშრუტი საქართველოს უძველეს ნაკრძალში (1912 წ.)",
        "2 ღამე ოფიციალურ ხის ტურისტულ თავშესაფრებში: „მეტეო“ (2,000 მ) და „დემიდოვის ბინა“ (2,650 მ)",
        "შავი კლდეების ტბა (2,800 მ) საქართველო-დაღესტნის სასაზღვრო ქედზე და ალაზნის ველის პანორამა",
        "ჯიხვების, არჩვების, ირმებისა და ბატკანძერების ნახვის მაღალი ალბათობა ქოჩალოს ქედზე",
        "უძველესი წიფლნარი, ტყის მორის ხიდები და ალპური მდელოები",
        "გასვლა თბილისიდან, ქუთაისიდან ან ბათუმიდან კილომეტრაჟის მიხედვით + სურვილისამებრ ბარგის ცხენი",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1 - 12 km · +1,450 m",
          title: "Tbilisi / Kutaisi / Batumi - Lagodekhi Visitor Center (550 m) - Meteo Shelter (2,000 m)",
          body: "Morning transfer to Lagodekhi Protected Areas Visitor Center in Kakheti. Present original passports for mandatory Border Police and park registration, then enter the dense deciduous forest. After crossing log bridges over clear mountain streams, the trail climbs relentlessly for 6-7 hours up through old-growth hornbeam and beech trees until the bright yellow wooden Meteo Tourist Shelter appears at 2,000 m. Warm tea, dinner, and overnight in the shelter.",
        },
        {
          label: "Day 2 - 16 km · +950 m / -300 m",
          title: "Meteo Shelter (2,000 m) - Kochalo Ridge - Black Rock Lake (2,800 m) - Demidovi Shelter (2,650 m)",
          body: "Step above the tree line onto sweeping alpine meadows with endless views over Kakheti and the Alazani plains. Follow the undulating ridge past smaller glacial tarns and wildlife slopes to Black Rock Lake (2,800 m), nestled directly beneath dark cliffs on the Georgia-Dagestan watershed border. After a long lunch break at the lake (remember: walking around the far border shore is prohibited), hike on to Demidovi wooden mountain shelter (2,650 m) for sunset and Night 2.",
        },
        {
          label: "Day 3 - 15 km · -2,100 m",
          title: "Demidovi Shelter (2,650 m) - Lagodekhi Visitor Center (550 m) - Return Transfer",
          body: "Early sunrise coffee above the clouds before beginning the long 2,100-meter circular descent along the eastern arm of the loop. Trekking poles save your knees as the path drops through open meadows and back into cool shaded beech forest to the Lagodekhi Visitor Center (5-6 hrs). Meet your driver and head back to Tbilisi, Kutaisi, or Batumi.",
        },
      ],
      ka: [
        {
          label: "დღე 1 - 12 კმ · +1,450 მ",
          title: "თბილისი / ქუთაისი / ბათუმი - ლაგოდეხის ვიზიტორთა ცენტრი (550 მ) - „მეტეო“ (2,000 მ)",
          body: "დილით ჩასვლა ლაგოდეხის ვიზიტორთა ცენტრში და სავალდებულო სასაზღვრო რეგისტრაცია (აუცილებელია პირადობა ან პასპორტი). ტყეში შესვლის შემდეგ გადავდივართ მდინარეზე და 6-7 საათის განმავლობაში უწყვეტად ავდივართ წიფლნარ-რცხილნარში ყვითელ ხის თავშესაფარ „მეტეომდე“ (2,000 მ). ვახშამი და ღამისთევა თავშესაფარში.",
        },
        {
          label: "დღე 2 - 16 კმ · +950 მ / -300 მ",
          title: "„მეტეო“ (2,000 მ) - ქოჩალოს ქედი - შავი კლდეების ტბა (2,800 მ) - „დემიდოვის ბინა“ (2,650 მ)",
          body: "გასვლა ტყის ზონიდან გაშლილ ალპურ ქედზე ალაზნის ველის პანორამით. გზად გავდივართ მცირე ტბებს და მივადგებით შავი კლდეების ტბას (2,800 მ) საქართველო-დაღესტნის სასაზღვრო თხემზე (ტბის მეორე ნაპირზე გადასვლა საზღვრის გამო აკრძალულია). დასვენებისა და ფოტოების შემდეგ გადავდივართ „დემიდოვის ბინის“ თავშესაფარში (2,650 მ).",
        },
        {
          label: "დღე 3 - 15 კმ · -2,100 მ",
          title: "„დემიდოვის ბინა“ (2,650 მ) - ლაგოდეხის ვიზიტორთა ცენტრი (550 მ) - დაბრუნება",
          body: "მზის ამოსვლა კავკასიონზე, საუზმე და წრიული მარშრუტის მეორე ტოტით გრძელი 2,100-მეტრიანი დაშვება (5-6 სთ) ალპური მდელოებიდან და წიფლის ტყიდან უკან ვიზიტორთა ცენტრამდე. ტრანსფერი თბილისში, ქუთაისში ან ბათუმში.",
        },
      ],
    },
    includes: {
      en: [
        "Round-trip private transfer to Lagodekhi Visitor Center from Tbilisi (Kutaisi or Batumi options in calculator)",
        "GMGA-certified trekking guide for all 3 days",
        "2 nights reserved bunk stays at Meteo (2,000 m) and Demidovi (2,650 m) official mountain shelters",
        "Mandatory APA park registration and border-zone permit handling",
      ],
      ka: [
        "ორმხრივი ტრანსფერი ლაგოდეხამდე თბილისიდან (ქუთაისი / ბათუმი ასარჩევად კალკულატორში)",
        "GMGA-ს სერტიფიცირებული ტრეკინგ-გიდი სამივე დღეს",
        "2 ღამე დაჯავშნილი ადგილები ოფიციალურ ტურისტულ თავშესაფრებში („მეტეო“ და „დემიდოვის ბინა“)",
        "პარკისა და სასაზღვრო პოლიციის სავალდებულო რეგისტრაციის ორგანიზება",
      ],
    },
    excludes: {
      en: [
        "Trail food and snacks (optional 8-meal trail package available in calculator)",
        "Personal sleeping bag rated 0C to -5C (rental available in calculator)",
        "Optional pack-horse support (selectable right in the calculator)",
        "Personal hiking boots, poles, rain layers, and travel insurance",
      ],
      ka: [
        "სალაშქრო კვება (8-კვებიანი პაკეტის დამატება შესაძლებელია კალკულატორში)",
        "პირადი საძილე ტომარა 0C..-5C (ქირაობა შესაძლებელია კალკულატორში)",
        "ბარგის ცხენის დაქირავება (მოსაპტიჩკად კალკულატორში)",
        "პირადი სამთო ფეხსაცმელი, ჯოხები, საწვიმარი და სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Original passport or Georgian national ID (strictly required for Border Police permit - copies are not accepted)",
        "40-50L trekking backpack with rain cover (no tent needed since we sleep in shelters)",
        "Broken-in waterproof hiking boots and sturdy trekking poles (essential for the 2,100 m Day 3 descent)",
        "0C to -5C sleeping bag (or rent in calculator) - shelters provide wooden bunks and foam mats only",
        "Waterproof rain jacket, warm fleece/down jacket, beanie & gloves for chilly evenings at 2,650 m",
        "Headlamp, SPF 50+ sunscreen, sunglasses, blister kit, power bank, and 2.5L water capacity",
      ],
      ka: [
        "ორიგინალი პირადობის მოწმობა ან პასპორტი (სავალდებულოა მესაზღვრეებთან რეგისტრაციისთვის - ასლი არ გამოდგება)",
        "40-50ლ სალაშქრო ზურგჩანთა წყალგაუმტარი შალითით (კარავი საჭირო არ არის)",
        "გამოცდილი წყალგაუმტარი სალაშქრო ბათინკი და ჯოხები (აუცილებელია მე-3 დღის 2,100 მ დაღმართზე)",
        "0C..-5C საძილე ტომარა (ან იქირავეთ კალკულატორში) - თავშესაფარში არის მხოლოდ საწოლი და მატრასი",
        "საწვიმარი ქურთუკი, თბილი ფლისი ან ბუმბულის ქურთუკი, ქუდი და ხელთათმანი 2,650 მ-ზე გრილი ღამისთვის",
        "შუბლის ფანარი, მზისგან დამცავი SPF 50+, სათვალე, პაუერბანკი და 2.5ლ წყლის ჭურჭელი",
      ],
    },
    faqs: {
      en: [
        {
          q: "Why is my original passport mandatory for Black Rock Lake?",
          a: "Black Rock Lake lies directly on the international watershed border between Georgia and Dagestan (Russia). Before you can enter the trail, the Lagodekhi Visitor Center registers every hiker's original passport with Georgian Border Police. Without your original ID/passport, entry is refused.",
        },
        {
          q: "What should I expect inside Meteo and Demidovi shelters?",
          a: "Both are sturdy, weatherproof wooden huts with bunk platforms, foam mattresses, solar USB charging points, outdoor tables, and nearby spring water. Because capacity is limited (~16 beds per hut), we reserve your bunks well in advance. Bring (or rent) a warm sleeping bag.",
        },
        {
          q: "Can we hire horses to carry our backpacks?",
          a: "Yes. Lagodekhi rangers and local horsemen operate pack horses along the Black Rock Lake route, and you can toggle horse support directly in the price calculator above.",
        },
        {
          q: "When is the trail open and free of deep snow?",
          a: "Typically from late June through early October. July, August, and September offer the best ridge conditions, blooming alpine flowers, and highest chance to see East Caucasian tur.",
        },
      ],
      ka: [
        {
          q: "რატომ არის სავალდებულო ორიგინალი პირადობა ან პასპორტი?",
          a: "შავი კლდეების ტბა უშუალოდ საქართველო-დაღესტნის სახელმწიფო საზღვარზე მდებარეობს. ლაშქრობის დაწყებამდე ვიზიტორთა ცენტრი ყველა მონაწილეს არეგისტრირებს სასაზღვრო პოლიციაში - ორიგინალი დოკუმენტის გარეშე ბილიკზე შესვლა აკრძალულია.",
        },
        {
          q: "როგორია მეტეოსა და დემიდოვის ტურისტული თავშესაფრები?",
          a: "ორივე ხის მყარი თავშესაფარია საწოლებით, მატრასებით, მზის პანელის დამტენით, მაგიდებითა და ახლომდებარე წყაროთი. ადგილების რაოდენობა შეზღუდულია (~16 ადგილი თითოეულში), ამიტომ ჯავშანს წინასწარ ვაკეთებთ. საჭიროა მხოლოდ საკუთარი ან ნაქირავები თბილი საძილე ტომარა.",
        },
        {
          q: "შესაძლებელია თუ არა ბარგის ცხენის დაქირავება?",
          a: "დიახ, ბილიკზე ცხენები ჩვეულებრივ ადიან და ბარგის ცხენის დამატება პირდაპირ კალკულატორში შეგიძლიათ.",
        },
        {
          q: "როდის არის ბილიკი გახსნილი და თოვლისგან თავისუფალი?",
          a: "ივნისის ბოლოდან ოქტომბრის დასაწყისამდე. საუკეთესო პერიოდია ივლისი, აგვისტო და სექტემბერი.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * -1. OKROTSKALI LAKES (3 Days - Hard Alpine Trek, Kodori Range, Svaneti)
   * ------------------------------------------------------------------ */
  "okrotskali-lakes-3-day-trek": {
    specs: {
      distance: { en: "20-24 km (steep)", ka: "20-24 კმ (ციცაბო)" },
      maxAltitude: { en: "2,900 m", ka: "2,900 მ" },
      elevationGain: { en: "+1,450 m / -1,450 m", ka: "+1,450 მ / -1,450 მ" },
      bestWindow: { en: "Mid-Jul - Mid-Sep", ka: "ივლისი - სექტემბერი" },
      stayStyle: { en: "Wild alpine tent camp (2N)", ka: "ველური ბანაკი კარვებში (2ღ)" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Experienced, physically strong mountain trekkers comfortable carrying a full camping pack on steep off-trail alpine slopes and exposed rocky ridges. Not suitable for beginners.",
        ka: "მხოლოდ გამოცდილი და ძლიერი ფიზიკური მომზადების მოლაშქრეებისთვის, ვისაც მძიმე ზურგჩანთით ციცაბო, უბილიკო ალპურ ფერდობებსა და კლდოვან ქედებზე სიარულის გამოცდილება აქვს.",
      },
      cardChip: { en: "Hard · 2,900 m · 3D", ka: "რთული · 2,900 მ · 3 დღე" },
    },
    title: {
      en: "Okrotskali Lakes 3-Day Wild Alpine Trek (Kodori Range, Svaneti)",
      ka: "ოქროწყლის ტბები - 3-დღიანი რთული ალპური ლაშქრობა (სვანეთი)",
    },
    excerpt: {
      en: "Hard 3-day wild tent expedition in Upper Svaneti's Kodori Range: turquoise Big Okrotskali Lake (2,400 m) and Small Okrotskali Lake (2,900 m) right on the high-mountain border with Abkhazia.",
      ka: "რთული 3-დღიანი კარვებით ლაშქრობა ზემო სვანეთში, კოდორის ქედზე - ფირუზისფერი დიდი ოქროწყლის ტბა (2,400 მ) და პატარა ოქროწყლის ტბა (2,900 მ) აფხაზეთის საზღვარზე.",
    },
    duration: { en: "3 Days / 2 Nights", ka: "3 დღე / 2 ღამე" },
    difficultyLabel: { en: "Hard (Experienced Hikers Only)", ka: "რთული (გამოცდილი მოლაშქრეებისთვის)" },
    overview: {
      en: "Deep in the western corner of Upper Svaneti, past Khaishi and the remote village of Lukhi, the Ormeleti valley cuts straight into the eastern slopes of the Kodori (Khojali) Range. Here sit the twin glacial basins of Okrotskali (Svan: Teltob, meaning \"golden water\") - one of the wildest, least-visited high-mountain landscapes in Georgia.\n\nBe clear before booking: this is a genuinely hard expedition trek. There are no guesthouses, no shops, no phone signal, and no groomed tourist trails. After a rough 22-25 km 4x4 drive up the Ormeleti gorge, you walk with full multi-day camping packs across glacial streams, through chest-high subalpine grass, beneath a 400-meter waterfall cascade, and up a punishing, trackless 400-meter rocky wall to Big Okrotskali Lake (2,400 m, up to 26.5 m deep). On Day 2, strong hikers climb a steep scree ridge another 500 vertical meters to Small Okrotskali Lake (~2,900 m), which lies right on the dividing ridge along the administrative border with Abkhazia - offering vast views over Abkhazia and, on clear days, all the way to the Black Sea.",
      ka: "ზემო სვანეთის დასავლეთ ნაწილში, ხაიშისა და სოფელ ლუხის მიღმა, ორმელეთის ხეობა ღრმად იჭრება კოდორის (ხოჯალის) ქედის აღმოსავლეთ კალთებში. სწორედ აქ იმალება ოქროწყლის ტყუპი მყინვარული ტბები (სვანურად თელტობ) - საქართველოს ერთ-ერთი ყველაზე ხელუხლებელი და ველური მაღალმთიანი კუთხე.\n\nდაჯავშნამდე აუცილებლად გაითვალისწინეთ: ეს არის ნამდვილად რთული სალაშქრო ტური. აქ არ არის საოჯახო სასტუმროები, მაღაზიები, მობილური კავშირი და მოწყობილი ბილიკები. სოფელ ლუხიდან 22-25 კმ-იანი მძიმე 4x4 გზის შემდეგ, სრული სალაშქრო ზურგჩანთებით გადავკვეთთ ცივ მთის მდინარეს, გავდივართ მაღალ სუბალპურ ბალახს და 400-მეტრიანი ჩანჩქერის კასკადის გვერდით ციცაბო, უბილიკო ფერდობით ავდივართ ფირუზისფერ დიდ ოქროწყლის ტბაზე (2,400 მ, მაქს. სიღრმე 26.5 მ). მეორე დღეს კლდოვანი, ციცაბო ქედით ავდივართ პატარა ოქროწყლის ტბაზე (~2,900 მ), რომელიც უშუალოდ აფხაზეთის საზღვარზე მდებარეობს და მოწმენდილ ამინდში აფხაზეთის მთებსა და შავ ზღვასაც კი აჩენს.",
    },
    highlights: {
      en: [
        "Hard, true backcountry 3-day tent expedition in Upper Svaneti's remote Kodori (Khojali) Range",
        "Wild alpine camp on the turquoise shore of Big Okrotskali Lake (2,400 m, 26.5 m deep)",
        "Steep rocky ridge ascent to dark-blue Small Okrotskali Lake (~2,900 m) right on the border with Abkhazia",
        "400-meter glacial waterfall cascade, Ormeleti river crossing, and zero tourist crowds",
        "22-25 km off-road 4x4 valley approach from Lukhi with GMGA-certified guide",
        "Choose your departure city (Kutaisi, Batumi, or Tbilisi) priced strictly by kilometer distance",
      ],
      ka: [
        "რთული, ველური 3-დღიანი კარვებით ექსპედიცია ზემო სვანეთის კოდორის (ხოჯალის) ქედზე",
        "მაღალმთიანი ბანაკი ფირუზისფერი დიდი ოქროწყლის ტბის (2,400 მ, სიღრმე 26.5 მ) ნაპირზე",
        "ციცაბო ქედური ასვლა პატარა ოქროწყლის ტბაზე (~2,900 მ), უშუალოდ აფხაზეთის საზღვარზე",
        "400-მეტრიანი ჩანჩქერის კასკადი, მდინარე ორმელეთის გადაკვეთა და სრული სიველურე",
        "22-25 კმ 4x4 ოფროუდ მისასვლელი ლუხიდან GMGA-ს სერტიფიცირებულ გიდთან ერთად",
        "გასვლის ქალაქის არჩევა კალკულატორში (ქუთაისი, ბათუმი ან თბილისი) კილომეტრაჟის მიხედვით",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1 - 4x4 Approach + 5 km Hike",
          title: "Kutaisi / Batumi / Tbilisi - Khaishi - Lukhi - Ormeleti Valley Camp (~1,850 m)",
          body: "Early departure by high-clearance 4x4 through the Enguri Gorge to Khaishi and village Lukhi. Past Lukhi, the road turns into a rugged 22-25 km mountain track climbing deep into the Ormeleti / Larovani gorge. Shoulder full packs at the trailhead (~1,500 m) and trek 4-6 km through forest, tall subalpine meadows, and a cold glacial stream crossing to pitch Camp 1 beneath the waterfall amphitheater.",
        },
        {
          label: "Day 2 - Hard Climb (+1,050 m) · 2 Lakes",
          title: "Big Okrotskali Lake (2,400 m) & Small Okrotskali Lake on the Abkhazia Border (~2,900 m)",
          body: "Pack camp early and climb the steep, demanding 400 m trackless alpine wall alongside the massive waterfall cascade to turquoise Big Okrotskali Lake (2,400 m). Set up tents on the glacial basin shelf, drop heavy gear, and make the exposed rocky ridge ascent (+450-500 m, ~5 km round-trip) to Small Okrotskali Lake (~2,900 m) on the Abkhazia border crest. Take in wide views over the Kodori Range and Abkhazia before returning to Big Lake for sunset and a cold alpine night in tents.",
        },
        {
          label: "Day 3 - Steep Descent + 4x4 Return",
          title: "Big Okrotskali Lake (2,400 m) - Ormeleti Trailhead - Return Transfer",
          body: "Sunrise over the glacial lake and hot breakfast at camp. Carefully descend the steep alpine wall with trekking poles, cross the valley floor back to our waiting 4x4 vehicles, and drive out through Lukhi and Khaishi to Kutaisi, Batumi, or Tbilisi by late evening.",
        },
      ],
      ka: [
        {
          label: "დღე 1 - 4x4 გზა + 5 კმ ლაშქრობა",
          title: "ქუთაისი / ბათუმი / თბილისი - ხაიში - ლუხი - ორმელეთის ხეობის ბანაკი (~1,850 მ)",
          body: "დილით ადრე გასვლა 4x4 მანქანებით ენგურის ხეობით ხაიშისა და სოფელ ლუხისკენ. ლუხის შემდეგ 22-25 კმ რთული სამთო ოფროუდ გზით ავდივართ ორმელეთის ხეობაში (~1,500 მ). აქედან სრული ზურგჩანთებით გავდივართ 4-6 კმ-ს ტყეში, მაღალ ბალახსა და მდინარეზე გადასვლით პირველ საბანაკე ადგილამდე.",
        },
        {
          label: "დღე 2 - რთული ასვლა (+1,050 მ) · 2 ტბა",
          title: "დიდი ოქროწყლის ტბა (2,400 მ) და პატარა ოქროწყლის ტბა აფხაზეთის საზღვარზე (~2,900 მ)",
          body: "ადრეული აშლა და მარშრუტის ყველაზე რთული, ციცაბო 400-მეტრიანი უბილიკო ასვლა ჩანჩქერის გასწვრივ ფირუზისფერ დიდ ოქროწყლის ტბამდე (2,400 მ). ტბასთან ვშლით კარვებს, ვტოვებთ მძიმე ბარგს და კლდოვან, ვიწრო ქედზე (+450-500 მ, ~5 კმ ორივე გზა) ავდივართ პატარა ოქროწყლის ტბაზე (~2,900 მ), რომელიც უშუალოდ აფხაზეთის საზღვარზე მდებარეობს. ღამისთევა დიდ ტბასთან კარვებში.",
        },
        {
          label: "დღე 3 - ციცაბო დაშვება + 4x4 დაბრუნება",
          title: "დიდი ოქროწყლის ტბა (2,400 მ) - ორმელეთი - დაბრუნება ქალაქში",
          body: "დილის საუზმე ტბის პირას, ბანაკის აშლა და ჯოხებით ფრთხილი დაშვება ციცაბო კედლიდან ხეობაში, სადაც 4x4 მანქანები გველოდება. დაბრუნება ქუთაისში, ბათუმში ან თბილისში გვიან საღამოს.",
        },
      ],
    },
    includes: {
      en: [
        "Round-trip high-clearance 4x4 transport from Kutaisi (Batumi or Tbilisi options in calculator)",
        "GMGA-certified mountain guide experienced on wild Svaneti routes",
        "3-season mountain tents, insulated sleeping pads, group stove & fuel",
        "Navigation device, group first-aid kit, and safety rope for the Ormeleti River crossing",
      ],
      ka: [
        "ორმხრივი 4x4 ტრანსპორტირება ქუთაისიდან (ბათუმის და თბილისის არჩევა კალკულატორში)",
        "GMGA-ს სერტიფიცირებული სამთო გიდი",
        "3-სეზონიანი სამთო კარვები, თბილი პარალონები, საერთო გაზქურა და გაზი",
        "ნავიგაცია, ჯგუფის აფთიაქი და დამცავი თოკი მდინარე ორმელეთის გადასაკვეთად",
      ],
    },
    excludes: {
      en: [
        "Trail food and snacks (optional 8-meal expedition food package available in calculator)",
        "Personal sleeping bag rated 0C to -5C (rental available in calculator)",
        "Personal hard-trek gear (boots, waterproof shell, poles) and alpine rescue travel insurance",
      ],
      ka: [
        "სალაშქრო კვება (8-კვებიანი პაკეტის დამატება შესაძლებელია კალკულატორში)",
        "პირადი საძილე ტომარა 0C..-5C (ქირაობა შესაძლებელია კალკულატორში)",
        "პირადი სამთო აღჭურვილობა (ბათინკი, საწვიმარი, ჯოხები) და სამთო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "55-65L expedition backpack + waterproof rain cover and dry bags inside",
        "Stiff, ankle-supporting waterproof mountain boots (broken-in; Vibram-style sole essential for scree)",
        "Sturdy trekking poles (mandatory for knees on the steep 400 m rocky ascent/descent)",
        "River-crossing sandals or old trail shoes for wading cold glacial water",
        "3-layer waterproof shell jacket & rain pants, warm down jacket, fleece, thermal base layers, beanie & gloves (nights at 2,400 m drop near 0C)",
        "0C to -5C sleeping bag (or rent in calculator), headlamp + spare batteries, gaiters, SPF 50+ sunscreen, sunglasses, and 2.5L water capacity",
      ],
      ka: [
        "55-65ლ საექსპედიციო ზურგჩანთა წყალგაუმტარი შალითით და ჰერმეტული პარკებით",
        "მყარი, კოჭის დამცავი წყალგაუმტარი სამთო ბათინკი (აუცილებლად გამოცდილი, კარგი ძირით)",
        "მყარი სალაშქრო ჯოხები (აუცილებელია ციცაბო 400 მ აღმართ-დაღმართზე)",
        "სანდლები ან სათადარიგო ფეხსაცმელი ცივი მდინარე ორმელეთის გადასაკვეთად",
        "წყალგაუმტარი მემბრანული ქურთუკი და საწვიმარი შარვალი, ბუმბულის თბილი ქურთუკი, თერმოტანსაცმელი, ქუდი და ხელთათმანი (2,400 მ-ზე ღამით ტემპერატურა 0C-მდე ეცემა)",
        "0C..-5C საძილე ტომარა (ან იქირავეთ კალკულატორში), შუბლის ფანარი, გამაშები (გეტრები), მზისგან დამცავი SPF 50+, სათვალე და 2.5ლ წყლის ჭურჭელი",
      ],
    },
    faqs: {
      en: [
        {
          q: "Why is Okrotskali rated Hard and who should skip it?",
          a: "Unlike Mestia-Ushguli, Okrotskali has no village guesthouses, no luggage transfers, and steep trackless sections of wet grass, loose rock, and scree. You carry 12-15 kg on your back across glacial streams and up 1,000+ vertical meters. You should have prior multi-day alpine tent-trekking experience and strong cardio fitness.",
        },
        {
          q: "Tell me more about Small Okrotskali Lake and the Abkhazia border.",
          a: "Small Okrotskali (~2,900 m) sits ~2.5 km above Big Okrotskali directly along the Kodori Range divide bordering Abkhazia. The ridge climb is steep and exposed, so our guide evaluates weather and group energy on Day 2 before heading up. We always remain strictly on the Georgian-controlled side of the ridge.",
        },
        {
          q: "How does departure city pricing work in the calculator?",
          a: "Select Kutaisi (base, 430 km round-trip), Batumi (490 km round-trip), or Tbilisi (890 km round-trip) directly in the calculator. The price adjusts automatically based on exact highway and mountain 4x4 distance.",
        },
        {
          q: "What temperatures should we expect at Big Okrotskali Lake (2,400 m)?",
          a: "Daytime sun in July-August can feel warm (15-22C), while fog, rain, or wind drop temperatures rapidly and nights beside the glacial lake commonly reach 0C to +5C. A proper down jacket and 0C/-5C sleeping bag are essential.",
        },
      ],
      ka: [
        {
          q: "რატომ არის ოქროწყალი რთული კატეგორიის და ვისთვის არ არის რეკომენდებული?",
          a: "მესტია-უშგულისგან განსხვავებით, აქ არ არის საოჯახო სასტუმროები, ბარგის ტრანსფერი და გაკვალული ბილიკი. 12-15 კგ ზურგჩანთით გიწევთ მდინარის გადაკვეთა, მაღალი ბალახი და ძალიან ციცაბო კლდოვანი აღმართები. საჭიროა კარვებით ლაშქრობის წინასწარი გამოცდილება და ძლიერი ფიზიკური ფორმა.",
        },
        {
          q: "როგორია ასვლა პატარა ოქროწყლის ტბაზე აფხაზეთის საზღვართან?",
          a: "პატარა ოქროწყლის ტბა (~2,900 მ) დიდი ტბიდან ~2.5 კმ-ში, უშუალოდ კოდორის ქედის გამყოფზე, აფხაზეთის ადმინისტრაციულ საზღვარზე მდებარეობს. ასვლა ციცაბო და ქვიანია, ამიტომ გიდი მეორე დღეს ამინდისა და ჯგუფის ძალების მიხედვით იღებს გადაწყვეტილებას. მოძრაობა ხდება მხოლოდ საქართველოს კონტროლირებად ქედზე.",
        },
        {
          q: "როგორ ითვლება ფასი ქუთაისიდან, ბათუმიდან ან თბილისიდან?",
          a: "კალკულატორში აირჩიეთ სასურველი საწყისი ქალაქი: ქუთაისი (430 კმ ორივე გზა), ბათუმი (490 კმ) ან თბილისი (890 კმ) - ფასი ავტომატურად გადაითვლება ზუსტი კილომეტრაჟის მიხედვით.",
        },
        {
          q: "რა ტემპერატურაა ღამით დიდი ოქროწყლის ტბასთან (2,400 მ)?",
          a: "ივლის-აგვისტოში დღისით მზეზე 15-22C-ია, მაგრამ ღამით მყინვარული ტბის პირას ტემპერატურა 0C..+5C-მდე ეცემა. თბილი ქურთუკი და 0C/-5C საძილე ტომარა აუცილებელია.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 0. MTIRALA NATIONAL PARK (2 Days - Tsivtskaro Trail, Adjara)
   * ------------------------------------------------------------------ */
  "mtirala-national-park-2-day-trek": {
    specs: {
      distance: { en: "16 km loop", ka: "16 კმ წრიული" },
      maxAltitude: { en: "1,250 m", ka: "1,250 მ" },
      elevationGain: { en: "+1,050 m / -1,050 m", ka: "+1,050 მ / -1,050 მ" },
      bestWindow: { en: "May - Oct", ka: "მაისი - ოქტომბერი" },
      stayStyle: { en: "Cottage or tent by cottage", ka: "კოტეჯი ან კარავი კოტეჯთან" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Hikers looking for a lush, mist-draped Colchic forest trek near Batumi with a real mountain overnight, without needing high-altitude gear.",
        ka: "მოლაშქრეებისთვის, ვისაც ბათუმთან ახლოს სუბტროპიკულ კოლხურ ტყეში 2-დღიანი გასვლა და მთის კოტეჯში ან კარავში ღამისთევა სურს.",
      },
      cardChip: { en: "16 km · 1,250 m", ka: "16 კმ · 1,250 მ" },
    },
    title: {
      en: "Mtirala National Park 2-Day Rainforest Trek (Tsivtskaro Trail)",
      ka: "მტირალას ეროვნული პარკი - 2-დღიანი ლაშქრობა (ცივწყაროს ბილიკი)",
    },
    excerpt: {
      en: "Walk the 16 km Tsivtskaro loop through UNESCO Colchic rainforest 45 minutes from Batumi, staying overnight in the 1,250 m wooden cottage or in a tent right beside it.",
      ka: "16 კმ-იანი ცივწყაროს წრიული ბილიკი UNESCO-ს კოლხურ ტყეში, ბათუმიდან 45 წუთში - ღამისთევა 1,250 მ სიმაღლის კოტეჯში ან კოტეჯთან კარავში.",
    },
    duration: { en: "2 Days / 1 Night", ka: "2 დღე / 1 ღამე" },
    difficultyLabel: { en: "Moderate", ka: "საშუალო" },
    overview: {
      en: "Less than an hour from Batumi's seafront, the warm coastal breeze hits the Adjara mountains and creates Europe's wettest subtropical forest. Mtirala literally means \"the weeping mountain\", and its year-round mist keeps ancient Colchic boxwood, sweet chestnut, Pontic rhododendron, and massive oriental beech groves thriving under thick blankets of moss. In 2021, these forests became part of UNESCO's World Heritage Colchic Rainforests and Wetlands.\n\nThis two-day 16 km loop climbs from Chakvistavi Visitor Center (260 m) to the Tsivtskaro tourist cottage at 1,250 m and returns along a separate forest ridge. You start by pulling yourself across the Chakvistskali River in a manual cable car basket, pass Tsablnari waterfall and the emerald swimming pool, then leave day-trippers behind as the trail winds deeper into quiet conservation woods. At 1,250 m, pick your overnight option right in the calculator: a bunk inside the wooden tourist cottage or a tent on the flat lawn beside it, next to a cold spring and campfire pit.",
      ka: "ბათუმის სანაპიროდან საათზე ნაკლებ დროში სრულიად სხვა სამყაროში ხვდებით - აჭარის ქედებზე ზღვიდან წამოსული ტენიანი ჰაერი ევროპაში ერთ-ერთ ყველაზე უხვნალექიან სუბტროპიკულ ტყეს ქმნის. სწორედ ამიტომ ჰქვია ამ მთას მტირალა. ხავსიანი წაბლის, კოლხური ბზის, შქერისა და გიგანტური წიფლნარის მასივები 2021 წლიდან UNESCO-ს ბუნებრივი მემკვიდრეობის სიაშია.\n\n2-დღიანი 16 კმ-იანი წრიული ბილიკი ჩაქვისთავის ვიზიტორთა ცენტრიდან (260 მ) ადის ცივწყაროს ტურისტულ კოტეჯამდე (1,250 მ) და მეორე დღეს განსხვავებული ტყის ტოტით ბრუნდება უკან. პირველ დღეს მდინარე ჩაქვისწყალზე ხელით სამართავი საბაგიროთი გადავდივართ, ვნახულობთ წაბლნარის ჩანჩქერსა და ტყის ტბას, შემდეგ კი ავდივართ მშვიდ, დაცულ ტყეში. კალკულატორში თავად ირჩევთ ღამისთევის ფორმატს: ხის კოტეჯში ან კოტეჯის გვერდით კარავში, წყაროსა და კოცონთან.",
    },
    highlights: {
      en: [
        "Walk the full 16 km Tsivtskaro loop in UNESCO-listed Colchic rainforest",
        "Cross the Chakvistskali River in the manual cable car basket and visit Tsablnari waterfall (15 m)",
        "Climb through chestnut, boxwood, wild rhododendron, and old-growth beech from 260 m to 1,250 m",
        "Choose your stay right in the calculator: Tsivtskaro wooden cottage or tent next to the cottage",
        "Campfire evening by a cold mountain spring far from coastal crowds",
        "Quick 45-minute transfer from Batumi, or flexible pick-up from Kutaisi and Tbilisi",
      ],
      ka: [
        "სრული 16 კმ-იანი ცივწყაროს წრიული ბილიკი UNESCO-ს კოლხურ ტყეში",
        "მდინარეზე ხელით სამართავი საბაგიროთი გადასვლა და 15-მეტრიანი წაბლნარის ჩანჩქერი",
        "ასვლა 260 მ-დან 1,250 მ-მდე წაბლნარის, ბზის, შქერისა და წიფლნარის გავლით",
        "ღამისთევის არჩევანი კალკულატორში: ცივწყაროს ხის კოტეჯი ან კარავი კოტეჯთან",
        "საღამო კოცონთან და ცივ მთის წყაროსთან სრულ სიწყნარეში",
        "მარტივი 45-წუთიანი ტრანსფერი ბათუმიდან, ან გამგზავრება ქუთაისიდან და თბილისიდან",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1 - 9 km · +990 m",
          title: "Batumi - Chakvistavi (260 m) - Tsablnari Waterfall - Tsivtskaro Cottage (1,250 m)",
          body: "Morning pick-up in Batumi and 45-minute drive to Chakvistavi Visitor Center. Cross the Chakvistskali River by manual cable basket, stop at Tsablnari waterfall and the forest lake, then climb steadily for 5-6 hours through mossy chestnut, liana, and rhododendron canopy into tall beech woods. Reach Tsivtskaro cottage (1,250 m) in the late afternoon, settle into the wooden shelter or pitch tents right beside it, refill from the spring, and cook dinner by the campfire.",
        },
        {
          label: "Day 2 - 7 km · -990 m",
          title: "Tsivtskaro Ridge (1,250 m) - Eastern Forest Loop - Chakvistavi - Batumi",
          body: "Breakfast in the cool mountain forest followed by a short walk to the ridge overlook. Descend along the quiet eastern branch of the Tsivtskaro loop (3.5-4.5 hrs), crossing clear streams and fern-covered slopes back down to Chakvistavi. Optional summer dip in the forest pool or homemade Adjarian lunch in the village before driving back to Batumi.",
        },
      ],
      ka: [
        {
          label: "დღე 1 - 9 კმ · +990 მ",
          title: "ბათუმი - ჩაქვისთავი (260 მ) - წაბლნარის ჩანჩქერი - ცივწყაროს კოტეჯი (1,250 მ)",
          body: "დილით გასვლა ბათუმიდან ჩაქვისთავის ვიზიტორთა ცენტრამდე (45 წთ). მდინარეზე ხელით სამართავი საბაგიროთი გადასვლა, წაბლნარის ჩანჩქერისა და ტყის ტბის მონახულება, შემდეგ კი 5-6 საათიანი ასვლა ხავსიან წაბლნარსა და შქერის ტყეში ცივწყაროს კოტეჯამდე (1,250 მ). დაბინავება კოტეჯში ან კოტეჯის გვერდით კარავში, კოცონი და ვახშამი.",
        },
        {
          label: "დღე 2 - 7 კმ · -990 მ",
          title: "ცივწყაროს ქედი (1,250 მ) - წრიული დაშვება - ჩაქვისთავი - ბათუმი",
          body: "საუზმე ტყის სიწყნარეში და მოკლე გასვლა ზედა გადმოსახედზე. დაშვება ცივწყაროს წრიული ბილიკის აღმოსავლეთ ტოტით (3.5-4.5 სთ) ნაკადულებისა და გვიმრების გავლით უკან ჩაქვისთავში. სურვილისამებრ ტყის ტბაში გაგრილება ან აჭარული სადილი სოფელში, შემდეგ კი ტრანსფერი ბათუმში.",
        },
      ],
    },
    includes: {
      en: [
        "Round-trip private transfer between Batumi and Chakvistavi Visitor Center (Kutaisi / Tbilisi options in calculator)",
        "GMGA-certified mountain trekking guide for both days",
        "1 night at Tsivtskaro wooden tourist cottage or designated tent clearing next to the cottage",
        "National park visitor registration and manual cable river crossing",
      ],
      ka: [
        "ორმხრივი ტრანსფერი ბათუმიდან ჩაქვისთავამდე (ქუთაისი / თბილისის არჩევა შესაძლებელია კალკულატორში)",
        "GMGA-ს სერტიფიცირებული ტრეკინგ-გიდი ორივე დღეს",
        "1 ღამისთევა ცივწყაროს ხის კოტეჯში ან კოტეჯის გვერდით საბანაკე ზონაში",
        "პარკის რეგისტრაცია და მდინარეზე საბაგიროთი გადასვლა",
      ],
    },
    excludes: {
      en: [
        "Meals on the trail (optional 4-meal package available in calculator)",
        "Tent, sleeping pad, and sleeping bag (available to rent in calculator)",
        "Personal hiking boots, waterproof rain gear, and travel insurance",
      ],
      ka: [
        "კვება მარშრუტზე (4-კვებიანი პაკეტის დამატება შესაძლებელია კალკულატორში)",
        "კარავი, პარალონი და საძილე ტომარა (ქირაობა შესაძლებელია კალკულატორში)",
        "პირადი სალაშქრო ფეხსაცმელი, საწვიმარი და სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Waterproof hiking boots with deep tread (forest roots and clay get slick after rain)",
        "Reliable rain jacket and waterproof backpack cover (35-45L pack)",
        "Warm fleece or light down layer for cool evenings at 1,250 m",
        "Trekking poles, headlamp, spare dry socks, and 2L water bottle",
        "Sleeping bag (or rent one in the calculator) and swimsuit for the forest lake in summer",
      ],
      ka: [
        "წყალგაუმტარი სალაშქრო ფეხსაცმელი კარგი პროტექტორით (წვიმის შემდეგ ფესვები სრიალაა)",
        "საწვიმარი ქურთუკი და 35-45ლ ზურგჩანთა წყალგაუმტარი შალითით",
        "თბილი ფლისი ან მსუბუქი ქურთუკი 1,250 მ-ზე გრილი საღამოსთვის",
        "სალაშქრო ჯოხები, ფანარი, სათადარიგო მშრალი წინდები და 2ლ წყლის ბოთლი",
        "საძილე ტომარა (ან იქირავეთ კალკულატორში) და საცურაო კოსტიუმი ზაფხულისთვის",
      ],
    },
    faqs: {
      en: [
        {
          q: "Can we choose between the wooden cottage and camping in a tent?",
          a: "Yes. Both options are right in the price calculator above. Tsivtskaro has a wooden tourist shelter for up to 8 guests inside, plus a flat grassy camping spot directly beside the cottage with spring water and a campfire pit. Larger groups of 9-12 split naturally between the cottage and tents next door.",
        },
        {
          q: "How strenuous is the 2-day Tsivtskaro loop?",
          a: "It is a moderate 16 km loop split into 9 km uphill on Day 1 (+990 m) and 7 km downhill on Day 2. There is no technical scrambling, though wet roots and mud make sturdy boots and trekking poles very helpful.",
        },
        {
          q: "Is there drinking water on the trail and at the cottage?",
          a: "Yes. Several natural mountain springs flow along the route, and there is a reliable cold spring right beside the Tsivtskaro tourist cottage.",
        },
        {
          q: "When is the best season to hike Mtirala?",
          a: "May through October. May and June bring blooming Pontic rhododendrons and roaring waterfalls; July to September are ideal for swimming in the forest pool; October turns the upper beech canopy gold and copper.",
        },
      ],
      ka: [
        {
          q: "შეგვიძლია ავირჩიოთ კოტეჯში დაძინება თუ კოტეჯთან კარავში?",
          a: "დიახ, ორივე ვარიანტი პირდაპირ კალკულატორშია. ცივწყაროს ხის კოტეჯი იტევს 8 ადამიანამდე, მის გვერდით კი მოწყობილია საბანაკე ადგილი კარვებისთვის, წყაროთი და კოცონით. 9-12 კაციანი ჯგუფი კომფორტულად ნაწილდება კოტეჯსა და გვერდით გაშლილ კარვებში.",
        },
        {
          q: "რამდენად რთულია 2-დღიანი ცივწყაროს მარშრუტი?",
          a: "საშუალო სირთულის 16 კმ-იანი წრიული ბილიკია: პირველ დღეს 9 კმ აღმართი (+990 მ), მეორე დღეს 7 კმ დაშვება. ტექნიკური მონაკვეთები არ არის, თუმცა ნესტიან ტყეში კარგი ბათინკი და ჯოხები ძალიან ამარტივებს სიარულს.",
        },
        {
          q: "არის თუ არა სასმელი წყალი ბილიკზე და კოტეჯთან?",
          a: "დიახ, მარშრუტზე რამდენიმე ბუნებრივი წყაროა, ერთი ცივი წყარო კი პირდაპირ ცივწყაროს კოტეჯთან მოედინება.",
        },
        {
          q: "რომელი პერიოდია საუკეთესო მტირალაზე ლაშქრობისთვის?",
          a: "მაისიდან ოქტომბრის ჩათვლით. მაის-ივნისში შქერი ყვავის და ჩანჩქერები სავსეა, ზაფხულში ტყის ტბაში ცურვა სასიამოვნოა, ოქტომბერში კი წიფლის ტყე ოქროსფერშია.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 1. KORULDI LAKES (1 Day - Mestia, Svaneti)
   * ------------------------------------------------------------------ */
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": {
    specs: {
      distance: { en: "14 km (foot) / 8 km (4x4)", ka: "14 კმ (ფეხით) / 8 კმ (4x4)" },
      maxAltitude: { en: "2,750 m", ka: "2,750 მ" },
      elevationGain: { en: "+1,350 m (foot) / +600 m (4x4)", ka: "+1,350 მ (ფეხით) / +600 მ (4x4)" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "Day trek from Mestia", ka: "1-დღიანი გასვლა მესტიიდან" },
      fitnessLevel: 3,
      whoIsItFor: {
        en: "Strong day-hikers tackling the full climb on foot, or moderate walkers choosing 4x4 jeep or horseback assistance.",
        ka: "კარგი ფიზიკური ფორმის მოლაშქრეებისთვის (ფეხით ასვლა) ან საშუალო მომზადების სტუმრებისთვის 4x4 ჯიპითა თუ ცხენით.",
      },
      cardChip: { en: "14 km · 2,750 m", ka: "14 კმ · 2,750 მ" },
    },
    title: {
      en: "Koruldi Lakes Trek - Svaneti's 2,750 m Alpine Panorama",
      ka: "კორულდის ტბების ლაშქრობა - სვანეთის 2,750 მ ალპური პანორამა",
    },
    excerpt: {
      en: "Climb high above Mestia to glacial alpine lakes mirroring Mount Ushba (4,710 m) and Tetnuldi (4,858 m) - on foot, by 4x4-assisted hike, or on horseback.",
      ka: "ასვლა მესტიიდან 2,750 მ სიმაღლეზე მდებარე კორულდის ტბებზე უშბისა და თეთნულდის ხედებით - ფეხით, 4x4 ჯიპით ან ცხენებით.",
    },
    duration: { en: "1 Day (6-8 hrs)", ka: "1 დღე (6-8 სთ)" },
    difficultyLabel: { en: "Hard (foot) / Moderate (4x4)", ka: "რთული (ფეხით) / საშუალო (4x4)" },
    overview: {
      en: "Few day hikes in Europe deliver the sheer vertical drama of the Koruldi Lakes. Rising straight above Mestia's medieval stone watchtowers, the trail climbs through fragrant subalpine pine forest to the iconic Mestia Cross (2,150 m) before opening onto wide alpine meadows beneath the jagged twin spires of Mount Ushba (4,710 m).\n\nAt 2,750 meters, three crystal-clear alpine tarns reflect the snowfields of Tetnuldi, Laila, and the Greater Caucasus crest. Because every traveler has a different pace, you can customize this day right in our calculator: earn all 1,350 vertical meters on foot, take a local 4x4 jeep partway to the Cross or Lakes, or ride sure-footed mountain horses with local Svan horsemen.",
      ka: "კორულდის ტბები სვანეთის ერთ-ერთი ყველაზე შთამბეჭდავი ერთდღიანი მარშრუტია. მესტიის შუასაუკუნეების კოშკებიდან ბილიკი წიწვოვან ტყეში ადის მესტიის ჯვრამდე (2,150 მ), შემდეგ კი გაშლილ ალპურ მდელოებზე იშლება ორთავა უშბის (4,710 მ) ძირში.\n\n2,750 მეტრზე მდებარე ალპურ ტბებში თეთნულდის, ლაილასა და კავკასიონის მყინვარები ირეკლება. ტურის მორგება თქვენს სასურველ სირთულეზე შეგიძლიათ: სრული ასვლა ფეხით, 4x4 ჯიპით დახმარება ან ცხენებით ასვლა ადგილობრივ გამყოლებთან ერთად.",
    },
    highlights: {
      en: [
        "360-degree views of Mount Ushba (4,710 m), Tetnuldi (4,858 m), and the Enguri gorge",
        "Stand at the iconic Mestia Cross (2,150 m) overlooking Svaneti's UNESCO tower skyline",
        "Reach the reflective alpine tarns of Koruldi Lakes at 2,750 m",
        "Optional ridge extension toward 3,100 m for sweeping glacier panoramas",
        "Three tailored formats: Full-Day Hike, 4x4 Jeep-Assisted Trek, or Horseback Adventure",
        "Led by a local GMGA-certified Svaneti mountain guide",
      ],
      ka: [
        "360-გრადუსიანი ხედები უშბაზე (4,710 მ), თეთნულდზე (4,858 მ) და ენგურის ხეობაზე",
        "მესტიის ჯვრის პანორამული გადმოსახედი (2,150 მ) კოშკების ხედით",
        "2,750 მ სიმაღლეზე მდებარე კორულდის ალპური ტბები",
        "სურვილისამებრ ასვლა ზედა ქედზე (~3,100 მ) მყინვარების ხედებისთვის",
        "სამი მოქნილი ფორმატი: ფეხით, 4x4 ჯიპით დახმარებით ან ცხენებით",
        "ადგილობრივი GMGA სერტიფიცირებული სვანი სამთო გიდის თანხლება",
      ],
    },
    itinerary: {
      en: [
        {
          label: "08:30 - Morning Start",
          title: "Mestia (1,400 m) to Mestia Cross Viewpoint (2,150 m)",
          body: "Meet your GMGA guide in Mestia center. Hikers ascend the shaded pine-forest switchbacks (+750 m, ~2.5 hrs) to the panoramic Cross ridge; 4x4-assisted guests ride directly up the mountain track to save knees for the alpine plateau.",
        },
        {
          label: "11:30 - Alpine Plateau",
          title: "Climb to Koruldi Lakes (2,750 m)",
          body: "Follow open alpine meadows dotted with wildflowers and grazing cattle until the three glacial lakes appear directly beneath the massive south face of Mount Ushba. Enjoy a scenic picnic break and photography session.",
        },
        {
          label: "13:30 - Optional Ridge & Return",
          title: "Koruldi Ridge Overlook & Descent to Mestia",
          body: "Feeling energetic? Climb an extra 250-350 m onto the upper ridge for dramatic views over the Laila range and Banguriani. Descend leisurely back to Mestia by late afternoon (16:00-17:00).",
        },
      ],
      ka: [
        {
          label: "08:30 - გასვლა",
          title: "მესტია (1,400 მ) - მესტიის ჯვარი (2,150 მ)",
          body: "შეხვედრა GMGA გიდთან მესტიაში. ფეხით მოსიარულეები წიწვოვანი ტყის ბილიკით ადიან მესტიის ჯვრამდე (+750 მ, ~2.5 სთ); 4x4 ვარიანტის შემთხვევაში მანქანა ადის ზედა გადმოსახედამდე.",
        },
        {
          label: "11:30 - ალპური ზონა",
          title: "კორულდის ტბები (2,750 მ)",
          body: "გაშლილი ალპური მდელოებით ასვლა კორულდის ტბებზე უშბის სამხრეთ კედლის ძირში. დასვენება, პიკნიკი და ფოტო-სესია მყინვარების ფონზე.",
        },
        {
          label: "13:30 - ქედი და დაბრუნება",
          title: "ზედა ქედი (სურვილისამებრ) და დაშვება მესტიაში",
          body: "სურვილის შემთხვევაში დამატებითი ასვლა ზედა ქედზე ლაილასა და ბანგურიანის პანორამისთვის, რის შემდეგაც საღამოს (16:00-17:00) ვბრუნდებით მესტიაში.",
        },
      ],
    },
    includes: {
      en: [
        "Local English-speaking GMGA-certified mountain guide",
        "Flexible pacing and route safety briefing",
        "4x4 jeep transfer or mountain horses (when selected in the calculator)",
        "Packed trail lunch (when added in the calculator)",
      ],
      ka: [
        "ადგილობრივი GMGA სერტიფიცირებული სამთო გიდი",
        "მარშრუტის უსაფრთხოების ინსტრუქტაჟი და ტემპის მორგება",
        "4x4 ჯიპის ტრანსფერი ან ცხენები (კალკულატორში არჩევის შემთხვევაში)",
        "სალაშქრო ლანჩ-ბოქსი (დამატებით არჩევის შემთხვევაში)",
      ],
    },
    excludes: {
      en: [
        "Transport to/from Mestia (can be arranged on request)",
        "Personal hiking gear, trekking poles, and travel insurance",
        "Lunch and snacks (unless added in the calculator)",
      ],
      ka: [
        "მესტიამდე ტრანსფერი (შესაძლებელია ცალკე ორგანიზება)",
        "პირადი სალაშქრო აღჭურვილობა და დაზღვევა",
        "ლანჩი და წახემსება (თუ კალკულატორში არ არის დამატებული)",
      ],
    },
    gear: {
      en: [
        "Sturdy hiking boots with ankle support",
        "Trekking poles (strongly recommended for the 1,350 m descent)",
        "Windproof / waterproof shell jacket and warm mid-layer",
        "Sunscreen, sunglasses, and sun hat (exposed alpine terrain)",
        "At least 2 liters of water and high-energy trail snacks",
      ],
      ka: [
        "მყარი სალაშქრო ფეხსაცმელი",
        "სალაშქრო ჯოხები (ძალიან გამოსადეგია 1,350 მ დაშვებაზე)",
        "ქარისგან და წვიმისგან დამცავი ქურთუკი და თბილი ფენა",
        "მზისგან დამცავი კრემი, სათვალე და კეპი",
        "მინიმუმ 2 ლიტრი წყალი და ენერგეტიკული წახემსება",
      ],
    },
    faqs: {
      en: [
        {
          q: "How hard is the hike to Koruldi Lakes on foot?",
          a: "From Mestia town center, it is a steep 14 km round trip with 1,350 m of elevation gain (6-8 hours). If you prefer a moderate hike, select the 4x4 Jeep-Assisted option in the calculator to cut the toughest lower climb.",
        },
        {
          q: "When do the Koruldi Lakes melt and stay snow-free?",
          a: "Late June through mid-October is ideal. In early June, snow patches often still surround the lakes; in September and October, autumn colors in the valley below are extraordinary.",
        },
        {
          q: "Is there drinking water on the trail?",
          a: "There is a spring near the Mestia Cross, but very little water higher up. Always start with at least 2 liters per person.",
        },
        {
          q: "Can beginners choose the horseback option?",
          a: "Yes. Local Svan mountain horses are calm, sure-footed, and accompanied by experienced local horsemen.",
        },
      ],
      ka: [
        {
          q: "რამდენად რთულია კორულდის ტბებზე ფეხით ასვლა?",
          a: "მესტიის ცენტრიდან 14 კმ ორმხრივი მანძილი და 1,350 მ სიმაღლის აკრეფაა (6-8 სთ). უფრო მსუბუქი ვარიანტისთვის კალკულატორში შეგიძლიათ აირჩიოთ 4x4 ჯიპით დახმარება.",
        },
        {
          q: "რომელ თვეებშია ბილიკი თოვლისგან თავისუფალი?",
          a: "ივნისის ბოლოდან ოქტომბრის შუა რიცხვებამდე. სექტემბერ-ოქტომბერში განსაკუთრებით ლამაზი შემოდგომის ფერებია.",
        },
        {
          q: "არის თუ არა სასმელი წყალი ბილიკზე?",
          a: "წყარო არის ჯვართან ახლოს, ზედა მონაკვეთზე კი ნაკლებადაა. რეკომენდებულია მინიმუმ 2 ლიტრი წყლის წამოღება.",
        },
        {
          q: "შეუძლიათ თუ არა დამწყებებს ცხენებით ასვლა?",
          a: "დიახ, სვანური მთის ცხენები ძალიან მშვიდი და ბილიკზე შეჩვეულია, გამყოლების თანხლებით.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 2. CHALAADI GLACIER HIKE (1 Day - Mestia, Svaneti)
   * ------------------------------------------------------------------ */
  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": {
    specs: {
      distance: { en: "6 km round trip", ka: "6 კმ ორმხრივი" },
      maxAltitude: { en: "1,960 m", ka: "1,960 მ" },
      elevationGain: { en: "+300 m", ka: "+300 მ" },
      bestWindow: { en: "May - Oct", ka: "მაისი - ოქტომბერი" },
      stayStyle: { en: "Half-day hike from Mestia", ka: "ნახევარდღიანი გასვლა მესტიიდან" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Beginners, families with children, and hikers looking for an easy acclimatization walk before multi-day Svaneti treks.",
        ka: "დამწყებებისთვის, ბავშვიანი ოჯახებისთვის და მრავალდღიანი ტრეკინგის წინ აკლიმატიზაციისთვის.",
      },
      cardChip: { en: "6 km · 1,960 m", ka: "6 კმ · 1,960 მ" },
    },
    title: {
      en: "Chalaadi Glacier Hike - Svaneti's Beginner-Friendly Glacier Trail",
      ka: "ჭალაადის მყინვარის ლაშქრობა - სვანეთის მარტივი მყინვარული ბილიკი",
    },
    excerpt: {
      en: "Walk through fragrant spruce forest and alpine boulder moraine to stand right before the roaring glacial ice wall descending from Mount Ushba's ridge.",
      ka: "მარტივი, ოჯახისთვის შესაფერისი ბილიკი წიწვოვან ტყესა და მორენაში პირდაპირ ჭალაადის მყინვარის ყინულის ენამდე.",
    },
    duration: { en: "Half Day (3-4 hrs)", ka: "ნახევარი დღე (3-4 სთ)" },
    difficultyLabel: { en: "Easy - Family Friendly", ka: "მარტივი - ოჯახისთვის შესაფერისი" },
    overview: {
      en: "Chalaadi is the most accessible glacier in the Georgian Caucasus - letting you walk right up to blue-grey glacial ice in just half a day from Mestia. A short 20-minute private transfer skips the dusty gravel road and drops you directly at the suspension bridge swaying over the glacial Mestiachala River (1,660 m).\n\nFrom the bridge, a gentle 3 km trail winds through tall Caucasian spruce forest before emerging onto a dramatic rocky moraine beneath the towering walls of Mount Chatini and Ushba. Reaching the glacier tongue at 1,960 m takes about 1.5 hours each way, making it the ideal warm-up hike or family adventure.",
      ka: "ჭალაადი საქართველოს კავკასიონზე ერთ-ერთი ყველაზე ხელმისაწვდომი მყინვარია - მესტიიდან სულ რამდენიმე საათში პირდაპირ ყინულის კედელთან აღმოჩნდებით. 20-წუთიანი ტრანსფერით მივდივართ მესტიაჭალის დაკიდულ ხიდამდე (1,660 მ), რითაც თავიდან ვირიდებთ მტვრიან სამანქანო გზას.\n\nხიდიდან 3 კმ-იანი ბილიკი წიწვოვან ტყეში გადის და ჩათინის მთის ფერდობების ქვეშ მდებარე ქვიან მორენაზე გამოდის. მყინვარის ენამდე (1,960 მ) დაახლოებით 1.5 საათია საჭირო, რაც ტურს იდეალურს ხდის როგორც დამწყებთათვის, ისე ოჯახებისთვის.",
    },
    highlights: {
      en: [
        "Walk right up to an active Caucasus glacier snout at 1,960 m without technical gear",
        "Private Mestia transfer skips 10 km of dusty gravel road straight to the suspension bridge",
        "Cross the scenic Mestiachala River suspension bridge into old-growth pine forest",
        "Gentle +300 m climb ideal for families, first-time trekkers, and acclimatization days",
        "Optional 1-hour horseback ride along the valley floor",
      ],
      ka: [
        "მისვლა კავკასიონის მოქმედი მყინვარის ენასთან (1,960 მ) სპეციალური აღჭურვილობის გარეშე",
        "ტრანსფერი მესტიიდან პირდაპირ დაკიდულ ხიდამდე",
        "მესტიაჭალის დაკიდული ხიდი და წიწვოვანი ტყის ბილიკი",
        "მსუბუქი +300 მ სიმაღლის აკრეფა - იდეალურია ოჯახებისთვის და აკლიმატიზაციისთვის",
        "სურვილისამებრ 1-საათიანი ცხენით გასეირნება ხეობაში",
      ],
    },
    itinerary: {
      en: [
        {
          label: "09:30 - Pickup & Drive",
          title: "Mestia to Mestiachala Suspension Bridge (1,660 m)",
          body: "20-minute private transfer from your Mestia guesthouse along the roaring Mestiachala River directly to the trailhead suspension bridge.",
        },
        {
          label: "10:00 - Forest & Moraine Hike",
          title: "Trail to Chalaadi Glacier Tongue (1,960 m)",
          body: "Cross the suspension bridge and hike 3 km (+300 m, ~1.5 hrs) through shaded pine forest and over scenic granite boulders until the massive ice cave and glacial meltwater river appear.",
        },
        {
          label: "12:00 - Return to Mestia",
          title: "Glacier Viewpoint, Optional Horseback & Return",
          body: "Enjoy tea/snacks at a safe distance from the ice wall (your guide explains glacier dynamics and rockfall safety), descend to the bridge, and transfer back to Mestia by 13:30-14:00.",
        },
      ],
      ka: [
        {
          label: "09:30 - გასვლა",
          title: "მესტია - მესტიაჭალის დაკიდული ხიდი (1,660 მ)",
          body: "20-წუთიანი კერძო ტრანსფერი მესტიიდან მესტიაჭალის ხეობით პირდაპირ ბილიკის დასაწყისამდე.",
        },
        {
          label: "10:00 - ლაშქრობა",
          title: "ტყის ბილიკი და ჭალაადის მყინვარის ენა (1,960 მ)",
          body: "დაკიდულ ხიდზე გადასვლა და 3 კმ-იანი მსუბუქი ასვლა (+300 მ, ~1.5 სთ) წიწვოვან ტყესა და ქვიან მორენაზე პირდაპირ მყინვარის კედლამდე.",
        },
        {
          label: "12:00 - დაბრუნება",
          title: "შესვენება მყინვართან და დაბრუნება მესტიაში",
          body: "უსაფრთხო დისტანციიდან მყინვარის დათვალიერება, ფოტოები, სურვილისამებრ ცხენით გასეირნება და ტრანსფერით მესტიაში დაბრუნება (13:30-14:00).",
        },
      ],
    },
    includes: {
      en: [
        "Round-trip private transfer between Mestia and the Chalaadi suspension bridge",
        "Local English-speaking GMGA-certified mountain guide",
        "Optional horseback ride and packed lunch (when selected in calculator)",
      ],
      ka: [
        "ორივე გზის ტრანსფერი მესტიიდან ჭალაადის დაკიდულ ხიდამდე",
        "ადგილობრივი GMGA სერტიფიცირებული სამთო გიდი",
        "სურვილისამებრ ცხენით გასეირნება და ლანჩ-ბოქსი (კალკულატორში არჩევისას)",
      ],
    },
    excludes: {
      en: [
        "Transport to/from Mestia",
        "Meals and personal expenses (unless lunch is added)",
        "Personal travel insurance",
      ],
      ka: [
        "მესტიამდე ტრანსფერი",
        "კვება და პირადი ხარჯები (თუ ლანჩი არ არის არჩეული)",
        "სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Comfortable trail shoes or light hiking boots (for uneven river boulders)",
        "Light windbreaker or fleece (cool air blows directly off the glacier)",
        "1 liter of water and light snacks",
        "Sunglasses and sunscreen",
      ],
      ka: [
        "კომფორტული სალაშქრო ფეხსაცმელი (ქვიანი მორენისთვის)",
        "მსუბუქი ქურთუკი ან ფლისი (მყინვართან ცივი ჰაერი უბერავს)",
        "1 ლიტრი წყალი და მსუბუქი წახემსება",
        "მზის სათვალე და კრემი",
      ],
    },
    faqs: {
      en: [
        {
          q: "Is Chalaadi Glacier safe for children and beginners?",
          a: "Yes! The forest section is very gentle, and the final rocky moraine simply requires good footwear and following your guide's safe viewing boundary away from falling stones near the ice arch.",
        },
        {
          q: "Can we combine Chalaadi Glacier with Mestia museums or Hatsvali cable car?",
          a: "Absolutely. Since Chalaadi finishes around early afternoon, you have plenty of time to ride the Hatsvali cable car or explore Mestia's Svaneti Museum.",
        },
        {
          q: "Is it possible to book just the transfer without a guide?",
          a: "Yes - simply check 'Without guide (Self-Guided)' in the calculator above to see the transport-only price.",
        },
      ],
      ka: [
        {
          q: "უსაფრთხოა თუ არა ბილიკი ბავშვებისა და დამწყებებისთვის?",
          a: "დიახ, ბილიკი მარტივია. ბოლო ქვიან მონაკვეთზე საკმარისია კომფორტული ფეხსაცმელი და გიდის მითითებების დაცვა ყინულის კედელთან უსაფრთხო დისტანციაზე.",
        },
        {
          q: "შეიძლება თუ არა იმავე დღეს ჰაწვალის ან მუზეუმის მონახულება?",
          a: "დიახ, ტური შუადღემდე მთავრდება და დღის მეორე ნახევარი სრულად თავისუფალი გექნებათ.",
        },
        {
          q: "შეგვიძლია მხოლოდ ტრანსფერის დაჯავშნა გიდის გარეშე?",
          a: "დიახ, კალკულატორში მონიშნეთ „გიდის გარეშე“ და პირდაპირ ნახავთ ტრანსფერის ფასს.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 3. KAKHISI LAKE TREK (2 Days / 1 Night - Borjomi, Samtskhe-Javakheti)
   * ------------------------------------------------------------------ */
  "kakhisi-lake-trek": {
    specs: {
      distance: { en: "30 km total", ka: "30 კმ სულ" },
      maxAltitude: { en: "1,930 m", ka: "1,930 მ" },
      elevationGain: { en: "+1,050 m", ka: "+1,050 მ" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "1 Night Forest Camping", ka: "1 ღამე კემპინგი ტყეში" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Nature lovers and active hikers seeking quiet pine forests, mirror-like mountain lakes, and authentic campfires away from tourist crowds.",
        ka: "ბუნებისა და კემპინგის მოყვარულთათვის, ვისაც მშვიდი ნაძვნარი, ტყის ტბები და ტურისტებისგან თავისუფალი ბილიკი სურს.",
      },
      cardChip: { en: "30 km · 1,930 m", ka: "30 კმ · 1,930 მ" },
    },
    title: {
      en: "Kakhisi Lake & Tori Valley - 2-Day Borjomi Forest Trek",
      ka: "კახისის ტბა და თორის ხეობა - 2-დღიანი ლაშქრობა ბორჯომში",
    },
    excerpt: {
      en: "A quiet 30 km point-to-point forest traverse from Borjomi through medieval Tori village and Dabadzveli to emerald Kakhisi Lake (1,752 m), plus optional Tsero and Chito lakes.",
      ka: "30 კმ-იანი საფეხმავლო მარშრუტი ბორჯომიდან თორისა და დაბაძველის გავლით 1,752 მ-ზე მდებარე კახისის ტბაზე, წეროსა და ჩიტოს ტბების მონახულებით.",
    },
    duration: { en: "2 Days / 1 Night", ka: "2 დღე / 1 ღამე" },
    difficultyLabel: { en: "Moderate", ka: "საშუალო" },
    overview: {
      en: "Leave the main tourist trails behind and immerse yourself in the deep spruce forests of the Lesser Caucasus. Beginning on the forested outskirts of Borjomi at 900 m, this classic 30 km point-to-point hike crosses a scenic ridge into the historical village of Tori before climbing to summer shepherd settlements in Dabadzveli.\n\nYour camp sits beside Kakhisi Lake (1,752 m) - a tranquil, dark-emerald alpine lake framed by towering firs. On the second day, take an optional detour to the hidden sister lakes of Tsero and Chito before descending a winding woodland track down to Chobiskhevi village. Pack light, enjoy a relaxed evening around camp, and customize gear rental, trail meals, or Kutaisi/Tbilisi transfers right in the calculator.",
      ka: "მარშრუტი ქალაქ ბორჯომის განაპირას (900 მ) იწყება და მცირე კავკასიონის მუქ ნაძვნარში შედის. პატარა უღელტეხილის გადავლის შემდეგ ბილიკი ეშვება ისტორიულ სოფელ თორამდე, შემდეგ კი დასავლეთით, საზაფხულო სოფელ დაბაძველის გავლით ადის კახისის ტბამდე (1,752 მ; უმაღლესი წერტილი - 1,930 მ).\n\nგასავლელი მანძილი სულ 30 კმ-ია. კახისის ტბის ნაპირზე კემპინგის შემდეგ, სურვილისამებრ შესაძლებელია ახლომდებარე წეროს და ჩიტოს ტბების მონახულებაც. მეორე დღეს ბილიკი გრუნტის სერპანტინიანი გზით ეშვება სოფელ ჭობისხევამდე, სადაც მარშრუტი სრულდება. კალკულატორში შეგიძლიათ დაამატოთ კარვის/საძილე ტომრის ქირაობა, კვება და ტრანსფერი ქუთაისიდან ან თბილისიდან.",
    },
    highlights: {
      en: [
        "30 km point-to-point forest traverse from Borjomi (900 m) to Chobiskhevi",
        "Camp right beside serene, spruce-ringed Kakhisi Lake at 1,752 m",
        "Pass through the historical mountain village of Tori and summer hamlet of Dabadzveli",
        "Optional side walk to hidden alpine Tsero and Chito lakes",
        "Reaches 1,930 m panoramic woodland ridges with almost no crowds",
      ],
      ka: [
        "30 კმ-იანი საფეხმავლო მარშრუტი ბორჯომიდან (900 მ) ჭობისხევამდე",
        "კემპინგი მუქ ნაძვნარში ჩაფლული კახისის ტბის (1,752 მ) ნაპირას",
        "ისტორიული სოფელი თორი და საზაფხულო სოფელი დაბაძველი",
        "სურვილისამებრ წეროსა და ჩიტოს ტბების მონახულება",
        "უმაღლესი წერტილი 1,930 მ - სიმშვიდე და ხელუხლებელი ტყე",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Borjomi (900 m) -> Tori -> Dabadzveli -> Kakhisi Lake (1,752 m)",
          body: "Morning transfer to the Borjomi trailhead. Hike ~17 km through quiet pine forest over a forested pass to historical Tori village, continuing via Dabadzveli summer pastures up to Kakhisi Lake (1,752 m). Pitch camp by the water and share an evening meal together.",
        },
        {
          label: "Day 2",
          title: "Kakhisi Lake -> Optional Tsero & Chito Lakes -> Chobiskhevi",
          body: "Wake up to mist rising off the spruce-lined lake. Enjoy an optional morning loop to nearby Tsero and Chito lakes (up to 1,930 m), then descend ~13 km along the scenic dirt track to Chobiskhevi village where our minibus awaits.",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "ბორჯომი (900 მ) -> თორი -> დაბაძველი -> კახისის ტბა (1,752 მ)",
          body: "დილით გამგზავრება ბორჯომის საწყის წერტილამდე. ~17 კმ ლაშქრობა წიწვოვან ტყეში, ისტორიულ სოფელ თორსა და დაბაძველზე გავლით კახისის ტბამდე (1,752 მ). ბანაკის გაშლა ტბის პირას და ერთობლივი ვახშამი.",
        },
        {
          label: "დღე 2",
          title: "კახისის ტბა -> წეროს და ჩიტოს ტბები -> ჭობისხევი",
          body: "დილით სურვილისამებრ გასვლა ახლომდებარე წეროსა და ჩიტოს ტბებზე (1,930 მ-მდე), შემდეგ ~13 კმ დაშვება გრუნტის სერპანტინით სოფელ ჭობისხევამდე, სადაც მიკროავტობუსი დაგვხვდება.",
        },
      ],
    },
    includes: {
      en: [
        "Minibus transportation (Borjomi/Chobiskhevi local transfers, or from Kutaisi/Tbilisi if selected)",
        "Experienced GMGA trekking leader (or Self-Guided option in calculator)",
        "Camping gear rental and full trail meals (when added in the calculator)",
      ],
      ka: [
        "მიკროავტობუსით ტრანსპორტირება (ბორჯომი/ჭობისხევი, ან ქუთაისი/თბილისიდან არჩევისას)",
        "ტრეკინგ გამყოლი (ან „გიდის გარეშე“ ოფცია კალკულატორში)",
        "კარვის/საძილე ტომრის ქირაობა და კვება (კალკულატორში არჩევის შემთხვევაში)",
      ],
    },
    excludes: {
      en: [
        "Individual meals (everyone brings food and eats together, unless Full Trail Meals is added)",
        "Personal camping gear (available to rent directly in the calculator)",
        "Travel insurance",
      ],
      ka: [
        "ინდივიდუალური კვება (თუ კალკულატორში კვების პაკეტი არ არის დამატებული)",
        "პირადი სალაშქრო აღჭურვილობა (შესაძლებელია ქირაობა კალკულატორში)",
        "სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Lightweight 45-60L backpack (pack strictly by weight - leave unnecessary items behind)",
        "Tent, sleeping pad, and 3-season sleeping bag (or rent via our calculator)",
        "Waterproof hiking boots, rain jacket, and warm fleece for cool mountain nights",
        "Headlamp, personal mug/bowl, and 2L water bottles",
      ],
      ka: [
        "მსუბუქი 45-60ლ ზურგჩანთა (შეარჩიეთ წონის მიხედვით, ზედმეტი ნივთების გარეშე)",
        "კარავი, პარალონი და საძილე ტომარა (შესაძლებელია ქირაობა კალკულატორში)",
        "წყალგაუმტარი სალაშქრო ფეხსაცმელი, საწვიმარი და თბილი ტანსაცმელი ღამისთვის",
        "ფანარი, პირადი ჭურჭელი და 2ლ წყლის ბოთლი",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do I need my own tent and sleeping bag?",
          a: "If you have your own lightweight gear, bring it along! If you are traveling light around Georgia, simply check the Tent + Sleeping Pad and Sleeping Bag rental boxes in the calculator above.",
        },
        {
          q: "How do meals work on Kakhisi Lake?",
          a: "In the base rate, hikers bring their own trail food and we cook and eat together at camp. Prefer zero hassle? Add our Full Trail Meals package in the calculator.",
        },
        {
          q: "Can we start from Kutaisi or Tbilisi instead of Borjomi?",
          a: "Yes! Select Kutaisi or Tbilisi under 'Departure city' in the calculator to include round-trip minibus transport.",
        },
      ],
      ka: [
        {
          q: "საკუთარი კარავი და საძილე ტომარა მჭირდება?",
          a: "თუ გაქვთ, წამოიღეთ; თუ არა, კალკულატორში პირდაპირ შეგიძლიათ მონიშნოთ კარავი+პარალონის და საძილე ტომრის ქირაობა.",
        },
        {
          q: "როგორ ხდება კვების ორგანიზება?",
          a: "საბაზისო ფასში კვება ინდივიდუალურია (ყველას თავისი მოაქვს და ერთად ვვახშმობთ), თუმცა კალკულატორში შეგიძლიათ დაამატოთ სრული კვების პაკეტიც.",
        },
        {
          q: "შეიძლება ტური ქუთაისიდან ან თბილისიდან დაიწყოს?",
          a: "დიახ, კალკულატორში აირჩიეთ სასურველი გასვლის ქალაქი და ფასი ავტომატურად დაითვლება.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 4. BAKHMARO SNOWSHOEING (2 Days / 1 Night - Guria)
   * ------------------------------------------------------------------ */
  "snowshoeing-bakhmaro-sunset-hill": {
    specs: {
      distance: { en: "6 km snowshoes + 20 km snowcat", ka: "6 კმ თხილმარი + 20 კმ თოვლმავალი" },
      maxAltitude: { en: "2,148 m (Sunset Hill)", ka: "2,148 მ (მზის ჩასვლის გორა)" },
      elevationGain: { en: "+260 m", ka: "+260 მ" },
      bestWindow: { en: "Jan - Mar", ka: "იანვარი - მარტი" },
      stayStyle: { en: "1 Night Wooden Cottage", ka: "1 ღამე ხის კოტეჯში" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Non-skiers, winter photographers, and travelers dreaming of 4-5 m deep powder snow, wood-stove cottages, and Black Sea sunsets.",
        ka: "მათთვის, ვინც არ სრიალებს თხილამურებით, მაგრამ სურს 4-5 მეტრიანი თოვლი, თოვლმავლით ასვლა და შავ ზღვაში მზის ჩასვლის ნახვა.",
      },
      cardChip: { en: "2,148 m · Snowcat", ka: "2,148 მ · თოვლმავალი" },
    },
    title: {
      en: "Bakhmaro Snowshoeing Tour - Sunset Hill Winter Trek",
      ka: "თოვლფეხსაცმელების (თხილმარის) ტური ბახმაროში - მზის ჩასვლის გორა",
    },
    excerpt: {
      en: "Ride a snowcat 10 km into Georgia's snow-buried alpine resort of Bakhmaro (2,050 m), sleep in a wood-heated cabin under 4-5 meters of snow, and snowshoe to Sunset Hill above the Black Sea.",
      ka: "2-დღიანი ზამთრის ტური ბახმაროში (2,050 მ) - თოვლმავლით ასვლა ჩხაკოურადან, ხის კოტეჯში ღამისთევა და თხილმარით ლაშქრობა მზის ჩასვლის გორაზე (2,148 მ).",
    },
    duration: { en: "2 Days / 1 Night", ka: "2 დღე / 1 ღამე" },
    difficultyLabel: {
      en: "Easy - Moderate (No skiing skills required)",
      ka: "მარტივი - საშუალო (სათხილამურო გამოცდილება არ არის საჭირო)",
    },
    overview: {
      en: "A 2-day guided winter snowshoeing adventure in Bakhmaro (2,050 m), Guria's untouched alpine resort buried under 4-5 meters of snow. Designed specifically for non-skiers and hikers, the journey begins with an unforgettable 10 km snowcat or snowmobile transfer up from Chkhakoura village into a silent white wonderland where traditional wooden stilt cottages peek out above deep drifts.\n\nIn the late afternoon, strap on snowshoes for a scenic 2.8 km climb to Sunset Hill (2,148 m) to watch the sun sink into a sea of clouds above the Black Sea, followed by a cozy wood-stove evening in a traditional wooden cabin.",
      ka: "2-დღიანი ზამთრის საფეხმავლო ტური ბახმაროში (2,050 მ) სპეციალური თოვლზე სავალი ფეხსაცმელებით - თხილმარებით. იდეალურია მათთვის, ვინც არ სრიალებს თხილამურებით, მაგრამ სურს 4-5 მეტრიან თოვლში მოგზაურობა, თოვლმავლით ასვლა და შავ ზღვაში მზის ჩასვლის ნახვა მზის ჩასვლის გორიდან (2,148 მ).\n\nსაღამოს გელოდებათ თბილი ღამისთევა შეშის ღუმელით გამთბარ ტრადიციულ ხის კოტეჯში და დილის სეირნობა თოვლში ჩაფლულ კურორტზე.",
    },
    highlights: {
      en: [
        "10 km snowmobile or snowcat ascent from Chkhakoura village (910 m) into snow-buried Bakhmaro",
        "Guided snowshoeing hike to Sunset Hill (2,148 m) - 2.8 km trail taking 1 to 1.5 hours",
        "Breathtaking sunset views over the Black Sea surrounded by 4-5 meters of pristine winter snow",
        "No skiing experience needed - snowshoes, poles, and GMGA guide included",
        "Cozy overnight stay in a traditional wood-heated wooden cottage in Bakhmaro",
      ],
      ka: [
        "თოვლმავლით ან ბურანით 10 კმ ასვლა ჩხაკოურადან (910 მ) თოვლიან ბახმარომდე (30 წთ)",
        "თხილმარით ლაშქრობა მზის ჩასვლის გორაზე (2,148 მ) - 2.8 კმ, 1 - 1.5 სთ",
        "დაუვიწყარი პანორამული ხედები და შავ ზღვაში მზის ჩასვლის ყურება 4-5 მეტრიანი თოვლიდან",
        "სათხილამურო გამოცდილება არ არის საჭირო - თხილმარები და GMGA გიდი შედის",
        "ღამისთევა შეშის ღუმელით გამთბარ ბახმაროს ხის კოტეჯში",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Kutaisi - Chkhakoura - Bakhmaro - Sunset Hill Snowshoe Hike",
          body: "Morning departure from Kutaisi (or Batumi/Tbilisi if selected) to Chkhakoura village (910 m), the final winter access point by car. Transfer 10 km up into the mountains by snowcat or snowmobile (30 min) to reach Bakhmaro (1,928 m). After checking into a cozy wooden cottage and fitting our snowshoes, hike 2.8 km (1 - 1.5 hours) via Bukhnari Street and old Bakhmaro up to Sunset Hill (2,148 m) to watch the sun set over the Black Sea. Return to the cottage for a warm evening by the wood stove.",
        },
        {
          label: "Day 2",
          title: "Morning in Bakhmaro & Return to Kutaisi",
          body: "Wake up to crisp alpine air and breakfast at the cottage, followed by a relaxed morning walk on snowshoes around the snow-buried wooden cabins and pine ridges. Afternoon snowcat descent back to Chkhakoura and private transfer to Kutaisi.",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "ქუთაისი - ჩხაკოურა - ბახმარო - მზის ჩასვლის გორა",
          body: "დილით გამგზავრება ქუთაისიდან სოფელ ჩხაკოურამდე (910 მ - ბოლო წერტილი, სადამდეც ზამთარში მანქანა მიდის). აქედან 10 კმ-იან დათოვლილ გზას თოვლმავლით ან ბურანით 30 წუთში გავივლით. ბახმაროში (1,928 მ) დაბინავების შემდეგ მოვირგებთ თხილმარებს და ავალთ მზის ჩასვლის გორაზე (2,148 მ, 2.8 კმ, 1 - 1.5 სთ). საღამოს დაბრუნება ხის კოტეჯში, ვახშამი შეშის ღუმელთან და ღამისთევა.",
        },
        {
          label: "დღე 2",
          title: "დილის გასეირნება ბახმაროში და დაბრუნება ქუთაისში",
          body: "საუზმე კოტეჯში და თავისუფალი დრო ან მოკლე თოვლფეხსაცმელებით გასეირნება თოვლიან კურორტზე. შუადღისას თოვლმავლით დაშვება ჩხაკოურაში და ტრანსფერი უკან ქუთაისში.",
        },
      ],
    },
    includes: {
      en: [
        "Round-trip transfer from Kutaisi to Chkhakoura (Batumi/Tbilisi options in calculator)",
        "Snowcat or snowmobile transfer Chkhakoura - Bakhmaro - Chkhakoura",
        "GMGA-certified mountain guide service",
        "Snowshoes and trekking poles rental",
        "1 night accommodation in a traditional wooden Bakhmaro cottage",
      ],
      ka: [
        "ტრანსფერი ქუთაისიდან ჩხაკოურამდე და უკან (ბათუმი/თბილისი კალკულატორში)",
        "თოვლმავლით/ბურანით ტრანსფერი ჩხაკოურა - ბახმარო - ჩხაკოურა",
        "GMGA-ს სერტიფიცირებული სამთო გიდის მომსახურება",
        "თოვლფეხსაცმელების (თხილმარების) და ჯოხების ქირაობა",
        "1 ღამისთევა ბახმაროს ხის კოტეჯში (შეშის ღუმელით გათბობა)",
      ],
    },
    excludes: {
      en: [
        "Personal winter hiking boots and warm layered clothing",
        "Meals (no shops operate in Bakhmaro in winter - add our pre-arranged 3-meal package in the calculator)",
        "Travel insurance",
      ],
      ka: [
        "პირადი ზამთრის ფეხსაცმელი და თბილი ტანსაცმელი",
        "კვება (ზამთარში ბახმაროში მაღაზიები არ მუშაობს - დაამატეთ წინასწარ ორგანიზებული კვება კალკულატორში)",
        "სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Waterproof insulated winter hiking boots and snow gaiters",
        "Thermal base layers, warm fleece/down jacket, waterproof shell pants & jacket",
        "Warm gloves, beanie, buff, and UV sunglasses / ski goggles",
        "Thermos for hot tea and small daypack (20-30L)",
      ],
      ka: [
        "წყალგაუმტარი ზამთრის სალაშქრო ფეხსაცმელი და გამაშები",
        "თერმო ტანსაცმელი, თბილი ქურთუკი და წყალგაუმტარი შარვალი",
        "თბილი ხელთათმანი, ქუდი, ბაფი და მზის/სათხილამურო სათვალე",
        "თერმოსი ცხელი ჩაისთვის და პატარა ზურგჩანთა (20-30ლ)",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do I need any skiing or snowshoeing experience?",
          a: "Not at all! If you can walk comfortably uphill for 1.5 hours, you can snowshoe. Your GMGA guide fits your snowshoes and shows you the technique in 5 minutes.",
        },
        {
          q: "Are there restaurants or shops open in Bakhmaro in winter?",
          a: "No - Bakhmaro is completely snowed-in during winter with no regular shops. We strongly recommend selecting our Pre-Arranged Cottage Meals option in the calculator so everything is brought up fresh.",
        },
        {
          q: "How warm are the wooden cottages in Bakhmaro?",
          a: "Cottages are heated with traditional wood stoves and stocked with warm blankets, though mountain nights are crisp - bring cozy indoor thermals and wool socks.",
        },
        {
          q: "Can you pick us up from Batumi or Tbilisi instead of Kutaisi?",
          a: "Yes! Choose Kutaisi, Batumi, or Tbilisi directly in the calculator above for exact pricing.",
        },
      ],
      ka: [
        {
          q: "საჭიროა თუ არა სათხილამურო ან თხილმარით სიარულის გამოცდილება?",
          a: "არა! თუ 1.5 საათი მშვიდად სიარული შეგიძლიათ, თხილმარით სიარულს 5 წუთში აითვისებთ გიდის დახმარებით.",
        },
        {
          q: "მუშაობს თუ არა ბახმაროში ზამთარში მაღაზიები ან კაფეები?",
          a: "არა, ზამთარში მაღაზიები დაკეტილია. ამიტომ გირჩევთ კალკულატორში აირჩიოთ წინასწარ ორგანიზებული კვების პაკეტი.",
        },
        {
          q: "თბილა თუ არა ბახმაროს ხის კოტეჯებში?",
          a: "კოტეჯები შეშის ღუმელით თბება და თბილი საბნებითაა აღჭურვილი, თუმცა ღამით ოთახისთვის თბილი ტანსაცმელი და შალის წინდები აუცილებელია.",
        },
        {
          q: "შეიძლება გასვლა ბათუმიდან ან თბილისიდან?",
          a: "დიახ, კალკულატორში აირჩიეთ სასურველი გასვლის ქალაქი და ფასი ავტომატურად გადაითვლება.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 5. KAZBEGI SNOWSHOEING (2 Days / 1 Night - Kazbegi / Gudauri)
   * ------------------------------------------------------------------ */
  "snowshoeing-hike-in-kazbegi": {
    specs: {
      distance: { en: "5 km (Gergeti) / 10 km (Lomisa)", ka: "5 კმ (გერგეტი) / 10 კმ (ლომისა)" },
      maxAltitude: { en: "2,200 m", ka: "2,200 მ" },
      elevationGain: { en: "+450 m / +650 m", ka: "+450 მ / +650 მ" },
      bestWindow: { en: "Dec - Mar", ka: "დეკემბერი - მარტი" },
      stayStyle: { en: "1 Night Kazbegi Guesthouse", ka: "1 ღამე ყაზბეგის სასტუმროში" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Winter travelers from Tbilisi wanting a magical snow-covered Caucasus trek to Gergeti Trinity Church or the high Lomisa Monastery ridge.",
        ka: "თბილისიდან ზამთრის მოგზაურებისთვის, ვისაც თოვლიანი გერგეტის სამების ან ლომისას ქედის დალაშქვრა სურს.",
      },
      cardChip: { en: "5-10 km · 2,200 m", ka: "5-10 კმ · 2,200 მ" },
    },
    title: {
      en: "Kazbegi Winter Snowshoeing - Gergeti & Lomisa Ridge",
      ka: "ყაზბეგის ზამთრის თოვლფეხსაცმელების ტური - გერგეტი და ლომისა",
    },
    excerpt: {
      en: "Escape Tbilisi into the winter Greater Caucasus: snowshoe through fresh powder to iconic Gergeti Trinity Church (2,170 m) or tackle the panoramic Lomisa Ridge (2,200 m).",
      ka: "2-დღიანი ზამთრის ტური თბილისიდან ყაზბეგში: თოვლფეხსაცმელებით ასვლა გერგეტის სამებაზე (2,170 მ) ან ლომისას ქედზე (2,200 მ).",
    },
    duration: { en: "2 Days / 1 Night", ka: "2 დღე / 1 ღამე" },
    difficultyLabel: { en: "Moderate (Gergeti) / Hard (Lomisa)", ka: "საშუალო (გერგეტი) / რთული (ლომისა)" },
    overview: {
      en: "In winter, the Georgian Military Highway transforms into an alpine corridor of frozen waterfalls, snow-draped valleys, and towering 5,000-meter peaks. This 2-day private snowshoeing tour from Tbilisi lets you experience Kazbegi without the summer crowds.\n\nOn Day 1, explore Stepantsminda and snowshoe up through silent winter forest to the 14th-century Gergeti Trinity Church (2,170 m) set directly beneath Mount Kazbek (5,054 m). On Day 2, either enjoy a second scenic snowshoe loop in the Sno/Juta foothills or upgrade in our calculator to the dramatic Lomisa Monastery Ridge (2,200 m) above Mleti.",
      ka: "ზამთარში სამხედრო გზა და ყაზბეგი თოვლით დაფარულ ზღაპრულ ხეობად იქცევა. 2-დღიანი ტური თბილისიდან გაძლევთ საშუალებას, ზაფხულის ხალხმრავლობის გარეშე გაიაროთ თოვლიანი ბილიკები GMGA გიდთან ერთად.\n\nპირველ დღეს თოვლფეხსაცმელებით ავდივართ XIV საუკუნის გერგეტის სამებაზე (2,170 მ) მყინვარწვერის (5,054 მ) ფონზე, მეორე დღეს კი შეგიძლიათ აირჩიოთ სნოს ხეობის მშვიდი ბილიკი ან უფრო რთული ასვლა ლომისას წმ. გიორგის მონასტერზე (2,200 მ).",
    },
    highlights: {
      en: [
        "Private winter transfer along the scenic Georgian Military Highway via Ananuri & Gudauri",
        "Snowshoe through fresh snow to iconic Gergeti Trinity Church (2,170 m)",
        "Unobstructed winter views of Mount Kazbek (5,054 m) and the Chaukhi massif",
        "Optional Day 2 upgrade to the panoramic Lomisa Ridge (2,200 m, +600 m climb)",
        "Cozy Kazbegi family guesthouse stay with hearty mountain khinkali & dinner",
      ],
      ka: [
        "კერძო ზამთრის ტრანსფერი თბილისიდან ანანურისა და გუდაურის გავლით",
        "თოვლფეხსაცმელებით ასვლა გერგეტის სამებაზე (2,170 მ)",
        "მყინვარწვერის (5,054 მ) ზამთრის პანორამული ხედები",
        "სურვილისამებრ რთული მარშრუტი ლომისას ქედზე (2,200 მ, +600 მ)",
        "თბილი საოჯახო სასტუმრო ყაზბეგში ადგილობრივი ვახშმით",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Tbilisi -> Stepantsminda -> Gergeti Trinity Snowshoe Hike",
          body: "Morning hotel pickup in Tbilisi and scenic winter drive past Zhinvali Reservoir, Ananuri Fortress, and Cross Pass (2,379 m). After settling into our Kazbegi guesthouse, fit your snowshoes and hike ~5 km (+450 m) up to Gergeti Trinity Church (2,170 m) in golden afternoon light. Warm home-cooked dinner and overnight in Stepantsminda.",
        },
        {
          label: "Day 2",
          title: "Sno Valley Winter Walk or Lomisa Ridge -> Return to Tbilisi",
          body: "After breakfast, choose a relaxed snowshoe walk around the snowbound towers of Sno Valley, or tackle the Lomisa Ridge ascent (~10 km, +600 m to 2,200 m) with sweeping views over the Mtiuleti valley. Packed lunch on the trail and afternoon drive back to Tbilisi.",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "თბილისი -> სტეფანწმინდა -> გერგეტის სამება",
          body: "დილით გასვლა თბილისიდან ანანურისა და ჯვრის უღელტეხილის (2,379 მ) გავლით. ყაზბეგში დაბინავების შემდეგ თოვლფეხსაცმელებით ასვლა გერგეტის სამებაზე (~5 კმ, +450 მ). საღამოს ვახშამი და ღამისთევა სტეფანწმინდაში.",
        },
        {
          label: "დღე 2",
          title: "სნოს ხეობა ან ლომისას ქედი -> დაბრუნება თბილისში",
          body: "საუზმის შემდეგ გასეირნება თოვლიან სნოს ხეობაში, ან არჩევის შემთხვევაში ასვლა ლომისას ქედზე (~10 კმ, +600 მ, 2,200 მ). ლანჩ-ბოქსი ბილიკზე და საღამოს თბილისში დაბრუნება.",
        },
      ],
    },
    includes: {
      en: [
        "Private winter transport Tbilisi - Kazbegi - Tbilisi with hotel pickup & drop-off",
        "2 days guiding by a GMGA-certified mountain guide",
        "Snowshoes and trekking poles rental",
        "1 night in a warm Kazbegi guesthouse",
        "Dinner & breakfast at the guesthouse + Day 2 packed trail lunch",
      ],
      ka: [
        "კერძო ტრანსფერი თბილისი - ყაზბეგი - თბილისი (სასტუმროდან აყვანა/მიყვანა)",
        "2 დღე GMGA სერტიფიცირებული სამთო გიდის მომსახურება",
        "თოვლფეხსაცმელებისა და ჯოხების ქირაობა",
        "1 ღამე თბილ საოჯახო სასტუმროში ყაზბეგში",
        "ვახშამი, საუზმე და მეორე დღის ლანჩ-ბოქსი",
      ],
    },
    excludes: {
      en: [
        "Day 1 lunch and Day 2 dinner",
        "Personal winter boots and thermal clothing",
        "Travel insurance",
      ],
      ka: [
        "პირველი დღის სადილი და მეორე დღის ვახშამი",
        "პირადი ზამთრის ფეხსაცმელი და ტანსაცმელი",
        "სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Waterproof winter hiking boots (ankle-high for snowshoe straps)",
        "Insulated down/synthetic jacket, thermal base layer, waterproof pants",
        "Gloves, warm hat, neck gaiter, and sunglasses",
        "Daypack (20-30L) and insulated water bottle / thermos",
      ],
      ka: [
        "წყალგაუმტარი ზამთრის სალაშქრო ფეხსაცმელი",
        "თბილი ქურთუკი, თერმო ფენა და წყალგაუმტარი შარვალი",
        "ხელთათმანი, ქუდი, ბაფი და მზის სათვალე",
        "20-30ლ ზურგჩანთა და თერმოსი",
      ],
    },
    faqs: {
      en: [
        {
          q: "What if heavy snow closes Cross Pass near Gudauri?",
          a: "Safety comes first. If Cross Pass is temporarily closed by avalanche control, we seamlessly shift Day 1 to Lomisa Ridge or Gudauri backcountry snowshoeing until the pass clears.",
        },
        {
          q: "Which route should I pick: Gergeti or Lomisa?",
          a: "Gergeti (5 km) is moderate and suits almost any active traveler. Lomisa (10 km, +600 m) is steeper and ideal for experienced hikers looking for a fuller winter workout.",
        },
        {
          q: "Are snowshoes included in the price?",
          a: "Yes - snowshoes and poles are included for both days.",
        },
      ],
      ka: [
        {
          q: "რა ხდება თუ ჯვრის უღელტეხილი დიდთოვლობის გამო დაიკეტა?",
          a: "უსაფრთხოება პრიორიტეტია - უღელტეხილის დროებითი დაკეტვის შემთხვევაში მარშრუტი უსაფრთხოდ იცვლება ლომისას ქედით ან გუდაურის ზამთრის ბილიკით.",
        },
        {
          q: "რომელი მარშრუტი ავირჩიო - გერგეტი თუ ლომისა?",
          a: "გერგეტი (5 კმ) საშუალო სირთულისაა და თითქმის ყველა აქტიურ მოგზაურს შეეფერება; ლომისა (10 კმ, +600 მ) უფრო მომთხოვნია გამოცდილი მოლაშქრეებისთვის.",
        },
        {
          q: "თოვლფეხსაცმელები შედის ფასში?",
          a: "დიახ, ორივე დღის თოვლფეხსაცმელები და ჯოხები სრულად შედის ფასში.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 6. KELITSADI LAKE EXPEDITION (3 Days / 2 Nights - Kazbegi / Truso Valley)
   * ------------------------------------------------------------------ */
  "trek-to-kelitsadi-lake": {
    specs: {
      distance: { en: "28 km total", ka: "28 კმ სულ" },
      maxAltitude: { en: "3,430 m (Khorisari Pass)", ka: "3,430 მ (ხორისარის უღელტეხილი)" },
      elevationGain: { en: "+2,070 m", ka: "+2,070 მ" },
      bestWindow: { en: "Jul - Sep", ka: "ივლისი - სექტემბერი" },
      stayStyle: { en: "2 Nights Wild Camping", ka: "2 ღამე კემპინგი პლატოზე" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Experienced, self-sufficient alpine trekkers comfortable carrying a full multi-day backpack over 3,400 m volcanic passes.",
        ka: "გამოცდილი მოლაშქრეებისთვის, რომლებსაც შეუძლიათ სრული სალაშქრო ზურგჩანთით 3,400 მ+ ვულკანური უღელტეხილების გავლა.",
      },
      cardChip: { en: "28 km · 3,430 m", ka: "28 კმ · 3,430 მ" },
    },
    title: {
      en: "Kelitsadi Lake Expedition - 3-Day Volcanic Keli Plateau Trek",
      ka: "ყელიწადის ტბის ექსპედიცია - 3-დღიანი ლაშქრობა ყელის ვულკანურ პლატოზე",
    },
    excerpt: {
      en: "Cross the dramatic 3,430 m Khorisari Pass from Truso Valley onto Georgia's remote volcanic Keli Plateau to camp beside turquoise Kelitsadi Lake (3,081 m).",
      ka: "3-დღიანი მაღალმთიანი ლაშქრობა თრუსოს ხეობიდან ხორისარის უღელტეხილით (3,430 მ) ვულკანურ ყელის პლატოზე, 3,081 მ სიმაღლეზე მდებარე ყელიწადის ტბამდე.",
    },
    duration: { en: "3 Days / 2 Nights", ka: "3 დღე / 2 ღამე" },
    difficultyLabel: { en: "Hard - High Altitude", ka: "რთული - მაღალმთიანი" },
    overview: {
      en: "Hidden above 3,000 meters on the volcanic Keli Plateau, Kelitsadi Lake feels like another planet. Far from paved roads, villages, and guesthouses, this demanding 3-day alpine expedition ascends from the mineral-rich Truso Valley over steep volcanic scree and across the dramatic 3,430-meter Khorisari Pass.\n\nThe reward is one of the highest and most surreal glacial-volcanic lakes in the Caucasus: turquoise Kelitsadi Lake (3,081 m), encircled by red-and-black lava cones and snowfields. Because terrain on the Keli Plateau is too steep and rocky for pack animals, this is a true self-supported backpacking trek (no horses) led by a GMGA-certified mountain guide.",
      ka: "ყელის ვულკანურ პლატოზე, ზღვის დონიდან 3,081 მეტრზე მდებარე ყელიწადის ტბა საქართველოს ერთ-ერთი ყველაზე ველური და შთამბეჭდავი მაღალმთიანი მარშრუტია. ტური თრუსოს ხეობიდან იწყება და 3,430 მ სიმაღლის ხორისარის ვულკანურ უღელტეხილს კვეთს.\n\nწითელი და შავი ლავური კონუსებით გარშემორტყმული ფირუზისფერი ტბა სრულიად სხვა პლანეტის შეგრძნებას ტოვებს. რთული კლდოვანი რელიეფის გამო ყელიწადის მარშრუტზე ცხენები არ დადიან - ეს არის ნამდვილი ავტონომიური სალაშქრო ექსპედიცია GMGA სერტიფიცირებულ გიდთან ერთად.",
    },
    highlights: {
      en: [
        "Camp beside remote volcanic Kelitsadi Lake at 3,081 m under pristine high-altitude stars",
        "Cross dramatic Khorisari Pass (3,430 m) across surreal red-and-black volcanic scree",
        "Start through Kazbegi's mineral travertines and medieval towers of Truso Valley",
        "True off-grid wilderness experience - zero guesthouses, zero crowds",
        "Guided by a GMGA-certified mountain guide experienced in high-altitude navigation",
      ],
      ka: [
        "კემპინგი 3,081 მ სიმაღლეზე მდებარე ფირუზისფერ ყელიწადის ტბასთან",
        "3,430 მ ხორისარის ვულკანური უღელტეხილის გადაკვეთა",
        "სტარტი თრუსოს ხეობის მინერალური ტრავერტინებიდან და კოშკებიდან",
        "სრული ველური ბუნება - ხალხმრავლობის და ინფრასტრუქტურის გარეშე",
        "GMGA სერტიფიცირებული სამთო გიდის ნავიგაცია და უსაფრთხოება",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Tbilisi -> Truso Valley -> Esikomi Alpine Camp (~9 km, +1,050 m)",
          body: "Early departure from Tbilisi along the Georgian Military Highway to Kvemo Okrokana in Truso Valley (~2,050 m). Shoulder your packs and climb steeply up the Esikomi gorge above the valley floor to establish our first alpine camp (~2,850 m) beside clear mountain streams.",
        },
        {
          label: "Day 2",
          title: "Esikomi -> Khorisari Pass (3,430 m) -> Kelitsadi Lake (3,081 m) (~9 km, +750 m / -520 m)",
          body: "Ascend volcanic scree slopes to the high saddle of Khorisari Pass (3,430 m), where the lunar panorama of the Keli Plateau unfolds below. Traverse the volcanic basin to reach turquoise Kelitsadi Lake (3,081 m) and set up our high-altitude wild camp on the shoreline.",
        },
        {
          label: "Day 3",
          title: "Kelitsadi Lake -> Khorisari / Esi Descent -> Truso Valley -> Tbilisi (~10 km, -1,100 m)",
          body: "Sunrise reflections over Kelitsadi Lake followed by a hearty camp breakfast. Climb back out of the lake basin and descend carefully back into the Truso Valley, where our 4x4 vehicle awaits for the evening drive back to Tbilisi.",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "თბილისი -> თრუსოს ხეობა -> ესიკომის ბანაკი (~9 კმ, +1,050 მ)",
          body: "დილით ადრე გასვლა თბილისიდან თრუსოს ხეობაში (ქვემო ოქროყანა, ~2,050 მ). აღმართი ესიკომის ხეობაში და პირველი ალპური ბანაკის გაშლა (~2,850 მ) მთის წყაროსთან.",
        },
        {
          label: "დღე 2",
          title: "ესიკომი -> ხორისარის უღელტეხილი (3,430 მ) -> ყელიწადის ტბა (3,081 მ) (~9 კმ)",
          body: "ასვლა ვულკანურ ნაშალზე 3,430 მ ხორისარის უღელტეხილზე, საიდანაც ყელის პლატოს შთამბეჭდავი პანორამა იშლება. გადასვლა და კემპინგი ყელიწადის ტბის (3,081 მ) სანაპიროზე.",
        },
        {
          label: "დღე 3",
          title: "ყელიწადის ტბა -> თრუსოს ხეობა -> თბილისი (~10 კმ)",
          body: "დილის პანორამა და საუზმე ტბაზე, უღელტეხილზე გადმოსვლა და დაშვება თრუსოს ხეობაში, სადაც 4x4 ტრანსპორტი დაგვხვდება თბილისში დასაბრუნებლად.",
        },
      ],
    },
    includes: {
      en: [
        "Round-trip 4x4 transfer from Tbilisi to Truso Valley",
        "GMGA-certified high-altitude mountain guide",
        "Expedition tents, sleeping pads, and group cooking gear",
        "All trail meals (9 meals across 3 days: breakfast, trail lunch, hot camp dinner)",
        "Group first-aid kit and navigation / satellite safety support",
      ],
      ka: [
        "ორივე გზის 4x4 ტრანსფერი თბილისიდან თრუსოს ხეობამდე",
        "GMGA სერტიფიცირებული სამთო გიდი",
        "სალაშქრო კარვები, პარალონები და სამზარეულო აღჭურვილობა",
        "სრული კვება ბილიკზე (9 კვება 3 დღის განმავლობაში)",
        "ჯგუფური აფთიაქი და უსაფრთხოების ნავიგაცია",
      ],
    },
    excludes: {
      en: [
        "Horse transport (not possible on this volcanic terrain - participants carry their own backpacks)",
        "Personal sleeping bag rated to -5°C (available to rent in the calculator)",
        "Personal high-altitude travel insurance (mandatory up to 3,500 m+)",
      ],
      ka: [
        "ცხენით ბარგის გადატანა (რელიეფის გამო ყელიწადზე ცხენი არ დადის - ბარგს მონაწილე თავად ატარებს)",
        "პირადი საძილე ტომარა (-5°C კომფორტი; ქირაობა შესაძლებელია კალკულატორში)",
        "სამოგზაურო დაზღვევა (3,500 მ+ სიმაღლის დაფარვით)",
      ],
    },
    gear: {
      en: [
        "60-70L expedition backpack (comfortable with 14-16 kg load)",
        "Broken-in waterproof trekking boots with solid ankle support + trekking poles",
        "Warm sleeping bag (-5°C comfort rating - temperatures freeze at 3,081 m even in August)",
        "Down jacket, waterproof shell, warm hat, gloves, and headlamp",
        "Water capacity of 3-4 liters (volcanic plateau has scarce water between camps)",
        "Original passport (required for routine Truso Valley border-zone checkpoint)",
      ],
      ka: [
        "60-70ლ სალაშქრო ზურგჩანთა (14-16 კგ ტვირთისთვის)",
        "წყალგაუმტარი მყარი სალაშქრო ფეხსაცმელი და ჯოხები",
        "თბილი საძილე ტომარა (-5°C კომფორტით - 3,081 მ-ზე ზაფხულშიც ყინავს)",
        "თბილი ქურთუკი, საწვიმარი, ქუდი, ხელთათმანი და ფანარი",
        "3-4 ლიტრი წყლის ტევადობა (ვულკანურ პლატოზე წყალი იშვიათია)",
        "პასპორტი / პირადობა (თრუსოს ხეობის სასაზღვრო კონტროლისთვის)",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do I need a special border permit for Kelitsadi Lake?",
          a: "No special advance permit is required, but you MUST carry your original passport for the Georgian border police checkpoint in Truso Valley and stay strictly with your guide away from the administrative separation line.",
        },
        {
          q: "Can we hire horses to carry our backpacks?",
          a: "No - the steep, loose volcanic scree of Khorisari Pass is unsafe for pack horses. Every participant carries their own backpack (typically 12-16 kg including shared camp gear).",
        },
        {
          q: "Is water available along the volcanic plateau?",
          a: "Water is scarce between camps on the porous volcanic rock. Your guide briefs you on exact refill points - carry bottles or a hydration bladder holding at least 3-4 liters.",
        },
        {
          q: "How cold does it get at Kelitsadi Lake in summer?",
          a: "At 3,081 m, overnight temperatures frequently drop to 0°C to -3°C even in July and August. Bring a warm down jacket and a -5°C sleeping bag (or rent one in our calculator).",
        },
      ],
      ka: [
        {
          q: "საჭიროა თუ არა სპეციალური საშვი ყელიწადის ტბაზე?",
          a: "წინასწარი სპეციალური საშვი არ სჭირდება, თუმცა აუცილებელია თან გქონდეთ პირადობის მოწმობა/პასპორტი თრუსოს ხეობის სასაზღვრო პუნქტისთვის.",
        },
        {
          q: "შეიძლება ბარგის ცხენით გადატანა?",
          a: "არა - ხორისარის უღელტეხილის ციცაბო ვულკანურ რელიეფზე ცხენი ვერ ადის, ამიტომ ბარგს მონაწილეები თავად ატარებენ.",
        },
        {
          q: "არის თუ არა სასმელი წყალი პლატოზე?",
          a: "ვულკანურ ქანებში წყალი იშვიათია ბანაკებს შორის მონაკვეთზე, ამიტომ აუცილებელია მინიმუმ 3-4 ლიტრი წყლის ტევადობა.",
        },
        {
          q: "რამდენად ცივა ტბაზე ზაფხულში?",
          a: "3,081 მ სიმაღლეზე ღამით ტემპერატურა ივლის-აგვისტოშიც 0°-დან -3°C-მდე ეცემა - საჭიროა თბილი ქურთუკი და -5°C საძილე ტომარა.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 7. MESTIA TO USHGULI (4 Days / 3 Nights - Svaneti)
   * ------------------------------------------------------------------ */
  "mestia-to-ushguli-4-day-classical-trek": {
    specs: {
      distance: { en: "58 km total", ka: "58 კმ სულ" },
      maxAltitude: { en: "2,720 m (Chkhunderi Pass)", ka: "2,720 მ (ჩხუტნიერის უღელტეხილი)" },
      elevationGain: { en: "+3,200 m", ka: "+3,200 მ" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "3 Nights Svan Guesthouses", ka: "3 ღამე სვანურ გესთჰაუსებში" },
      fitnessLevel: 3,
      whoIsItFor: {
        en: "Active hikers seeking Georgia's #1 village-to-village trek with warm beds, home-cooked Svan food, and glacier passes - no tent needed.",
        ka: "აქტიური მოლაშქრეებისთვის, ვისაც სურს საქართველოს N1 სოფლიდან სოფელში ლაშქრობა კარვების გარეშე, სვანური მასპინძლობით.",
      },
      cardChip: { en: "58 km · 2,720 m", ka: "58 კმ · 2,720 მ" },
    },
    title: {
      en: "Mestia to Ushguli - Classic 4-Day Svaneti Trek",
      ka: "მესტია - უშგული: კლასიკური 4-დღიანი ტრეკინგი სვანეთში",
    },
    excerpt: {
      en: "Georgia's legendary 58 km village-to-village alpine trail: hike past medieval Svan watchtowers, cross Chkhunderi Pass (2,720 m) facing Adishi Glacier, and finish in UNESCO Ushguli beneath Mt. Shkhara.",
      ka: "საქართველოს ყველაზე ცნობილი 58 კმ-იანი მარშრუტი: შუასაუკუნეების კოშკები, ადიშის მყინვარი, ჩხუტნიერის უღელტეხილი (2,720 მ) და იუნესკოს უშგული შხარას ძირში.",
    },
    duration: { en: "4 Days / 3 Nights", ka: "4 დღე / 3 ღამე" },
    difficultyLabel: { en: "Moderate - Challenging", ka: "საშუალო - მომთხოვნი" },
    overview: {
      en: "Regularly ranked among Europe's greatest multi-day hikes, the classic 4-day Mestia to Ushguli trail links ancient stone-towered Svan villages across high wildflower ridges and glacier-fed valleys - all without carrying a tent or heavy cooking gear.\n\nEach day brings 11 to 19 km of exhilarating mountain walking, peaking at the 2,720-meter Chkhunderi Pass right across from the cascading icefall of Adishi Glacier. Every evening ends in a warm family-run Svan guesthouse with fresh kubdari, khachapuri, and mountain hospitality, culminating in UNESCO-listed Ushguli beneath Georgia's highest peak, Mount Shkhara (5,193 m).",
      ka: "მესტია-უშგულის 4-დღიანი მარშრუტი ევროპის ერთ-ერთ საუკეთესო მრავალდღიან ტრეკინგად ითვლება. 58 კმ-იანი ბილიკი უძველეს კოშკოვან სოფლებს აკავშირებს ალპური ქედებითა და მყინვარული ხეობებით - კარვების ტარების გარეშე.\n\nყოველ საღამოს თბილ სვანურ საოჯახო სასტუმროში გელოდებათ კუბდარი და ნამდვილი მთის მასპინძლობა. კულმინაციაა 2,720 მ ჩხუტნიერის უღელტეხილი ადიშის მყინვარის ხედით და იუნესკოს ძეგლი უშგული საქართველოს უმაღლესი მწვერვალის, შხარას (5,193 მ) ძირში.",
    },
    highlights: {
      en: [
        "Walk 58 km village-to-village across Upper Svaneti's medieval watchtower valleys",
        "Cross dramatic Chkhunderi Pass (2,720 m) overlooking the roaring Adishi Glacier",
        "Ford the glacial Adishchala River with optional local horse assistance",
        "Stay 3 nights in authentic family-run Svan guesthouses (no camping gear needed)",
        "Arrive on foot in UNESCO-listed Ushguli (2,100 m) beneath Mount Shkhara (5,193 m)",
        "Includes 4x4 return transfer from Ushguli back to Mestia",
      ],
      ka: [
        "58 კმ სოფლიდან სოფელში ლაშქრობა ზემო სვანეთის კოშკოვან ხეობებში",
        "ჩხუტნიერის უღელტეხილის (2,720 მ) გადაკვეთა ადიშის მყინვარის პანორამით",
        "ადიშჭალის მყინვარული მდინარის გადაკვეთა (სურვილისამებრ ცხენებით)",
        "3 ღამე ავთენტურ სვანურ საოჯახო სასტუმროებში (კარვის გარეშე)",
        "ფეხით შესვლა იუნესკოს უშგულში (2,100 მ) შხარას (5,193 მ) ძირში",
        "ფასში შედის 4x4 უკან დაბრუნება უშგულიდან მესტიაში",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1 · 16 km · +760 m / -520 m",
          title: "Mestia (1,400 m) to Zhabeshi (1,680 m)",
          body: "Climb out of Mestia onto scenic hillside ridges facing Mount Tetnuldi and Mount Ushba, then descend through the picturesque Mulakhi community of stone towers to your welcoming guesthouse in Zhabeshi.",
        },
        {
          label: "Day 2 · 11 km · +910 m / -530 m",
          title: "Zhabeshi to Adishi (2,040 m)",
          body: "A steady morning ascent past the slopes of Tetnuldi rewards you with broad views over the Caucasus crest before dropping through rhododendron and birch forest into secluded, time-capsule Adishi village.",
        },
        {
          label: "Day 3 · 19 km · +860 m / -1,070 m",
          title: "Adishi to Iprali via Chkhunderi Pass (2,720 m)",
          body: "The signature stage of the trek! Walk up the Adishchala valley, cross the glacial river (local horses available on site), and climb steadily to Chkhunderi Pass (2,720 m) for unforgettable front-row views of Adishi Glacier before descending past Khalde ruins to Iprali.",
        },
        {
          label: "Day 4 · 12 km · +680 m / -440 m",
          title: "Iprali to UNESCO Ushguli (2,100 m) & 4x4 Return to Mestia",
          body: "Take the scenic high trail via Davberi and Murkmeli into iconic Ushguli, framed by snow-draped Mount Shkhara. Explore Lamaria Church and medieval towers before our private 4x4 returns you to Mestia.",
        },
      ],
      ka: [
        {
          label: "დღე 1 · 16 კმ · +760 მ / -520 მ",
          title: "მესტია (1,400 მ) - ჟაბეში (1,680 მ)",
          body: "ასვლა მესტიიდან თეთნულდისა და უშბის ხედიან ქედზე, შემდეგ დაშვება მულახის კოშკოვან თემსა და სოფელ ჟაბეშის საოჯახო სასტუმროში.",
        },
        {
          label: "დღე 2 · 11 კმ · +910 მ / -530 მ",
          title: "ჟაბეში - ადიში (2,040 მ)",
          body: "აღმართი თეთნულდის ფერდობების გავლით კავკასიონის პანორამული ხედებით და დაშვება ტყიანი ბილიკით განმარტოებულ, უძველეს სოფელ ადიშში.",
        },
        {
          label: "დღე 3 · 19 კმ · +860 მ / -1,070 მ",
          title: "ადიში - იფრალი (ჩხუტნიერის უღელტეხილი 2,720 მ)",
          body: "ტურის ყველაზე შთამბეჭდავი დღე! ადიშჭალის მდინარის გადაკვეთა და ასვლა 2,720 მ ჩხუტნიერის უღელტეხილზე ადიშის მყინვარის პირდაპირი ხედით, შემდეგ დაშვება ხალდეს გავლით იფრალში.",
        },
        {
          label: "დღე 4 · 12 კმ · +680 მ / -440 მ",
          title: "იფრალი - უშგული (2,100 მ) და 4x4 დაბრუნება მესტიაში",
          body: "მაღალი პანორამული ბილიკით დავბერისა და მურყმელის გავლით შესვლა იუნესკოს უშგულში, შხარას ძირში. ლამარიას მონახულება და 4x4 ტრანსფერი უკან მესტიაში.",
        },
      ],
    },
    includes: {
      en: [
        "GMGA-certified local mountain guide (or Self-Guided logistics option in calculator)",
        "3 nights in traditional Svan family guesthouses (Zhabeshi, Adishi, Iprali)",
        "Full-board meals: hearty breakfasts, dinners, and daily packed trail lunches",
        "Private 4x4 return transfer from Ushguli to Mestia",
        "Optional Kutaisi/Tbilisi transfers and luggage horse support (in calculator)",
      ],
      ka: [
        "GMGA სერტიფიცირებული სამთო გიდი (ან „გიდის გარეშე“ ოფცია კალკულატორში)",
        "3 ღამე სვანურ საოჯახო სასტუმროებში (ჟაბეში, ადიში, იფრალი)",
        "სრული კვება: საუზმე, ვახშამი და ყოველდღიური ლანჩ-ბოქსები",
        "4x4 უკან დაბრუნება უშგულიდან მესტიაში",
        "სურვილისამებრ ქუთაისი/თბილისის ტრანსფერი და ბარგის ცხენი (კალკულატორში)",
      ],
    },
    excludes: {
      en: [
        "Transfers to/from Mestia (selectable in the calculator above)",
        "Adishi river horse crossing fee (~20-25 GEL paid locally if water is high)",
        "Personal trekking gear, snacks/drinks, and travel insurance",
      ],
      ka: [
        "მესტიამდე ტრანსფერი (არჩევა შესაძლებელია კალკულატორში)",
        "ადიშის მდინარეზე ადგილობრივი ცხენით გადაყვანა (~20-25 ₾ მაღალი წყლისას)",
        "პირადი სალაშქრო აღჭურვილობა და სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "30-40L daypack (no tent/sleeping bag needed - guesthouses provide full bedding)",
        "Broken-in waterproof hiking boots + trekking poles",
        "Waterproof rain jacket, warm fleece for cool evenings, sun hat & sunscreen",
        "Light river-crossing sandals or spare socks for Day 3",
      ],
      ka: [
        "30-40ლ ზურგჩანთა (კარავი და საძილე ტომარა არ არის საჭირო)",
        "წყალგაუმტარი სალაშქრო ფეხსაცმელი და ჯოხები",
        "საწვიმარი ქურთუკი, თბილი ფლისი საღამოებისთვის, მზის სათვალე და კრემი",
        "მსუბუქი სანდლები მდინარის გადასაკვეთად (დღე 3)",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do I need to carry a tent or heavy pack?",
          a: "No! You sleep in cozy family guesthouses with proper beds, showers, and home-cooked meals every night, so a light 30-40L daypack is all you need. You can also add luggage horse support in the calculator.",
        },
        {
          q: "How do we cross the Adishchala glacial river on Day 3?",
          a: "In June-August when glacial melt is fast, local Svan horsemen wait at the ford to take hikers across safely on horseback for ~20-25 GEL. Your guide coordinates everything.",
        },
        {
          q: "Can vegetarians or vegans eat well in Svaneti guesthouses?",
          a: "Yes! Georgian mountain cuisine has wonderful vegetarian staples (bean lobiani, cheese khachapuri, roasted vegetables, walnut salads, honey, matsoni). Just mention dietary needs when booking.",
        },
        {
          q: "How do we get from Tbilisi or Kutaisi to Mestia?",
          a: "Select 'With Transfer from Kutaisi' or 'With Transfer from Tbilisi' right in the calculator above for seamless door-to-door private transport.",
        },
      ],
      ka: [
        {
          q: "მჭირდება თუ არა კარვისა და მძიმე ჩანთის ტარება?",
          a: "არა - ყოველ ღამეს საოჯახო სასტუმროში რჩებით, ამიტომ მსუბუქი 30-40ლ ზურგჩანთა სრულიად საკმარისია. სურვილისამებრ კალკულატორში ბარგის ცხენის დამატებაც შეგიძლიათ.",
        },
        {
          q: "როგორ ვკვეთთ ადიშჭალის მდინარეს მესამე დღეს?",
          a: "ზაფხულში მაღალი წყლის დროს ადგილობრივი მაცხოვრებლები ცხენებით უსაფრთხოდ გადაჰყავთ მოლაშქრეები (~20-25 ₾). გიდი ყველაფერს ადგილზე აორგანიზებს.",
        },
        {
          q: "არის თუ არა ვეგეტარიანული კვება სვანურ სასტუმროებში?",
          a: "დიახ - ლობიანი, ხაჭაპური, ბოსტნეულის კერძები, ნიგვზიანი სალათები და მთის თაფლი ყოველთვის ხელმისაწვდომია.",
        },
        {
          q: "როგორ ჩამოვიდეთ თბილისიდან ან ქუთაისიდან მესტიაში?",
          a: "კალკულატორში შეგიძლიათ პირდაპირ აირჩიოთ ტრანსფერი ქუთაისიდან ან თბილისიდან.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 8. 5-DAY SVANETI CULTURAL & HIKING (5 Days / 4 Nights)
   * ------------------------------------------------------------------ */
  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": {
    specs: {
      distance: { en: "32 km (gentle day hikes)", ka: "32 კმ (მსუბუქი დღის ლაშქრობები)" },
      maxAltitude: { en: "2,400 m", ka: "2,400 მ" },
      elevationGain: { en: "+1,200 m cumulative", ka: "+1,200 მ ჯამში" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "4 Nights Svan Guesthouses", ka: "4 ღამე სვანურ გესთჰაუსებში" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Cultural explorers, families, and casual walkers who want Svaneti's best glaciers, waterfalls, and UNESCO towers with full 4x4 support.",
        ka: "კულტურისა და ბუნების მოყვარულთათვის, ოჯახებისთვის და მათთვის, ვისაც სვანეთის მთავარი მყინვარებისა და უშგულის ნახვა 4x4 კომფორტით სურს.",
      },
      cardChip: { en: "32 km · 4x4 + Hikes", ka: "32 კმ · 4x4 + ლაშქრობა" },
    },
    title: {
      en: "5-Day Svaneti Cultural & Day-Hikes Journey",
      ka: "5-დღიანი სვანეთის კულტურული და სალაშქრო ტური",
    },
    excerpt: {
      en: "Experience Upper Svaneti's glaciers, Shdugra Waterfall, UNESCO Ushguli, and medieval watchtowers with scenic day hikes and private in-region 4x4 transport.",
      ka: "5-დღიანი პროგრამა ზემო სვანეთში: შდუგრას ჩანჩქერი, ჭალაადის მყინვარი, იუნესკოს უშგული, შხარას მყინვარი და მუზეუმები 4x4 ტრანსპორტით.",
    },
    duration: { en: "5 Days / 4 Nights", ka: "5 დღე / 4 ღამე" },
    difficultyLabel: { en: "Easy - Moderate", ka: "მარტივი - საშუალო" },
    overview: {
      en: "Want the magic of Upper Svaneti without heavy multi-day backpacking? This thoughtfully paced 5-day journey pairs scenic, beginner-friendly day hikes (Shdugra Waterfall, Chalaadi Glacier, and Shkhara Glacier valley) with private 4x4 mountain transport and deep cultural immersion.\n\nExplore medieval Svan defensive towers, the Svaneti Museum of History & Ethnography, the fortified Margiani family house, and the living UNESCO open-air museum of Ushguli - returning each evening to warm family guesthouses and homemade Svan feasts.",
      ka: "თუ გსურთ ზემო სვანეთის მთავარი ბუნებრივი და კულტურული საგანძურის ნახვა მძიმე ზურგჩანთის გარეშე, ეს 5-დღიანი პროგრამა იდეალურია. ტური აერთიანებს მსუბუქ დღის ლაშქრობებს (შდუგრას ჩანჩქერი, ჭალაადის და შხარას მყინვარები) და კომფორტულ 4x4 გადაადგილებას.\n\nმოინახულებთ მარგიანების კოშკ-მუზეუმს, სვანეთის ისტორიულ მუზეუმს, ლატალის ფრესკებიან ეკლესიებს და იუნესკოს უშგულს - საღამოობით კი ოჯახურ სვანურ სუფრასთან დაისვენებთ.",
    },
    highlights: {
      en: [
        "Hike to dramatic Shdugra Waterfall in the Becho Valley beneath twin-peaked Mount Ushba",
        "Walk right up to Chalaadi Glacier and the foot of Mount Shkhara Glacier",
        "Explore UNESCO-listed Ushguli (2,100 m) and 10th-century Lamaria Church by 4x4",
        "Visit Svaneti History Museum, Margiani Tower House, and Latali's medieval frescoed churches",
        "All in-region 4x4 transport, family guesthouses, and breakfasts/dinners included",
      ],
      ka: [
        "ლაშქრობა შდუგრას ჩანჩქერზე ბეჩოს ხეობაში უშბის ფონზე",
        "ჭალაადისა და შხარას მყინვარების მონახულება",
        "4x4 ექსკურსია იუნესკოს უშგულში (2,100 მ) და ლამარიას ეკლესიაში",
        "სვანეთის მუზეუმი, მარგიანების სახლ-მუზეუმი და ლატალის ძველი ეკლესიები",
        "სრული შიდა 4x4 ტრანსპორტი, საოჯახო სასტუმროები და ორჯერადი კვება",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Arrival in Mestia & Medieval Heritage",
          body: "Arrive in Mestia (or transfer from Kutaisi/Tbilisi). Settle into your family guesthouse, visit the Svaneti Museum of History & Ethnography and the historic Margiani Tower House, and enjoy a welcome Svan dinner.",
        },
        {
          label: "Day 2 · 8 km",
          title: "Becho Valley & Shdugra Waterfall Hike",
          body: "Drive to Mazeri village in Becho Valley for a lush forest-and-river hike to thundering Shdugra Waterfall directly beneath Mount Ushba's glaciers. Optional horseback ride available in the calculator.",
        },
        {
          label: "Day 3 · 6 km",
          title: "Chalaadi Glacier & Hatsvali Ridge Panorama",
          body: "Easy morning glacier walk along the Mestiachala River to Chalaadi Glacier, followed by an afternoon ride up the Hatsvali cable car (optional) for sweeping views over the Ushba and Tetnuldi massifs.",
        },
        {
          label: "Day 4 · 14 km (optional easy walk)",
          title: "4x4 to UNESCO Ushguli & Shkhara Glacier Valley",
          body: "Scenic 4x4 mountain drive along the Enguri gorge to Ushguli (2,100 m). Wander medieval tower clusters, visit 10th-century Lamaria Church, and hike the gentle valley trail toward Shkhara Glacier.",
        },
        {
          label: "Day 5",
          title: "Latali Medieval Churches & Departure",
          body: "Morning visit to the 10th-century frescoed churches of Latali (Matskhvarishi & Ienashi) before departure from Mestia (or private transfer back to Kutaisi/Tbilisi).",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "მესტია და შუასაუკუნეების მემკვიდრეობა",
          body: "ჩასვლა მესტიაში, დაბინავება საოჯახო სასტუმროში, სვანეთის მუზეუმისა და მარგიანების სახლ-მუზეუმის მონახულება და სვანური ვახშამი.",
        },
        {
          label: "დღე 2 · 8 კმ",
          title: "ბეჩოს ხეობა და შდუგრას ჩანჩქერი",
          body: "გამგზავრება მაზერში და ულამაზესი საფეხმავლო ბილიკი შდუგრას ჩანჩქერამდე უშბის ფონზე. სურვილისამებრ ცხენით გასეირნება.",
        },
        {
          label: "დღე 3 · 6 კმ",
          title: "ჭალაადის მყინვარი და ჰაწვალის პანორამა",
          body: "დილით მარტივი ლაშქრობა ჭალაადის მყინვარზე, შუადღის შემდეგ კი ასვლა ჰაწვალის საბაგიროთი უშბისა და თეთნულდის ხედებისთვის.",
        },
        {
          label: "დღე 4",
          title: "4x4 უშგულში და შხარას მყინვარის ხეობა",
          body: "4x4 მგზავრობა ენგურის ხეობით იუნესკოს უშგულამდე (2,100 მ), ლამარიას ეკლესიის მონახულება და მსუბუქი გასეირნება შხარას მყინვარისკენ.",
        },
        {
          label: "დღე 5",
          title: "ლატალის ეკლესიები და გამგზავრება",
          body: "ლატალის X საუკუნის ფრესკებიანი ეკლესიების (მაცხვარიში, იენაში) მონახულება და გამგზავრება მესტიიდან.",
        },
      ],
    },
    includes: {
      en: [
        "English-speaking local Svan GMGA guide (or Self-Guided option)",
        "All in-region 4x4 mountain transport across 5 days",
        "4 nights in welcoming Svan family guesthouses",
        "Daily breakfasts and 4 home-cooked dinners",
        "Entrance fees for Margiani House and Svaneti Museum",
      ],
      ka: [
        "ადგილობრივი GMGA სერტიფიცირებული სვანი გიდი",
        "ყველა შიდა 4x4 ტრანსპორტირება 5 დღის განმავლობაში",
        "4 ღამე სვანურ საოჯახო სასტუმროებში",
        "ყოველდღიური საუზმე და 4 ოჯახური ვახშამი",
        "მარგიანების სახლისა და მესტიის მუზეუმის ბილეთები",
      ],
    },
    excludes: {
      en: [
        "Intercity transfer to/from Svaneti (easily added in the calculator above)",
        "Daily lunches, Hatsvali cable car ticket, and personal expenses",
        "Travel insurance",
      ],
      ka: [
        "სვანეთამდე და უკან ტრანსფერი (შეგიძლიათ აირჩიოთ კალკულატორში)",
        "სადილები, ჰაწვალის საბაგიროს ბილეთი და პირადი ხარჯები",
        "სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Comfortable hiking shoes and small 20-25L daypack",
        "Light rain jacket and warm layer for evening breezes in Ushguli",
        "Sunscreen, sunglasses, and refillable water bottle",
      ],
      ka: [
        "კომფორტული სალაშქრო ფეხსაცმელი და 20-25ლ დღის ზურგჩანთა",
        "მსუბუქი საწვიმარი და თბილი ჟაკეტი საღამოებისთვის",
        "მზის სათვალე, კრემი და წყლის ბოთლი",
      ],
    },
    faqs: {
      en: [
        {
          q: "How physically demanding are the day hikes?",
          a: "Every hike is easy to moderate (2-4 hours) and completely flexible - our 4x4 vehicle stays with the group so anyone can shorten a walk at any time.",
        },
        {
          q: "Is this tour good for families with children or older travelers?",
          a: "Yes! It is our most popular Svaneti option for families and mixed-fitness groups who want iconic scenery without steep multi-day passes.",
        },
        {
          q: "Can you arrange pickup from Kutaisi or Tbilisi?",
          a: "Yes - simply select Kutaisi or Tbilisi in the calculator above and the round-trip transfer is included automatically.",
        },
      ],
      ka: [
        {
          q: "რამდენად რთულია დღის ლაშქრობები?",
          a: "ყველა ბილიკი მარტივი ან საშუალოა (2-4 სთ) და სრულად მოქნილი - 4x4 მანქანა მუდმივად ჯგუფთანაა.",
        },
        {
          q: "შესაფერისია თუ არა ბავშვიანი ოჯახებისთვის?",
          a: "დიახ, ეს სვანეთის ყველაზე კომფორტული და ოჯახისთვის იდეალური პროგრამაა.",
        },
        {
          q: "შესაძლებელია ტრანსფერი ქუთაისიდან ან თბილისიდან?",
          a: "დიახ, კალკულატორში აირჩიეთ ქუთაისი ან თბილისი და ტრანსფერი ავტომატურად დაემატება.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 9. TOBAVARCHKHILI LAKE (5 Days / 4 Nights - Egrisi Range)
   * ------------------------------------------------------------------ */
  "trek-to-tobavarchkhili-lake": {
    specs: {
      distance: { en: "48 km + mountain truck", ka: "48 კმ + სამთო ტრანსპორტი" },
      maxAltitude: { en: "2,907 m (Tsashkibula Pass)", ka: "2,907 მ (წაშკიბულის უღელტეხილი)" },
      elevationGain: { en: "+3,400 m", ka: "+3,400 მ" },
      bestWindow: { en: "Late Jul - Mid Sep", ka: "ივლისის ბოლო - სექტემბრის შუა" },
      stayStyle: { en: "3 Nights Camping + 1 Guesthouse", ka: "3 ღამე კემპინგი + 1 სასტუმრო" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Seasoned mountain trekkers craving Georgia's wildest alpine traverse across six glacial lakes, high passes, and shepherd huts.",
        ka: "გამოცდილი მოლაშქრეებისთვის, ვისაც საქართველოს ყველაზე ველური ალპური ტრავერსი, ექვსი მყინვარული ტბა და უღელტეხილები იზიდავს.",
      },
      cardChip: { en: "48 km · 2,907 m", ka: "48 კმ · 2,907 მ" },
    },
    title: {
      en: "Tobavarchkhili Lakes - 5-Day Egrisi Alpine Traverse",
      ka: "ტობავარჩხილის ტბების ტრავერსი - 5-დღიანი ეგრისის ალპური ლაშქრობა",
    },
    excerpt: {
      en: "Traverse the remote Egrisi Range in Samegrelo and Svaneti: ride a 4x4 or Soviet Ural truck to Natipuru, cross 2,900 m alpine passes, and camp beside the legendary Silver Lakes.",
      ka: "5-დღიანი ალპური ტრავერსი ეგრისის ქედზე: 4x4 ან ურალით ასვლა ნათიფურუმდე, 2,900 მ უღელტეხილები და ვერცხლის ტბების (ტობავარჩხილი) დალაშქვრა.",
    },
    duration: { en: "5 Days / 4 Nights", ka: "5 დღე / 4 ღამე" },
    difficultyLabel: { en: "Hard - Alpine Expedition", ka: "რთული - ალპური ექსპედიცია" },
    overview: {
      en: "Known in Megrelian as the 'Silver Lake', Tobavarchkhili is the crown jewel of Georgia's wilderness trekking. Tucked deep inside the roadless Egrisi Range between Samegrelo and Svaneti, this 5-day point-to-point traverse rewards hardy trekkers with six shimmering glacial lakes, knife-edge ridges up to 2,907 m, and nights under unspoiled alpine skies.\n\nYour adventure starts with an exhilarating off-road climb from Mukhuri up to Natipuru shepherd camp (high-clearance 4x4 for 2-4 guests, or an iconic mountain Ural truck for groups of 5+), followed by four unforgettable days on foot across Okhoje and Didi Tobavarchkhili before finishing with a hot shower and celebratory Megrelian feast at a family guesthouse.",
      ka: "მეგრულად „ვერცხლის ტბად“ წოდებული ტობავარჩხილი საქართველოს ყველაზე შთამბეჭდავი ველური ტრეკინგის მარშრუტია. სამეგრელოსა და სვანეთს შორის გაჭიმულ ეგრისის ქედზე 5-დღიანი ტრავერსი 6 მაღალმთიან ტბასა და 2,907 მ უღელტეხილებს აერთიანებს.\n\nთავგადასავალი მუხურიდან ნათიფურუს ქოხამდე 4x4-ით (2-4 ადამ.) ან ლეგენდარული სამთო ურალით (5+ ადამ.) ასვლით იწყება, გრძელდება ოხოჯესა და დიდი ტობავარჩხილის ტბებზე კემპინგით და ბოლო დღეს საოჯახო სასტუმროში ცხელი შხაპითა და მეგრული სუფრით სრულდება.",
    },
    highlights: {
      en: [
        "Camp beside both Okhoje (Small Toba) and Didi Tobavarchkhili (2,650 m) glacial lakes",
        "Off-road mountain ascent from Mukhuri to Natipuru by high-clearance 4x4 (2-4 pax) or Ural truck (5+)",
        "Cross dramatic alpine passes up to 2,907 m overlooking the Egrisi Range and Greater Caucasus",
        "Meet traditional summer shepherds and taste fresh sulguni cheese in alpine pastures",
        "Final night in a cozy guesthouse with hot shower and celebratory local dinner",
      ],
      ka: [
        "კემპინგი პატარა ტობის (ოხოჯე) და დიდი ტობავარჩხილის (2,650 მ) ტბების სანაპიროზე",
        "მუხურიდან ნათიფურუმდე ასვლა 4x4 მანქანით (2-4 ადამ.) ან სამთო ურალით (5+ ადამ.)",
        "2,907 მ სიმაღლის ალპური უღელტეხილები ეგრისის ქედისა და კავკასიონის ხედებით",
        "შეხვედრა ადგილობრივ მწყემსებთან და ნამდვილი მთის ყველის დაგემოვნება",
        "ბოლო ღამე საოჯახო სასტუმროში ცხელი შხაპით და სადღესასწაულო ვახშმით",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1 · 4x4 / Ural + 4 km",
          title: "Kutaisi (or Tbilisi) -> Mukhuri -> Natipuru Shepherd Hut",
          body: "Drive to Mukhuri village in Samegrelo, then board our 4x4 or mountain Ural truck for a thrilling 30 km off-road climb through Colchic forest up to Natipuru alpine camp (1,950 m). Dinner and first night under the stars.",
        },
        {
          label: "Day 2 · 11 km · +950 m",
          title: "Natipuru -> Okhoje Pass (2,750 m) -> Okhoje (Small Toba) Lake",
          body: "Ascend alpine ridges past shepherd pastures to Okhoje Pass (2,750 m), descending to set up camp beside the mirror-like waters of Okhoje Lake (Small Tobavarchkhili, 2,520 m).",
        },
        {
          label: "Day 3 · 8 km · +650 m",
          title: "Okhoje Lake -> Tsashkibula Pass (2,907 m) -> Didi Tobavarchkhili Lake",
          body: "Cross the rocky Tsashkibula Pass (2,907 m) with sweeping views over the surrounding glacial bowls to reach majestic Didi Tobavarchkhili (2,650 m) - the legendary Silver Lake. Afternoon exploration and lakeside camp.",
        },
        {
          label: "Day 4 · 14 km · -1,400 m",
          title: "Tobavarchkhili -> Magana Gorge -> Skuri / Khaishi Guesthouse",
          body: "Descend out of the high alpine zone through dramatic limestone gorges and lush forests toward the valley floor. Transfer to a welcoming local guesthouse for a long-awaited hot shower and hearty dinner.",
        },
        {
          label: "Day 5",
          title: "Morning Breakfast & Return to Kutaisi (or Tbilisi)",
          body: "Relaxed breakfast at the guesthouse and scenic return transfer to Kutaisi (or Tbilisi if selected in the calculator).",
        },
      ],
      ka: [
        {
          label: "დღე 1 · 4x4 / ურალი",
          title: "ქუთაისი (ან თბილისი) -> მუხური -> ნათიფურუს ქოხი",
          body: "გამგზავრება სამეგრელოში, მუხურიდან 30 კმ-იანი ექსტრემალური ასვლა 4x4-ით ან სამთო ურალით ნათიფურუს ალპურ ბანაკამდე (1,950 მ). ვახშამი და პირველი ღამე კარვებში.",
        },
        {
          label: "დღე 2 · 11 კმ · +950 მ",
          title: "ნათიფურუ -> ოხოჯეს უღელტეხილი (2,750 მ) -> პატარა ტობა (ოხოჯე)",
          body: "ალპური ქედებით ასვლა 2,750 მ უღელტეხილზე და ბანაკის გაშლა პატარა ტობავარჩხილის (ოხოჯეს ტბა, 2,520 მ) ნაპირას.",
        },
        {
          label: "დღე 3 · 8 კმ · +650 მ",
          title: "ოხოჯე -> წაშკიბულის უღელტეხილი (2,907 მ) -> დიდი ტობავარჩხილი",
          body: "2,907 მ უღელტეხილის გადაკვეთა და ჩასვლა ლეგენდარულ დიდ ტობავარჩხილზე (2,650 მ). ტბის შემოგარენის დათვალიერება და კემპინგი.",
        },
        {
          label: "დღე 4 · 14 კმ",
          title: "ტობავარჩხილი -> მაგანას ხეობა -> საოჯახო სასტუმრო",
          body: "დაშვება ალპური ზონიდან ხეობასა და ტყეში, ტრანსფერი საოჯახო სასტუმროში, ცხელი შხაპი და სადღესასწაულო მეგრული ვახშამი.",
        },
        {
          label: "დღე 5",
          title: "საუზმე და დაბრუნება ქუთაისში (ან თბილისში)",
          body: "მშვიდი საუზმე სასტუმროში და დაბრუნება ქუთაისში (ან თბილისში).",
        },
      ],
    },
    includes: {
      en: [
        "GMGA-certified mountain guide(s) (1 guide per 6 trekkers)",
        "All transfers: Kutaisi pickup (or Tbilisi option), Mukhuri-Natipuru 4x4 or Ural truck, and return",
        "Expedition tents, sleeping pads, and camp kitchen gear for 3 camping nights",
        "1 night in a family guesthouse with hot shower & dinner on Day 4",
        "All trail meals during the mountain traverse",
      ],
      ka: [
        "GMGA სერტიფიცირებული სამთო გიდ(ებ)ი (1 გიდი 6 ადამიანზე)",
        "ყველა ტრანსფერი: ქუთაისიდან (ან თბილისიდან), მუხური-ნათიფურუ 4x4/ურალი და დაბრუნება",
        "სალაშქრო კარვები, პარალონები და ბანაკის სამზარეულო 3 ღამისთვის",
        "1 ღამე საოჯახო სასტუმროში ცხელი შხაპით და ვახშმით",
        "სრული კვება მთის ტრავერსის განმავლობაში",
      ],
    },
    excludes: {
      en: [
        "Personal sleeping bag (rentable directly in the calculator above)",
        "Personal luggage horse support (available as an option in the calculator)",
        "Lunches during transit on Day 1 and Day 5, plus travel insurance",
      ],
      ka: [
        "პირადი საძილე ტომარა (ქირაობა შესაძლებელია კალკულატორში)",
        "პირადი ბარგის ცხენით გადატანა (არჩევა შესაძლებელია კალკულატორში)",
        "პირველი და ბოლო დღის გზის სადილები, სამოგზაურო დაზღვევა",
      ],
    },
    gear: {
      en: [
        "Waterproof Gore-Tex hiking boots (broken-in) + gaiters & trekking poles",
        "55-65L trekking backpack with waterproof rain cover",
        "Reliable rain jacket and rain pants (Egrisi catches Black Sea weather)",
        "0°C to -5°C sleeping bag, warm down jacket, headlamp, and camp sandals",
      ],
      ka: [
        "წყალგაუმტარი სალაშქრო ფეხსაცმელი, გამაშები და ჯოხები",
        "55-65ლ ზურგჩანთა წყალგაუმტარი შალითით",
        "ხარისხიანი საწვიმარი ქურთუკი და შარვალი (ეგრისზე წვიმა ხშირია)",
        "0°C / -5°C საძილე ტომარა, თბილი ქურთუკი და ფანარი",
      ],
    },
    faqs: {
      en: [
        {
          q: "When is the trekking season for Tobavarchkhili?",
          a: "Strictly late July through mid-September. Before late July, heavy snow bridges and steep snowfields still block Tsashkibula Pass (2,907 m).",
        },
        {
          q: "Do we take a 4x4 or a Ural truck up to Natipuru?",
          a: "For 2-4 guests we use an agile high-clearance 4x4 jeep (keeping costs much lower); for groups of 5-15 guests we deploy the classic Soviet Ural mountain truck. Our calculator switches automatically!",
        },
        {
          q: "Can we hire horses for personal luggage?",
          a: "Yes! Uncheck 'Without horse support' in the calculator above to add horse support for your luggage.",
        },
        {
          q: "How unpredictable is the weather on Egrisi Range?",
          a: "Because the Egrisi mountains face the Black Sea, fog and afternoon showers are common. Quality waterproof boots, shell jacket, and a dry bag inside your pack are essential.",
        },
      ],
      ka: [
        {
          q: "როდის არის ტობავარჩხილის სეზონი?",
          a: "ივლისის ბოლოდან სექტემბრის შუა რიცხვებამდე - მანამდე 2,907 მ უღელტეხილი თოვლითაა დაფარული.",
        },
        {
          q: "4x4 მანქანით ავდივართ თუ ურალით?",
          a: "2-4 ადამიანზე ვიყენებთ მაღალი გამავლობის 4x4-ს (რაც ფასს ამცირებს), ხოლო 5+ ჯგუფზე - სამთო ურალს. კალკულატორი ავტომატურად ითვლის.",
        },
        {
          q: "შესაძლებელია ბარგის ცხენით გადატანა?",
          a: "დიახ, კალკულატორში მოხსენით პტიჩკა „ცხენის გარეშე“ და ბარგის ცხენი დაემატება.",
        },
        {
          q: "როგორია ამინდი ეგრისის ქედზე?",
          a: "შავი ზღვის სიახლოვის გამო ნისლი და ხანმოკლე წვიმა ხშირია - აუცილებელია ხარისხიანი საწვიმარი და წყალგაუმტარი ფეხსაცმელი.",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------ *
   * 10. 10-DAY SVANETI GRAND TRAVERSE (10 Days / 9 Nights)
   * ------------------------------------------------------------------ */
  "10-day-svaneti-trekking-tour": {
    specs: {
      distance: { en: "115 km total", ka: "115 კმ სულ" },
      maxAltitude: { en: "2,950 m (Guli Pass)", ka: "2,950 მ (გულის უღელტეხილი)" },
      elevationGain: { en: "+6,200 m", ka: "+6,200 მ" },
      bestWindow: { en: "Jul - Sep", ka: "ივლისი - სექტემბერი" },
      stayStyle: { en: "9 Nights Svan Guesthouses", ka: "9 ღამე მთის გესთჰაუსებში" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Dedicated long-distance trekkers wanting the complete Upper Svaneti crossing - from quiet Etseri & Mount Ushba over Guli Pass (2,950 m) all the way to Ushguli.",
        ka: "დიდი ტრეკინგის მოყვარულთათვის, ვისაც სრული ზემო სვანეთის გავლა სურს - ეცერიდან და გულის უღელტეხილიდან (2,950 მ) უშგულამდე.",
      },
      cardChip: { en: "115 km · 2,950 m", ka: "115 კმ · 2,950 მ" },
    },
    title: {
      en: "10-Day Grand Svaneti Traverse - Etseri, Guli Pass & Ushguli",
      ka: "10-დღიანი დიდი სვანეთის ტრავერსი - ეცერი, გულის უღელტეხილი და უშგული",
    },
    excerpt: {
      en: "The ultimate 115 km village-to-village Caucasus crossing: trek from hidden Etseri over Baki and Guli (2,950 m) passes beneath Mount Ushba, then complete the iconic Mestia to Ushguli route.",
      ka: "სვანეთის სრული 115 კმ-იანი დიდი ტრავერსი: ეცერი, ბაქის უღელტეხილი, მაზერი, გულის უღელტეხილი (2,950 მ), მესტია და კლასიკური მესტია-უშგულის მარშრუტი.",
    },
    duration: { en: "10 Days / 9 Nights", ka: "10 დღე / 9 ღამე" },
    difficultyLabel: { en: "Challenging - Long Distance", ka: "მომთხოვნი - გრძელი მარშრუტი" },
    overview: {
      en: "For trekkers who want the complete story of Upper Svaneti, this 10-day grand traverse links the quiet western valleys of Etseri and Becho with the world-famous Mestia-to-Ushguli trail - covering ~115 km of glaciers, ancient stone villages, and high passes with zero camping gear required.\n\nStand face-to-face with the 'Matterhorn of the Caucasus', Mount Ushba (4,710 m), conquer the spectacular 2,950-meter Guli Pass into Mestia, recharge on a well-earned rest day, and finish by crossing Chkhunderi Pass (2,720 m) into UNESCO Ushguli beneath Mount Shkhara.",
      ka: "ეს 10-დღიანი გრანდ ტრავერსი ზემო სვანეთის სრულ სურათს გაჩვენებთ - დასავლეთის მშვიდ ეცერსა და ბეჩოს ხეობებს აერთიანებს მსოფლიოში ცნობილ მესტია-უშგულის ბილიკთან (~115 კმ სულ, კარვების გარეშე).\n\nგელოდებათ კავკასიონის მატერჰორნად წოდებული უშბის (4,710 მ) ძირში ლაშქრობა, 2,950 მ გულის უღელტეხილის დალაშქვრა, დასვენების დღე მესტიაში და საბოლოოდ ჩხუტნიერის უღელტეხილით (2,720 მ) უშგულში ჩასვლა.",
    },
    highlights: {
      en: [
        "Complete 115 km Upper Svaneti crossing sleeping in welcoming family guesthouses every night",
        "Conquer two iconic passes: Guli Pass (2,950 m) and Chkhunderi Pass (2,720 m)",
        "Hike beneath Mount Ushba's glaciers to roaring Shdugra Waterfall in Becho Valley",
        "Built-in rest & recovery day in Mestia halfway through the traverse",
        "Includes Etseri-Becho luggage horse (optional to remove in calculator) + Ushguli-Mestia 4x4",
      ],
      ka: [
        "სრული 115 კმ ზემო სვანეთის გადაკვეთა ყოველ ღამეს საოჯახო სასტუმროებში",
        "ორი ლეგენდარული უღელტეხილი: გულის (2,950 მ) და ჩხუტნიერის (2,720 მ)",
        "ლაშქრობა უშბის მყინვარების ძირში და შდუგრას ჩანჩქერზე",
        "დასვენების დღე მესტიაში მარშრუტის შუაში",
        "შედის ეცერი-ბეჩოს ბარგის ცხენი (ან „ცხენის გარეშე“ კალკულატორში) და 4x4 ტრანსფერები",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Arrival in Etseri Valley (1,600 m)",
          body: "Arrive in the quiet western Svaneti village of Etseri (30 km west of Mestia). Meet your GMGA guide, inspect gear, and enjoy your first home-cooked Svan dinner.",
        },
        {
          label: "Day 2 · 14 km · +900 m",
          title: "Etseri to Mazeri (Becho Valley) via Baki Pass (2,425 m)",
          body: "Climb steadily through alpine forests over Baki Pass (2,425 m) as the dramatic twin summits of Mount Ushba burst into view, then descend to your guesthouse in Mazeri.",
        },
        {
          label: "Day 3 · 12 km · +650 m",
          title: "Mazeri Day Hike - Shdugra Waterfall & Ushba Glacier Viewpoint",
          body: "Light-pack day hike up the Dolra valley to thundering Shdugra Waterfall and optionally higher toward the foot of Ushba Glacier before returning to Mazeri.",
        },
        {
          label: "Day 4 · 21 km · +1,450 m / -1,500 m",
          title: "The Guli Pass Traverse (2,950 m) - Mazeri to Mestia",
          body: "The toughest and most unforgettable day of the trek! Climb high beneath Ushba to Guli Pass (2,950 m) for 360-degree Greater Caucasus views, then descend via the Mestia Cross into Mestia town (luggage transferred by jeep).",
        },
        {
          label: "Day 5",
          title: "Rest & Culture Day in Mestia",
          body: "Recover your legs, do laundry, visit the Svaneti Museum and Margiani Tower, or take a relaxing cable car ride to Hatsvali.",
        },
        {
          label: "Days 6 - 9 · 58 km",
          title: "Classic Mestia -> Zhabeshi -> Adishi -> Chkhunderi Pass (2,720 m) -> Iprali -> Ushguli",
          body: "Complete the iconic 4-day eastern Svaneti traverse across medieval tower villages, glacial river crossings, and Chkhunderi Pass into UNESCO Ushguli beneath Mount Shkhara. Return to Mestia by 4x4 on Day 9 evening.",
        },
        {
          label: "Day 10",
          title: "Breakfast in Mestia & Departure",
          body: "Farewell breakfast in Mestia and onward travel (or private return transfer to Kutaisi/Tbilisi if selected in the calculator).",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "ჩასვლა ეცერში (1,600 მ)",
          body: "დაბინავება მშვიდ სოფელ ეცერში, შეხვედრა GMGA გიდთან, ბრიფინგი და სვანური ვახშამი.",
        },
        {
          label: "დღე 2 · 14 კმ · +900 მ",
          title: "ეცერი - მაზერი (ბაქის უღელტეხილი 2,425 მ)",
          body: "ასვლა ბაქის უღელტეხილზე უშბის ორთავა მწვერვალის პანორამით და დაშვება ბეჩოს ხეობაში, მაზერში.",
        },
        {
          label: "დღე 3 · 12 კმ",
          title: "შდუგრას ჩანჩქერი და უშბის მყინვარის ხედი",
          body: "მსუბუქი ზურგჩანთით ლაშქრობა დოლრას ხეობაში შდუგრას ჩანჩქერსა და უშბის მყინვარის გადმოსახედამდე.",
        },
        {
          label: "დღე 4 · 21 კმ · +1,450 მ",
          title: "გულის უღელტეხილი (2,950 მ) - მაზერიდან მესტიაში",
          body: "ტურის ყველაზე შთამბეჭდავი და მომთხოვნი ეტაპი! ასვლა 2,950 მ გულის უღელტეხილზე და დაშვება მესტიის ჯვრის გავლით მესტიაში (ბარგის ჯიპით ტრანსპორტირება).",
        },
        {
          label: "დღე 5",
          title: "დასვენების და კულტურის დღე მესტიაში",
          body: "ძალების აღდგენა, სვანეთის მუზეუმი, მარგიანების კოშკი ან ჰაწვალის საბაგირო.",
        },
        {
          label: "დღეები 6 - 9 · 58 კმ",
          title: "მესტია -> ჟაბეში -> ადიში -> ჩხუტნიერის უღელტეხილი (2,720 მ) -> იფრალი -> უშგული",
          body: "კლასიკური 4-დღიანი ტრავერსი იუნესკოს უშგულამდე შხარას ძირში და 4x4 დაბრუნება მესტიაში მე-9 საღამოს.",
        },
        {
          label: "დღე 10",
          title: "საუზმე მესტიაში და გამგზავრება",
          body: "გამოსამშვიდობებელი საუზმე და დაბრუნება (სურვილისამებრ ტრანსფერით ქუთაისში ან თბილისში).",
        },
      ],
    },
    includes: {
      en: [
        "9 nights in traditional mountain guesthouses across Upper Svaneti",
        "Half-board meals (breakfast & dinner; breakfast only during Mestia town nights)",
        "GMGA-certified mountain guide throughout the entire 10-day trek",
        "Horse luggage transport Etseri -> Becho (removable via 'Without horse' toggle)",
        "Jeep luggage transfer Becho -> Mestia + 4x4 return Ushguli -> Mestia",
      ],
      ka: [
        "9 ღამე ზემო სვანეთის საოჯახო სასტუმროებში",
        "ორჯერადი კვება (საუზმე და ვახშამი; მესტიაში - საუზმე)",
        "GMGA სერტიფიცირებული სამთო გიდი სრული 10 დღის განმავლობაში",
        "ბარგის ცხენით გადატანა ეცერი -> ბეჩო (ან „ცხენის გარეშე“ კალკულატორში)",
        "ბარგის ჯიპით გადატანა ბეჩო -> მესტია და 4x4 უშგული -> მესტია",
      ],
    },
    excludes: {
      en: [
        "Intercity transfers to Etseri / from Mestia (selectable in calculator above)",
        "Trail lunches, Hatsvali lift ticket, museum entries, and alcoholic beverages",
        "Travel insurance and personal trekking equipment",
      ],
      ka: [
        "სვანეთამდე და უკან ტრანსფერი (არჩევა შესაძლებელია კალკულატორში)",
        "სადილები, ჰაწვალის საბაგირო, მუზეუმების ბილეთები და სასმელები",
        "სამოგზაურო დაზღვევა და პირადი აღჭურვილობა",
      ],
    },
    gear: {
      en: [
        "35-45L trekking pack + waterproof pack cover",
        "Broken-in waterproof mountain boots and sturdy trekking poles (vital for Guli Pass)",
        "Waterproof shell jacket, fleece mid-layer, quick-dry hiking clothes",
        "Sun protection, blister kit, headlamp, and 2.5L water capacity",
      ],
      ka: [
        "35-45ლ სალაშქრო ზურგჩანთა წყალგაუმტარი შალითით",
        "წყალგაუმტარი სამთო ფეხსაცმელი და ჯოხები (აუცილებელია გულის უღელტეხილზე)",
        "საწვიმარი ქურთუკი, თბილი ფლისი და სწრაფად შრობადი ტანსაცმელი",
        "მზისგან დამცავი, ფანარი და 2.5ლ წყლის ტევადობა",
      ],
    },
    faqs: {
      en: [
        {
          q: "How hard is Day 4 over Guli Pass?",
          a: "Guli Pass (2,950 m) is the biggest physical day (~21 km, +1,450 m climb, 8-10 hours). Because your main luggage travels by jeep from Mazeri to Mestia, you cross the pass with just a light daypack - and Day 5 is a built-in rest day!",
        },
        {
          q: "Can we book without horses or self-guided?",
          a: "Yes! Both 'Without horse support' and 'Without guide (Self-Guided)' checkboxes are built right into the calculator above.",
        },
        {
          q: "What is the best month for the 10-day Svaneti traverse?",
          a: "Mid-July through mid-September offers the safest snow-free crossing of Guli Pass (2,950 m) and stable alpine weather.",
        },
      ],
      ka: [
        {
          q: "რამდენად რთულია გულის უღელტეხილის დღე?",
          a: "გულის უღელტეხილი (2,950 მ) ყველაზე დიდი ეტაპია (~21 კმ, +1,450 მ, 8-10 სთ), თუმცა ძირითადი ბარგი ჯიპით მიდის მესტიაში, მე-5 დღე კი სპეციალურად დასვენებისთვისაა.",
        },
        {
          q: "შეგვიძლია ცხენის ან გიდის გარეშე დაჯავშნა?",
          a: "დიახ, ორივე ჩექბოქსი („ცხენის გარეშე“ და „გიდის გარეშე“) პირდაპირ კალკულატორშია.",
        },
        {
          q: "რომელი თვეა საუკეთესო 10-დღიანი ტრავერსისთვის?",
          a: "ივლისის შუა რიცხვებიდან სექტემბრის შუამდე, როცა გულის უღელტეხილი (2,950 მ) სრულად თავისუფალია თოვლისგან.",
        },
      ],
    },
  },
};

export const getTrekkingEditorial = (slug: string): TrekkingEditorialContent | null =>
  trekkingEditorial[slug] ?? null;
