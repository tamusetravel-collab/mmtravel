import type { BilingualText } from "@/data/pricing";
import type { TourEditorialContent } from "@/data/trekkingEditorial";

const CULTURAL_LABELS: [BilingualText, BilingualText, BilingualText, BilingualText, BilingualText] = [
  { en: "Route & Regions", ka: "მარშრუტი და რეგიონები" },
  { en: "Pace & Access", ka: "ტემპი და სირთულე" },
  { en: "Transport Class", ka: "ტრანსპორტი" },
  { en: "Best Season", ka: "საუკეთესო პერიოდი" },
  { en: "Hotel Style", ka: "სასტუმრო" },
];

const culturalGear = {
  en: [
    "Comfortable walking shoes for cobbled Old Towns, monasteries & canyon boardwalks",
    "Light shawl / scarf for visiting historic Georgian Orthodox churches",
    "Layered clothing for mountain viewpoints + sun hat & refillable water bottle",
  ],
  ka: [
    "კომფორტული სასეირნო ფეხსაცმელი ძველი უბნებისა და კანიონებისთვის",
    "მსუბუქი თავსაბურავი ეკლესია-მონასტრების მოსანახულებლად",
    "მრავალფენიანი ტანსაცმელი მთის გაჩერებებისთვის და მზისგან დამცავი",
  ],
};

const culturalFaqs = (city: string, cityKa: string) => ({
  en: [
    {
      q: "Can we upgrade from 3-star to 4-star or 5-star hotels, or book without hotels?",
      a: "Yes! Use the Accommodation selector right inside our calculator to switch instantly between 3★, 4★, 5★/Luxury, or No Hotel (transport + guide only).",
    },
    {
      q: "Is this a private tour or a shared bus?",
      a: "Private departures tailored to your exact group size (from 2 to 10+ guests). Small groups (2-4) travel with a licensed English-speaking driver-guide; groups of 5+ include both a dedicated driver and licensed cultural guide.",
    },
    {
      q: `Are airport transfers in ${city} available?`,
      a: `Yes - check the calculator and inclusions list for ${city} airport pick-up & drop-off, or add it in one click.`,
    },
  ],
  ka: [
    {
      q: "შეგვიძლია 3★ სასტუმრო შევცვალოთ 4★, 5★-ით ან სასტუმროს გარეშე?",
      a: "დიახ! კალკულატორში ერთი კლიკით ირჩევთ 3★, 4★, 5★ სასტუმროს ან „სასტუმროს გარეშე“ ვარიანტს.",
    },
    {
      q: "ინდივიდუალური ტურია თუ საერთო ავტობუსი?",
      a: "ტური მორგებულია თქვენს ჯგუფზე (2-დან 10+ ადამიანამდე). 2-4 სტუმარზე მუშაობს ლიცენზირებული მძღოლი-გიდი, 5+ სტუმარზე კი ცალკე მძღოლი და ლიცენზირებული გიდი.",
    },
    {
      q: `არის თუ არა აეროპორტის ტრანსფერი ${cityKa}?`,
      a: `დიახ, ${cityKa} აეროპორტის დახვედრა და გაცილება ხელმისაწვდომია (საბაზისოში ან კალკულატორში).`,
    },
  ],
});

export const culturalEditorial: Record<string, TourEditorialContent> = {
  /* 1. AUTHENTIC RACHA - GHEBI (Prices/tiers strictly untouched) */
  "authentic-racha-village-life-in-ghebi": {
    specs: {
      sectionHeading: { en: "Slow-travel retreat specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "Upper Racha · Ghebi (1,350 m)", ka: "ზემო რაჭა · ღები (1,350 მ)" },
      maxAltitude: { en: "Easy · Slow Travel & Crafts", ka: "მარტივი · Slow Travel" },
      elevationGain: { en: "4x4 Overland + Horses + Transfers", ka: "4x4 ოვერლენდი + ცხენები" },
      bestWindow: { en: "May - Oct", ka: "მაისი - ოქტომბერი" },
      stayStyle: { en: "6 Nights Family Homestays (Full Board)", ka: "6 ღამე საოჯახო მასპინძლობა" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Cultural & culinary travelers, families, and groups (6-30) craving authentic Georgian village life, bread baking, wine, horseback rides, and unhurried mountain beauty.",
        ka: "კულტურის, გასტრონომიისა და slow travel-ის მოყვარული ჯგუფებისთვის (6-30 ადამ.) - ნამდვილი რაჭული სოფლის ცხოვრება და მასტერკლასები.",
      },
      cardChip: { en: "7 Days · Slow Travel · Ghebi", ka: "7 დღე · ზემო რაჭა · ღები" },
    },
    title: {
      en: "Authentic Racha: Village Life in Ghebi - 7-Day Mountain Retreat",
      ka: "ავთენტური რაჭა: სოფელი ღები - 7-დღიანი ტური ზემო რაჭაში",
    },
    excerpt: {
      en: "Seven unhurried days of 'simple luxury' in Upper Racha's 5,000-year-old mountain village of Ghebi (1,350 m): family homestays, tone bread baking, 4x4 villages, horseback riding, and full-board Rachian cuisine.",
      ka: "7-დღიანი ექსკლუზიური პროგრამა ზემო რაჭაში, სოფელ ღებში (1,350 მ): საოჯახო მასპინძლობა, კულინარიული მასტერკლასები, 4x4 ოვერლენდი, ცხენები და სრული კვება.",
    },
    duration: { en: "7 Days / 6 Nights", ka: "7 დღე / 6 ღამე" },
    difficultyLabel: { en: "Easy - Slow Travel & Family Friendly", ka: "მარტივი - Slow Travel და ოჯახური" },
    overview: {
      en: "Step off the tourist highway into Upper Racha's remote Rioni River gorge and experience Georgian mountain life from the inside. In the 5,000-year-old village of Ghebi (1,350 m), guests aren't passive observers - you bake fresh bread in clay tone ovens, forage wild herbs and mountain teas, cook traditional Rachian dishes with your host family, ride horses across alpine meadows, and explore forgotten villages like Gona, Chiora, and Notsara by 4x4.\n\nEverything is full-board and deeply personal - authentic 'simple luxury' designed for private or semi-private groups of 6 to 30 travelers.",
      ka: "„ავთენტური რაჭა“ არის 7-დღიანი slow travel პროგრამა ზემო რაჭის უძველეს სოფელ ღებში (1,350 მ). აქ სტუმრები მხოლოდ დამკვირვებლები არ არიან - ადგილობრივ ოჯახებთან ერთად აცხობენ თონის პურს, ამზადებენ რაჭულ კერძებს, კრეფენ მთის ჩაის მცენარეებს, ჯირითობენ ალპურ მდელოებზე და 4x4-ით სტუმრობენ გონას, ჭიორასა და ნოწარას.\n\nფორმატი: სრული კვება (Full Board), კერძო ან ჯგუფური გამგზავრება 6-დან 30 ადამიანამდე.",
    },
    highlights: {
      en: [
        "6 nights in handpicked local family homestays in Ghebi with full-board seasonal Rachian cuisine",
        "Hands-on cultural & culinary workshops: tone bread baking, Rachian dishes, herb foraging & herbal teas",
        "4x4 overland excursions to historic Upper Racha villages: Gona, Chiora, Tevresho & Notsara",
        "Guided horseback riding across alpine meadows and gentle forest trails",
        "Bronze Age heritage sites, 10th-11th century stone churches, towers & mineral springs",
      ],
      ka: [
        "6 ღამე შერჩეულ რაჭულ ოჯახებში სრული ადგილობრივი კვებით (Full Board)",
        "კულინარიული მასტერკლასები: თონის პური, რაჭული კერძები, მთის ჩაი და სოკოს/ბალახეულის შეგროვება",
        "4x4 ექსკურსიები გონაში, ჭიორაში, თევრეშოსა და ნოწარაში",
        "საცხენოსნო გასეირნება და მსუბუქი ტყის ბილიკები",
        "ბრინჯაოს ხანის მემკვიდრეობა, X-XI საუკუნეების ეკლესიები და მინერალური წყლები",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival in Upper Racha & Ghebi Family Welcome", body: "Scenic transfer along the Rioni valley into Ghebi (1,350 m). Meet your host families and celebrate with a traditional Rachian welcome supra." },
        { label: "Days 2 - 3", title: "Village Culinary Workshops, Tone Bread & Forest Walks", body: "Bake bread in clay ovens, forage mountain herbs, prepare seasonal Rachian specialties, and enjoy gentle guided hikes through Rioni pine forests and picnics." },
        { label: "Days 4 - 5", title: "4x4 Overland to Gona & Chiora + Alpine Horseback Riding", body: "Explore remote Upper Racha stone villages (Gona, Chiora, Tevresho, Notsara) by 4x4 and ride local mountain horses across wide alpine pastures." },
        { label: "Day 6", title: "Ancient Churches, Mineral Springs & Farewell Feast", body: "Discover 10th-century chapels, defensive towers, and natural mineral springs before a festive farewell Rachian feast with local wine." },
        { label: "Day 7", title: "Morning Breakfast & Regional Departure Transfer", body: "Unhurried mountain breakfast and regional transfer back." },
      ],
      ka: [
        { label: "დღე 1", title: "ჩასვლა ზემო რაჭაში, სოფელ ღებში", body: "მგზავრობა რიონის ხეობით ღებში (1,350 მ), ოჯახებში დაბინავება და რაჭული სუფრა." },
        { label: "დღეები 2 - 3", title: "კულინარიული მასტერკლასები და ტყის ბილიკები", body: "თონეში პურის ცხობა, მთის ჩაის ნაზავები, რაჭული კერძები და მსუბუქი გასეირნება ბუნებაში." },
        { label: "დღეები 4 - 5", title: "4x4 გონა, ჭიორა, ნოწარა და საცხენოსნო ტური", body: "4x4 მოგზაურობა ზემო რაჭის ისტორიულ სოფლებში და ცხენებით გასეირნება ალპურ მდელოებზე." },
        { label: "დღე 6", title: "უძველესი ეკლესიები, მჟავე წყლები და გამოსამშვიდობებელი სუფრა", body: "X-XI სს. ეკლესიები, კოშკები, მინერალური წყლები და სადღესასწაულო ვახშამი." },
        { label: "დღე 7", title: "საუზმე და დაბრუნება", body: "დილის საუზმე და რეგიონიდან გამგზავრება." },
      ],
    },
    includes: {
      en: ["6 nights in selected local family homestays", "Full board (breakfast, lunch & dinner with seasonal local produce)", "Regional & local transfers + 4x4 overland transport", "Horseback riding and all cultural/culinary workshops"],
      ka: ["6 ღამე შერჩეულ ადგილობრივ ოჯახებში", "სრული კვება (საუზმე, სადილი, ვახშამი)", "რეგიონული და 4x4 ტრანსპორტირება", "ცხენებით გასეირნება და ყველა კულინარიული მასტერკლასი"],
    },
    excludes: {
      en: ["International flights and personal travel insurance"],
      ka: ["ავიაბილეთები და სამოგზაურო დაზღვევა"],
    },
    gear: culturalGear,
    faqs: {
      en: [
        { q: "What group sizes is Authentic Racha designed for?", a: "Private or semi-private groups of 6 to 30 guests, with tiered per-person pricing shown below." },
        { q: "Are activities suitable for families and all ages?", a: "Yes! Every walk, workshop, and horseback outing is gentle and completely optional." },
        { q: "Are vegetarian or special diets possible?", a: "Yes - Georgian village tables naturally abound with fresh vegetables, beans, herbs, dairy, and breads." },
      ],
      ka: [
        { q: "რა ზომის ჯგუფებისთვისაა პროგრამა?", a: "6-დან 30 ადამიანამდე კერძო ან ნახევრად-კერძო ჯგუფებისთვის." },
        { q: "შესაფერისია ოჯახებისთვის და ყველა ასაკისთვის?", a: "დიახ, ყველა აქტივობა მსუბუქი და მშვიდი ტემპისაა." },
        { q: "შესაძლებელია ვეგეტარიანული კვება?", a: "დიახ, რაჭული სამზარეულო მდიდარია ლობიანით, ბოსტნეულითა და რძის პროდუქტებით." },
      ],
    },
  },

  /* 2. KUTAISI - MARTVILI - BATUMI (3 Days) */
  "kutaisi-martvili-batumi": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "420 km · Imereti, Samegrelo, Adjara", ka: "420 კმ · იმერეთი, სამეგრელო, აჭარა" },
      maxAltitude: { en: "Easy · Canyons, Caves & Coast", ka: "მარტივი · კანიონები და ზღვა" },
      elevationGain: { en: "A/C Sedan / Minivan / Sprinter + 4WD", ka: "A/C ტრანსპორტი + მარტვილის 4WD" },
      bestWindow: { en: "Apr - Nov", ka: "აპრილი - ნოემბერი" },
      stayStyle: { en: "2 Nights Hotel (3★ / 4★ / 5★)", ka: "2 ღამე სასტუმრო (3★ / 4★ / 5★)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Short-break travelers landing in Kutaisi wanting western Georgia's greatest hits: Prometheus Cave, emerald Martvili Canyon, and subtropical Batumi.",
        ka: "ქუთაისში ჩამოსული სტუმრებისთვის, ვისაც 3 დღეში პრომეთეს მღვიმის, მარტვილის კანიონისა და ბათუმის ნახვა სურს.",
      },
      cardChip: { en: "3 Days · Caves & Coast", ka: "3 დღე · კანიონები და ზღვა" },
    },
    title: {
      en: "Kutaisi, Martvili Canyon & Batumi - 3-Day Western Georgia Highlights",
      ka: "ქუთაისი, მარტვილის კანიონი და ბათუმი - 3-დღიანი ტური",
    },
    excerpt: {
      en: "Three action-packed days across western Georgia from Kutaisi: illuminated Prometheus Cave, turquoise Martvili Canyon by 4WD, Batumi Botanical Garden, and Black Sea boulevard.",
      ka: "3-დღიანი მარშრუტი ქუთაისიდან: პრომეთეს მღვიმე, ზურმუხტისფერი მარტვილის კანიონი, ბათუმის ბოტანიკური ბაღი და შავი ზღვის ბულვარი.",
    },
    duration: { en: "3 Days / 2 Nights", ka: "3 დღე / 2 ღამე" },
    difficultyLabel: { en: "Easy - Family Friendly", ka: "მარტივი - ოჯახისთვის შესაფერისი" },
    overview: {
      en: "Maximize a long weekend in western Georgia with this seamless 3-day circuit starting and ending in Kutaisi. Walk through dramatic subterranean stalactite halls in Prometheus Cave, explore emerald waterfalls in Martvili Canyon (with local 4WD excursion included), and spend a sun-drenched day on the Black Sea coast visiting Batumi's subtropical Botanical Garden and seaside promenade.\n\nChoose 3★, 4★, 5★ hotels or transport-only right in our live calculator.",
      ka: "იდეალური 3-დღიანი მარშრუტი დასავლეთ საქართველოს მთავარი ღირსშესანიშნაობების სანახავად ქუთაისიდან: პრომეთეს მღვიმე, მარტვილის კანიონი (4WD ექსკურსიით), ბაგრატის ტაძარი და სუბტროპიკული ბათუმი ბოტანიკური ბაღით.\n\nკალკულატორში შეგიძლიათ აირჩიოთ 3★, 4★, 5★ სასტუმრო, ბილეთები, ვახშმები და აეროპორტის ტრანსფერი.",
    },
    highlights: {
      en: [
        "Walk 1.4 km inside illuminated Prometheus Cave's cathedral-sized stalactite chambers",
        "Emerald waterfalls, moss-draped gorges, and 4WD excursion in Martvili Canyon",
        "Subtropical Batumi Botanical Garden overlooking the Black Sea and historic boulevard",
        "UNESCO-era Kutaisi heritage: Bagrati Cathedral and vibrant Colchis Fountain",
        "Flexible 3★ / 4★ / 5★ hotel tiers, canyon tickets & wine tasting options in calculator",
      ],
      ka: [
        "პრომეთეს მღვიმის განათებული მიწისქვეშა დარბაზები",
        "მარტვილის კანიონის ზურმუხტისფერი ჩანჩქერები და 4WD ექსკურსია",
        "ბათუმის ბოტანიკური ბაღი და შავი ზღვის სანაპირო ბულვარი",
        "ქუთაისის ბაგრატის ტაძარი და ძველი უბნები",
        "3★ / 4★ / 5★ სასტუმროებისა და ბილეთების არჩევა კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Kutaisi Heritage, Bagrati Cathedral & Prometheus Cave", body: "Explore historic Kutaisi, Bagrati Cathedral panorama, and underground Prometheus Cave (optional boat ride). Overnight in Kutaisi." },
        { label: "Day 2", title: "Martvili Canyon & Local 4WD Waterfall Excursion", body: "Drive into Samegrelo for emerald Martvili Canyon walkways, optional boat ride, and local 4WD excursion to hidden highland falls. Overnight in Kutaisi." },
        { label: "Day 3", title: "Batumi Botanical Garden, Ali & Nino & Black Sea Boulevard", body: "Coastal excursion to lush Batumi Botanical Garden, Piazza, and seaside boulevard before evening return to Kutaisi." },
      ],
      ka: [
        { label: "დღე 1", title: "ქუთაისი, ბაგრატის ტაძარი და პრომეთეს მღვიმე", body: "ქუთაისის ისტორიული ცენტრი, ბაგრატი და პრომეთეს მღვიმე. ღამისთევა ქუთაისში." },
        { label: "დღე 2", title: "მარტვილის კანიონი და 4WD ექსკურსია", body: "მარტვილის კანიონის ჩანჩქერები, სურვილისამებრ ნავით გასეირნება და 4WD ტური. ღამისთევა ქუთაისში." },
        { label: "დღე 3", title: "ბათუმის ბოტანიკური ბაღი და შავი ზღვის სანაპირო", body: "ბოტანიკური ბაღი, ძველი ბათუმი, ალი და ნინო და საღამოს დაბრუნება ქუთაისში." },
      ],
    },
    includes: {
      en: ["Private A/C vehicle (sedan/minivan/minibus) + licensed guide", "2 nights Kutaisi hotel with daily breakfast (3★/4★/5★ in calculator)", "Local 4WD excursion in Martvili & bottled mineral water"],
      ka: ["კერძო A/C ტრანსპორტი და ლიცენზირებული გიდი", "2 ღამე ქუთაისის სასტუმროში საუზმით (3★/4★/5★)", "მარტვილის 4WD ექსკურსია და წყალი"],
    },
    excludes: {
      en: ["Entrance tickets & boat rides (addable in calculator)", "Lunches, dinners & Kutaisi airport transfers (addable in calculator)", "Travel insurance"],
      ka: ["შესასვლელი ბილეთები და ნავი (კალკულატორში)", "სადილი/ვახშამი და აეროპორტის ტრანსფერი (კალკულატორში)", "დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Kutaisi", "ქუთაისში"),
  },

  /* 3. TBILISI, MTSKHETA & KAKHETI (4 Days) */
  "tbilisi-kakheti": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "380 km · Tbilisi, Mtskheta, Kakheti", ka: "380 კმ · თბილისი, მცხეთა, კახეთი" },
      maxAltitude: { en: "Easy · UNESCO Heritage & Wine", ka: "მარტივი · იუნესკო და ღვინო" },
      elevationGain: { en: "A/C Sedan / Minivan / Sprinter", ka: "კომფორტული A/C ტრანსპორტი" },
      bestWindow: { en: "Year-round (Harvest: Sep-Oct)", ka: "მთელი წელი (რთველი: სექტ.-ოქტ.)" },
      stayStyle: { en: "3 Nights Tbilisi Hotel (3★ / 4★ / 5★)", ka: "3 ღამე თბილისში (3★ / 4★ / 5★)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "First-time visitors to Georgia, wine enthusiasts, and couples seeking UNESCO cathedrals, Old Tbilisi charm, and 8,000-year-old Kakheti qvevri winemaking.",
        ka: "საქართველოს პირველი სტუმრებისთვის, ღვინის მოყვარულთათვის და წყვილებისთვის - ძველი თბილისი, მცხეთა და კახეთის მარნები.",
      },
      cardChip: { en: "4 Days · Wine & UNESCO", ka: "4 დღე · ღვინო და იუნესკო" },
    },
    title: {
      en: "Tbilisi, Mtskheta & Kakheti - 4-Day Heritage & Wine Journey",
      ka: "თბილისი, მცხეთა და კახეთი - 4-დღიანი კულტურული და ღვინის ტური",
    },
    excerpt: {
      en: "Explore Old Tbilisi's sulfur-bath district, UNESCO Mtskheta (Jvari & Svetitskhoveli), hilltop Sighnaghi, and Kvareli's 7 km Khareba Wine Tunnel - with TBS airport transfers included.",
      ka: "4-დღიანი პროგრამა თბილისის აეროპორტის ტრანსფერით: ძველი თბილისი, იუნესკოს მცხეთა, სიღნაღი, ბოდბე და ყვარლის ხარებას 7 კმ ღვინის გვირაბი.",
    },
    duration: { en: "4 Days / 3 Nights", ka: "4 დღე / 3 ღამე" },
    difficultyLabel: { en: "Easy - Year-Round Culture & Wine", ka: "მარტივი - მთელი წელი" },
    overview: {
      en: "The quintessential introduction to Georgia's 8,000-year-old wine culture and ancient Silk Road capital. Based comfortably in Tbilisi for 3 nights with airport transfers included, stroll Old Tbilisi's carved wooden balconies and Narikala Fortress, visit UNESCO-listed Jvari Monastery and Svetitskhoveli Cathedral in ancient Mtskheta, and spend an unforgettable day in Kakheti touring Sighnaghi's 4.5 km fortress walls and Kvareli's subterranean Khareba Wine Tunnel.\n\nCustomize hotel star rating, wine tastings, and traditional Georgian Supra dinners directly in the calculator.",
      ka: "საქართველოს 8000-წლიანი ღვინის კულტურისა და ისტორიული მემკვიდრეობის საუკეთესო გაცნობა 4 დღეში. თბილისის აეროპორტის დახვედრით და 3 ღამე თბილისის სასტუმროში მოინახულებთ ძველ თბილისს, ნარიყალას, იუნესკოს მცხეთას (ჯვარი და სვეტიცხოველი), ბოდბეს, სიღნაღსა და ყვარლის 7 კმ ღვინის გვირაბს.",
    },
    highlights: {
      en: [
        "Guided Old Tbilisi walking tour: Abanotubani sulfur baths, Narikala Fortress & Bridge of Peace",
        "UNESCO Mtskheta: 6th-century Jvari Monastery & 11th-century Svetitskhoveli Cathedral",
        "Full Kakheti wine day: Bodbe Monastery, Sighnaghi 'City of Love' & Alazani Valley views",
        "Visit Winery Khareba's dramatic 7 km rock-carved wine tunnel in Kvareli",
        "Tbilisi (TBS) airport pick-up & drop-off transfers included; 3★/4★/5★ hotels in calculator",
      ],
      ka: [
        "ძველი თბილისი: აბანოთუბანი, ნარიყალა, მეიდანი და მშვიდობის ხიდი",
        "იუნესკოს მცხეთა: ჯვრის მონასტერი (VI ს.) და სვეტიცხოველი (XI ს.)",
        "კახეთის ღვინის ტური: ბოდბე, სიღნაღის ციხე-გალავანი და ალაზნის ველი",
        "ყვარლის ხარებას 7 კმ-იანი კლდეში ნაკვეთი ღვინის გვირაბი",
        "თბილისის აეროპორტის (TBS) ტრანსფერები შედის ფასში",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival at Tbilisi Airport & Evening Old Town Stroll", body: "Private TBS airport pickup, hotel check-in, and relaxed evening orientation in Old Tbilisi." },
        { label: "Day 2", title: "Old Tbilisi Discovery & UNESCO Mtskheta", body: "Morning tour of Metekhi, Narikala, Abanotubani sulfur baths, and Rustaveli Avenue; afternoon drive to Jvari Monastery and Svetitskhoveli Cathedral in ancient Mtskheta." },
        { label: "Day 3", title: "Kakheti Wine Country: Bodbe, Sighnaghi & Kvareli Wine Tunnel", body: "Full-day journey into Kakheti: Bodbe Convent, walk Sighnaghi's 4.5 km medieval ramparts, and visit Winery Khareba's Kvareli tunnel (optional tasting add-on in calculator)." },
        { label: "Day 4", title: "Free Morning & Tbilisi Airport Transfer", body: "Morning souvenir shopping at Dry Bridge Market or local cafes before private transfer to Tbilisi Airport." },
      ],
      ka: [
        { label: "დღე 1", title: "დახვედრა თბილისის აეროპორტში", body: "აეროპორტიდან ტრანსფერი სასტუმროში და საღამოს გასეირნება ძველ თბილისში." },
        { label: "დღე 2", title: "ძველი თბილისი და იუნესკოს მცხეთა", body: "მეტეხი, ნარიყალა, აბანოთუბანი, შემდეგ ჯვრის მონასტერი და სვეტიცხოვლის ტაძარი." },
        { label: "დღე 3", title: "კახეთი: ბოდბე, სიღნაღი და ყვარლის ღვინის გვირაბი", body: "ბოდბის მონასტერი, სიღნაღის 4.5 კმ გალავანი და მეღვინეობა ხარებას გვირაბი ყვარელში." },
        { label: "დღე 4", title: "თავისუფალი დილა და გაცილება აეროპორტში", body: "მშრალი ხიდი / სუვენირები და კერძო ტრანსფერი თბილისის აეროპორტში." },
      ],
    },
    includes: {
      en: ["Tbilisi Airport (TBS) pick-up & drop-off transfers", "Private A/C vehicle + licensed English-speaking guide", "3 nights Tbilisi hotel with breakfast (3★/4★/5★ in calculator)"],
      ka: ["თბილისის აეროპორტის (TBS) დახვედრა და გაცილება", "კერძო A/C ტრანსპორტი და ლიცენზირებული გიდი", "3 ღამე თბილისის სასტუმროში საუზმით (3★/4★/5★)"],
    },
    excludes: {
      en: ["Winery Khareba wine tasting (addable in calculator)", "Lunches, dinners & single room supplement (addable in calculator)", "Travel insurance"],
      ka: ["ღვინის დეგუსტაცია (კალკულატორში)", "სადილები, ვახშმები და ერთადგილიანი ნომერი (კალკულატორში)", "დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Tbilisi", "თბილისში"),
  },

  /* 4. TBILISI, KAZBEGI & MTSKHETA (5 Days) */
  "tbilisi-kazbegi": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "420 km · Tbilisi, Mtskheta, Kazbegi", ka: "420 კმ · თბილისი, მცხეთა, ყაზბეგი" },
      maxAltitude: { en: "2,379 m (Cross Pass & Gergeti)", ka: "2,379 მ (ჯვრის უღელტეხილი)" },
      elevationGain: { en: "A/C Vehicle + Kazbegi 4WD", ka: "A/C ტრანსპორტი + ყაზბეგის 4WD" },
      bestWindow: { en: "Year-round", ka: "მთელი წელი" },
      stayStyle: { en: "4 Nights Hotels (2 Tbilisi, 2 Kazbegi)", ka: "4 ღამე (2 თბილისი, 2 ყაზბეგი)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Travelers wanting Georgia's two most iconic sights - Old Tbilisi and Mount Kazbek (5,054 m) - with two peaceful nights in the High Caucasus.",
        ka: "მათთვის, ვისაც ძველი თბილისისა და ყაზბეგის (გერგეტი, გველეთი, დარიალი) სრულყოფილად ნახვა სურს 2 ღამე მთაში გაჩერებით.",
      },
      cardChip: { en: "5 Days · Kazbegi 4WD", ka: "5 დღე · ყაზბეგი 4WD" },
    },
    title: {
      en: "Tbilisi, Kazbegi & Mtskheta - 5-Day Greater Caucasus Discovery",
      ka: "თბილისი, ყაზბეგი და მცხეთა - 5-დღიანი კავკასიონის ტური",
    },
    excerpt: {
      en: "Two nights in Tbilisi and two nights in Stepantsminda beneath Mount Kazbek (5,054 m): Georgian Military Highway, Ananuri, Gergeti Trinity, Gveleti Waterfalls & Dariali Gorge.",
      ka: "5-დღიანი ტური (2 ღამე თბილისი, 2 ღამე სტეფანწმინდა): ძველი თბილისი, მცხეთა, ანანური, გერგეტის სამება, გველეთის ჩანჩქერები და დარიალის ხეობა.",
    },
    duration: { en: "5 Days / 4 Nights", ka: "5 დღე / 4 ღამე" },
    difficultyLabel: { en: "Easy - Year-Round Mountain & City", ka: "მარტივი - მთელი წელი" },
    overview: {
      en: "Most day trips rush Kazbegi in a blur of highway hours. Staying two full nights in Stepantsminda lets you watch sunrise light hit Mount Kazbek (5,054 m) and explore far beyond Gergeti Trinity Church - reaching Gveleti Waterfalls, dramatic Dariali Gorge, and Sno Valley by 4WD.\n\nCombined with Old Tbilisi, UNESCO Mtskheta, Ananuri Fortress, and TBS airport transfers, this 5-day private itinerary is effortless in every season.",
      ka: "ყაზბეგში 2 სრული ღამისთევა გაძლევთ საშუალებას, აჩქარების გარეშე დატკბეთ მყინვარწვერის (5,054 მ) ხედებით და 4WD ექსკურსიებით მოინახულოთ გერგეტის სამება, გველეთის ჩანჩქერები და დარიალის ხეობა - ძველ თბილისთან და იუნესკოს მცხეთასთან ერთად.",
    },
    highlights: {
      en: [
        "2 full nights in Stepantsminda beneath Mount Kazbek (5,054 m) - no rushed day-trip pace",
        "4WD excursions included to Gergeti Trinity Church (2,170 m), Gveleti Waterfalls & Dariali Gorge",
        "Scenic Georgian Military Highway: Zhinvali Reservoir, Ananuri Fortress & Gudauri Friendship Monument",
        "Old Tbilisi walking tour & UNESCO Mtskheta (Jvari & Svetitskhoveli)",
        "Tbilisi (TBS) airport transfers + 3★/4★/5★ hotel selection in calculator",
      ],
      ka: [
        "2 სრული ღამე სტეფანწმინდაში მყინვარწვერის (5,054 მ) ხედით",
        "4WD ექსკურსიები გერგეტის სამებაზე, გველეთის ჩანჩქერებზე და დარიალის ხეობაში",
        "ჟინვალი, ანანურის ციხე და გუდაურის პანორამული გადმოსახედი",
        "ძველი თბილისი და იუნესკოს მცხეთა",
        "თბილისის აეროპორტის ტრანსფერები და 3★/4★/5★ სასტუმროების არჩევა",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival at Tbilisi Airport & Old Town Walk", body: "TBS airport pickup, check-in, and relaxed Old Tbilisi evening." },
        { label: "Day 2", title: "Old Tbilisi & UNESCO Mtskheta", body: "Full city heritage tour plus Jvari Monastery and Svetitskhoveli Cathedral. Overnight in Tbilisi." },
        { label: "Day 3", title: "Military Highway -> Ananuri -> Gudauri -> Kazbegi", body: "Drive north past Zhinvali Reservoir, Ananuri Fortress, and Cross Pass (2,379 m) to Stepantsminda. Sunset 4WD ascent to Gergeti Trinity Church." },
        { label: "Day 4", title: "Kazbegi 4WD: Gveleti Waterfalls, Dariali Gorge & Sno", body: "Explore thundering Gveleti Waterfalls, Dariali Gorge monastery, and Sno Valley stone sculptures. Second night in Stepantsminda." },
        { label: "Day 5", title: "Return to Tbilisi & Airport Departure", body: "Scenic morning drive back down from the Caucasus to Tbilisi Airport." },
      ],
      ka: [
        { label: "დღე 1", title: "დახვედრა თბილისში", body: "აეროპორტის ტრანსფერი და ძველი თბილისის საღამო." },
        { label: "დღე 2", title: "ძველი თბილისი და მცხეთა", body: "ძველი თბილისის ტური, ჯვრის მონასტერი და სვეტიცხოველი." },
        { label: "დღე 3", title: "ანანური -> გუდაური -> ყაზბეგი და გერგეტი", body: "ჟინვალი, ანანური, ჯვრის უღელტეხილი (2,379 მ) და 4WD ასვლა გერგეტის სამებაზე." },
        { label: "დღე 4", title: "გველეთის ჩანჩქერები, დარიალი და სნო", body: "4WD ექსკურსია გველეთის ჩანჩქერებზე, დარიალის ხეობაში და სნოში." },
        { label: "დღე 5", title: "დაბრუნება თბილისში / აეროპორტში", body: "დილით დაბრუნება თბილისში და გაცილება აეროპორტში." },
      ],
    },
    includes: {
      en: ["Tbilisi Airport (TBS) transfers", "Private A/C vehicle + licensed guide", "4 nights hotels with breakfast (2 Tbilisi, 2 Kazbegi)", "Local 4WD excursions in Kazbegi (Gergeti, Gveleti & Dariali)"],
      ka: ["თბილისის აეროპორტის (TBS) ტრანსფერები", "კერძო A/C ტრანსპორტი და ლიცენზირებული გიდი", "4 ღამე სასტუმრო საუზმით (2 თბილისი, 2 ყაზბეგი)", "4WD ექსკურსიები ყაზბეგში (გერგეტი, გველეთი, დარიალი)"],
    },
    excludes: {
      en: ["Lunches, dinners & wine tastings (addable in calculator)", "Single room supplement & travel insurance"],
      ka: ["სადილები, ვახშმები და დეგუსტაცია (კალკულატორში)", "ერთადგილიანი ნომერი და დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Tbilisi", "თბილისში"),
  },

  /* 5. BATUMI TO SVANETI (5 Days) */
  "batumi-svaneti": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "560 km · Adjara & Upper Svaneti", ka: "560 კმ · აჭარა და ზემო სვანეთი" },
      maxAltitude: { en: "2,100 m (UNESCO Ushguli)", ka: "2,100 მ (იუნესკოს უშგული)" },
      elevationGain: { en: "A/C Vehicle + Svaneti 4WD", ka: "A/C ტრანსპორტი + სვანეთის 4WD" },
      bestWindow: { en: "May - Oct", ka: "მაისი - ოქტომბერი" },
      stayStyle: { en: "4 Nights (3 Mestia, 1 Batumi)", ka: "4 ღამე (3 მესტია, 1 ბათუმი)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Black Sea visitors in Batumi wanting a comfortable 5-day escape into UNESCO Upper Svaneti's medieval watchtowers, Ushguli, and alpine glaciers.",
        ka: "ბათუმიდან ზემო სვანეთში კომფორტული 5-დღიანი მოგზაურობა: ენგურის ხეობა, მესტია, ჰაწვალი და იუნესკოს უშგული 4WD-ით.",
      },
      cardChip: { en: "5 Days · Sea to Ushguli", ka: "5 დღე · ზღვიდან უშგულამდე" },
    },
    title: {
      en: "Batumi to Svaneti - 5-Day Mestia & UNESCO Ushguli Mountain Tour",
      ka: "ბათუმიდან სვანეთში - 5-დღიანი მესტია და უშგულის ტური",
    },
    excerpt: {
      en: "Journey from the subtropical Black Sea coast up the dramatic Enguri Gorge to Mestia and UNESCO-listed Ushguli (2,100 m) with 4WD excursions included.",
      ka: "5-დღიანი მოგზაურობა ბათუმიდან ენგურის ხეობით მესტიასა და იუნესკოს უშგულში (2,100 მ) - 4WD ექსკურსიებით და სასტუმროებით.",
    },
    duration: { en: "5 Days / 4 Nights", ka: "5 დღე / 4 ღამე" },
    difficultyLabel: { en: "Easy - Mountain Sightseeing", ka: "მარტივი - სამთო კულტურული" },
    overview: {
      en: "Trade palm-lined Black Sea boulevards for glaciated 5,000-meter Caucasus peaks in a single scenic drive! Starting from Batumi, ascend past the towering Enguri Dam into UNESCO-protected Upper Svaneti for three full nights in Mestia.\n\nDiscover ancient Svan defensive towers, ride 4WD vehicles to high-altitude Ushguli beneath Mount Shkhara (5,193 m), take optional walks to Chalaadi Glacier or Hatsvali ridge, and finish with a final night back by the sea in Batumi.",
      ka: "ბათუმის სუბტროპიკული სანაპიროდან ერთ დღეში კავკასიონის 5000-მეტრიან მყინვარებში! ენგურჰესის გავლით ავდივართ მესტიაში (3 ღამე), 4WD-ით მოვივლით იუნესკოს უშგულს (2,100 მ) შხარას ძირში და ბოლო ღამეს კვლავ ბათუმში ვბრუნდებით.",
    },
    highlights: {
      en: [
        "Dramatic drive from subtropical Batumi past Enguri Dam up into Upper Svaneti",
        "3 nights in Mestia with Svaneti Museum, medieval towers & optional Hatsvali cable car",
        "Full-day 4WD excursion to UNESCO Ushguli (2,100 m) and 10th-century Lamaria Church",
        "Optional gentle walk toward Chalaadi Glacier or Shkhara Glacier valley",
        "Final night in Batumi; 3★/4★/5★ hotels & airport transfers selectable in calculator",
      ],
      ka: [
        "სუბტროპიკული ბათუმიდან ენგურის ხეობით ზემო სვანეთში ასვლა",
        "3 ღამე მესტიაში: მუზეუმი, კოშკები და ჰაწვალის ხედები",
        "სრული დღის 4WD ექსკურსია იუნესკოს უშგულში (2,100 მ) და ლამარიას ეკლესიაში",
        "სურვილისამებრ მსუბუქი გასეირნება ჭალაადის ან შხარას მყინვარზე",
        "ბოლო ღამე ბათუმში; 3★/4★/5★ სასტუმროები კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Batumi -> Enguri Dam -> Mestia", body: "Drive north past Zugdidi and the monumental Enguri Dam along the dramatic alpine gorge into Mestia. Overnight in Mestia." },
        { label: "Day 2", title: "Mestia Towers, Svaneti Museum & Hatsvali / Chalaadi", body: "Explore medieval Svan towers, Svaneti History Museum, and take a 4WD ride to Chalaadi Glacier trailhead or Hatsvali viewpoint." },
        { label: "Day 3", title: "Full-Day 4WD to UNESCO Ushguli & Shkhara View", body: "4WD mountain excursion to Europe's iconic stone-tower settlement Ushguli (2,100 m), Lamaria Church, and Shkhara Glacier valley." },
        { label: "Day 4", title: "Svaneti -> Return to Batumi Coast", body: "Morning departure from Mestia back down to the warm Black Sea breeze of Batumi. Evening seaside walk." },
        { label: "Day 5", title: "Batumi Breakfast & Departure", body: "Breakfast at your Batumi hotel and tour conclusion (optional airport transfer in calculator)." },
      ],
      ka: [
        { label: "დღე 1", title: "ბათუმი -> ენგურჰესი -> მესტია", body: "მგზავრობა ენგურის ხეობით მესტიაში. ღამისთევა მესტიაში." },
        { label: "დღე 2", title: "მესტიის მუზეუმი, კოშკები და ჰაწვალი / ჭალაადი", body: "მუზეუმი, კოშკები და 4WD გასვლა ჭალაადის ან ჰაწვალის მიმართულებით." },
        { label: "დღე 3", title: "4WD ექსკურსია იუნესკოს უშგულში (2,100 მ)", body: "სრული დღე უშგულში: ლამარიას ეკლესია, თამარის კოშკი და შხარას ხედი." },
        { label: "დღე 4", title: "მესტია -> დაბრუნება ბათუმში", body: "სვანეთიდან დაბრუნება ბათუმში და საღამოს გასეირნება ბულვარზე." },
        { label: "დღე 5", title: "საუზმე და გამგზავრება", body: "საუზმე ბათუმში და ტურის დასრულება." },
      ],
    },
    includes: {
      en: ["Private A/C vehicle + licensed guide", "4 nights hotels with breakfast (3 Mestia, 1 Batumi)", "4WD excursions in Mestia and Ushguli + bottled water"],
      ka: ["კერძო A/C ტრანსპორტი და გიდი", "4 ღამე სასტუმრო საუზმით (3 მესტია, 1 ბათუმი)", "4WD ექსკურსიები მესტიასა და უშგულში + წყალი"],
    },
    excludes: {
      en: ["Hatsvali cable car & museum entries", "Lunches, dinners & Batumi airport transfer (addable in calculator)", "Travel insurance"],
      ka: ["ჰაწვალის საბაგირო და მუზეუმები", "სადილები/ვახშმები და აეროპორტის ტრანსფერი (კალკულატორში)", "დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Batumi", "ბათუმში"),
  },

  /* 6. KUTAISI - BORJOMI - BAKURIANI - BATUMI (7 Days) */
  "kutaisi-bakuriani-batumi": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "780 km · Imereti, Borjomi, Adjara", ka: "780 კმ · იმერეთი, ბორჯომი, აჭარა" },
      maxAltitude: { en: "1,700 m (Bakuriani & Resorts)", ka: "1,700 მ (ბაკურიანი)" },
      elevationGain: { en: "A/C Vehicle + Borjomi 4WD", ka: "A/C ტრანსპორტი + ბორჯომის 4WD" },
      bestWindow: { en: "Year-round", ka: "მთელი წელი" },
      stayStyle: { en: "6 Nights Hotels (3★ / 4★ / 5★)", ka: "6 ღამე სასტუმრო (3★ / 4★ / 5★)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Families and leisure travelers flying into Kutaisi (KUT) wanting a complete 7-day mountains-to-Black-Sea holiday with mineral springs, caves, canyons, and coast.",
        ka: "ქუთაისის აეროპორტში ჩამოფრენილი ოჯახებისა და მოგზაურებისთვის - 7-დღიანი დასვენება მთიდან შავ ზღვამდე (ბორჯომი, ბაკურიანი, მარტვილი, ბათუმი).",
      },
      cardChip: { en: "7 Days · Mountains to Sea", ka: "7 დღე · მთიდან ზღვამდე" },
    },
    title: {
      en: "Kutaisi, Borjomi, Bakuriani & Batumi - 7-Day Mountains to Black Sea",
      ka: "ქუთაისი, ბორჯომი, ბაკურიანი და ბათუმი - 7-დღიანი ტური",
    },
    excerpt: {
      en: "A seamless 7-day western Georgia loop from Kutaisi Airport: Borjomi mineral park & 4WD forest springs, Bakuriani alpine resort, Martvili Canyon, Prometheus Cave, and sunny Batumi.",
      ka: "7-დღიანი პროგრამა ქუთაისის აეროპორტიდან: ბორჯომის პარკი და 4WD, ბაკურიანი, მარტვილის კანიონი, პრომეთეს მღვიმე და ბათუმი.",
    },
    duration: { en: "7 Days / 6 Nights", ka: "7 დღე / 6 ღამე" },
    difficultyLabel: { en: "Easy - Family & Year-Round", ka: "მარტივი - ოჯახური · მთელი წელი" },
    overview: {
      en: "Designed around Kutaisi International Airport (KUT) flights, this relaxed 7-day itinerary weaves together western Georgia's four favorite landscapes: pine-scented Borjomi mineral springs (with 4WD forest excursion), alpine Bakuriani mountain resort, emerald Samegrelo canyons & Prometheus Cave, and the vibrant Black Sea coast of Batumi.\n\nAirport transfers, 6 nights hotels with breakfast (3★/4★/5★ in calculator), private A/C transport, and local guide are all seamlessly arranged.",
      ka: "ქუთაისის აეროპორტზე (KUT) მორგებული 7-დღიანი კომფორტული მოგზაურობა აერთიანებს ბორჯომის მინერალურ წყლებსა და 4WD ტყის ექსკურსიას, ბაკურიანის მთის კურორტს, პრომეთეს მღვიმეს, მარტვილის კანიონსა და ბათუმის შავი ზღვის სანაპიროს.",
    },
    highlights: {
      en: [
        "Kutaisi International Airport (KUT) pick-up & drop-off transfers included",
        "Borjomi Central Mineral Park, warm forest sulfur pools & local 4WD excursion",
        "Alpine air and mountain activities in Bakuriani resort (1,700 m)",
        "Batumi Black Sea promenade, Botanical Garden & Makhuntseti Waterfall",
        "Prometheus Cave, Martvili Canyon, and historic Kutaisi",
      ],
      ka: [
        "ქუთაისის აეროპორტის (KUT) დახვედრა და გაცილება შედის",
        "ბორჯომის ცენტრალური პარკი, თბილი გოგირდის აუზები და 4WD ექსკურსია",
        "ბაკურიანის მთის კურორტი (1,700 მ)",
        "ბათუმის ბულვარი, ბოტანიკური ბაღი და მახუნცეთის ჩანჩქერი",
        "პრომეთეს მღვიმე, მარტვილის კანიონი და ქუთაისი",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Kutaisi Airport Arrival & Old City Walk", body: "KUT airport pickup, hotel check-in, and relaxed stroll past Colchis Fountain and Bagrati Cathedral." },
        { label: "Day 2", title: "Borjomi Mineral Park & 4WD Forest Excursion", body: "Drive to Borjomi Gorge, taste natural mineral water straight from the spring, and explore forest trails & thermal pools by 4WD." },
        { label: "Day 3", title: "Bakuriani Alpine Resort & Mountain Views", body: "Enjoy Bakuriani's crisp pine air, cable cars, and optional toboggan/horseback fun. Overnight in Borjomi/Bakuriani." },
        { label: "Day 4", title: "Drive to Black Sea Coast - Batumi Evening", body: "Cross scenic western Georgia to Batumi. Evening walk along the illuminated seaside boulevard and Ali & Nino sculpture." },
        { label: "Day 5", title: "Batumi Botanical Garden & Adjara Waterfalls", body: "Subtropical Botanical Garden in the morning, followed by Makhuntseti Waterfall and Queen Tamar's arched stone bridge." },
        { label: "Day 6", title: "Martvili Canyon & Prometheus Cave -> Kutaisi", body: "Return inland via emerald Martvili Canyon and underground Prometheus Cave. Final night in Kutaisi." },
        { label: "Day 7", title: "Breakfast & Kutaisi Airport Departure", body: "Breakfast and private transfer to Kutaisi International Airport." },
      ],
      ka: [
        { label: "დღე 1", title: "ქუთაისის აეროპორტში დახვედრა", body: "დახვედრა KUT აეროპორტში, დაბინავება და ბაგრატის ტაძარი." },
        { label: "დღე 2", title: "ბორჯომის პარკი და 4WD ექსკურსია", body: "ბორჯომის მინერალური წყლები და 4WD გასვლა გოგირდის თბილ აუზებზე." },
        { label: "დღე 3", title: "ბაკურიანის მთის კურორტი", body: "საბაგიროები, მთის პანორამები და დასვენება ბაკურიანში." },
        { label: "დღე 4", title: "გადასვლა ბათუმში", body: "მგზავრობა შავი ზღვის სანაპიროზე და საღამოს ბათუმის ბულვარი." },
        { label: "დღე 5", title: "ბოტანიკური ბაღი და მახუნცეთის ჩანჩქერი", body: "ბათუმის ბოტანიკური ბაღი, მახუნცეთი და თამარის ხიდი." },
        { label: "დღე 6", title: "მარტვილის კანიონი და პრომეთეს მღვიმე -> ქუთაისი", body: "მარტვილის კანიონი და პრომეთეს მღვიმე, დაბრუნება ქუთაისში." },
        { label: "დღე 7", title: "საუზმე და ტრანსფერი აეროპორტში", body: "გაცილება ქუთაისის საერთაშორისო აეროპორტში." },
      ],
    },
    includes: {
      en: ["Kutaisi Airport (KUT) transfers", "Private A/C vehicle + licensed guide", "6 nights hotels with daily breakfast (3★/4★/5★ in calculator)", "4WD excursion in Borjomi"],
      ka: ["ქუთაისის აეროპორტის (KUT) ტრანსფერები", "კერძო A/C ტრანსპორტი და ლიცენზირებული გიდი", "6 ღამე სასტუმრო საუზმით (3★/4★/5★)", "4WD ექსკურსია ბორჯომში"],
    },
    excludes: {
      en: ["Entrance tickets & optional boats/zipline (addable in calculator)", "Lunches, dinners & wine tasting (addable in calculator)", "Travel insurance"],
      ka: ["ბილეთები და დამატებითი აქტივობები (კალკულატორში)", "სადილები, ვახშმები და დეგუსტაცია", "დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Kutaisi", "ქუთაისში"),
  },

  /* 7. TBILISI - KAZBEGI - BORJOMI - BAKURIANI (7 Days) */
  "tbilisi-kazbegi-borjomi-bakuriani": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "820 km · Tbilisi, Kazbegi, Borjomi", ka: "820 კმ · თბილისი, ყაზბეგი, ბორჯომი" },
      maxAltitude: { en: "2,379 m (Cross Pass & Resorts)", ka: "2,379 მ (ჯვრის უღელტეხილი)" },
      elevationGain: { en: "A/C Vehicle + Gergeti 4WD", ka: "A/C ტრანსპორტი + გერგეტის 4WD" },
      bestWindow: { en: "Year-round", ka: "მთელი წელი" },
      stayStyle: { en: "6 Nights Hotels (3★ / 4★ / 5★)", ka: "6 ღამე სასტუმრო (3★ / 4★ / 5★)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Families and year-round travelers flying into Tbilisi wanting both the Greater Caucasus (Kazbegi) and the pine spa resorts of Borjomi & Bakuriani.",
        ka: "თბილისში ჩამოფრენილი ოჯახებისა და მოგზაურებისთვის - დიდი კავკასიონი (ყაზბეგი) და ბორჯომ-ბაკურიანის კურორტები ერთ 7-დღიან ტურში.",
      },
      cardChip: { en: "7 Days · Caucasus & Resorts", ka: "7 დღე · კავკასიონი და კურორტები" },
    },
    title: {
      en: "Tbilisi, Kazbegi, Borjomi & Bakuriani - 7-Day Caucasus & Resorts",
      ka: "თბილისი, ყაზბეგი, ბორჯომი და ბაკურიანი - 7-დღიანი ტური",
    },
    excerpt: {
      en: "A classic 7-day eastern & central Georgia holiday from Tbilisi Airport: Old Tbilisi, UNESCO Mtskheta, Gergeti Trinity 4WD in Kazbegi, Borjomi springs, and Bakuriani.",
      ka: "7-დღიანი კლასიკური ტური თბილისის აეროპორტიდან: ძველი თბილისი, მცხეთა, ყაზბეგი (გერგეტი 4WD), ბორჯომი და ბაკურიანი.",
    },
    duration: { en: "7 Days / 6 Nights", ka: "7 დღე / 6 ღამე" },
    difficultyLabel: { en: "Easy - Year-Round Family Classic", ka: "მარტივი - მთელი წელი" },
    overview: {
      en: "Experience both the Greater and Lesser Caucasus in one effortless 7-day private journey starting and ending at Tbilisi International Airport. Begin in atmospheric Old Tbilisi and UNESCO Mtskheta, ascend the Georgian Military Highway to Stepantsminda for a 4WD visit to Gergeti Trinity Church beneath Mount Kazbek (5,054 m), then unwind amid the healing pine forests of Borjomi and alpine Bakuriani.",
      ka: "7-დღიანი კომფორტული მოგზაურობა თბილისიდან, რომელიც აერთიანებს დიდ კავკასიონს (ყაზბეგი, გერგეტის სამება) და მცირე კავკასიონის კურორტებს (ბორჯომი და ბაკურიანი) - ძველ თბილისთან და იუნესკოს მცხეთასთან ერთად.",
    },
    highlights: {
      en: [
        "Tbilisi Airport (TBS) transfers + 6 nights hotels across Tbilisi, Kazbegi & Bakuriani",
        "4WD ascent to 14th-century Gergeti Trinity Church (2,170 m) facing Mount Kazbek",
        "Georgian Military Highway highlights: Ananuri Fortress, Zhinvali & Gudauri Panorama",
        "Borjomi Mineral Park springs & Bakuriani alpine pine resort",
        "Old Tbilisi sulfur-bath quarter & UNESCO Mtskheta cathedrals",
      ],
      ka: [
        "თბილისის აეროპორტის (TBS) ტრანსფერები და 6 ღამე სასტუმროებში",
        "4WD ასვლა გერგეტის სამებაზე (2,170 მ) მყინვარწვერის ხედით",
        "ანანურის ციხე, ჟინვალის წყალსაცავი და გუდაურის პანორამა",
        "ბორჯომის მინერალური პარკი და ბაკურიანის კურორტი",
        "ძველი თბილისი და იუნესკოს მცხეთა",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Tbilisi Airport Pickup & Old Town Evening", body: "Arrival at TBS airport, check-in, and introductory walk through Old Tbilisi." },
        { label: "Day 2", title: "Tbilisi City Heritage & UNESCO Mtskheta", body: "Narikala Fortress, Abanotubani, Jvari Monastery, and Svetitskhoveli Cathedral." },
        { label: "Days 3 - 4", title: "Ananuri -> Gudauri -> Kazbegi & Gergeti 4WD", body: "Drive the Military Highway to Stepantsminda, 4WD ascent to Gergeti Trinity Church, and full day exploring Kazbegi mountain valleys." },
        { label: "Days 5 - 6", title: "Borjomi Mineral Park & Bakuriani Alpine Resort", body: "Transfer to Borjomi springs and Bakuriani pine highlands for two relaxing resort days." },
        { label: "Day 7", title: "Return to Tbilisi & Airport Departure", body: "Scenic return to Tbilisi and airport drop-off." },
      ],
      ka: [
        { label: "დღე 1", title: "დახვედრა თბილისის აეროპორტში", body: "ტრანსფერი სასტუმროში და ძველი თბილისის საღამო." },
        { label: "დღე 2", title: "ძველი თბილისი და მცხეთა", body: "ნარიყალა, აბანოთუბანი, ჯვრის მონასტერი და სვეტიცხოველი." },
        { label: "დღეები 3 - 4", title: "ანანური -> გუდაური -> ყაზბეგი (გერგეტი 4WD)", body: "სამხედრო გზა, გერგეტის სამება 4WD-ით და ყაზბეგის ხეობები." },
        { label: "დღეები 5 - 6", title: "ბორჯომის პარკი და ბაკურიანი", body: "მინერალური წყლები და ბაკურიანის მთის კურორტი." },
        { label: "დღე 7", title: "დაბრუნება თბილისში / აეროპორტში", body: "დაბრუნება თბილისში და გაცილება აეროპორტში." },
      ],
    },
    includes: {
      en: ["Tbilisi Airport (TBS) transfers", "Private A/C vehicle + licensed guide", "6 nights hotels with breakfast (3★/4★/5★ in calculator)", "4WD ascent to Gergeti Trinity Church"],
      ka: ["თბილისის აეროპორტის (TBS) ტრანსფერები", "კერძო A/C ტრანსპორტი და ლიცენზირებული გიდი", "6 ღამე სასტუმრო საუზმით (3★/4★/5★)", "4WD ასვლა გერგეტის სამებაზე"],
    },
    excludes: {
      en: ["Lunches, dinners & wine tastings (addable in calculator)", "Optional Bakuriani toboggan / ski passes / entrance tickets", "Travel insurance"],
      ka: ["სადილები, ვახშმები და დეგუსტაცია", "ბაკურიანის საბაგირო / ბილეთები", "დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Tbilisi", "თბილისში"),
  },

  /* 8. BATUMI, MAKHUNTSETI & SVANETI (7 Days) */
  "batumi-mestia": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "640 km · Adjara & Upper Svaneti", ka: "640 კმ · აჭარა და ზემო სვანეთი" },
      maxAltitude: { en: "2,100 m (UNESCO Ushguli)", ka: "2,100 მ (იუნესკოს უშგული)" },
      elevationGain: { en: "A/C Vehicle + Svaneti 4WD", ka: "A/C ტრანსპორტი + სვანეთის 4WD" },
      bestWindow: { en: "May - Oct", ka: "მაისი - ოქტომბერი" },
      stayStyle: { en: "6 Nights (3 Batumi, 3 Mestia)", ka: "6 ღამე (3 ბათუმი, 3 მესტია)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Travelers flying into Batumi (BUS) wanting equal parts Black Sea relaxation (3 nights) and high Caucasus tower villages in Svaneti (3 nights).",
        ka: "ბათუმში ჩამოფრენილი სტუმრებისთვის - იდეალური ბალანსი: 3 ღამე შავ ზღვაზე (ბათუმი, მახუნცეთი) და 3 ღამე ზემო სვანეთში (მესტია, უშგული).",
      },
      cardChip: { en: "7 Days · Batumi + Svaneti", ka: "7 დღე · ბათუმი + სვანეთი" },
    },
    title: {
      en: "Batumi, Makhuntseti & Svaneti - 7-Day Black Sea to Ushguli",
      ka: "ბათუმი, მახუნცეთი და სვანეთი - 7-დღიანი ტური ზღვიდან უშგულამდე",
    },
    excerpt: {
      en: "Three nights on the Black Sea coast (Batumi, Botanical Garden & Makhuntseti Waterfall) paired with three nights in Upper Svaneti (Mestia, towers & UNESCO Ushguli 4WD).",
      ka: "7-დღიანი ტური ბათუმის აეროპორტიდან (3 ღამე ბათუმი + 3 ღამე მესტია): ბოტანიკური ბაღი, მახუნცეთი, ენგურჰესი და იუნესკოს უშგული 4WD-ით.",
    },
    duration: { en: "7 Days / 6 Nights", ka: "7 დღე / 6 ღამე" },
    difficultyLabel: { en: "Easy - Coast & High Mountains", ka: "მარტივი - ზღვა და მთა" },
    overview: {
      en: "Enjoy the ultimate contrast of Georgia in one relaxed week from Batumi Airport (BUS): spend three sun-soaked nights exploring Batumi's seaside promenade, subtropical Botanical Garden, and Adjara's Makhuntseti Waterfall, then journey up the dramatic Enguri Gorge for three unforgettable nights in medieval Mestia with 4WD excursions to UNESCO Ushguli beneath Mount Shkhara.",
      ka: "საქართველოს ყველაზე შთამბეჭდავი კონტრასტი ერთ კვირაში ბათუმის აეროპორტიდან (BUS): 3 ღამე შავი ზღვის სანაპიროზე (ბათუმი, ბოტანიკური ბაღი, მახუნცეთის ჩანჩქერი) და 3 ღამე ზემო სვანეთში (მესტია და უშგულის 4WD ექსკურსია).",
    },
    highlights: {
      en: [
        "Batumi Airport (BUS) pick-up & drop-off transfers included",
        "3 nights in Batumi: Botanical Garden, seaside boulevard, Makhuntseti Waterfall & Queen Tamar Bridge",
        "3 nights in Mestia: medieval Svan towers, Svaneti Museum & glacier viewpoints",
        "Full-day 4WD excursion to UNESCO-listed Ushguli (2,100 m) beneath Mount Shkhara",
        "Flexible 3★/4★/5★ hotels, dinners & wine tastings right in the calculator",
      ],
      ka: [
        "ბათუმის აეროპორტის (BUS) დახვედრა და გაცილება შედის",
        "3 ღამე ბათუმში: ბოტანიკური ბაღი, ბულვარი, მახუნცეთი და თამარის ხიდი",
        "3 ღამე მესტიაში: სვანური კოშკები და მუზეუმი",
        "სრული დღის 4WD ექსკურსია იუნესკოს უშგულში (2,100 მ)",
        "3★/4★/5★ სასტუმროების არჩევა კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Batumi Airport Arrival & Seaside Boulevard", body: "BUS airport pickup, check-in, and evening stroll along Batumi's palm-lined promenade." },
        { label: "Day 2", title: "Batumi Botanical Garden & Makhuntseti Waterfall", body: "Morning in the cliffside Botanical Garden, afternoon excursion to Makhuntseti Waterfall and medieval Queen Tamar arched bridge." },
        { label: "Day 3", title: "Batumi -> Enguri Dam -> Mestia (Upper Svaneti)", body: "Scenic ascent along Enguri reservoir into the high Caucasus peaks of Svaneti." },
        { label: "Day 4", title: "Mestia Heritage, Towers & Chalaadi / Hatsvali", body: "Svaneti Museum, Margiani Tower, and 4WD outing to Chalaadi Glacier bridge or Hatsvali ridge." },
        { label: "Day 5", title: "Full-Day 4WD to UNESCO Ushguli (2,100 m)", body: "Explore Ushguli's medieval towers, Lamaria Church, and Shkhara Glacier panorama." },
        { label: "Day 6", title: "Svaneti -> Return to Batumi Coast", body: "Descend back to the Black Sea for a relaxing final evening in Batumi." },
        { label: "Day 7", title: "Breakfast & Batumi Airport Departure", body: "Breakfast and private transfer to Batumi Airport." },
      ],
      ka: [
        { label: "დღე 1", title: "ბათუმის აეროპორტში დახვედრა", body: "ტრანსფერი სასტუმროში და საღამოს ბულვარი." },
        { label: "დღე 2", title: "ბოტანიკური ბაღი და მახუნცეთის ჩანჩქერი", body: "ბოტანიკური ბაღი, მახუნცეთის ჩანჩქერი და თამარის ხიდი." },
        { label: "დღე 3", title: "ბათუმი -> ენგურჰესი -> მესტია", body: "ენგურის ხეობით ასვლა ზემო სვანეთში." },
        { label: "დღე 4", title: "მესტიის მუზეუმი, კოშკები და ჰაწვალი / ჭალაადი", body: "სვანეთის მუზეუმი და 4WD გასვლა ჭალაადზე ან ჰაწვალზე." },
        { label: "დღე 5", title: "4WD ექსკურსია იუნესკოს უშგულში", body: "უშგულის კოშკები, ლამარია და შხარას ხედი." },
        { label: "დღე 6", title: "დაბრუნება ბათუმში", body: "მესტიიდან დაბრუნება ბათუმის სანაპიროზე." },
        { label: "დღე 7", title: "საუზმე და აეროპორტში გაცილება", body: "ტრანსფერი ბათუმის აეროპორტში." },
      ],
    },
    includes: {
      en: ["Batumi Airport (BUS) transfers", "Private A/C vehicle + licensed guide", "6 nights hotels with breakfast (3 Batumi, 3 Mestia)", "4WD excursions in Mestia and Ushguli"],
      ka: ["ბათუმის აეროპორტის (BUS) ტრანსფერები", "კერძო A/C ტრანსპორტი და გიდი", "6 ღამე სასტუმრო საუზმით (3 ბათუმი, 3 მესტია)", "4WD ექსკურსიები მესტიასა და უშგულში"],
    },
    excludes: {
      en: ["Lunches, dinners & optional zipline/shuttle/museum tickets", "Travel insurance"],
      ka: ["სადილები, ვახშმები და მუზეუმების ბილეთები", "დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Batumi", "ბათუმში"),
  },

  /* 9. BATUMI, MARTVILI, BORJOMI & BAKURIANI (7 Days) */
  "batumi-borjomi-bakuriani": {
    specs: {
      sectionHeading: { en: "Tour specifications", ka: "ტურის ტექნიკური მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "820 km · Adjara, Samegrelo, Borjomi", ka: "820 კმ · აჭარა, სამეგრელო, ბორჯომი" },
      maxAltitude: { en: "1,700 m (Bakuriani)", ka: "1,700 მ (ბაკურიანი)" },
      elevationGain: { en: "A/C Vehicle + Martvili & Borjomi 4WD", ka: "A/C ტრანსპორტი + 2×4WD" },
      bestWindow: { en: "Year-round", ka: "მთელი წელი" },
      stayStyle: { en: "6 Nights (Batumi, Kutaisi, Bakuriani)", ka: "6 ღამე (ბათუმი, ქუთაისი, ბაკურიანი)" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Families starting in Batumi wanting a rich 7-day circle linking the Black Sea, Martvili Canyon, Prometheus Cave, Borjomi springs, and Bakuriani.",
        ka: "ბათუმიდან 7-დღიანი ოჯახური მოგზაურობა: შავი ზღვა, მარტვილის კანიონი, პრომეთეს მღვიმე, ბორჯომი და ბაკურიანი.",
      },
      cardChip: { en: "7 Days · Coast & Canyons", ka: "7 დღე · ზღვა და კანიონები" },
    },
    title: {
      en: "Batumi, Martvili, Borjomi & Bakuriani - 7-Day Coast, Canyons & Mountains",
      ka: "ბათუმი, მარტვილი, ბორჯომი და ბაკურიანი - 7-დღიანი ტური",
    },
    excerpt: {
      en: "Seven days from Batumi combining subtropical Black Sea charm, Martvili Canyon & Borjomi 4WD excursions, Prometheus Cave, and alpine Bakuriani pine resorts.",
      ka: "7-დღიანი ტური ბათუმიდან: ბოტანიკური ბაღი, მარტვილის კანიონი (4WD), პრომეთეს მღვიმე, ბორჯომი (4WD) და ბაკურიანი.",
    },
    duration: { en: "7 Days / 6 Nights", ka: "7 დღე / 6 ღამე" },
    difficultyLabel: { en: "Easy - Family & Year-Round", ka: "მარტივი - ოჯახური · მთელი წელი" },
    overview: {
      en: "An effortless 7-day loop from Batumi blending coastal warmth, emerald canyons, underground caves, and pine-mountain resorts. With 4WD excursions included in BOTH Martvili and Borjomi, plus 6 nights across Batumi, Kutaisi, and Bakuriani, every day brings fresh scenery with zero long-distance fatigue.",
      ka: "კომფორტული 7-დღიანი წრიული ტური ბათუმიდან - აერთიანებს ზღვის სანაპიროს, მარტვილის კანიონსა და ბორჯომის 4WD ექსკურსიებს, პრომეთეს მღვიმესა და ბაკურიანის მთის ჰაერს.",
    },
    highlights: {
      en: [
        "Both Martvili Canyon 4WD AND Borjomi forest 4WD excursions included",
        "Batumi Botanical Garden, Black Sea promenade & Adjarian waterfalls",
        "Prometheus Cave and historic Kutaisi",
        "Borjomi Mineral Park springs & Bakuriani alpine pine resort",
        "6 nights hotels with breakfast (3★/4★/5★ options in calculator)",
      ],
      ka: [
        "4WD ექსკურსიები როგორც მარტვილში, ისე ბორჯომში შედის ფასში",
        "ბათუმის ბოტანიკური ბაღი, ბულვარი და აჭარის ჩანჩქერები",
        "პრომეთეს მღვიმე და ქუთაისი",
        "ბორჯომის მინერალური პარკი და ბაკურიანი",
        "6 ღამე სასტუმრო საუზმით (3★/4★/5★ კალკულატორში)",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Batumi Arrival, Botanical Garden & Promenade", body: "Explore Batumi's lush Botanical Garden and seaside boulevard. Overnight in Batumi." },
        { label: "Day 2", title: "Martvili Canyon 4WD & Kutaisi", body: "Drive inland to turquoise Martvili Canyon (4WD excursion included) and continue to Kutaisi." },
        { label: "Day 3", title: "Prometheus Cave -> Borjomi Mineral Park", body: "Morning tour of Prometheus Cave before driving to Borjomi Gorge for mineral springs and 4WD forest excursion." },
        { label: "Days 4 - 5", title: "Bakuriani Alpine Resort & Mountain Activities", body: "Two relaxing days in Bakuriani's crisp pine mountains with optional cable car and toboggan rides." },
        { label: "Day 6", title: "Return to Batumi & Coastal Evening", body: "Scenic return to Batumi for a farewell Black Sea evening." },
        { label: "Day 7", title: "Breakfast & Departure", body: "Breakfast in Batumi and tour conclusion." },
      ],
      ka: [
        { label: "დღე 1", title: "ბათუმი და ბოტანიკური ბაღი", body: "ბოტანიკური ბაღი და ბათუმის ბულვარი." },
        { label: "დღე 2", title: "მარტვილის კანიონი (4WD) და ქუთაისი", body: "მარტვილის კანიონი 4WD ექსკურსიით და ღამისთევა ქუთაისში." },
        { label: "დღე 3", title: "პრომეთეს მღვიმე -> ბორჯომი (4WD)", body: "პრომეთეს მღვიმე, ბორჯომის პარკი და 4WD გასვლა." },
        { label: "დღეები 4 - 5", title: "ბაკურიანის მთის კურორტი", body: "2 დღე ბაკურიანის ნაძვნარსა და საბაგიროებზე." },
        { label: "დღე 6", title: "დაბრუნება ბათუმში", body: "გამოსამშვიდობებელი საღამო შავი ზღვის სანაპიროზე." },
        { label: "დღე 7", title: "საუზმე და გამგზავრება", body: "საუზმე ბათუმში და ტურის დასრულება." },
      ],
    },
    includes: {
      en: ["Private A/C vehicle + licensed guide", "6 nights hotels with breakfast (3★/4★/5★ in calculator)", "4WD excursions in both Martvili and Borjomi + bottled water"],
      ka: ["კერძო A/C ტრანსპორტი და გიდი", "6 ღამე სასტუმრო საუზმით (3★/4★/5★)", "4WD ექსკურსიები მარტვილსა და ბორჯომში + წყალი"],
    },
    excludes: {
      en: ["Canyon/cave tickets, dinners & Batumi airport transfer (all addable in calculator)", "Travel insurance"],
      ka: ["ბილეთები, ვახშმები და აეროპორტის ტრანსფერი (კალკულატორში)", "დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Batumi", "ბათუმში"),
  },

  /* 10. 10-DAY GRAND GEORGIA TOUR */
  "10-day-georgia-tour": {
    specs: {
      sectionHeading: { en: "Grand tour specifications", ka: "დიდი ტურის მონაცემები" },
      labels: CULTURAL_LABELS,
      distance: { en: "1,350 km · East-to-West Georgia", ka: "1,350 კმ · მთელი საქართველო" },
      maxAltitude: { en: "2,379 m (Kazbegi to Black Sea)", ka: "2,379 მ (ყაზბეგიდან ზღვამდე)" },
      elevationGain: { en: "A/C Vehicle + Kazbegi & Borjomi 4WD", ka: "A/C ტრანსპორტი + 2×4WD" },
      bestWindow: { en: "Apr - Nov (All Year)", ka: "აპრილი - ნოემბერი (მთელი წელი)" },
      stayStyle: { en: "9 Nights Hotels + Main Tickets", ka: "9 ღამე სასტუმრო + მთავარი ბილეთები" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "First-time visitors wanting ALL of Georgia in one flagship 10-day route: Tbilisi, Kakheti wine country, Kazbegi mountains, Borjomi, Rabati Castle, Kutaisi canyons & Batumi.",
        ka: "მათთვის, ვისაც ერთ 10-დღიან ტურში მთელი საქართველოს ნახვა სურს: თბილისი, კახეთი, ყაზბეგი, ბორჯომი, რაბათი, პრომეთე, მარტვილი და ბათუმი.",
      },
      cardChip: { en: "10 Days · All of Georgia", ka: "10 დღე · მთელი საქართველო" },
    },
    title: {
      en: "10-Day Grand Georgia Tour - Tbilisi, Kakheti, Kazbegi, Borjomi & Batumi",
      ka: "10-დღიანი დიდი საქართველოს ტური - თბილისი, კახეთი, ყაზბეგი, ბორჯომი და ბათუმი",
    },
    excerpt: {
      en: "Our complete east-to-west Georgia masterpiece: Old Tbilisi, Kakheti wine valley, High Caucasus Kazbegi, Borjomi & Rabati Castle, Prometheus Cave, Martvili Canyon & Black Sea Batumi - with main tickets & airport transfers included.",
      ka: "სრული 10-დღიანი მარშრუტი აღმოსავლეთიდან შავ ზღვამდე: თბილისი, მცხეთა, კახეთი, ყაზბეგი, ბორჯომი, რაბათი, პრომეთე, მარტვილი და ბათუმი - მთავარი ბილეთებით და ტრანსფერებით.",
    },
    duration: { en: "10 Days / 9 Nights", ka: "10 დღე / 9 ღამე" },
    difficultyLabel: { en: "Easy - Complete Grand Circuit", ka: "მარტივი - სრული მარშრუტი" },
    overview: {
      en: "If you have ten days to fall in love with Georgia, this is the ultimate east-to-west grand circuit. Covering 1,350 km across seven distinct regions without rushing, you'll explore Old Tbilisi and UNESCO Mtskheta, taste Kakheti's ancient wine culture in Sighnaghi, climb by 4WD to Gergeti Trinity Church beneath Mount Kazbek, visit Borjomi's mineral springs and Rabati Castle, marvel at Prometheus Cave and Martvili Canyon, and finish by the subtropical Black Sea in Batumi.\n\nMain entrance tickets, airport transfers (TBS or KUT), Kazbegi & Borjomi 4WD transfers, and 9 nights hotels with breakfast (3★/4★/5★ in calculator) are all included.",
      ka: "საქართველოს სრული 10-დღიანი გრანდ ტური აღმოსავლეთიდან შავ ზღვამდე (1,350 კმ, 7 რეგიონი): ძველი თბილისი, მცხეთა, სიღნაღი და კახეთი, ყაზბეგი (გერგეტი 4WD), ბორჯომი (4WD), რაბათის ციხე, პრომეთეს მღვიმე, მარტვილის კანიონი და ბათუმი.\n\nფასში შედის აეროპორტის ტრანსფერები (TBS ან KUT), მთავარი შესასვლელი ბილეთები, 4WD ექსკურსიები და 9 ღამე სასტუმროებში (3★/4★/5★ კალკულატორში).",
    },
    highlights: {
      en: [
        "All-in-one east-to-west Georgia route: Tbilisi, Mtskheta, Kakheti, Kazbegi, Borjomi, Rabati, Kutaisi & Batumi",
        "Main entrance tickets included: Narikala cable car, Borjomi Park, Rabati Castle, Petra Fortress, Prometheus Cave & Martvili Canyon",
        "Both Kazbegi (Gergeti) and Borjomi local 4WD excursions included",
        "TBS or KUT airport transfers on arrival & departure + 9 nights hotels with breakfast",
        "Flexible 3★ / 4★ / 5★ hotels, dinners & Kakheti wine tasting right in the calculator",
      ],
      ka: [
        "მთელი საქართველო ერთ 10-დღიან მარშრუტში: თბილისიდან ბათუმამდე",
        "მთავარი ბილეთები შედის: ნარიყალა, ბორჯომის პარკი, რაბათი, პეტრა, პრომეთეს მღვიმე და მარტვილის კანიონი",
        "ყაზბეგისა და ბორჯომის 4WD ექსკურსიები შედის",
        "თბილისის (TBS) ან ქუთაისის (KUT) აეროპორტის ტრანსფერები + 9 ღამე სასტუმრო",
        "3★ / 4★ / 5★ სასტუმროები, ვახშმები და ღვინის დეგუსტაცია კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "Days 1 - 2", title: "Tbilisi Arrival, Old Town, Narikala & UNESCO Mtskheta", body: "Airport pickup, Old Tbilisi walking tour with Narikala cable car, plus Jvari Monastery and Svetitskhoveli Cathedral." },
        { label: "Day 3", title: "Kakheti Wine Country: Bodbe & Sighnaghi", body: "Explore Bodbe Convent, Sighnaghi's medieval walls, and Alazani Valley wineries." },
        { label: "Days 4 - 5", title: "Military Highway -> Ananuri -> Kazbegi & Gergeti 4WD", body: "Cross Pass (2,379 m), Gudauri Panorama, and 4WD ascent to Gergeti Trinity Church beneath Mount Kazbek." },
        { label: "Days 6 - 7", title: "Borjomi Mineral Park (4WD), Bakuriani & Rabati Castle", body: "Discover Borjomi springs, alpine Bakuriani, and the grand multicultural fortress of Rabati in Akhaltsikhe." },
        { label: "Days 8 - 9", title: "Prometheus Cave, Martvili Canyon, Petra Fortress & Batumi", body: "Subterranean Prometheus Cave, turquoise Martvili Canyon, seaside Petra Fortress, and two evenings on Batumi's Black Sea coast." },
        { label: "Day 10", title: "Breakfast & Departure Transfer (KUT / TBS)", body: "Final breakfast and private airport transfer." },
      ],
      ka: [
        { label: "დღეები 1 - 2", title: "თბილისი, ნარიყალა და იუნესკოს მცხეთა", body: "აეროპორტის დახვედრა, ძველი თბილისი საბაგიროთი, ჯვარი და სვეტიცხოველი." },
        { label: "დღე 3", title: "კახეთი: ბოდბე და სიღნაღი", body: "ბოდბის მონასტერი, სიღნაღი და კახეთის მარნები." },
        { label: "დღეები 4 - 5", title: "ანანური -> გუდაური -> ყაზბეგი (გერგეტი 4WD)", body: "სამხედრო გზა და 4WD ასვლა გერგეტის სამებაზე." },
        { label: "დღეები 6 - 7", title: "ბორჯომი (4WD), ბაკურიანი და რაბათის ციხე", body: "ბორჯომის პარკი, ბაკურიანი და ახალციხის რაბათის ციხე." },
        { label: "დღეები 8 - 9", title: "პრომეთეს მღვიმე, მარტვილის კანიონი, პეტრა და ბათუმი", body: "პრომეთეს მღვიმე, მარტვილის კანიონი, პეტრას ციხე და ბათუმის სანაპირო." },
        { label: "დღე 10", title: "საუზმე და აეროპორტში ტრანსფერი", body: "გაცილება ქუთაისის (KUT) ან თბილისის (TBS) აეროპორტში." },
      ],
    },
    includes: {
      en: [
        "Airport transfers on arrival & departure (Tbilisi TBS or Kutaisi KUT)",
        "Private A/C vehicle + licensed guide throughout all 10 days",
        "9 nights hotels with daily breakfast (3★/4★/5★ in calculator)",
        "Local 4WD excursions in Kazbegi (Gergeti) and Borjomi",
        "Main entrance tickets: Narikala cable car, Borjomi Park, Rabati Castle, Petra Fortress, Prometheus Cave & Martvili Canyon",
      ],
      ka: [
        "აეროპორტის ტრანსფერები (თბილისი TBS ან ქუთაისი KUT)",
        "კერძო A/C ტრანსპორტი და ლიცენზირებული გიდი 10 დღის განმავლობაში",
        "9 ღამე სასტუმრო საუზმით (3★/4★/5★ კალკულატორში)",
        "4WD ექსკურსიები ყაზბეგსა და ბორჯომში",
        "მთავარი ბილეთები: ნარიყალა, ბორჯომის პარკი, რაბათი, პეტრა, პრომეთე და მარტვილის კანიონი",
      ],
    },
    excludes: {
      en: ["Lunches, dinners & wine tastings (addable in calculator)", "Optional Martvili boat ride / Bakuriani toboggan & travel insurance"],
      ka: ["სადილები, ვახშმები და დეგუსტაცია (კალკულატორში)", "დამატებითი ნავი/ტობოგანი და დაზღვევა"],
    },
    gear: culturalGear,
    faqs: culturalFaqs("Tbilisi or Kutaisi", "თბილისში ან ქუთაისში"),
  },
};
