import type { BilingualText } from "@/data/pricing";
import type { TourEditorialContent } from "@/data/trekkingEditorial";

const CANYONING_LABELS: [BilingualText, BilingualText, BilingualText, BilingualText, BilingualText] = [
  { en: "Waterfalls & Rappels", ka: "ჩანჩქერები და დაშვება" },
  { en: "Vertical Drop", ka: "ვერტიკალური ვარდნა" },
  { en: "Time in Canyon", ka: "დრო კანიონში" },
  { en: "Best Season", ka: "საუკეთესო პერიოდი" },
  { en: "Gear Provided", ka: "აღჭურვილობა" },
];

const RAFTING_LABELS: [BilingualText, BilingualText, BilingualText, BilingualText, BilingualText] = [
  { en: "River Route", ka: "მდინარის მარშრუტი" },
  { en: "Rapid Class", ka: "სირთულის კლასი" },
  { en: "Time on Water", ka: "დრო წყალზე" },
  { en: "Best Season", ka: "საუკეთესო პერიოდი" },
  { en: "Safety & Gear", ka: "უსაფრთხოება" },
];

export const waterEditorial: Record<string, TourEditorialContent> = {
  /* ================================================================== *
   * CANYONING TOURS (3) - Prices untouched, editorial & telemetry upgraded
   * ================================================================== */

  "canyoning-dzmuisi-canyon": {
    specs: {
      sectionHeading: { en: "Canyon technical specifications", ka: "კანიონის ტექნიკური მონაცემები" },
      labels: CANYONING_LABELS,
      distance: { en: "12 waterfalls · 8 rappels (20 m)", ka: "12 ჩანჩქერი · 8 დაშვება (20 მ)" },
      maxAltitude: { en: "400 m vertical drop (1.5 km)", ka: "400 მ ვარდნა (1.5 კმ)" },
      elevationGain: { en: "3.5 - 4 hours in canyon", ka: "3.5 - 4 სთ კანიონში" },
      bestWindow: { en: "May - Oct", ka: "მაისი - ოქტომბერი" },
      stayStyle: { en: "5 mm Neoprene + Full Harness", ka: "5 მმ ნეოპრენი + სრული ეკიპირება" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Fit, confident thrill-seekers ready for Georgia's most adrenaline-packed technical canyon with powerful flows and 20 m waterfall rappels.",
        ka: "ფიზიკურად მომზადებული ადრენალინის მოყვარულთათვის - 12 ჩანჩქერი, მაღალი წყლის დინება და 20 მ ტექნიკური დაშვებები.",
      },
      cardChip: { en: "12 Waterfalls · 400 m Drop", ka: "12 ჩანჩქერი · 400 მ ვარდნა" },
    },
    title: {
      en: "Dzmuisi Canyon Adventure - Technical Canyoning in Imereti",
      ka: "ძმუისის კანიონი - ექსტრემალური კანიონინგი იმერეთში",
    },
    excerpt: {
      en: "Tackle one of Georgia's most intense technical canyons (55 km from Kutaisi): 1.5 km, 400 m vertical drop, 12 waterfalls, 8 rappels up to 20 m, 2 slides, and 2 jumps.",
      ka: "საქართველოს ერთ-ერთი ყველაზე ექსტრემალური კანიონი ქუთაისიდან 55 კმ-ში: 400 მ ვერტიკალური ვარდნა, 12 ჩანჩქერი, 8 თოკით დაშვება (20 მ-მდე), სასრიალოები და ნახტომები.",
    },
    duration: { en: "1 Day (3.5-4 hrs in canyon)", ka: "1 დღე (3.5-4 სთ კანიონში)" },
    difficultyLabel: { en: "Hard - For Fit Adventurers", ka: "რთული - გამოცდილი და მომზადებულთათვის" },
    overview: {
      en: "Carved deep into the wild Imereti highlands 55 km from Kutaisi along the Lekhidari River, Dzmuisi Canyon is pure vertical adrenaline. Over just 1.5 km of dramatic mossy limestone gorge, you drop an astonishing 400 vertical meters through 12 waterfalls, 8 technical rope rappels (highest 20 m), 2 natural water slides, and 2 deep-pool jumps.\n\nTwo certified canyoning guides outfit your private group in warm 5 mm neoprene wetsuits, harnesses, helmets, and ropes, ensuring crisp technical control even in Dzmuisi's lively, powerful water flows.",
      ka: "ქუთაისიდან 55 კმ-ში, სოფელ ძმუისთან მდებარე კანიონი საქართველოს ერთ-ერთი ყველაზე ექსტრემალური და მძაფრი კანიონინგის მარშრუტია. სულ 1.5 კმ მანძილზე 400 მეტრიანი ვერტიკალური ვარდნა, 12 ჩანჩქერი, 8 ტექნიკური დაშვება (მაქს. 20 მ), 2 ბუნებრივი სასრიალო და 2 ნახტომი გელოდებათ.\n\nტურს უძღვება 2 სერტიფიცირებული კანიონინგის გიდი საერთაშორისო სტანდარტის სრული ეკიპირებით (5 მმ ნეოპრენი, ჩაფხუტი, ქამარი, თოკები).",
    },
    highlights: {
      en: [
        "12 waterfalls and 8 technical rappels up to 20 meters in powerful, clear mountain water",
        "400-meter vertical descent packed into 1.5 km of untouched Imereti limestone gorge",
        "2 natural rock water slides and 2 exhilarating deep-pool jumps",
        "2 certified canyoning guides per group with full 5 mm neoprene wetsuits & technical gear",
        "Scenic 1-hour forest approach hike through wild Imereti highlands",
      ],
      ka: [
        "12 ჩანჩქერი და 8 ტექნიკური თოკით დაშვება (უმაღლესი - 20 მ)",
        "400 მ ვერტიკალური ვარდნა 1.5 კმ ველურ კირქვოვან ხეობაში",
        "2 ბუნებრივი წყლის სასრიალო და 2 აუზში ნახტომი",
        "2 სერტიფიცირებული კანიონინგის გიდი და სრული 5 მმ ნეოპრენის ეკიპირება",
        "1-საათიანი ტყის სალაშქრო მისასვლელი იმერეთის მთებში",
      ],
    },
    itinerary: {
      en: [
        { label: "09:00 - Departure", title: "Kutaisi -> Dzmuisi Village (55 km)", body: "Morning pickup in Kutaisi and scenic drive into the green Imereti foothills to Dzmuisi trailhead." },
        { label: "10:30 - Approach & Gear-Up", title: "1-Hour Forest Hike & Technical Safety Briefing", body: "Hike ~1 hour up through shady forest to the canyon head, suit up in 5 mm wetsuits and harnesses, and review rappelling signals with both guides." },
        { label: "12:00 - Canyon Descent", title: "3.5 - 4 Hours: 12 Waterfalls, 8 Rappels, Slides & Jumps", body: "Navigate 400 vertical meters of cascading waterfalls, narrow chutes, slides, and crystal pools all the way to the canyon exit." },
        { label: "16:30 - Return", title: "Change into Dry Clothes & Return to Kutaisi", body: "Celebrate with energy snacks, change into dry clothes, and return to Kutaisi by early evening." },
      ],
      ka: [
        { label: "09:00 - გასვლა", title: "ქუთაისი -> სოფელი ძმუისი (55 კმ)", body: "დილით გამგზავრება ქუთაისიდან იმერეთის მთიანეთში." },
        { label: "10:30 - მისასვლელი", title: "1-საათიანი ლაშქრობა და ინსტრუქტაჟი", body: "ტყის ბილიკით ასვლა კანიონის სათავესთან, 5 მმ ნეოპრენის ჩაცმა და თოკით დაშვების ტექნიკური ბრიფინგი." },
        { label: "12:00 - კანიონი", title: "3.5 - 4 სთ: 12 ჩანჩქერი, 8 დაშვება, სასრიალოები", body: "400 მ ვერტიკალური დაშვება ჩანჩქერებზე, ბუნებრივ სასრიალოებზე და კლდოვან აუზებში." },
        { label: "16:30 - დაბრუნება", title: "გამოცვლა და დაბრუნება ქუთაისში", body: "მშრალი ტანსაცმლის ჩაცმა, წახემსება და დაბრუნება ქუთაისში." },
      ],
    },
    includes: {
      en: ["2 certified canyoning guides", "Full technical gear: 5 mm wetsuits, neoprene socks, helmets, harnesses, ropes & carabiners", "Comprehensive safety briefing and energy snacks"],
      ka: ["2 სერტიფიცირებული კანიონინგის გიდი", "სრული ეკიპირება: 5 მმ ნეოპრენი, წინდები, ჩაფხუტი, ქამარი, თოკები", "დეტალური ინსტრუქტაჟი და ენერგეტიკული წახემსება"],
    },
    excludes: {
      en: ["Optional action photo package (see group pricing below)", "Main meals and personal travel insurance"],
      ka: ["სურვილისამებრ ფოტო პაკეტი (იხ. ჯგუფის ფასებში)", "ძირითადი კვება და სამოგზაურო დაზღვევა"],
    },
    gear: {
      en: ["Sturdy closed-toe sports or trail shoes that can get wet (good grip on wet limestone)", "Swimwear to wear under the 5 mm wetsuit + towel & dry clothes for after", "Contact lenses or glasses strap if needed"],
      ka: ["მყარი დახურული სპორტული/სალაშქრო ფეხსაცმელი, რომელიც დასველდება", "საცურაო კოსტიუმი ნეოპრენის ქვეშ, პირსახოცი და მშრალი გამოსაცვლელი ტანსაცმელი", "სათვალის დამჭერი (საჭიროების შემთხვევაში)"],
    },
    faqs: {
      en: [
        { q: "Do I need prior canyoning experience for Dzmuisi?", a: "Prior rappelling or strong outdoor confidence is highly recommended. If it is your very first canyon or you are traveling with family, we recommend starting with Lekhidari or Shkhmeri Canyon!" },
        { q: "Do I need to know how to swim?", a: "Yes - basic swimming ability and comfort in cold moving water are required for Dzmuisi." },
        { q: "What shoes should I bring?", a: "Bring closed-toe hiking shoes or grippy sneakers that can get soaked (no sandals or water-socks with thin soles). Neoprene socks go inside your shoes." },
      ],
      ka: [
        { q: "საჭიროა თუ არა წინასწარი გამოცდილება ძმუისის კანიონზე?", a: "სასურველია კარგი ფიზიკური მომზადება და სიმაღლის/წყლის მიმართ თავდაჯერებულობა. დამწყებთათვის იდეალურია ლეხიდარის ან შქმერის კანიონი." },
        { q: "ცურვის ცოდნა აუცილებელია?", a: "დიახ, წყალში თავისუფლად ყოფნა და საბაზისო ცურვის ცოდნა საჭიროა." },
        { q: "რა ფეხსაცმელი წამოვიღო?", a: "დახურული, მოჭიდების მქონე ბოტასი ან სალაშქრო ფეხსაცმელი, რომელიც დასველდება (სანდლები დაუშვებელია)." },
      ],
    },
  },

  "canyoning-shkhmeri-canyon": {
    specs: {
      sectionHeading: { en: "Canyon & cave specifications", ka: "კანიონისა და მღვიმის მონაცემები" },
      labels: CANYONING_LABELS,
      distance: { en: "7 waterfalls · 300 m wild cave", ka: "7 ჩანჩქერი · 300 მ მღვიმე" },
      maxAltitude: { en: "1,700 m · 20 m max rappel", ka: "1,700 მ · 20 მ მაქს. დაშვება" },
      elevationGain: { en: "3 - 4 hours canyon + cave", ka: "3 - 4 სთ კანიონი + მღვიმე" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "5 mm Neoprene + Headlamps", ka: "5 მმ ნეოპრენი + ფანრები" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Adventurous beginners and explorers wanting a rare combination of waterfall canyoning and headlamp exploration inside a raw 300 m limestone cave.",
        ka: "თავგადასავლების მოყვარული დამწყებებისთვის, ვისაც ჩანჩქერებზე დაშვებასთან ერთად 300-მეტრიანი ველური მღვიმის დათვალიერება სურს.",
      },
      cardChip: { en: "7 Waterfalls + 300 m Cave", ka: "7 ჩანჩქერი + 300 მ მღვიმე" },
    },
    title: {
      en: "Shkhmeri Canyon & Hidden 300 m Cave Expedition - Racha",
      ka: "შქმერის კანიონი და 300 მ ველური მღვიმე - რაჭა",
    },
    excerpt: {
      en: "A one-of-a-kind Racha adventure at 1,700 m combining 7 waterfall rappels (max 20 m) with headlamp caving through an untouched 300-meter limestone cave, plus Shaori Lake.",
      ka: "უნიკალური თავგადასავალი რაჭაში (1,700 მ): 7 ჩანჩქერზე თოკით დაშვება (მაქს. 20 მ), 300-მეტრიანი ხელუხლებელი მღვიმე ფანრებით და შაორის ტბა.",
    },
    duration: { en: "1 Day (3-4 hrs in canyon & cave)", ka: "1 დღე (3-4 სთ კანიონსა და მღვიმეში)" },
    difficultyLabel: { en: "Moderate - Adventurous Beginners Welcome", ka: "საშუალო - დამწყებთათვისაც შესაფერისი" },
    overview: {
      en: "High in the emerald mountains of Racha at 1,700 meters, Shkhmeri delivers an adventure you won't find anywhere else in Georgia: waterfall canyoning paired with subterranean exploration of a raw, untouched 300-meter limestone cave.\n\nAfter a scenic drive from Kutaisi past Nakerala Pass and mirror-like Shaori Lake, gear up in 5 mm wetsuits and headlamps to rappel down 7 waterfalls (up to 20 m) in comfortable, manageable water levels before venturing deep into Shkhmeri's underground chambers.",
      ka: "რაჭის მაღალმთიან სოფელ შქმერში (1,700 მ) გელოდებათ სრულიად განსხვავებული ფორმატი - კანიონინგისა და სპელეოლოგიის კომბინაცია. 7 ჩანჩქერზე თოკით დაშვების (მაქს. 20 მ) შემდეგ ფანრებით შედიხართ 300-მეტრიან ველურ, ხელუხლებელ კირქვოვან მღვიმეში.\n\nქუთაისიდან რაჭისკენ გზად გაჩერდებით ულამაზეს შაორის ტბაზეც. წყლის დონე კომფორტულია, ამიტომ ტური თავგადასავლების მოყვარულ დამწყებებსაც შეეფერება.",
    },
    highlights: {
      en: [
        "7 waterfalls and 7 guided rope rappels (max drop 20 m) with comfortable water flow",
        "Explore a raw, uncommercialized 300-meter limestone cave by headlamp",
        "Scenic mountain drive from Kutaisi over Nakerala Pass with a photo stop at Shaori Lake",
        "Complete canyoning & caving gear (5 mm wetsuits, helmets, headlamps) + certified guides",
        "Ideal step-up adventure for fit, adventurous beginners",
      ],
      ka: [
        "7 ჩანჩქერი და 7 თოკით დაშვება (მაქს. 20 მ) კომფორტული წყლის დონით",
        "300-მეტრიანი ხელუხლებელი კირქვოვანი მღვიმის დათვალიერება ფანრებით",
        "ულამაზესი გზა ქუთაისიდან ნაქერალას უღელტეხილითა და შაორის ტბის გაჩერებით",
        "სრული კანიონინგისა და მღვიმის ეკიპირება (5 მმ ნეოპრენი, ჩაფხუტი, ფანარი)",
        "შესაფერისია თავგადასავლების მოყვარული დამწყებებისთვისაც",
      ],
    },
    itinerary: {
      en: [
        { label: "08:30 - Scenic Drive", title: "Kutaisi -> Shaori Lake -> Shkhmeri (1,700 m)", body: "3-hour mountain drive over Nakerala Pass into Racha, pausing at alpine Shaori Lake for coffee and photos." },
        { label: "11:45 - Gear & Briefing", title: "Suit Up in 5 mm Wetsuits & Rappel Practice", body: "Fit wetsuits, harnesses, helmets, and headlamps; practice rope descent fundamentals with certified guides." },
        { label: "12:15 - Canyon & Cave", title: "7 Waterfall Rappels + 300 m Limestone Cave", body: "3-4 hours navigating 7 waterfalls (max 20 m) and exploring subterranean limestone corridors glowing under headlamps." },
        { label: "16:30 - Return", title: "Snacks & Scenic Drive Back to Kutaisi", body: "Change into dry clothes, refuel with snacks, and return to Kutaisi by evening." },
      ],
      ka: [
        { label: "08:30 - მგზავრობა", title: "ქუთაისი -> შაორის ტბა -> შქმერი (1,700 მ)", body: "3-საათიანი ულამაზესი გზა ნაქერალას უღელტეხილითა და შაორის ტბაზე გაჩერებით." },
        { label: "11:45 - ინსტრუქტაჟი", title: "ეკიპირების მორგება და დაშვების ტექნიკა", body: "5 მმ ნეოპრენის, ჩაფხუტებისა და ფანრების მორგება და უსაფრთხოების ინსტრუქტაჟი." },
        { label: "12:15 - კანიონი და მღვიმე", title: "7 ჩანჩქერზე დაშვება + 300 მ მღვიმე", body: "3-4 საათიანი ექსპედიცია 7 ჩანჩქერსა და 300-მეტრიან ველურ კირქვოვან მღვიმეში." },
        { label: "16:30 - დაბრუნება", title: "წახემსება და დაბრუნება ქუთაისში", body: "მშრალ ტანსაცმელში გამოცვლა და საღამოს დაბრუნება ქუთაისში." },
      ],
    },
    includes: {
      en: ["Certified canyoning & caving guides", "Full technical gear: 5 mm wetsuits, helmets, headlamps, harnesses, ropes", "Energetic trail snacks and safety briefing"],
      ka: ["სერტიფიცირებული კანიონინგის გიდები", "სრული ეკიპირება: 5 მმ ნეოპრენი, ჩაფხუტი, ფანარი, ქამარი, თოკები", "ენერგეტიკული წახემსება და ინსტრუქტაჟი"],
    },
    excludes: {
      en: ["Optional action photo package (see group pricing)", "Main meals and personal travel insurance"],
      ka: ["სურვილისამებრ ფოტო პაკეტი", "ძირითადი კვება და სამოგზაურო დაზღვევა"],
    },
    gear: {
      en: ["Closed-toe sneakers or trail shoes that can get wet", "Swimsuit, towel, dry clothes, and a warm layer for Racha's 1,700 m highland air"],
      ka: ["დახურული სპორტული/სალაშქრო ფეხსაცმელი, რომელიც დასველდება", "საცურაო კოსტიუმი, პირსახოცი, გამოსაცვლელი და თბილი ჟაკეტი 1,700 მ-ზე"],
    },
    faqs: {
      en: [
        { q: "Is the 300 m cave very tight or claustrophobic?", a: "No - Shkhmeri Cave features spacious limestone chambers with walking/wading passages rather than tight squeezes, illuminated by bright headlamps." },
        { q: "Can beginners with no rappelling experience join?", a: "Yes! Our guides lower and belay you safely on every waterfall, making it great for adventurous first-timers." },
        { q: "How cold is the water at 1,700 m?", a: "Mountain water is crisp, which is why we provide thick 5 mm full-body neoprene wetsuits and neoprene socks so you stay comfortably warm." },
      ],
      ka: [
        { q: "ვიწროა თუ არა 300-მეტრიანი მღვიმე?", a: "არა - შქმერის მღვიმეში საკმაოდ ფართო დარბაზებია და ვიწრო გასაძრომები არ არის." },
        { q: "შეუძლიათ თუ არა დამწყებებს მონაწილეობა?", a: "დიახ! გიდები სრულად აზღვევენ თითოეულ დაშვებას." },
        { q: "არ გავიყინებით 1,700 მ სიმაღლეზე წყალში?", a: "არა - სქელი 5 მმ ნეოპრენის კოსტიუმი და წინდები შესანიშნავად ინარჩუნებს სითბოს." },
      ],
    },
  },

  "canyoning-lekhidari-canyon": {
    specs: {
      sectionHeading: { en: "Canyon technical specifications", ka: "კანიონის ტექნიკური მონაცემები" },
      labels: CANYONING_LABELS,
      distance: { en: "8 waterfalls · 5 rappels (15 m)", ka: "8 ჩანჩქერი · 5 დაშვება (15 მ)" },
      maxAltitude: { en: "15 m max rappel · 1 rock slide", ka: "15 მ მაქს. დაშვება · 1 სასრიალო" },
      elevationGain: { en: "2.5 - 3 hours in canyon", ka: "2.5 - 3 სთ კანიონში" },
      bestWindow: { en: "May - Oct", ka: "მაისი - ოქტომბერი" },
      stayStyle: { en: "4x4 Transfer + 5 mm Neoprene", ka: "4x4 ტრანსფერი + 5 მმ ნეოპრენი" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "First-time canyoners, families, and groups wanting emerald waterfalls, a natural rock slide, and 100% optional jumps safely bypassable by rope.",
        ka: "დამწყებთათვის და ოჯახებისთვის - ზურმუხტისფერი ჩანჩქერები, ბუნებრივი სასრიალო და ნახტომები, რომლებიც სურვილისამებრ თოკით იცვლება.",
      },
      cardChip: { en: "8 Waterfalls · Beginner Friendly", ka: "8 ჩანჩქერი · დამწყებთათვის" },
    },
    title: {
      en: "Lekhidari Canyon - Beginner & Family Canyoning in Imereti",
      ka: "კანიონინგი ლეხიდარის კანიონში - დამწყებთათვის და ოჯახებისთვის",
    },
    excerpt: {
      en: "Georgia's #1 beginner and family canyoning experience (45 km from Kutaisi): emerald gorge, 8 waterfalls, 5 rappels (max 15 m), natural rock slide, and 4x4 transfer included.",
      ka: "იდეალური კანიონინგი დამწყებთათვის და ოჯახებისთვის ქუთაისიდან 45 კმ-ში: 8 ჩანჩქერი, 5 თოკით დაშვება (მაქს. 15 მ), ბუნებრივი სასრიალო და 4x4 ტრანსფერი.",
    },
    duration: { en: "1 Day (Full Day)", ka: "1 დღე" },
    difficultyLabel: { en: "Easy - Beginner & Family Friendly", ka: "მარტივი - დამწყებთათვის და ოჯახებისთვის" },
    overview: {
      en: "Looking for your very first canyoning adventure in Georgia? Just 45 km from Kutaisi, the emerald-green Lekhidari River Valley offers pure fun without intimidation. Featuring 8 waterfalls, 5 guided rappels (max 15 m), 2 optional cliff jumps, and a smooth natural rock slide, EVERY single jump is 100% optional and can be safely bypassed using a rope.\n\nRound-trip 4x4 transfer from Kutaisi, a gentle 20-30 minute forest walk to the canyon entrance, warm 5 mm wetsuits, certified guides, and energy snacks are all included.",
      ka: "ლეხიდარის კანიონი (ქუთაისიდან 45 კმ) საუკეთესო არჩევანია პირველი კანიონინგისთვის და ოჯახური თავგადასავლისთვის. ზურმუხტისფერ ხეობაში გელოდებათ 8 ჩანჩქერი, 5 თოკით დაშვება (მაქს. 15 მ), 2 სურვილისამებრ ნახტომი და 1 ბუნებრივი სასრიალო - თითოეული ნახტომი უსაფრთხოდ იცვლება თოკით დაშვებით.\n\nფასში შედის 4x4 ტრანსფერი ქუთაისიდან, 20-30 წუთიანი მსუბუქი ტყის ბილიკი, 5 მმ ნეოპრენი, სერტიფიცირებული გიდები და წახემსება.",
    },
    highlights: {
      en: [
        "8 emerald waterfalls, 5 guided rappels (max 15 m), 1 natural rock slide, and 2 optional jumps",
        "100% beginner & family friendly - every jump can be safely bypassed by rope",
        "Round-trip 4x4 transfer from Kutaisi + easy 20-30 min shaded forest approach",
        "Premium 5 mm neoprene wetsuits, helmets, harnesses, and certified canyoning guides",
        "Energetic trail snacks included; optional action photo package available",
      ],
      ka: [
        "8 ზურმუხტისფერი ჩანჩქერი, 5 დაშვება (მაქს. 15 მ), 1 ბუნებრივი სასრიალო და 2 სურვილისამებრ ნახტომი",
        "სრულად მორგებული დამწყებთათვის და ოჯახებისთვის - ყველა ნახტომი იცვლება თოკით",
        "4x4 ტრანსფერი ქუთაისიდან და 20-30 წუთიანი მსუბუქი გასეირნება ტყეში",
        "პრემიუმ 5 მმ ნეოპრენის კოსტიუმები, ჩაფხუტები, ქამრები და სერტიფიცირებული გიდები",
        "ენერგეტიკული წახემსება შედის; სურვილისამებრ ფოტო პაკეტი",
      ],
    },
    itinerary: {
      en: [
        { label: "09:30 - 4x4 Pickup", title: "Kutaisi -> Lekhidari River Valley (45 km)", body: "Private 4x4 pickup from your Kutaisi accommodation and scenic drive into Imereti's forested hills." },
        { label: "10:45 - Approach & Briefing", title: "25-Min Forest Walk & Hands-On Safety Demo", body: "Light walk through lush woodland to the canyon head, suit up in 5 mm wetsuits, and practice easy rappelling techniques." },
        { label: "11:30 - Emerald Canyon", title: "8 Waterfalls, 5 Rappels, Natural Slide & Pools", body: "2.5 - 3 hours of splashing, sliding, and rappelling through crystal-clear emerald pools at a relaxed, fun pace." },
        { label: "15:00 - Return", title: "Dry Clothes, Snacks & 4x4 Back to Kutaisi", body: "Change into dry clothes, enjoy snacks, and arrive back in Kutaisi by late afternoon." },
      ],
      ka: [
        { label: "09:30 - 4x4 გასვლა", title: "ქუთაისი -> ლეხიდარის ხეობა (45 კმ)", body: "4x4 მანქანით აყვანა ქუთაისიდან და მგზავრობა იმერეთის მთის ხეობაში." },
        { label: "10:45 - ინსტრუქტაჟი", title: "25-წუთიანი ტყის ბილიკი და ეკიპირება", body: "მსუბუქი გასეირნება ტყეში, 5 მმ ნეოპრენის ჩაცმა და უსაფრთხო დაშვების პრაქტიკა." },
        { label: "11:30 - კანიონი", title: "8 ჩანჩქერი, 5 დაშვება და ბუნებრივი სასრიალო", body: "2.5 - 3 საათი ზურმუხტისფერ აუზებში, სასრიალოებსა და ჩანჩქერებზე." },
        { label: "15:00 - დაბრუნება", title: "გამოცვლა, წახემსება და ქუთაისში დაბრუნება", body: "მშრალი ტანსაცმელი, წახემსება და 4x4 ტრანსფერი უკან ქუთაისში." },
      ],
    },
    includes: {
      en: ["Round-trip 4x4 transport from Kutaisi", "Certified canyoning guides", "5 mm wetsuits, neoprene socks, helmets, harnesses, ropes & safety gear", "Energetic snacks"],
      ka: ["4x4 ტრანსფერი ქუთაისიდან და უკან", "სერტიფიცირებული კანიონინგის გიდები", "5 მმ ნეოპრენი, ჩაფხუტები, ქამრები, თოკები", "ენერგეტიკული წახემსება"],
    },
    excludes: {
      en: ["Optional action photo package (see group pricing)", "Main meals and travel insurance"],
      ka: ["სურვილისამებრ ფოტო პაკეტი", "ძირითადი კვება და სამოგზაურო დაზღვევა"],
    },
    gear: {
      en: ["Sturdy closed-toe sneakers or trail shoes that can get wet", "Swimwear, towel, and complete dry change of clothes & shoes"],
      ka: ["დახურული ბოტასი ან სალაშქრო ფეხსაცმელი, რომელიც დასველდება", "საცურაო კოსტიუმი, პირსახოცი და მშრალი გამოსაცვლელი ტანსაცმელი"],
    },
    faqs: {
      en: [
        { q: "What if I am afraid of jumping off rocks?", a: "No problem at all! Every single jump in Lekhidari Canyon is 100% optional - our guides lower you smoothly on a rope instead." },
        { q: "Is this suitable for children?", a: "Yes, active children (typically ages 10+ comfortable in water) love Lekhidari Canyon with parents." },
        { q: "Is transport from Kutaisi included?", a: "Yes, round-trip 4x4 transport from Kutaisi is fully included in the group rate." },
      ],
      ka: [
        { q: "რა ვქნა თუ სიმაღლიდან ხტომა არ მინდა?", a: "არანაირი პრობლემა! ლეხიდარში ყველა ნახტომი სურვილისამებრია და გიდი მშვიდად ჩაგიშვებთ თოკით." },
        { q: "შესაფერისია თუ არა ბავშვებისთვის?", a: "დიახ, წყალში თავისუფლად მყოფი ბავშვებისთვის (10+ წელი) მშობლებთან ერთად იდეალურია." },
        { q: "ქუთაისიდან ტრანსფერი შედის?", a: "დიახ, ორივე გზის 4x4 ტრანსფერი ქუთაისიდან ფასში შედის." },
      ],
    },
  },

  /* ================================================================== *
   * RAFTING & WINTER MULTI-ACTIVITY (3) - Prices untouched, editorial upgraded
   * ================================================================== */

  "rafting-in-kutaisi-city": {
    specs: {
      sectionHeading: { en: "River rafting specifications", ka: "რაფტინგის ტექნიკური მონაცემები" },
      labels: RAFTING_LABELS,
      distance: { en: "5 km urban river descent", ka: "5 კმ საქალაქო მარშრუტი" },
      maxAltitude: { en: "Class I - II (Beginner)", ka: "კლასი I - II (დამწყებთათვის)" },
      elevationGain: { en: "~25 min on water", ka: "~25 წთ წყალზე" },
      bestWindow: { en: "Mar 15 - Aug 1", ka: "15 მარტი - 1 აგვისტო" },
      stayStyle: { en: "IRF Guides + Full Neoprene", ka: "IRF გიდები + სრული ნეოპრენი" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "First-time rafters, families, and Kutaisi visitors looking for a lively 25-minute splash right beneath the city's iconic 19th-century cliffside balconies.",
        ka: "დამწყებთათვის, ოჯახებისთვის და ქუთაისის სტუმრებისთვის - სახალისო 25-წუთიანი დაშვება რიონზე XIX საუკუნის აივნების ქვეშ.",
      },
      cardChip: { en: "5 km · Class I-II · Urban", ka: "5 კმ · კლასი I-II" },
    },
    title: {
      en: "Kutaisi City Rafting - 5 km Rioni River Urban Descent",
      ka: "საქალაქო რაფტინგი ქუთაისში - მდინარე რიონი (5 კმ)",
    },
    excerpt: {
      en: "See historic Kutaisi from the water: a lively, beginner-friendly 5 km rafting descent on the Rioni River past ancient bridges, river cliffs, and 19th-century overhanging balconies.",
      ka: "5 კმ-იანი რაფტინგი რიონზე პირდაპირ ქუთაისის ისტორიულ ცენტრში - XIX საუკუნის აივნების, ხიდებისა და კლდოვანი ნაპირების ახალი რაკურსი.",
    },
    duration: { en: "1.5 Hours (25 min on water)", ka: "1.5 სთ (25 წთ წყალზე)" },
    difficultyLabel: { en: "Easy - Beginner & Family Friendly", ka: "მარტივი - დამწყებთათვის და ოჯახებისთვის" },
    overview: {
      en: "Experience Kutaisi like few travelers ever do - from a raft gliding right through the historic heart of Georgia's ancient capital. Over 5 km (~25 lively minutes on the Rioni River), splash through playful Class I-II rapids beneath white limestone cliffs, historic bridges, and Kutaisi's famous 19th-century overhanging wooden balconies.\n\nNo prior experience is needed: IRF-certified instructors provide complete international-standard gear (neoprene wetsuit, socks, helmet, life jacket) and round-trip pickup inside Kutaisi.",
      ka: "ნახეთ ისტორიული ქუთაისი სრულიად ახალი რაკურსით - მდინარე რიონზე რაფტინგით პირდაპირ ქალაქის გულში. 5 კმ-იანი მარშრუტი (~25 წუთი წყალზე) გადის ძველი ხიდების, კლდოვანი ნაპირებისა და XIX საუკუნის ცნობილი დაკიდული აივნების ქვეშ.\n\nგამოცდილება საჭირო არ არის - IRF-ის სერტიფიცირებული ინსტრუქტორები უზრუნველყოფენ სრულ ეკიპირებას და ტრანსფერს ქუთაისის ფარგლებში.",
    },
    highlights: {
      en: [
        "Unique urban rafting view of Kutaisi's 19th-century overhanging balconies and river cliffs",
        "Playful 5 km Class I-II stretch (~25 min on water) - ideal for first-timers & families",
        "IRF-certified rafting instructors and full neoprene safety gear included",
        "Easy logistics with pickup & drop-off inside Kutaisi - fits into any sightseeing day",
      ],
      ka: [
        "ქუთაისის XIX საუკუნის აივნებისა და ხიდების უნიკალური ხედი წყლიდან",
        "5 კმ სახალისო I-II კლასის მონაკვეთი (~25 წთ წყალზე) - იდეალურია დამწყებთათვის",
        "IRF სერტიფიცირებული ინსტრუქტორები და სრული ნეოპრენის ეკიპირება",
        "მოსახერხებელი ტრანსფერი ქუთაისის შიგნით",
      ],
    },
    itinerary: {
      en: [
        { label: "Stage 1", title: "Kutaisi Pickup, Gear Fitting & Safety Briefing", body: "Short transfer to the upper Rioni launch point in Kutaisi, fit neoprene wetsuits, helmets & life jackets, and learn simple paddle commands." },
        { label: "Stage 2 · 5 km", title: "25-Min Urban Rafting Through Historic Kutaisi", body: "Paddle through lively waves beneath historic bridges, limestone riverbanks, and Kutaisi's iconic balcony quarter to the finish point and return drop-off." },
      ],
      ka: [
        { label: "ეტაპი 1", title: "ტრანსფერი, ეკიპირება და ინსტრუქტაჟი", body: "მიყვანა სტარტზე, ნეოპრენის კოსტიუმის, ჟილეტისა და ჩაფხუტის მორგება და ნიჩბოსნობის მოკლე ბრიფინგი." },
        { label: "ეტაპი 2 · 5 კმ", title: "25-წუთიანი დაშვება ისტორიულ ქუთაისში", body: "მხიარული დაშვება რიონზე ძველი ხიდებისა და აივნების ქვეშ, გამოცვლა და დაბრუნება." },
      ],
    },
    includes: {
      en: ["Pickup & drop-off inside Kutaisi", "IRF-certified rafting instructor", "Full gear: neoprene wetsuit, neoprene socks, life jacket, helmet & paddle"],
      ka: ["ტრანსფერი ქუთაისის ფარგლებში", "IRF სერტიფიცირებული ინსტრუქტორი", "სრული ეკიპირება: ნეოპრენი, წინდები, ჟილეტი, ჩაფხუტი"],
    },
    excludes: {
      en: ["Personal towel & swimwear", "Travel insurance"],
      ka: ["პირსახოცი და საცურაო კოსტიუმი", "სამოგზაურო დაზღვევა"],
    },
    gear: {
      en: ["Swimwear to wear under the wetsuit, towel, and dry change of clothes", "Sneakers or secure sandals that can get wet"],
      ka: ["საცურაო კოსტიუმი, პირსახოცი და მშრალი გამოსაცვლელი", "ფეხსაცმელი, რომელიც დასველდება"],
    },
    faqs: {
      en: [
        { q: "Is prior rafting experience needed?", a: "Not at all! Your IRF instructor steers the raft from the stern and guides every paddle stroke." },
        { q: "When is Kutaisi city rafting available?", a: "Peak water season runs March 15 to August 1, and it can also be arranged on request in other months depending on Rioni river levels." },
        { q: "Can children join?", a: "Yes - Kutaisi city rafting is gentle, short, and great for families." },
      ],
      ka: [
        { q: "საჭიროა თუ არა გამოცდილება?", a: "არა - IRF ინსტრუქტორი სრულად მართავს ნავს." },
        { q: "როდის არის სეზონი?", a: "15 მარტიდან 1 აგვისტომდე (სხვა პერიოდში მოთხოვნით, წყლის დონის მიხედვით)." },
        { q: "ბავშვებისთვის შესაფერისია?", a: "დიახ, მარშრუტი მარტივი, მოკლე და ოჯახებისთვის იდეალურია." },
      ],
    },
  },

  "rafting-in-racha-lechkhumi": {
    specs: {
      sectionHeading: { en: "River rafting specifications", ka: "რაფტინგის ტექნიკური მონაცემები" },
      labels: RAFTING_LABELS,
      distance: { en: "25 km (Spring) / 16 km (Summer)", ka: "25 კმ (გაზაფხ.) / 16 კმ (ზაფხ.)" },
      maxAltitude: { en: "Class II - III (Seasonal)", ka: "კლასი II - III (სეზონური)" },
      elevationGain: { en: "2 - 3 hours on water", ka: "2 - 3 სთ წყალზე" },
      bestWindow: { en: "Year-round (daily departures)", ka: "მთელი წელი (ყოველდღე)" },
      stayStyle: { en: "IRF Guides + Full Neoprene", ka: "IRF გიდები + სრული ეკიპირება" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Adventure seekers and groups wanting a full-day scenic canyon rafting journey beneath dramatic Khvamli Mountain and waterfalls - no experience needed.",
        ka: "თავგადასავლების მოყვარულთათვის - სრული დღის რაფტინგი ტვიშის კანიონსა და ხვამლის მთის ძირში, გამოცდილების გარეშე.",
      },
      cardChip: { en: "16-25 km · Tvishi Canyon", ka: "16-25 კმ · ტვიშის კანიონი" },
    },
    title: {
      en: "Racha-Lechkhumi Whitewater Rafting - Rioni River & Tvishi Canyon",
      ka: "რაფტინგი რაჭა-ლეჩხუმში - მდინარე რიონი და ტვიშის კანიონი",
    },
    excerpt: {
      en: "A full-day 16-25 km whitewater journey from Chrebalo to Nikordziri (55 km from Kutaisi) through Tvishi Canyon, Gvirishi Waterfall, and dramatic Khvamli Mountain cliffs.",
      ka: "სრული დღის 16-25 კმ რაფტინგი რიონზე ჭრებალოდან ნიკორძირამდე (ქუთაისიდან 55 კმ): ტვიშის კანიონი, გვირიშისა და ნიკორძირის ჩანჩქერები და ხვამლის მთა.",
    },
    duration: { en: "1 Day (2-3 hrs on water)", ka: "1 დღე (2-3 სთ წყალზე)" },
    difficultyLabel: { en: "Easy - Moderate (Season-Dependent)", ka: "მარტივი - საშუალო (სეზონზე დამოკიდებული)" },
    overview: {
      en: "Carve through one of western Georgia's most breathtaking river gorges on our signature full-day rafting trip from Chrebalo to Nikordziri (just 55 km from Kutaisi). Over 2 to 3 exhilarating hours on the emerald Rioni River (25 km in spring high water / 16 km in summer), paddle past towering Tvishi vineyards, dramatic limestone canyon walls, Gvirishi Waterfall, and the sheer cliff face of mythical Khvamli Mountain.\n\nOpen year-round with IRF-certified guides, full neoprene gear, waterproof phone pouches, and an optional riverside Georgian barbecue picnic (+$18/person).",
      ka: "სრული დღის რაფტინგი რიონის ერთ-ერთ ულამაზეს ხეობაში - ჭრებალოდან ნიკორძირამდე (ქუთაისიდან 55 კმ). 2-3 საათის განმავლობაში (25 კმ გაზაფხულზე / 16 კმ ზაფხულში) გაივლით ტვიშის კანიონს, გვირიშის ჩანჩქერსა და ლეგენდარული ხვამლის მთის კლდეების ძირს.\n\nტური ხელმისაწვდომია მთელი წლის განმავლობაში IRF გიდებით, სრული ნეოპრენის ეკიპირებით და სურვილისამებრ მდინარის პირას მწვადის პიკნიკით (+$18).",
    },
    highlights: {
      en: [
        "2-3 hours on the emerald Rioni River: 25 km (Spring) / 16 km (Summer) Chrebalo -> Nikordziri",
        "Paddle beneath dramatic Tvishi Canyon walls, Gvirishi Waterfall, and legendary Khvamli Mountain",
        "IRF-certified rafting guides + complete neoprene wetsuit, boots, helmet, life jacket & phone bag",
        "Round-trip transport from Kutaisi included; open year-round",
        "Optional riverside Georgian barbecue picnic (+$18/person)",
      ],
      ka: [
        "2-3 საათი რიონზე: 25 კმ (გაზაფხული) / 16 კმ (ზაფხული) ჭრებალო -> ნიკორძირი",
        "ტვიშის კანიონი, გვირიშისა და ნიკორძირის ჩანჩქერები და ხვამლის მთა",
        "IRF სერტიფიცირებული გიდები და სრული ეკიპირება (ნეოპრენი, ჩექმა, ჟილეტი, წყალგაუმტარი ჩანთა)",
        "ქუთაისიდან ორივე გზის ტრანსფერი შედის; მუშაობს მთელი წელი",
        "სურვილისამებრ ქართული მწვადის პიკნიკი (+$18/ადამიანზე)",
      ],
    },
    itinerary: {
      en: [
        { label: "09:30 - Departure", title: "Kutaisi -> Chrebalo River Base (55 km)", body: "Scenic morning drive north through the Rioni gorge to our Chrebalo put-in point." },
        { label: "11:00 - Gear & Briefing", title: "Full Neoprene Fitting & IRF Safety Briefing", body: "Suit up in full wetsuits, boots, helmets & life jackets and practice team paddling commands." },
        { label: "11:30 - River Descent", title: "2 - 3 Hours: Tvishi Canyon, Waterfalls & Khvamli Cliff", body: "Splash through fun Class II-III rapids with scenic pauses beneath waterfalls and Tvishi's dramatic canyon walls to Nikordziri." },
        { label: "14:30 - Picnic & Return", title: "Optional Riverside BBQ & Return to Kutaisi", body: "Change into dry clothes, enjoy an optional riverside barbecue (+$18), and return to Kutaisi by late afternoon." },
      ],
      ka: [
        { label: "09:30 - გასვლა", title: "ქუთაისი -> ჭრებალოს სტარტი (55 კმ)", body: "დილით გამგზავრება რიონის ხეობით სტარტის წერტილამდე." },
        { label: "11:00 - ინსტრუქტაჟი", title: "ნეოპრენის მორგება და IRF უსაფრთხოების ბრიფინგი", body: "სრული ეკიპირების ჩაცმა და გუნდური ნიჩბოსნობის ინსტრუქტაჟი." },
        { label: "11:30 - დაშვება", title: "2 - 3 სთ: ტვიშის კანიონი, ჩანჩქერები და ხვამლის მთა", body: "II-III კლასის ტალღები, გვირიშისა და ნიკორძირის ჩანჩქერები და ულამაზესი კანიონი." },
        { label: "14:30 - დაბრუნება", title: "სურვილისამებრ პიკნიკი და დაბრუნება ქუთაისში", body: "გამოცვლა, სურვილისამებრ მწვადის პიკნიკი (+$18) და დაბრუნება ქუთაისში." },
      ],
    },
    includes: {
      en: ["Round-trip transport from Kutaisi", "IRF-certified rafting guides", "Complete equipment: neoprene wetsuit, neoprene boots, helmet, life jacket, waterproof phone bag"],
      ka: ["ორივე გზის ტრანსფერი ქუთაისიდან", "IRF სერტიფიცირებული გიდები", "სრული ეკიპირება: ნეოპრენის კოსტიუმი, ჩექმა, ჩაფხუტი, ჟილეტი, ტელეფონის წყალგაუმტარი ჩანთა"],
    },
    excludes: {
      en: ["Optional barbecue picnic (+$18/person)", "Personal towel, swimwear, and travel insurance"],
      ka: ["სურვილისამებრ მწვადის პიკნიკი (+$18/ადამ.)", "პირსახოცი, საცურაო კოსტიუმი და დაზღვევა"],
    },
    gear: {
      en: ["Swimwear under wetsuit, towel, dry clothes & shoes", "Sunscreen in summer or thermal top under wetsuit in winter"],
      ka: ["საცურაო კოსტიუმი, პირსახოცი და მშრალი გამოსაცვლელი", "ზაფხულში მზისგან დამცავი, ზამთარში თერმო მაისური"],
    },
    faqs: {
      en: [
        { q: "Do I need prior rafting experience?", a: "No prior experience is required - our IRF-certified guides steer the boat and adapt the experience to your group." },
        { q: "Why is the route 25 km in Spring and 16 km in Summer?", a: "Higher spring snowmelt makes the Rioni flow faster so you cover 25 km in the same 2-3 hours; in summer's calmer water, 16 km delivers the exact same 2-3 hours of fun." },
        { q: "Can we really raft in winter?", a: "Yes! Thick full-body neoprene suits and boots keep you warm while snow-dusted cliffs frame the canyon." },
      ],
      ka: [
        { q: "საჭიროა თუ არა წინასწარი გამოცდილება?", a: "არა - გამოცდილება საჭირო არ არის, ნავს მართავს IRF სერტიფიცირებული გიდი." },
        { q: "რატომ არის გაზაფხულზე 25 კმ და ზაფხულზე 16 კმ?", a: "გაზაფხულზე მდინარე სწრაფია და 2-3 საათში 25 კმ იფარება, ზაფხულში კი 16 კმ სჭირდება იმავე 2-3 საათს." },
        { q: "ზამთარში მართლა შესაძლებელია რაფტინგი?", a: "დიახ, სქელი ნეოპრენის კოსტიუმი და ჩექმა სრულად იცავს სიცივისგან." },
      ],
    },
  },

  "winter-activities-in-georgia": {
    specs: {
      sectionHeading: { en: "Multi-activity expedition specs", ka: "ზამთრის ექსპედიციის მონაცემები" },
      labels: RAFTING_LABELS,
      distance: { en: "Ski + 15 km Raft + 55 m Canyon", ka: "სრიალი + 15 კმ რაფტ. + 55 მ კანიონი" },
      maxAltitude: { en: "Class II Raft · 3,100 m Ski", ka: "II კლასი · 3,100 მ სრიალი" },
      elevationGain: { en: "8 Days / 7 Nights", ka: "8 დღე / 7 ღამე" },
      bestWindow: { en: "Jan - Mar", ka: "იანვარი - მარტი" },
      stayStyle: { en: "7 Nights Hotels + Certified Crew", ka: "7 ღამე სასტუმრო + გიდები" },
      fitnessLevel: 3,
      whoIsItFor: {
        en: "Adrenaline lovers wanting the rarest winter triple-threat in Europe: Svaneti skiing, snowy Rioni winter rafting, and extreme 55 m Tkhopra canyoning.",
        ka: "ადრენალინის მოყვარულთათვის - უნიკალური ზამთრის ტრიო: სვანეთის სრიალი, ზამთრის რაფტინგი რიონზე და 55 მ თხოფრას კანიონინგი.",
      },
      cardChip: { en: "Ski · Winter Raft · 55 m Canyon", ka: "სრიალი · რაფტინგი · კანიონი" },
    },
    title: {
      en: "Winter Triple-Adventure in Georgia - Skiing, Rafting & Canyoning",
      ka: "ზამთრის ექსტრემალური ტრიო - სრიალი, რაფტინგი და კანიონინგი",
    },
    excerpt: {
      en: "One extraordinary 8-day winter itinerary combining 4 days of skiing in Svaneti (Hatsvali & Tetnuldi), 15 km winter rafting on the Rioni River, and 55 m Tkhopra Canyon canyoning.",
      ka: "8-დღიანი უნიკალური ზამთრის პროგრამა: 4 დღე სრიალი სვანეთში (ჰაწვალი, თეთნულდი), 15 კმ ზამთრის რაფტინგი რიონზე და თხოფრას 55 მ კანიონინგი.",
    },
    duration: { en: "8 Days / 7 Nights", ka: "8 დღე / 7 ღამე" },
    difficultyLabel: { en: "Challenging - Multi-Sport Winter", ka: "მომთხოვნი - ზამთრის მულტისპორტი" },
    overview: {
      en: "Where else in the world can you ski deep alpine powder in UNESCO Svaneti, paddle snow-lined rapids on the Rioni River beneath Khvamli Mountain, and rappel down a 55-meter waterfall in Samegrelo's Tkhopra Canyon - all in one seamless 8-day winter trip?\n\nBased out of Mestia (4 nights) and Kutaisi (3 nights), every transfer, hotel, safety briefing, full neoprene gear set, and certified instructor team is coordinated from airport arrival to departure.",
      ka: "უნიკალური 8-დღიანი ზამთრის თავგადასავალი, რომელიც ერთ პროგრამაში აერთიანებს 4 დღე სრიალს სვანეთში (ჰაწვალი და თეთნულდი), 15 კმ ზამთრის რაფტინგს რიონზე ხვამლის მთის ძირში და ექსტრემალურ კანიონინგს სამეგრელოში, თხოფრას 55-მეტრიან ჩანჩქერზე.\n\nპროგრამაში შედის აეროპორტისა და შიდა ტრანსფერები, 7 ღამე სასტუმროებში (4 მესტია, 3 ქუთაისი), სრული ნეოპრენის ეკიპირება და სერტიფიცირებული გიდები.",
    },
    highlights: {
      en: [
        "4 full days of skiing & freeriding in Svaneti (Hatsvali, Tetnuldi, Adishi & Ushguli)",
        "15 km winter whitewater rafting (Class II) on the Rioni River with full neoprene gear & lunch",
        "Extreme winter canyoning at Tkhopra Canyon in Samegrelo featuring a 55 m waterfall rappel",
        "7 nights in comfortable hotels with breakfast (4 nights Mestia + 3 nights Kutaisi)",
        "All airport & intercity transfers plus Svanetian and Imeretian hospitality",
      ],
      ka: [
        "4 დღე სრიალი და ფრირაიდი სვანეთში (ჰაწვალი, თეთნულდი, უშგული)",
        "15 კმ ზამთრის რაფტინგი რიონზე (II კლასი) სრული ნეოპრენით და ლანჩით",
        "ექსტრემალური კანიონინგი თხოფრას კანიონში (55 მ ჩანჩქერი)",
        "7 ღამე სასტუმროებში საუზმით (4 მესტია + 3 ქუთაისი)",
        "ყველა ტრანსფერი და სერტიფიცირებული ინსტრუქტორების გუნდი",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival & Scenic Winter Transfer to Mestia", body: "Airport pickup and transfer into snow-draped Upper Svaneti. Check-in to your Mestia hotel." },
        { label: "Days 2 - 4", title: "Skiing & Freeriding in Hatsvali, Tetnuldi & Ushguli", body: "Three full days skiing Svaneti's powder slopes (Hatsvali & Tetnuldi) plus an optional cultural/freeride day in medieval Ushguli." },
        { label: "Day 5", title: "Morning Ski & Transfer to Kutaisi", body: "Final morning runs in Svaneti and afternoon scenic drive down to Imereti's historic capital, Kutaisi." },
        { label: "Day 6", title: "Winter Whitewater Rafting on the Rioni River (15 km)", body: "Suit up in thick neoprene for a 15 km Class II winter descent beneath snowy Khvamli Mountain, followed by a hot riverside lunch." },
        { label: "Day 7", title: "Extreme Canyoning at Tkhopra Canyon (55 m Waterfall)", body: "Guided by 2 certified canyoning instructors, descend Samegrelo's dramatic Tkhopra Canyon including its iconic 55-meter waterfall." },
        { label: "Day 8", title: "Breakfast & Airport Departure", body: "Breakfast in Kutaisi and private transfer to the airport." },
      ],
      ka: [
        { label: "დღე 1", title: "ჩამოსვლა და ტრანსფერი მესტიაში", body: "აეროპორტში დახვედრა და გამგზავრება თოვლიან სვანეთში." },
        { label: "დღეები 2 - 4", title: "სრიალი და ფრირაიდი ჰაწვალსა და თეთნულდზე", body: "3 სრული სასრიალო დღე სვანეთში და სურვილისამებრ გასვლა უშგულში." },
        { label: "დღე 5", title: "დილის სრიალი და დაბრუნება ქუთაისში", body: "დილის დაშვებები და შუადღის შემდეგ გადასვლა ქუთაისში." },
        { label: "დღე 6", title: "ზამთრის რაფტინგი რიონზე (15 კმ, II კლასი)", body: "სრული ნეოპრენით დაშვება ხვამლის მთის ძირში და ცხელი ლანჩი." },
        { label: "დღე 7", title: "ექსტრემალური კანიონინგი თხოფრაზე (55 მ ჩანჩქერი)", body: "2 სერტიფიცირებულ გიდთან ერთად თხოფრას კანიონის გავლა." },
        { label: "დღე 8", title: "საუზმე და ტრანსფერი აეროპორტში", body: "საუზმე ქუთაისში და გაცილება აეროპორტში." },
      ],
    },
    includes: {
      en: ["Airport & all internal transfers", "7 nights hotels + breakfast (4 Mestia, 3 Kutaisi)", "Winter rafting with full neoprene gear & lunch", "Tkhopra canyoning with 2 certified guides, full gear & snacks"],
      ka: ["აეროპორტის და ყველა შიდა ტრანსფერი", "7 ღამე სასტუმრო საუზმით (4 მესტია, 3 ქუთაისი)", "ზამთრის რაფტინგი სრული ეკიპირებით და ლანჩით", "თხოფრას კანიონინგი 2 გიდით და ეკიპირებით"],
    },
    excludes: {
      en: ["Ski passes and ski/snowboard rentals in Mestia", "Dinners and personal winter adventure insurance"],
      ka: ["სქი-პასები და თხილამურების ქირაობა მესტიაში", "ვახშმები და სამოგზაურო დაზღვევა"],
    },
    gear: {
      en: ["Ski/snowboard clothing & goggles", "Swimwear, thermal base layer, and sturdy shoes that can get wet for canyoning/rafting"],
      ka: ["სათხილამურო ტანსაცმელი და სათვალე", "საცურაო კოსტიუმი, თერმო ფენა და სველი ფეხსაცმელი კანიონისთვის"],
    },
    faqs: {
      en: [
        { q: "How is pricing calculated for this custom multi-sport trip?", a: "Because hotel class, group size, and ski-guide options vary widely in winter, send us your dates and group size for a tailored quote within 24 hours." },
        { q: "Do we need prior canyoning experience for Tkhopra's 55 m waterfall?", a: "Our 2 certified guides control your belay on every rappel; good fitness and comfort with heights are recommended." },
        { q: "Which airport is best to fly into?", a: "Kutaisi International Airport (KUT) is closest to both Svaneti and Imereti, though Tbilisi (TBS) transfers can also be arranged." },
      ],
      ka: [
        { q: "როგორ ითვლება ამ ზამთრის ტურის ფასი?", a: "ჯგუფის ზომის, სასტუმროს კლასისა და თარიღების მიხედვით ინდივიდუალურად გიანგარიშებთ 24 საათში." },
        { q: "საჭიროა თუ არა კანიონინგის გამოცდილება 55 მ ჩანჩქერისთვის?", a: "2 სერტიფიცირებული გიდი სრულად აზღვევს თითოეულ დაშვებას; სასურველია კარგი ფიზიკური ფორმა." },
        { q: "რომელ აეროპორტში ჯობს ჩამოფრენა?", a: "ყველაზე ახლოსაა ქუთაისის აეროპორტი (KUT), თუმცა თბილისიდანაც შესაძლებელია ტრანსფერი." },
      ],
    },
  },
};
