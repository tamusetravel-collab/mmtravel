import type { BilingualText } from "@/data/pricing";
import type { TourEditorialContent } from "@/data/trekkingEditorial";

const OVERLAND_LABELS: [BilingualText, BilingualText, BilingualText, BilingualText, BilingualText] = [
  { en: "4x4 Route", ka: "4x4 მარშრუტი" },
  { en: "Max Altitude", ka: "მაქს. სიმაღლე" },
  { en: "Vehicle Class", ka: "ტრანსპორტი" },
  { en: "Best Season", ka: "საუკეთესო პერიოდი" },
  { en: "Overnight Style", ka: "განთავსება" },
];

const SKI_LABELS: [BilingualText, BilingualText, BilingualText, BilingualText, BilingualText] = [
  { en: "Ski Program", ka: "სასრიალო პროგრამა" },
  { en: "Max Altitude", ka: "მაქს. სიმაღლე" },
  { en: "Guide Ratio", ka: "გიდის სტანდარტი" },
  { en: "Snow Window", ka: "თოვლის სეზონი" },
  { en: "Overnight Style", ka: "განთავსება" },
];

export const overlandExpeditionEditorial: Record<string, TourEditorialContent> = {
  /* ================================================================== *
   * OVERLAND 4x4 TOURS (5)
   * ================================================================== */

  "akhalchala-tsekuri": {
    specs: {
      sectionHeading: { en: "Overland & hike specifications", ka: "ოვერლენდისა და ლაშქრობის მონაცემები" },
      labels: OVERLAND_LABELS,
      distance: { en: "220 km 4x4 + 14 km hike", ka: "220 კმ 4x4 + 14 კმ ლაშქრობა" },
      maxAltitude: { en: "3,173 m (Mt. Tsekuri)", ka: "3,173 მ (ცეკურის მთა)" },
      elevationGain: { en: "High-clearance 4x4 Delica", ka: "მაღალი გამავლობის 4x4" },
      bestWindow: { en: "Jul - Sep", ka: "ივლისი - სექტემბერი" },
      stayStyle: { en: "3 Nights Guesthouse / Tent", ka: "3 ღამე გესთჰაუსი / კარავი" },
      fitnessLevel: 3,
      whoIsItFor: {
        en: "Off-the-beaten-path adventurers seeking remote Lechkhumi 4x4 tracks, mineral springs, and an uncrowded 3,173 m alpine summit.",
        ka: "თავგადასავლების მოყვარულთათვის, ვისაც მიუვალი ლეჩხუმი, 4x4 ოფროუდი, მჟავე წყლები და 3,173 მ მწვერვალი იზიდავს.",
      },
      cardChip: { en: "4x4 + 3,173 m", ka: "4x4 + 3,173 მ" },
    },
    title: {
      en: "Akhalchala & Mount Tsekuri - 4-Day Lechkhumi 4x4 & Alpine Hike",
      ka: "ახალჭალა და ცეკური - 4-დღიანი 4x4 ოვერლენდი და ალპური ლაშქრობა",
    },
    excerpt: {
      en: "Climb by 4x4 above Lukhvano into forgotten Akhalchala (1,890 m), taste natural carbonated springs, and summit Mount Tsekuri (3,173 m) above Svaneti and Egrisi.",
      ka: "4x4 ოფროუდი ლუხვანოდან მიუვალ ახალჭალაში (1,890 მ), ბუნებრივი მჟავე წყლები და 14 კმ-იანი ლაშქრობა ცეკურის მთაზე (3,173 მ).",
    },
    duration: { en: "4 Days / 3 Nights", ka: "4 დღე / 3 ღამე" },
    difficultyLabel: { en: "Moderate - Challenging", ka: "საშუალო - მომთხოვნი" },
    overview: {
      en: "Tucked high in the untouched mountains of Lechkhumi at 1,890 m, Akhalchala feels like a corner of Georgia time quietly skipped. Beyond Lukhvano village, asphalt vanishes into a steep, rocky 4x4 mountain track climbing through deep forest into wide highland pastures, wooden summer cabins, and naturally carbonated mineral springs (Mzhave Tskali).\n\nAfter an unhurried acclimatization day exploring the alpine valley, set out on foot for a rewarding 14 km summit hike to Mount Tsekuri (3,173 m) - standing above rolling clouds with panoramic views across Lechkhumi, the Egrisi Range, and the snow-covered peaks of Svaneti.",
      ka: "ახალჭალა ლეჩხუმის ერთ-ერთი ყველაზე მიუვალი მაღალმთიანი კურორტია (1,890 მ) - ასფალტისა და ხმაურის გარეშე, მხოლოდ ხის ქოხები, ალპური მდელოები და ბუნებრივი მჟავე წყლები.\n\nლუხვანოდან რთული 4x4 გზით ასვლისა და აკლიმატიზაციის დღის შემდეგ ფეხით ავალთ 3,173 მ ცეკურის მთაზე (~14 კმ ორმხრივი ბილიკი), საიდანაც ეგრისისა და სვანეთის მთების შთამბეჭდავი პანორამა იშლება.",
    },
    highlights: {
      en: [
        "Technical off-road 4x4 climb from Lukhvano village to remote Akhalchala (1,890 m)",
        "Taste naturally carbonated iron mineral springs (Mzhave Tskali) straight from the earth",
        "Full-day 14 km alpine summit hike to Mount Tsekuri (3,173 m) with Svaneti & Egrisi views",
        "3 quiet nights in a welcoming family guesthouse (or alpine camping option) with homemade meals",
        "Led by a GMGA-certified overland driver-guide (with optional dedicated mountain guide)",
      ],
      ka: [
        "ექსტრემალური 4x4 ასვლა ლუხვანოდან ახალჭალამდე (1,890 მ)",
        "ბუნებრივი მჟავე წყლების (მინერალური წყაროების) დაგემოვნება",
        "14 კმ ალპური ლაშქრობა ცეკურის მთაზე (3,173 მ) სვანეთისა და ეგრისის ხედებით",
        "3 ღამე ახალჭალის საოჯახო სასტუმროში სრული კვებით (ან კარვით ღამისთევა)",
        "GMGA სერტიფიცირებული ოვერლენდ მძღოლი-გიდი (სურვილისამებრ დამატებითი გიდით)",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1 · 4x4 Off-Road",
          title: "Kutaisi -> Lukhvano -> Akhalchala Alpine Resort (1,890 m)",
          body: "Depart Kutaisi (or Batumi/Tbilisi if selected) into the green gorges of Lechkhumi. Above Lukhvano, engage 4WD low-range for the rocky forest climb to Akhalchala. Settle into our wooden guesthouse and enjoy a hot homemade dinner.",
        },
        {
          label: "Day 2 · Acclimatization",
          title: "Akhalchala Meadows & Natural Mineral Springs",
          body: "A restorative highland day walking through flower-filled meadows, tasting naturally carbonated Mzhave Tskali springs, and preparing daypacks for summit day.",
        },
        {
          label: "Day 3 · 14 km · 3,173 m",
          title: "Mount Tsekuri Alpine Summit Hike",
          body: "Early start on foot directly from Akhalchala onto open alpine ridges rising to Mount Tsekuri (3,173 m). Soak in wide views over Lechkhumi, Egrisi, and glaciated Svaneti peaks before returning for a celebratory dinner.",
        },
        {
          label: "Day 4 · 4x4 Descent",
          title: "Breakfast & Return Descent to Kutaisi",
          body: "Unhurried mountain breakfast and scenic 4x4 descent back through Lukhvano to Kutaisi.",
        },
      ],
      ka: [
        {
          label: "დღე 1 · 4x4 ოფროუდი",
          title: "ქუთაისი -> ლუხვანო -> ახალჭალა (1,890 მ)",
          body: "გასვლა ქუთაისიდან ლეჩხუმში. ლუხვანოს ზემოთ 4x4 ოფროუდ ასვლა ტყისა და ალპური ფერდობების გავლით ახალჭალამდე. დაბინავება გესთჰაუსში და ცხელი ვახშამი.",
        },
        {
          label: "დღე 2 · აკლიმატიზაცია",
          title: "ახალჭალის მდელოები და ბუნებრივი მჟავე წყლები",
          body: "მშვიდი აკლიმატიზაციის დღე ალპურ ხეობაში, მჟავე წყლების მონახულება და მომზადება ცეკურზე ასვლისთვის.",
        },
        {
          label: "დღე 3 · 14 კმ · 3,173 მ",
          title: "ალპური ლაშქრობა ცეკურის მთაზე (3,173 მ)",
          body: "დილით ადრე გასვლა ფეხით ახალჭალიდან ცეკურის მწვერვალზე (14 კმ ორმხრივი) - პანორამული ხედები ლეჩხუმზე, ეგრისისა და სვანეთის ქედებზე.",
        },
        {
          label: "დღე 4 · დაბრუნება",
          title: "საუზმე და 4x4 დაბრუნება ქუთაისში",
          body: "საუზმე გესთჰაუსში და 4x4 დაშვება ლუხვანოს გავლით უკან ქუთაისში.",
        },
      ],
    },
    includes: {
      en: [
        "High-clearance 4x4 off-road transport with GMGA overland driver-guide (max 6 guests/vehicle)",
        "3 nights local family guesthouse in Akhalchala (or alpine camping option in calculator)",
        "Full-board homemade meals and trail lunches",
        "Optional dedicated GMGA mountain guide & Batumi/Tbilisi departures (in calculator)",
      ],
      ka: [
        "მაღალი გამავლობის 4x4 ტრანსპორტი GMGA ოვერლენდ მძღოლი-გიდით (მაქს. 6 სტუმარი/მანქანა)",
        "3 ღამე ახალჭალის საოჯახო სასტუმროში (ან კარვის ოფცია კალკულატორში)",
        "სრული კვება და სალაშქრო ლანჩები",
        "სურვილისამებრ დამატებითი GMGA გიდი და ბათუმი/თბილისიდან გასვლა",
      ],
    },
    excludes: {
      en: ["Personal hiking gear and trekking poles", "Travel insurance and alcoholic beverages"],
      ka: ["პირადი სალაშქრო აღჭურვილობა", "სამოგზაურო დაზღვევა და ალკოჰოლური სასმელები"],
    },
    gear: {
      en: [
        "Sturdy hiking boots and trekking poles for the 3,173 m summit day",
        "Windproof shell, warm fleece for cool 1,890 m nights, and sun protection",
        "25-35L daypack and 2L water bottle",
      ],
      ka: [
        "მყარი სალაშქრო ფეხსაცმელი და ჯოხები 3,173 მ მწვერვალისთვის",
        "ქარგაუმტარი ქურთუკი, თბილი ფლისი და მზისგან დამცავი",
        "25-35ლ დღის ზურგჩანთა და 2ლ წყლის ბოთლი",
      ],
    },
    faqs: {
      en: [
        {
          q: "Can we book this tour for just 2 people?",
          a: "Yes! Minimum group size is 2 people, with instant private pricing shown in the calculator above.",
        },
        {
          q: "Does Mount Tsekuri require technical climbing gear?",
          a: "No technical ropes or crampons are needed in July-September - just good hiking fitness for a 14 km round-trip mountain trail.",
        },
        {
          q: "What is the guesthouse like in Akhalchala?",
          a: "Akhalchala has simple, authentic wooden mountain guesthouses with warm family hospitality and hearty homemade Georgian food.",
        },
      ],
      ka: [
        {
          q: "შეგვიძლია ტურის დაჯავშნა მხოლოდ 2 ადამიანზე?",
          a: "დიახ, მინიმალური რაოდენობა 2 ადამიანია და ზუსტი ფასი პირდაპირ ჩანს კალკულატორში.",
        },
        {
          q: "სჭირდება თუ არა ცეკურზე ტექნიკური მთამსვლელობის აღჭურვილობა?",
          a: "ივლის-სექტემბერში არა - საჭიროა მხოლოდ კარგი ფიზიკური ფორმა 14 კმ მთის ბილიკისთვის.",
        },
        {
          q: "როგორია ახალჭალის გესთჰაუსი?",
          a: "მყუდრო, ავთენტური ხის საოჯახო გესთჰაუსები ადგილობრივი კერძებითა და თბილი მასპინძლობით.",
        },
      ],
    },
  },

  "overland-guria-to-upper-adjara": {
    specs: {
      sectionHeading: { en: "Overland specifications", ka: "ოვერლენდის მონაცემები" },
      labels: OVERLAND_LABELS,
      distance: { en: "340 km 4x4 mountain loop", ka: "340 კმ 4x4 სამთო წრე" },
      maxAltitude: { en: "2,250 m (Guria-Adjara passes)", ka: "2,250 მ (გურია-აჭარის უღელტეხილები)" },
      elevationGain: { en: "High-clearance 4x4 Delica", ka: "მაღალი გამავლობის 4x4" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "1 Night Tent / Tourist Shelter", ka: "1 ღამე კარავი / თავშესაფარი" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Road-trip lovers, photographers, and families wanting high alpine pastures, wooden summer villages, and hidden lakes without tough hiking.",
        ka: "ოფროუდის, ფოტოგრაფიისა და ალპური ბუნების მოყვარულთათვის, მძიმე ფეხით სიარულის გარეშე.",
      },
      cardChip: { en: "340 km · 4x4 Loop", ka: "340 კმ · 4x4 წრე" },
    },
    title: {
      en: "Guria to Upper Adjara - 2-Day 4x4 Alpine Highlands Overland",
      ka: "გურიიდან ზემო აჭარაში - 2-დღიანი 4x4 ალპური ოვერლენდი",
    },
    excerpt: {
      en: "Cross the lush mountain passes linking Guria and Upper Adjara by 4x4: Bakhmaro cloud decks, Khulo, Tago, hidden alpine lakes, and remote Chirukhi summer pastures.",
      ka: "2-დღიანი 4x4 ოვერლენდი გურიისა და ზემო აჭარის ალპურ იალაღებზე: ბახმარო, ხულო, თაგო, ალპური ტბები და ჩირუხი.",
    },
    duration: { en: "2 Days / 1 Night", ka: "2 დღე / 1 ღამე" },
    difficultyLabel: { en: "Easy - Scenic 4x4", ka: "მარტივი - პანორამული 4x4" },
    overview: {
      en: "Discover western Georgia's greenest highland corridor on a scenic 2-day 4x4 expedition connecting Guria's cloud-wrapped resort of Bakhmaro with the timeless wooden summer villages (Iaila) of Upper Adjara.\n\nWind along ridge-top dirt tracks above endless forests, visit secluded alpine lakes and Chirukhi mountain plateau, and sleep beneath crisp highland stars in our provided tents - or upgrade right in the calculator to a cozy mountain tourist shelter (+30 GEL).",
      ka: "აღმოაჩინეთ დასავლეთ საქართველოს ყველაზე მწვანე მაღალმთიანი კორიდორი 2-დღიან 4x4 მოგზაურობაში გურიიდან ზემო აჭარაში.\n\nბახმაროს ღრუბლების ზღვიდან გზა მიუყვება ხულოს, თაგოსა და ჩირუხის ხის საზაფხულო იალაღებსა და ალპურ ტბებს. ღამისთევა შეგიძლიათ კარავში ან ტურისტულ თავშესაფარში (+30 ₾).",
    },
    highlights: {
      en: [
        "340 km scenic 4x4 traverse across Guria, Upper Adjara, and Samtskhe-Javakheti ridges",
        "High-altitude panoramas of Bakhmaro (2,050 m), Khulo, Tago, and Chirukhi alpine pastures",
        "Visit tranquil alpine lakes tucked above lush Colchic valleys",
        "Flexible overnight choice: included camping tent + mat or Tourist Shelter (+30 GEL)",
        "Available from Kutaisi, Batumi, or Tbilisi with GMGA overland driver-guide",
      ],
      ka: [
        "340 კმ პანორამული 4x4 მარშრუტი გურიისა და ზემო აჭარის ქედებზე",
        "ბახმაროს (2,050 მ), ხულოს, თაგოსა და ჩირუხის ალპური იალაღები",
        "მშვიდი ალპური ტბები და ხის საზაფხულო დასახლებები",
        "ღამისთევის არჩევანი: კარავი + პარალონი ან ტურისტული თავშესაფარი (+30 ₾)",
        "გასვლა ქუთაისიდან, ბათუმიდან ან თბილისიდან GMGA მძღოლი-გიდით",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Kutaisi -> Bakhmaro Cloud Deck -> Upper Adjara Alpine Ridge",
          body: "Morning 4x4 departure climbing into Guria's iconic Bakhmaro highlands (2,050 m) for panoramic viewpoints, then crossing scenic dirt mountain passes toward Upper Adjara's summer pastures and camp/shelter near alpine lakes.",
        },
        {
          label: "Day 2",
          title: "Chirukhi Plateau, Khulo & Tago -> Return",
          body: "Sunrise over the mountain mist, off-road exploration of Chirukhi alpine pastures and traditional wooden Adjarian villages (Khulo / Tago), followed by the afternoon return drive.",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "ქუთაისი -> ბახმარო -> ზემო აჭარის ალპური ქედები",
          body: "დილით 4x4 გასვლა ბახმაროში (2,050 მ), პანორამული გაჩერებები და მაღალმთიანი გრუნტის გზებით გადასვლა ზემო აჭარის ალპურ ტბებთან ბანაკის/თავშესაფრის ადგილას.",
        },
        {
          label: "დღე 2",
          title: "ჩირუხი, ხულო და თაგო -> დაბრუნება",
          body: "დილის პანორამა, 4x4 მოგზაურობა ჩირუხის იალაღებზე, ხულოსა და თაგოს მიდამოებში და საღამოს დაბრუნება.",
        },
      ],
    },
    includes: {
      en: [
        "High-clearance 4x4 transport with GMGA overland driver-guide",
        "Tent and sleeping pad (or Tourist Shelter upgrade in calculator)",
        "Optional meal package and sleeping bag rental (in calculator)",
      ],
      ka: [
        "მაღალი გამავლობის 4x4 ტრანსპორტი GMGA ოვერლენდ მძღოლი-გიდით",
        "კარავი და პარალონი (ან ტურისტული თავშესაფარი კალკულატორში)",
        "სურვილისამებრ კვების პაკეტი და საძილე ტომრის ქირაობა",
      ],
    },
    excludes: {
      en: ["Personal meals (unless added in calculator)", "Sleeping bag (rentable in calculator) and travel insurance"],
      ka: ["კვება (თუ კალკულატორში არ არის დამატებული)", "საძილე ტომარა და სამოგზაურო დაზღვევა"],
    },
    gear: {
      en: ["Warm fleece/jacket for cool alpine evenings", "Comfortable walking shoes, rain jacket, headlamp, and sleeping bag"],
      ka: ["თბილი ქურთუკი ალპური საღამოებისთვის", "კომფორტული ფეხსაცმელი, საწვიმარი, ფანარი და საძილე ტომარა"],
    },
    faqs: {
      en: [
        {
          q: "Is hiking required on this tour?",
          a: "No strenuous hiking is required - our 4x4 reaches the viewpoints, lakes, and plateaus directly, with short optional photo walks.",
        },
        {
          q: "Can we choose a tourist shelter instead of sleeping in a tent?",
          a: "Yes! Select 'Tourist Shelter' under Accommodation Type in the calculator above (+30 GEL per person).",
        },
        {
          q: "Can we start from Batumi instead of Kutaisi?",
          a: "Yes - Batumi is actually even closer to Upper Adjara, and selecting Batumi in the calculator automatically lowers your fuel cost!",
        },
      ],
      ka: [
        {
          q: "საჭიროა თუ არა დიდი მანძილის ფეხით გავლა?",
          a: "არა - 4x4 მანქანა პირდაპირ ადის ტბებთან და გადმოსახედებთან, ფეხით მხოლოდ მოკლე სასეირნო გაჩერებებია.",
        },
        {
          q: "შეიძლება კარვის ნაცვლად თავშესაფარში დარჩენა?",
          a: "დიახ, კალკულატორში აირჩიეთ „ტურისტული თავშესაფარი“ (+30 ₾).",
        },
        {
          q: "შეიძლება ბათუმიდან დაწყება?",
          a: "დიახ, კალკულატორში ბათუმის არჩევისას ფასი კილომეტრაჟის მიხედვით ავტომატურად მცირდება.",
        },
      ],
    },
  },

  "vashlovani-2-day-4x4-semi-desert-tour": {
    specs: {
      sectionHeading: { en: "Overland specifications", ka: "ოვერლენდის მონაცემები" },
      labels: OVERLAND_LABELS,
      distance: { en: "420 km (Tbilisi) / 840 km (Kutaisi)", ka: "420 კმ (თბილისი) / 840 კმ (ქუთაისი)" },
      maxAltitude: { en: "850 m (Badlands & Canyons)", ka: "850 მ (კანიონები და ბედლენდი)" },
      elevationGain: { en: "Mitsubishi Delica 4x4", ka: "Mitsubishi Delica 4x4" },
      bestWindow: { en: "Apr - Jun & Sep - Nov", ka: "აპრილი - ივნისი · სექტ. - ნოემბ." },
      stayStyle: { en: "1 Night Tent / Park Cottage", ka: "1 ღამე კარავი / კოტეჯი" },
      fitnessLevel: 1,
      whoIsItFor: {
        en: "Wildlife lovers, adventure photographers, and travelers wanting to see Georgia's African-savannah-like semi-desert, badlands, and Alazani canyons.",
        ka: "ეგზოტიკური პეიზაჟებისა და ფოტოგრაფიის მოყვარულთათვის, ვისაც საქართველოს ნახევარუდაბნოს და პანტიშარას კანიონის ნახვა სურს.",
      },
      cardChip: { en: "4x4 Safari · Badlands", ka: "4x4 საფარი · ბედლენდი" },
    },
    title: {
      en: "Vashlovani National Park - 2-Day 4x4 Semi-Desert Safari",
      ka: "ვაშლოვანის ეროვნული პარკი - 2-დღიანი 4x4 ნახევარუდაბნოს საფარი",
    },
    excerpt: {
      en: "Drive deep into Georgia's wild southeastern badlands by Mitsubishi Delica 4x4: Pantishara Canyon, Usakhelo Viewpoint, Bear Gorge, and overnight on the Alazani River at Mijniskure.",
      ka: "2-დღიანი 4x4 ექსპედიცია ვაშლოვანის ნახევარუდაბნოში: პანტიშარას ხეობა, დათვის ხევი, უსახელოს გადმოსახედი და ღამისთევა მიჯნისყურეში.",
    },
    duration: { en: "2 Days / 1 Night", ka: "2 დღე / 1 ღამე" },
    difficultyLabel: { en: "Easy - 4x4 Expedition", ka: "მარტივი - 4x4 ექსპედიცია" },
    overview: {
      en: "Most visitors know Georgia for snow-capped peaks - which makes Vashlovani National Park a jaw-dropping surprise. Tucked in the sun-baked southeastern corner bordering Azerbaijan, this surreal expanse of arid badlands, dry river canyons, pistachio savannahs, and clay cliffs feels like Arizona or East Africa.\n\nTravel in rugged high-clearance 4x4 vehicles (Mitsubishi Delica) through Pantishara Gorge ('City of Swallows'), Bear Gorge (Datvis Khevi), and Usakhelo Panorama down to the tranquil Alazani River floodplain at Mijniskure. Sleep in provided tents or upgrade to a riverside park cottage (+50 GEL) right in our calculator.",
      ka: "ვაშლოვანის დაცული ტერიტორიები საქართველოს ყველაზე ეგზოტიკური მხარეა - ნახევარუდაბნო, არიდული ბედლენდები, მშრალი კანიონები და ალაზნის ჭალის ტყეები.\n\nმაღალი გამავლობის 4x4 (Mitsubishi Delica) მანქანით მოინახულებთ პანტიშარას ხეობას, დათვის ხევს, უსახელოს გადმოსახედსა და მიჯნისყურეს. კალკულატორში შეგიძლიათ აირჩიოთ თბილისიდან, ქუთაისიდან ან ბათუმიდან გასვლა და კარავი ან კოტეჯი (+50 ₾).",
    },
    highlights: {
      en: [
        "Off-road 4x4 exploration of Pantishara Canyon ('City of Swallows') and Bear Gorge",
        "Dramatic badlands panoramas from Usakhelo Viewpoint and Eagle's Gorge",
        "Overnight along the quiet Alazani River at Mijniskure (Tent or Park Cottage +50 GEL)",
        "Vashlovani Protected Areas vehicle entry permit (50 GEL/car) included",
        "Departure from Kutaisi, Tbilisi (420 km - lower rate!), or Batumi",
      ],
      ka: [
        "4x4 მოგზაურობა პანტიშარას ხეობაში („მერცხლების ქალაქი“) და დათვის ხევში",
        "უსახელოს გადმოსახედისა და არწივის ხეობის ბედლენდების პანორამა",
        "ღამისთევა ალაზნის პირას, მიჯნისყურეში (კარავი ან პარკის კოტეჯი +50 ₾)",
        "ვაშლოვანის დაცული ტერიტორიების შესვლის საფასური (50 ₾/მანქანა) შედის ფასში",
        "გასვლა ქუთაისიდან, თბილისიდან (უფრო მოკლე და იაფი გზა!) ან ბათუმიდან",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Drive to Dedoplistskaro -> Pantishara Canyon -> Mijniskure",
          body: "Morning drive to Dedoplistskaro visitor center for park registration & border-zone clearance. Descend off-road through Datvis Khevi (Bear Gorge) and dramatic Pantishara Gorge to Mijniskure on the Alazani River for sunset and camp/cottage stay.",
        },
        {
          label: "Day 2",
          title: "Usakhelo Badlands Viewpoint -> Eagle's Gorge -> Return",
          body: "Sunrise over the canyon walls, drive across arid pistachio plains to Usakhelo Viewpoint and dramatic Eagle's Gorge (Artsivis Kheoba), then return to Tbilisi or Kutaisi by evening.",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "დედოფლისწყარო -> პანტიშარას კანიონი -> მიჯნისყურე",
          body: "დილით გამგზავრება, პარკის რეგისტრაცია დედოფლისწყაროში, ოფროუდ გავლა დათვის ხევსა და პანტიშარას ხეობაში და ღამისთევა მიჯნისყურეში (კარავი ან კოტეჯი).",
        },
        {
          label: "დღე 2",
          title: "უსახელოს გადმოსახედი -> არწივის ხეობა -> დაბრუნება",
          body: "მზის ამოსვლა ალაზანზე, ასვლა უსახელოს ბედლენდის გადმოსახედსა და არწივის ხეობაზე, რის შემდეგაც ვბრუნდებით უკან.",
        },
      ],
    },
    includes: {
      en: [
        "High-clearance 4x4 vehicle (Mitsubishi Delica) with GMGA overland driver-guide",
        "Vashlovani Protected Areas vehicle entry fee & park registration",
        "Tent & sleeping pad (or Mijniskure Park Cottage upgrade in calculator)",
      ],
      ka: [
        "მაღალი გამავლობის 4x4 (Mitsubishi Delica) GMGA ოვერლენდ მძღოლი-გიდით",
        "ვაშლოვანის პარკში შესვლისა და რეგისტრაციის საფასური",
        "კარავი და პარალონი (ან კოტეჯი კალკულატორში)",
      ],
    },
    excludes: {
      en: ["Personal meals (add Full Meal Package in calculator)", "Sleeping bag rental and travel insurance"],
      ka: ["კვება (შეგიძლიათ დაამატოთ კალკულატორში)", "საძილე ტომარა და დაზღვევა"],
    },
    gear: {
      en: [
        "Original passport (mandatory for Vashlovani border-zone registration at Dedoplistskaro)",
        "Sun hat, sunscreen, sunglasses, breathable layers, and closed walking shoes",
        "Insect repellent (especially near the Alazani River) and flashlight",
      ],
      ka: [
        "პასპორტი / პირადობა (აუცილებელია სასაზღვრო ზონაში რეგისტრაციისთვის)",
        "მზის სათვალე, კეპი, კრემი და დახურული ფეხსაცმელი",
        "მწერებისგან დამცავი საშუალება და ფანარი",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do we need our passports for Vashlovani?",
          a: "Yes! Because Mijniskure lies along the Azerbaijan border, every participant must bring their original passport for free border-police registration in Dedoplistskaro.",
        },
        {
          q: "What is the best season to visit Vashlovani?",
          a: "Spring (April-June) for green hills and wildflowers, and Autumn (September-November) for pleasant temperatures. July-August can exceed 38°C.",
        },
        {
          q: "Is it cheaper to start from Tbilisi?",
          a: "Yes! Select 'From Tbilisi' in the calculator above to cut 420 km of highway driving and see the lower rate immediately.",
        },
      ],
      ka: [
        {
          q: "საჭიროა თუ არა პასპორტი/პირადობა ვაშლოვანში?",
          a: "დიახ, მიჯნისყურე სასაზღვრო ზონაა, ამიტომ ყველა მონაწილეს თან უნდა ჰქონდეს პირადობა ან პასპორტი.",
        },
        {
          q: "რომელი სეზონია საუკეთესო?",
          a: "გაზაფხული (აპრილი-ივნისი) და შემოდგომა (სექტემბერი-ნოემბერი) - ზაფხულის შუაში ძალიან ცხელა.",
        },
        {
          q: "თბილისიდან უფრო იაფია გასვლა?",
          a: "დიახ, კალკულატორში „თბილისიდან“ არჩევისას ავტომატურად იკლებს 420 კმ-ის ხარჯი.",
        },
      ],
    },
  },

  "tusheti-4-day-overland-adventure": {
    specs: {
      sectionHeading: { en: "Overland specifications", ka: "ოვერლენდის მონაცემები" },
      labels: OVERLAND_LABELS,
      distance: { en: "480 km 4x4 + scenic day hikes", ka: "480 კმ 4x4 + დღის გასვლები" },
      maxAltitude: { en: "2,926 m (Abano Pass)", ka: "2,926 მ (აბანოს უღელტეხილი)" },
      elevationGain: { en: "High-clearance 4x4 Delica", ka: "მაღალი გამავლობის 4x4" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "3 Nights Tushetian Guesthouses", ka: "3 ღამე თუშურ გესთჰაუსში" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Culture & mountain lovers wanting to cross legendary Abano Pass (2,926 m) into Georgia's most mystical medieval tower villages.",
        ka: "მათთვის, ვისაც აბანოს უღელტეხილის (2,926 მ) გადაკვეთა და თუშეთის უძველესი კოშკოვანი სოფლების ნახვა სურს.",
      },
      cardChip: { en: "480 km · 2,926 m Pass", ka: "480 კმ · 2,926 მ" },
    },
    title: {
      en: "Tusheti Overland - 4-Day Abano Pass & Medieval Villages 4x4",
      ka: "თუშეთის ოვერლენდი - 4-დღიანი 4x4 თავგადასავალი აბანოს უღელტეხილით",
    },
    excerpt: {
      en: "Cross the dramatic 2,926 m Abano Pass by 4x4 into isolated Tusheti: Omalo, Keselo fortress, Dartlo, Kvavlo, Shenako, Diklo, and homemade Tushetian khinkali & pine-forest hikes.",
      ka: "4-დღიანი 4x4 მოგზაურობა თუშეთში აბანოს უღელტეხილით (2,926 მ): ომალო, კესელოს ციხე, დართლო, კვავლო, შენაქო და დიკლო.",
    },
    duration: { en: "4 Days / 3 Nights", ka: "4 დღე / 3 ღამე" },
    difficultyLabel: { en: "Easy - Moderate", ka: "მარტივი - საშუალო" },
    overview: {
      en: "Cut off by winter snow for seven months every year, Tusheti is Georgia's most atmospheric highland sanctuary. Getting there across the legendary 2,926-meter Abano Pass - carved into sheer mountain cliffs with cascading waterfalls and endless hairpin bends - is one of the world's great 4x4 drives.\n\nOver four unforgettable days with an experienced GMGA overland driver-guide, explore slate-roofed tower villages of Dartlo, Parsma, Shenako, and Diklo, enjoy scenic walks to Kvavlo and Old Diklo fortress, and savor warm Tushetian guesthouse feasts.",
      ka: "წელიწადში 7 თვე თოვლით ჩაკეტილი თუშეთი საქართველოს ყველაზე მისტიკური და ხელუხლებელი მხარეა. 2,926 მ აბანოს უღელტეხილის გადაკვეთა 4x4 მანქანით უკვე დაუვიწყარი თავგადასავალია.\n\n4 დღის განმავლობაში მოინახულებთ ომალოს, კესელოს ციხეს, დართლოს, კვავლოს, ფარსმას, შენაქოსა და დიკლოს, ისეირნებთ ალპურ ბილიკებზე და დააგემოვნებთ ნამდვილ თუშურ სამზარეულოს.",
    },
    highlights: {
      en: [
        "Cross Georgia's highest drivable mountain pass: Abano Pass (2,926 m) in a rugged 4x4",
        "Explore medieval slate-stone tower villages of Dartlo, Kvavlo, Parsma, and Girevi",
        "Climb to Keselo Fortress towers overlooking Omalo and the Pirikiti & Gometsari valleys",
        "Scenic guided hikes to Old Diklo fortress (8 km) and Kvavlo tower ridge (3 km)",
        "3 nights in authentic Tushetian family guesthouses with breakfasts & traditional dinners",
      ],
      ka: [
        "საქართველოს უმაღლესი სამანქანო აბანოს უღელტეხილის (2,926 მ) გადაკვეთა 4x4-ით",
        "შუასაუკუნეების ფიქლის კოშკოვანი სოფლები: დართლო, კვავლო, ფარსმა, გირევი",
        "კესელოს ციხე-კოშკები ომალოში",
        "საფეხმავლო გასვლები ძველ დიკლოსა (8 კმ) და კვავლოზე (3 კმ)",
        "3 ღამე თუშურ საოჯახო სასტუმროში საუზმითა და ვახშმით",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1",
          title: "Tbilisi -> Telavi -> Abano Pass (2,926 m) -> Omalo & Keselo Towers",
          body: "Morning 4x4 pickup in Tbilisi (or Kutaisi/Batumi option), drive through Kakheti and climb the thrilling Abano Pass (2,926 m) into Omalo. Sunset visit to Keselo Fortress and traditional Tushetian dinner.",
        },
        {
          label: "Day 2 · 8 km hike",
          title: "Shenako Church & Hike to Old Diklo Fortress",
          body: "Visit Shenako's wooden-balcony houses and Trinity Church, then enjoy a scenic pine-forest hike (8 km, +368 m) to the dramatic ruins of Old Diklo perched near the Dagestan ridge.",
        },
        {
          label: "Day 3 · 3 km hike",
          title: "Pirikiti Valley: Dartlo, Kvavlo, Chesho & Parsma",
          body: "Explore UNESCO-candidate Dartlo's stone amphitheater and hike up to cliffside Kvavlo towers (+320 m). Continue deeper up the Pirikiti gorge to Parsma and Girevi, with optional horseback riding.",
        },
        {
          label: "Day 4",
          title: "Gometsari Valley (Bochorna & Dochu) -> Abano Pass -> Return",
          body: "Morning excursion into dramatic Gometsari Valley (Bochorna - Europe's highest permanently inhabited village at 2,345 m - and Dochu), before crossing Abano Pass back to Tbilisi.",
        },
      ],
      ka: [
        {
          label: "დღე 1",
          title: "თბილისი -> თელავი -> აბანოს უღელტეხილი (2,926 მ) -> ომალო",
          body: "გასვლა 4x4 მანქანით კახეთისა და 2,926 მ აბანოს უღელტეხილის გავლით ომალოში. კესელოს ციხის დათვალიერება და თუშური ვახშამი.",
        },
        {
          label: "დღე 2 · 8 კმ",
          title: "შენაქო და ლაშქრობა ძველ დიკლოში",
          body: "შენაქოს ხისაივნიანი სახლები და ეკლესია, შემდეგ 8 კმ ლაშქრობა ძველი დიკლოს ციხე-სოფელში.",
        },
        {
          label: "დღე 3 · 3 კმ",
          title: "პირიქითა ხეობა: დართლო, კვავლო, ფარსმა, გირევი",
          body: "დართლოს კოშკები და საბჭეო, ასვლა კვავლოს ციხეზე (+320 მ) და მოგზაურობა ფარსმასა და გირევში (სურვილისამებრ ცხენებით).",
        },
        {
          label: "დღე 4",
          title: "გომეწრის ხეობა (ბოჭორნა, დოჭუ) -> დაბრუნება თბილისში",
          body: "დილით ევროპის უმაღლესი დასახლებული სოფლის - ბოჭორნასა (2,345 მ) და დოჭუს ნახვა, შემდეგ დაბრუნება თბილისში.",
        },
      ],
    },
    includes: {
      en: [
        "All 4x4 mountain transfers with GMGA overland driver-guide",
        "3 nights in traditional Tushetian family guesthouses (or camping option in calculator)",
        "Daily breakfasts and hearty homemade Tushetian dinners",
        "Optional horseback riding, daily lunches, and dedicated extra guide (in calculator)",
      ],
      ka: [
        "ყველა 4x4 ტრანსფერი GMGA ოვერლენდ მძღოლი-გიდით",
        "3 ღამე თუშურ საოჯახო სასტუმროში (ან კარვის ოფცია კალკულატორში)",
        "ყოველდღიური საუზმე და ტრადიციული თუშური ვახშმები",
        "სურვილისამებრ ცხენი, სადილები და დამატებითი გიდი (კალკულატორში)",
      ],
    },
    excludes: {
      en: ["Lunches (addable in calculator)", "Optional horse riding in Omalo (toggleable in calculator)", "Travel insurance"],
      ka: ["სადილები (დამატება შესაძლებელია კალკულატორში)", "ცხენით გასეირნება (კალკულატორში)", "სამოგზაურო დაზღვევა"],
    },
    gear: {
      en: [
        "Comfortable hiking shoes for Diklo and Kvavlo village trails",
        "Warm fleece/jacket (Tusheti evenings at 2,000 m are chilly even in July)",
        "Rain jacket, sun protection, and motion-sickness tablets if sensitive to winding roads",
      ],
      ka: [
        "კომფორტული სალაშქრო ფეხსაცმელი დიკლოსა და კვავლოს ბილიკებისთვის",
        "თბილი ქურთუკი (2,000 მ-ზე საღამოები ზაფხულშიც გრილია)",
        "საწვიმარი და მზისგან დამცავი",
      ],
    },
    faqs: {
      en: [
        {
          q: "Is Abano Pass safe?",
          a: "Abano Pass is famous for its dramatic cliffs, which is why driving it with our seasoned local GMGA 4x4 drivers in maintained high-clearance vehicles makes all the difference. We monitor road & weather conditions daily.",
        },
        {
          q: "When is the road to Tusheti open?",
          a: "Typically from early June through early-to-mid October, depending on snowmelt and autumn snowfall.",
        },
        {
          q: "Are there ATMs or mobile signal in Tusheti?",
          a: "There are no ATMs in Tusheti (bring cash in GEL for personal extras). Magti mobile signal works in Omalo and Dartlo, and guesthouses have solar/grid power for charging.",
        },
      ],
      ka: [
        {
          q: "უსაფრთხოა თუ არა აბანოს უღელტეხილი?",
          a: "გზა რთულია, ამიტომ ტურს ატარებენ გამოცდილი ადგილობრივი GMGA 4x4 მძღოლები გამართული მაღალი გამავლობის მანქანებით.",
        },
        {
          q: "რომელ თვეებშია გახსნილი თუშეთის გზა?",
          a: "ძირითადად ივნისის დასაწყისიდან ოქტომბრის შუა რიცხვებამდე.",
        },
        {
          q: "არის თუ არა თუშეთში ბანკომატი ან ინტერნეტი?",
          a: "ბანკომატი არ არის, ამიტომ პირადი ხარჯებისთვის ნაღდი ლარი იქონიეთ. ომალოსა და დართლოში მობილური კავშირი მუშაობს.",
        },
      ],
    },
  },

  "9-day-georgia-4x4-off-road-tour": {
    specs: {
      sectionHeading: { en: "Premium expedition specifications", ka: "პრემიუმ ექსპედიციის მონაცემები" },
      labels: OVERLAND_LABELS,
      distance: { en: "1,100 km 4x4 + alpine hikes", ka: "1,100 კმ 4x4 + ლაშქრობები" },
      maxAltitude: { en: "2,926 m (Abano Pass & Oreti)", ka: "2,926 მ (აბანო და ორეთის ტბა)" },
      elevationGain: { en: "Premium 4x4 SUV (max 4/car)", ka: "პრემიუმ 4x4 SUV (მაქს. 4/მანქ.)" },
      bestWindow: { en: "Jun - Oct", ka: "ივნისი - ოქტომბერი" },
      stayStyle: { en: "8 Nights Boutique Hotels & Guesthouses", ka: "8 ღამე ბუტიკ სასტუმროებში" },
      fitnessLevel: 2,
      whoIsItFor: {
        en: "Discerning small groups (2-8) seeking Georgia's ultimate private 4x4 circuit - pairing Tusheti, Kakheti wine estates, and Kazbegi with boutique comfort.",
        ka: "მცირე კერძო ჯგუფებისთვის (2-8), ვისაც თუშეთი, კახეთის ღვინის რეგიონი და ყაზბეგი პრემიუმ 4x4-ითა და ბუტიკ სასტუმროებით სურს.",
      },
      cardChip: { en: "1,100 km · Premium 4x4", ka: "1,100 კმ · პრემიუმ 4x4" },
    },
    title: {
      en: "9-Day Grand Georgia 4x4 Off-Road Expedition - Tusheti, Kakheti & Kazbegi",
      ka: "9-დღიანი საქართველოს 4x4 პრემიუმ ექსპედიცია - თუშეთი, კახეთი და ყაზბეგი",
    },
    excerpt: {
      en: "Our flagship 9-day private 4x4 expedition: cross Abano Pass into Tusheti, hike to Oreti Lake and Juta Valley, savor Kakheti wineries, and stay in handpicked boutique hotels.",
      ka: "9-დღიანი ფლაგმანური პრემიუმ 4x4 ექსპედიცია: თუშეთი (აბანოს უღელტეხილი, ორეთის ტბა), კახეთის მარნები და ყაზბეგი (ჯუთა, გერგეტი).",
    },
    duration: { en: "9 Days / 8 Nights", ka: "9 დღე / 8 ღამე" },
    difficultyLabel: { en: "Moderate - Private Premium 4x4", ka: "საშუალო - პრემიუმ 4x4" },
    overview: {
      en: "Designed for travelers who want wild Caucasus off-road adventure without sacrificing comfort, this flagship 9-day expedition unites three iconic regions in one seamless loop from Tbilisi. Travel in premium high-clearance 4x4 SUVs (max 4 guests per vehicle) led by an experienced GMGA driver-guide.\n\nCross the dramatic Abano Pass (2,926 m) into medieval Tusheti, hike to mirror-like Oreti Lake and the towering spires of Juta Valley, unwind in Kakheti's ancient qvevri wine country, and finish beneath Mount Kazbek (5,054 m) - with 8 nights in handpicked boutique hotels and authentic mountain guesthouses.",
      ka: "ეს 9-დღიანი ფლაგმანური 4x4 ექსპედიცია აერთიანებს ველურ კავკასიონს და პრემიუმ კომფორტს. პრემიუმ 4x4 ჯიპებით (მაქს. 4 სტუმარი მანქანაში) და GMGA მძღოლი-გიდით მოივლით საქართველოს სამ ყველაზე შთამბეჭდავ მხარეს.\n\nგელოდებათ აბანოს უღელტეხილი (2,926 მ), თუშეთის კოშკები და ორეთის ტბა, კახეთის ქვევრის მარნები, ჯუთის ჭაუხები და ყაზბეგი - 8 ღამე რჩეულ ბუტიკ სასტუმროებსა და მთის გესთჰაუსებში.",
    },
    highlights: {
      en: [
        "1,100 km private expedition in premium 4x4 SUVs (max 4 guests per vehicle for window comfort)",
        "Conquer Abano Pass (2,926 m) into Tusheti: Omalo, Dartlo, Diklo & Oreti Lake hike",
        "Boutique wine estates, qvevri tastings, and Sighnaghi in Kakheti wine country",
        "Kazbegi & Greater Caucasus: Gergeti Trinity, Truso/Juta Valley & Chaukhi Massif hike",
        "8 nights in handpicked boutique hotels & guesthouses (or budget guesthouse option in calculator)",
      ],
      ka: [
        "1,100 კმ კერძო ექსპედიცია პრემიუმ 4x4 SUV-ებით (მაქს. 4 სტუმარი მანქანაში)",
        "აბანოს უღელტეხილი (2,926 მ), ომალო, დართლო, დიკლო და ორეთის ტბის ლაშქრობა",
        "კახეთის ბუტიკ მარნები, ქვევრის ღვინის დეგუსტაცია და სიღნაღი",
        "ყაზბეგი, გერგეტის სამება და ჯუთის ჭაუხების ხეობა",
        "8 ღამე ბუტიკ სასტუმროებსა და გესთჰაუსებში სრული კვებით",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival in Tbilisi & Old Town Evening", body: "VIP airport pickup at Tbilisi International Airport, check-in to boutique Old Town hotel, and welcome Georgian feast." },
        { label: "Days 2 - 5", title: "Abano Pass (2,926 m) & Deep Tusheti Exploration", body: "Drive into Kakheti and cross Abano Pass to Omalo. Three full days exploring Dartlo, Kvavlo, Parsma, Shenako, Diklo, and guided alpine hike to panoramic Oreti Lake (2,650 m)." },
        { label: "Day 6", title: "Tusheti -> Alaverdi & Kakheti Wine Country", body: "Descend Abano Pass into fertile Alazani Valley for boutique winery qvevri tasting, Alaverdi Monastery, and overnight at a vineyard hotel." },
        { label: "Days 7 - 8", title: "Georgian Military Highway -> Kazbegi, Gergeti & Juta Valley", body: "Drive north via Ananuri to Stepantsminda. 4x4 ascent to Gergeti Trinity Church (2,170 m) and full-day scenic hike in Juta Valley beneath the jagged Chaukhi peaks." },
        { label: "Day 9", title: "Mtskheta UNESCO Heritage & Tbilisi Airport Drop-off", body: "Visit Jvari Monastery and Svetitskhoveli Cathedral in ancient Mtskheta before evening return to Tbilisi or airport transfer." },
      ],
      ka: [
        { label: "დღე 1", title: "ჩამოსვლა თბილისში და ძველი თბილისი", body: "დახვედრა თბილისის აეროპორტში, დაბინავება ბუტიკ სასტუმროში და მისასალმებელი ვახშამი." },
        { label: "დღეები 2 - 5", title: "აბანოს უღელტეხილი (2,926 მ) და თუშეთი", body: "ასვლა ომალოში, დართლო, კვავლო, ფარსმა, შენაქო, დიკლო და ალპური ლაშქრობა ორეთის ტბაზე (2,650 მ)." },
        { label: "დღე 6", title: "თუშეთი -> კახეთის ღვინის რეგიონი", body: "დაშვება ალაზნის ველზე, ალავერდი, ბუტიკ მარნის დეგუსტაცია და ღამისთევა ვენახების სასტუმროში." },
        { label: "დღეები 7 - 8", title: "ყაზბეგი, გერგეტი და ჯუთის ჭაუხები", body: "გამგზავრება ანანურის გავლით სტეფანწმინდაში, გერგეტის სამება და ჯუთის ხეობის ლაშქრობა ჭაუხების ძირში." },
        { label: "დღე 9", title: "მცხეთა და გამგზავრება თბილისიდან", body: "ჯვრის მონასტერი, სვეტიცხოველი და ტრანსფერი თბილისში ან აეროპორტში." },
      ],
    },
    includes: {
      en: [
        "Private premium 4x4 SUV(s) (max 4 guests/car) with GMGA overland driver-guide",
        "Tbilisi airport VIP pick-up & drop-off transfers",
        "8 nights handpicked boutique hotels & mountain guesthouses (budget option in calculator)",
        "Full-board daily breakfasts, lunches, and dinners",
        "Guided hikes to Oreti Lake, Diklo, and Juta Valley",
      ],
      ka: [
        "კერძო პრემიუმ 4x4 SUV (მაქს. 4 სტუმარი/მანქანა) GMGA მძღოლი-გიდით",
        "თბილისის აეროპორტის VIP დახვედრა და გაცილება",
        "8 ღამე ბუტიკ სასტუმროებსა და მთის გესთჰაუსებში (ბიუჯეტური ვარიანტი კალკულატორში)",
        "სრული სამჯერადი კვება",
        "ლაშქრობები ორეთის ტბაზე, დიკლოსა და ჯუთაში",
      ],
    },
    excludes: {
      en: ["International flights and travel insurance", "Optional wine tastings / museum tickets and alcoholic beverages"],
      ka: ["ავიაბილეთები და სამოგზაურო დაზღვევა", "დამატებითი მუზეუმების ბილეთები და ალკოჰოლური სასმელები"],
    },
    gear: {
      en: ["Hiking shoes for Juta & Oreti Lake walks", "Layered clothing for warm Kakheti lowlands and cool 2,500 m mountain evenings", "Soft duffel bags (easier to pack in 4x4 trunks than hard suitcases)"],
      ka: ["სალაშქრო ფეხსაცმელი ჯუთისა და ორეთის ტბისთვის", "მრავალფენიანი ტანსაცმელი კახეთის სიცხისა და მთის სიგრილისთვის", "რბილი სამგზავრო ჩანთები 4x4 საბარგულისთვის"],
    },
    faqs: {
      en: [
        { q: "How many people ride in each 4x4 vehicle?", a: "For maximum comfort on 9 days of mountain terrain, we cap each premium 4x4 SUV at 4 guests. Groups of 5-8 automatically travel in a 2-vehicle convoy." },
        { q: "Can we switch to standard guesthouses for a lower price?", a: "Yes! Select 'Standard Family Guesthouses' under Accommodation Type in the calculator above to see the instant budget reduction." },
        { q: "Is this tour suitable for non-hardcore hikers?", a: "Yes - every hike (Oreti Lake, Diklo, Juta) can be shortened or replaced with scenic 4x4 stops at your own pace." },
      ],
      ka: [
        { q: "რამდენი ადამიანი ჯდება ერთ 4x4 მანქანაში?", a: "კომფორტისთვის თითო პრემიუმ 4x4 SUV-ში მაქსიმუმ 4 სტუმარი ჯდება. 5-8 ადამიანზე ავტომატურად ემატება მეორე მანქანა." },
        { q: "შეგვიძლია უფრო ბიუჯეტური საოჯახო სასტუმროების არჩევა?", a: "დიახ, კალკულატორში „განთავსების ტიპში“ აირჩიეთ სტანდარტული საოჯახო სასტუმრო." },
        { q: "საჭიროა თუ არა მძიმე ლაშქრობის გამოცდილება?", a: "არა - ყველა ლაშქრობის ტემპი და სიგრძე სრულად მოქნილია." },
      ],
    },
  },

  /* ================================================================== *
   * MOUNTAIN EXPEDITIONS / SKI TOURING (3)
   * ================================================================== */

  "one-day-ski-tour-in-gudauri": {
    specs: {
      sectionHeading: { en: "Ski touring specifications", ka: "სქი-ტურინგის მონაცემები" },
      labels: SKI_LABELS,
      distance: { en: "1 full backcountry day", ka: "1 სრული სასრიალო დღე" },
      maxAltitude: { en: "3,279 m (Mt. Sadzele / Kobi)", ka: "3,279 მ (საძელე / კობი)" },
      elevationGain: { en: "IFMGA max 1:4", ka: "IFMGA მაქს. 1:4" },
      bestWindow: { en: "Jan - Apr", ka: "იანვარი - აპრილი" },
      stayStyle: { en: "Day trip (Tbilisi / Gudauri)", ka: "1-დღიანი (თბილისი / გუდაური)" },
      fitnessLevel: 3,
      whoIsItFor: {
        en: "Confident off-piste skiers & splitboarders seeking untouched Caucasus powder bowls above 3,000 m with certified avalanche safety leadership.",
        ka: "გამოცდილი მოთხილამურეებისა და სპლიტბორდერებისთვის, ვისაც გუდაურის ხელუხლებელ ფაუდერში სრიალი IFMGA სქი-გიდთან სურს.",
      },
      cardChip: { en: "3,279 m · IFMGA", ka: "3,279 მ · IFMGA" },
    },
    title: {
      en: "Gudauri 1-Day Backcountry Ski Touring & Freeride",
      ka: "1-დღიანი სქი-ტურინგი და ფრირაიდი გუდაურში",
    },
    excerpt: {
      en: "Escape the groomed slopes above 3,000 m in Gudauri and Kobi with a certified IFMGA ski guide - private Tbilisi 4x4 transfer or resort-meet option.",
      ka: "1-დღიანი სქი-ტურინგი და ფრირაიდი გუდაურსა და კობში IFMGA სერტიფიცირებულ სქი-გიდთან ერთად - თბილისიდან ტრანსფერით ან გუდაურში შეხვედრით.",
    },
    duration: { en: "1 Day (Full Ski Day)", ka: "1 დღე (სრული სასრიალო დღე)" },
    difficultyLabel: { en: "Challenging - Off-Piste / Touring", ka: "მომთხოვნი - სქი-ტურინგი" },
    overview: {
      en: "Sitting high on the southern slopes of the Greater Caucasus at 2,200 to 3,279 meters, Gudauri offers vast, treeless alpine bowls and world-class powder just two hours from Tbilisi. Whether you want lift-assisted freeride laps off Kudebi and Sadzele or pure skin-up ski touring in the quiet Kobi and Bidara valleys, your certified IFMGA ski guide selects the safest snowpack and freshest lines of the day.\n\nAlready staying in Gudauri? Choose 'Meet in Gudauri' in our calculator for guide-only pricing, and optionally add a ski pass, touring/splitboard kit, or avalanche transceiver set.",
      ka: "გუდაური (2,200-3,279 მ) კავკასიონის ერთ-ერთი საუკეთესო ფრირაიდისა და სქი-ტურინგის ზონაა თბილისიდან სულ 2 საათის სავალზე. IFMGA სერტიფიცირებული სქი-გიდი ამინდისა და ზვავსაშიშროების გათვალისწინებით შეგირჩევთ დღის საუკეთესო ხელუხლებელ ფერდობებს კუდების, საძელეს ან ბიდარას ხეობაში.\n\nთუ უკვე გუდაურში იმყოფებით, კალკულატორში აირჩიეთ „შეხვედრა გუდაურში“ და სურვილისამებრ დაამატეთ სქი-პასი და აღჭურვილობის ქირაობა.",
    },
    highlights: {
      en: [
        "Led by certified IFMGA backcountry ski guide (strict 1:4 safety ratio)",
        "Tailored lines: lift-accessed freeride off Sadzele/Kudebi or pure touring in Bidara & Kobi",
        "Complete avalanche transceiver check & snowpack safety briefing before dropping in",
        "Private winter 4x4 transfer from Tbilisi via Ananuri - or 'Meet in Gudauri' guide-only rate",
        "Optional ski pass, ski touring/splitboard set, and avalanche safety kit rentals in calculator",
      ],
      ka: [
        "IFMGA სერტიფიცირებული სქი-გიდი (უსაფრთხოების წესი: მაქს. 1:4)",
        "მორგებული ხაზები: ფრირაიდი საძელე/კუდებიდან ან სქი-ტური ბიდარა/კობში",
        "ზვავსაწინააღმდეგო ინსტრუქტაჟი და თოვლის საფარის შეფასება",
        "თბილისიდან 4x4 ტრანსფერი ან „შეხვედრა გუდაურში“ (მხოლოდ გიდი)",
        "სქი-პასის, სქი-ტურისა და ზვავსაწინააღმდეგო კომპლექტის დამატება კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "07:00 - Departure", title: "Tbilisi Pickup & Drive to Gudauri (or 09:00 Resort Meet)", body: "Private winter 4x4 pickup from Tbilisi along the Georgian Military Highway (or meet your ski guide directly at Gudauri gondola base at 09:00)." },
        { label: "09:30 - Safety & Ascent", title: "Avalanche Briefing, Warm-Up Run & Backcountry Touring", body: "Beacon check and snowpack briefing. Skin up or use upper lifts to access untouched powder faces between 2,500 m and 3,279 m tailored to your group's pace and skill." },
        { label: "16:00 - Apres & Return", title: "Final Descent to Valley & Transfer to Tbilisi", body: "Wrap up with a long valley run, warm tea/khinkali stop in Gudauri, and evening return to Tbilisi (~19:00)." },
      ],
      ka: [
        { label: "07:00 - გასვლა", title: "თბილისი -> გუდაური (ან 09:00 შეხვედრა კურორტზე)", body: "ზამთრის 4x4 ტრანსფერი თბილისიდან ან შეხვედრა გუდაურის გონდოლასთან." },
        { label: "09:30 - სრიალი", title: "ზვავის ინსტრუქტაჟი და ფრირაიდი / სქი-ტურინგი", body: "ბიპერების შემოწმება, გახურება და ხელუხლებელი ფაუდერის ხაზები 2,500-3,279 მ სიმაღლეზე." },
        { label: "16:00 - დაბრუნება", title: "ფინალური დაშვება და დაბრუნება თბილისში", body: "სასრიალო დღის დასრულება, დასვენება და საღამოს დაბრუნება თბილისში (~19:00)." },
      ],
    },
    includes: {
      en: ["IFMGA certified backcountry ski guide (max 1:4 ratio)", "Private winter 4x4 transport Tbilisi-Gudauri-Tbilisi (unless 'Meet in Gudauri' selected)", "Route planning and avalanche safety management"],
      ka: ["IFMGA სერტიფიცირებული სქი-გიდი (მაქს. 1:4)", "ზამთრის 4x4 ტრანსფერი თბილისიდან (თუ „შეხვედრა გუდაურში“ არ არის არჩეული)", "უსაფრთხოების და მარშრუტის დაგეგმვა"],
    },
    excludes: {
      en: ["Gudauri ski pass (120 GEL - addable in calculator)", "Ski touring / splitboard rental & avalanche kit (addable in calculator)", "Off-piste winter travel insurance (mandatory)"],
      ka: ["გუდაურის სქი-პასი (120 ₾ - კალკულატორში)", "სქი-ტურისა და ზვავსაწინააღმდეგო აღჭურვილობის ქირაობა (კალკულატორში)", "ზამთრის ოფ-პისტ დაზღვევა (სავალდებულოა)"],
    },
    gear: {
      en: ["Ski touring skis or splitboard with skins + touring boots", "Mandatory avalanche beacon, shovel, and probe (rentable in calculator)", "Helmet, goggles, 25-35L ski pack, waterproof shell, and warm mid-layer"],
      ka: ["სქი-ტურის თხილამურები ან სპლიტბორდი ქამუსებით", "სავალდებულო ბიპერი, ნიჩაბი და ზონდი (ქირაობა კალკულატორში)", "ჩაფხუტი, სათვალე, 25-35ლ ზურგჩანთა და წყალგაუმტარი ეკიპირება"],
    },
    faqs: {
      en: [
        { q: "What ski level do I need for Gudauri backcountry?", a: "You should confidently ski red/black pistes and have basic off-piste powder control. Prior touring experience is helpful but beginners to skinning are welcome if strong skiers." },
        { q: "Is an avalanche kit mandatory?", a: "Yes - every participant must carry a 3-antenna beacon, metal shovel, and probe. Don't have your own? Add them directly in the calculator." },
        { q: "Why is the guide ratio capped at 4 guests?", a: "Following IFMGA international safety standards, 1 guide leads at most 4 skiers in avalanche terrain; groups of 5-8 automatically include 2 certified guides." },
      ],
      ka: [
        { q: "რა დონის სრიალია საჭირო?", a: "თავდაჯერებული სრიალი წითელ/შავ ტრასებზე და გაუკვალავ თოვლში მართვის საბაზისო უნარი." },
        { q: "სავალდებულოა თუ არა ზვავსაწინააღმდეგო კომპლექტი?", a: "დიახ - ბიპერი, ნიჩაბი და ზონდი სავალდებულოა (შეგიძლიათ იქირაოთ კალკულატორში)." },
        { q: "რატომ არის 1 გიდზე მაქსიმუმ 4 ადამიანი?", a: "IFMGA საერთაშორისო უსაფრთხოების სტანდარტით 1 სქი-გიდს მაქსიმუმ 4 მოთხილამურე მიჰყავს; 5-8 ადამიანზე ავტომატურად ემატება მე-2 გიდი." },
      ],
    },
  },

  "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure": {
    specs: {
      sectionHeading: { en: "Ski expedition specifications", ka: "სქი-ექსპედიციის მონაცემები" },
      labels: SKI_LABELS,
      distance: { en: "6 backcountry ski days", ka: "6 სასრიალო დღე" },
      maxAltitude: { en: "3,400 - 3,700 m", ka: "3,400 - 3,700 მ" },
      elevationGain: { en: "IFMGA max 1:4", ka: "IFMGA მაქს. 1:4" },
      bestWindow: { en: "Feb - Apr", ka: "თებერვალი - აპრილი" },
      stayStyle: { en: "7 Nights Mestia, Ushguli & Hut", ka: "7 ღამე მესტია, უშგული და ქოხი" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Experienced backcountry skiers & splitboarders chasing legendary Svaneti powder across Tetnuldi, Laila Pass, Koruldi, and Ushguli.",
        ka: "გამოცდილი ფრირაიდერებისა და სქი-ტურერებისთვის, ვისაც სვანეთის ლეგენდარული თოვლი თეთნულდზე, ლაილაზე და უშგულში იზიდავს.",
      },
      cardChip: { en: "6 Ski Days · 3,700 m", ka: "6 სასრიალო დღე · 3,700 მ" },
    },
    title: {
      en: "7-Day Svaneti Ski Touring - Tetnuldi, Laila & Ushguli Backcountry",
      ka: "7-დღიანი სქი-ტურინგი სვანეთში - თეთნულდი, ლაილა და უშგული",
    },
    excerpt: {
      en: "Eight days / six epic backcountry ski days in Upper Svaneti: Tetnuldi freeride, Laila Pass, Koruldi hut, Chalaadi glacier valley, and Latpari Pass above UNESCO Ushguli.",
      ka: "8-დღიანი (6 სასრიალო დღე) სქი-ტურინგი სვანეთში IFMGA გიდებით: თეთნულდი, ლაილას უღელტეხილი, ქორულდი, ჭალაადი და ლატფარი უშგულში.",
    },
    duration: { en: "8 Days / 7 Nights", ka: "8 დღე / 7 ღამე" },
    difficultyLabel: { en: "Challenging - Backcountry Expedition", ka: "მომთხოვნი - სქი-ექსპედიცია" },
    overview: {
      en: "Upper Svaneti is one of the last true frontiers of European ski touring - towering 4,500-5,000 m peaks, medieval tower villages buried in snow, and endless 1,200+ meter vertical powder descents with virtually zero lift queues.\n\nOver 6 guided ski days (8 days / 7 nights total) led by certified IFMGA local mountain guides (strict 1:4 ratio), warm up on Tetnuldi's 3,100 m freeride bowls, skin into Laila Pass and Koruldi alpine ridges, ski toward Chalaadi glacier valley, and finish with unforgettable runs off Latpari Pass (3,400 m) above UNESCO Ushguli.",
      ka: "ზემო სვანეთი ევროპის ერთ-ერთი საუკეთესო სქი-ტურინგის მხარეა - 4,500-5,000 მ მწვერვალები, თოვლით დაფარული კოშკოვანი სოფლები და 1,200+ მეტრიანი გაუკვალავი დაშვებები.\n\n6 სასრიალო დღის განმავლობაში (სულ 8 დღე / 7 ღამე) IFMGA გიდებთან ერთად მოივლით თეთნულდს, ლაილას უღელტეხილს, ქორულდს, ჭალაადის ხეობასა და უშგულის ლატფარის უღელტეხილს (3,400 მ).",
    },
    highlights: {
      en: [
        "6 full backcountry ski days across Tetnuldi, Laila Pass, Koruldi, Chalaadi, and Ushguli",
        "Led by certified IFMGA ski guides (strict 1:4 safety ratio)",
        "Ski long 1,000-1,500 m vertical powder descents ending in medieval stone-tower villages",
        "7 nights in warm Mestia & Ushguli family guesthouses and alpine mountain hut with half-board",
        "All internal Svaneti winter 4x4 shuttles included; Kutaisi/Tbilisi transfer & gear rental in calculator",
      ],
      ka: [
        "6 სრული სასრიალო დღე: თეთნულდი, ლაილა, ქორულდი, ჭალაადი და უშგული",
        "IFMGA სერტიფიცირებული სქი-გიდები (უსაფრთხოების სტანდარტი 1:4)",
        "1,000-1,500 მ ვერტიკალური დაშვებები შუასაუკუნეების სოფლებში",
        "7 ღამე მესტიის, უშგულის გესთჰაუსებსა და მთის ქოხში ორჯერადი კვებით",
        "ყველა შიდა ზამთრის 4x4 შატლი შედის; ტრანსფერი და აღჭურვილობა კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival in Mestia & Gear / Avalanche Check", body: "Arrive in Mestia (or transfer from Kutaisi/Tbilisi), meet your IFMGA ski guides, check touring gear & beacons, and enjoy a Svan welcome dinner." },
        { label: "Day 2", title: "Tetnuldi Resort Freeride Warm-Up -> Zhabeshi (1,600 m)", body: "Use Tetnuldi lifts up to 3,100 m to warm up legs on powder bowls and ski all the way down into medieval Zhabeshi village. Shuttle back to Mestia." },
        { label: "Day 3", title: "Laila Pass Backcountry Touring (up to 3,400 m)", body: "4x4 transfer to Tskhumari (1,400 m) and scenic skin up toward Laila Pass with huge views across the Ushba massif and long powder run back to valley." },
        { label: "Day 4", title: "Koruldi Ridge & Alpine Hut Views", body: "Tour up above Mestia toward Koruldi ridges facing Mount Ushba's ice walls for wide open alpine runs." },
        { label: "Day 5", title: "Chalaadi Valley / Hatsvali Tree Skiing", body: "Depending on visibility and snow conditions, explore deep forest powder in Hatsvali or tour up the dramatic Chalaadi glacier valley." },
        { label: "Days 6 - 7", title: "UNESCO Ushguli & Latpari Pass (3,400 m)", body: "4x4 transfer to snowbound Ushguli (2,100 m) beneath Mount Shkhara. Two days of big-mountain touring on Latpari Pass and surrounding bowls. Overnight in Ushguli & return to Mestia." },
        { label: "Day 8", title: "Breakfast in Mestia & Departure", body: "Farewell breakfast and departure from Mestia (or private transfer back to Kutaisi/Tbilisi)." },
      ],
      ka: [
        { label: "დღე 1", title: "ჩასვლა მესტიაში და ბრიფინგი", body: "შეხვედრა IFMGA გიდებთან, ეკიპირების შემოწმება და სვანური ვახშამი." },
        { label: "დღე 2", title: "თეთნულდის ფრირაიდი -> ჟაბეში (1,600 მ)", body: "თეთნულდის საბაგიროთი ასვლა 3,100 მ-ზე, გახურება და გაუკვალავი დაშვება ჟაბეშამდე." },
        { label: "დღე 3", title: "ლაილას უღელტეხილი (3,400 მ-მდე)", body: "4x4 ტრანსფერი ცხუმარში და სქი-ტური ლაილას მიმართულებით." },
        { label: "დღე 4", title: "ქორულდის ქედი და უშბის პანორამა", body: "ალპური ასვლა ქორულდის ფერდობებზე და ფართო ფაუდერ-დაშვებები." },
        { label: "დღე 5", title: "ჭალაადის ხეობა / ჰაწვალის ტყის ფრირაიდი", body: "ამინდის მიხედვით ჰაწვალის ტყის ხაზები ან ჭალაადის ხეობის სქი-ტური." },
        { label: "დღეები 6 - 7", title: "უშგული და ლატფარის უღელტეხილი (3,400 მ)", body: "4x4 გადასვლა უშგულში, 2 დღე სქი-ტური ლატფარის ქედზე შხარას ფონზე და დაბრუნება მესტიაში." },
        { label: "დღე 8", title: "საუზმე და გამგზავრება", body: "გამოსამშვიდობებელი საუზმე მესტიაში და გამგზავრება." },
      ],
    },
    includes: {
      en: [
        "IFMGA certified ski guides (max 1:4 ratio)",
        "All internal Svaneti winter 4x4 shuttles across 6 ski days",
        "7 nights Mestia & Ushguli guesthouses / mountain hut with breakfast & dinner",
        "Optional Kutaisi/Tbilisi transfers, ski set & avalanche kit rental (in calculator)",
      ],
      ka: [
        "IFMGA სერტიფიცირებული სქი-გიდები (მაქს. 1:4)",
        "ყველა შიდა ზამთრის 4x4 შატლი სვანეთში (6 სასრიალო დღე)",
        "7 ღამე მესტიისა და უშგულის გესთჰაუსებში საუზმითა და ვახშმით",
        "სურვილისამებრ ტრანსფერი, აღჭურვილობის ქირაობა და სქი-პასი (კალკულატორში)",
      ],
    },
    excludes: {
      en: ["Intercity transfer to/from Mestia (addable in calculator)", "Lift passes, ski touring/avalanche rental, and packed lunches (all addable in calculator)", "Backcountry winter rescue insurance (mandatory)"],
      ka: ["მესტიამდე ტრანსფერი (კალკულატორში)", "სქი-პასები, აღჭურვილობის ქირაობა და ლანჩ-ბოქსები (კალკულატორში)", "ზამთრის ოფ-პისტ დაზღვევა (სავალდებულოა)"],
    },
    gear: {
      en: ["Touring skis/splitboard, skins, ski crampons, and touring boots", "3-antenna avalanche beacon, metal shovel, probe (mandatory)", "35L ski touring pack, Gore-Tex shell, down belay jacket, 2 pairs of gloves"],
      ka: ["სქი-ტურის თხილამურები/სპლიტბორდი, ქამუსები და კატები", "3-ანტენიანი ბიპერი, ნიჩაბი და ზონდი (სავალდებულოა)", "35ლ ზურგჩანთა, მემბრანული ქურთუკი, თბილი ბუმბულის ქურთუკი"],
    },
    faqs: {
      en: [
        { q: "What is the best month for ski touring in Svaneti?", a: "February and March deliver the deepest winter powder; late March to mid-April brings longer days and classic spring corn snow on high peaks." },
        { q: "How much vertical do we skin per day?", a: "Typically 900 to 1,400 vertical meters per day (4-6 hours moving), always adjusted to snow stability and group stamina." },
        { q: "Can we rent full touring and avalanche gear in Mestia?", a: "Yes - simply select the Ski Touring Rental and Avalanche Safety Kit checkboxes right in the calculator above." },
      ],
      ka: [
        { q: "რომელი თვეა საუკეთესო სვანეთში სქი-ტურინგისთვის?", a: "თებერვალი და მარტი ღრმა ფაუდერისთვის, მარტის ბოლო - აპრილი კი გრძელი მზიანი დღეებისა და გაზაფხულის თოვლისთვის." },
        { q: "რამდენ ვერტიკალურ მეტრს ვკრეფთ დღეში?", a: "საშუალოდ 900-1,400 მ დღეში, თოვლის მდგომარეობისა და ჯგუფის ტემპის მიხედვით." },
        { q: "შესაძლებელია აღჭურვილობის ქირაობა?", a: "დიახ, პირდაპირ კალკულატორში შეგიძლიათ მონიშნოთ სქი-ტურისა და ზვავსაწინააღმდეგო კომპლექტის ქირაობა." },
      ],
    },
  },

  "9-day-ski-tour-in-svaneti": {
    specs: {
      sectionHeading: { en: "Ski expedition specifications", ka: "სქი-ექსპედიციის მონაცემები" },
      labels: SKI_LABELS,
      distance: { en: "7 backcountry ski days", ka: "7 სასრიალო დღე" },
      maxAltitude: { en: "3,400 m (Latpari & Guli)", ka: "3,400 მ (ლატფარი და გული)" },
      elevationGain: { en: "IFMGA max 1:4", ka: "IFMGA მაქს. 1:4" },
      bestWindow: { en: "Feb - Apr", ka: "თებერვალი - აპრილი" },
      stayStyle: { en: "8 Nights Mestia & Ushguli", ka: "8 ღამე მესტია და უშგული" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Dedicated backcountry skiers wanting an extra day of remote peaks (Mt. Detsil, Guli Pass, Mt. Cherinda, Mt. Guro, and Latpari Pass).",
        ka: "გამოცდილი სქი-ტურერებისთვის, ვისაც სვანეთის სრული 7-დღიანი მრავალმწვერვალიანი პროგრამა (დეცილი, გული, ჩერინდა, გურო, ლატფარი) სურს.",
      },
      cardChip: { en: "7 Ski Days · 3,400 m", ka: "7 სასრიალო დღე · 3,400 მ" },
    },
    title: {
      en: "9-Day Grand Svaneti Ski Touring Expedition - 7 Backcountry Peaks",
      ka: "9-დღიანი დიდი სქი-ტურინგ ექსპედიცია სვანეთში",
    },
    excerpt: {
      en: "Seven full backcountry ski days across Svaneti's premier summits - Mt. Detsil, Guli Pass, Laila Pass, Mt. Cherinda, Tetnuldi, Mt. Guro, and Latpari Pass with IFMGA guides.",
      ka: "7 სრული სასრიალო დღე სვანეთის გამორჩეულ მწვერვალებზე: დეცილი, გულის უღელტეხილი, ლაილა, ჩერინდა, თეთნულდი, გურო და ლატფარი IFMGA გიდებით.",
    },
    duration: { en: "9 Days / 8 Nights", ka: "9 დღე / 8 ღამე" },
    difficultyLabel: { en: "Challenging - Multi-Peak Touring", ka: "მომთხოვნი - 7 მწვერვალი" },
    overview: {
      en: "Our most comprehensive winter ski-touring expedition in Georgia. With 7 full backcountry ski days across 9 days / 8 nights, you gain the weather flexibility and range to link Svaneti's classic summits from Becho and Mestia all the way to snowbound UNESCO Ushguli.\n\nTargets include Mt. Detsil, Guli Pass beneath Mount Ushba, Laila Pass, Mt. Cherinda, Tetnuldi powder bowls, Mt. Guro, and sweeping runs off Latpari Pass (3,400 m) - all supported by IFMGA certified ski guides (max 1:4), dedicated winter 4x4 shuttles, and warm Svan guesthouses.",
      ka: "სვანეთის ყველაზე სრული ზამთრის სქი-ტურინგ ექსპედიცია - 9 დღე (8 ღამე) და 7 სრული სასრიალო დღე, რაც გაძლევთ იდეალურ მოქნილობას ამინდის მიხედვით საუკეთესო მწვერვალების ასარჩევად.\n\nპროგრამა მოიცავს დეცილს, გულის უღელტეხილს, ლაილას, ჩერინდას, თეთნულდს, გუროსა და ლატფარის უღელტეხილს (3,400 მ) IFMGA სქი-გიდებთან და ზამთრის 4x4 შატლთან ერთად.",
    },
    highlights: {
      en: [
        "7 full ski-touring days covering Svaneti's flagship backcountry peaks (1,300 - 3,400 m)",
        "IFMGA certified ski guides (strict 1:4 safety ratio)",
        "Link Becho, Mestia, Tetnuldi, and UNESCO Ushguli in one cohesive winter journey",
        "8 nights in warm Svan family guesthouses with breakfasts & traditional dinners",
        "Dedicated winter 4x4 shuttles throughout Svaneti + optional Kutaisi/Tbilisi transfers",
      ],
      ka: [
        "7 სრული სასრიალო დღე სვანეთის საუკეთესო მწვერვალებზე (1,300-3,400 მ)",
        "IFMGA სერტიფიცირებული სქი-გიდები (1:4 უსაფრთხოების სტანდარტი)",
        "ბეჩოს, მესტიის, თეთნულდისა და უშგულის სრული ზამთრის მარშრუტი",
        "8 ღამე თბილ სვანურ სასტუმროებში ორჯერადი კვებით",
        "ზამთრის 4x4 ტრანსპორტი სვანეთში + სურვილისამებრ ქუთაისი/თბილისის ტრანსფერი",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival in Mestia & Expedition Briefing", body: "Arrive in Mestia (or transfer from Kutaisi/Tbilisi), gear inspection, snowpack overview, and welcome Svan dinner." },
        { label: "Day 2", title: "Tetnuldi Freeride & Mt. Detsil Warm-Up", body: "Lift-assisted freeride warm-up on Tetnuldi slopes with powder descent toward Zhabeshi/Mulakhi." },
        { label: "Day 3", title: "Becho Valley - Guli Pass Approach beneath Mt. Ushba", body: "Tour up from Mazeri/Becho facing Mount Ushba's iconic south wall for sweeping vertical runs." },
        { label: "Day 4", title: "Laila Pass Alpine Bowls", body: "Full-day ski tour from Tskhumari village toward Laila ridge with deep north-aspect snow." },
        { label: "Day 5", title: "Mt. Cherinda / Hatsvali Deep Forest Powder", body: "Explore sheltered birch & pine tree runs or push onto Mt. Cherinda ridge depending on conditions." },
        { label: "Days 6 - 8", title: "Ushguli Base: Mt. Guro & Latpari Pass (3,400 m)", body: "4x4 transfer to medieval Ushguli (2,100 m) for three unforgettable backcountry days on Mt. Guro, Shkhara valley, and Latpari Pass before returning to Mestia on Day 8 evening." },
        { label: "Day 9", title: "Breakfast & Departure", body: "Morning departure from Mestia (or private return transfer to Kutaisi/Tbilisi)." },
      ],
      ka: [
        { label: "დღე 1", title: "ჩასვლა მესტიაში და ბრიფინგი", body: "შეხვედრა გიდებთან, აღჭურვილობის შემოწმება და სვანური ვახშამი." },
        { label: "დღე 2", title: "თეთნულდის ფრირაიდი და გახურება", body: "საბაგიროთი ასვლა თეთნულდზე და დაშვება ჟაბეშის/მულახის მიმართულებით." },
        { label: "დღე 3", title: "ბეჩო და გულის უღელტეხილის მიმართულება", body: "სქი-ტური უშბის სამხრეთ კედლის ხედით." },
        { label: "დღე 4", title: "ლაილას უღელტეხილის ჩრდილოეთ ფერდობები", body: "სრული დღის სქი-ტური ცხუმარიდან ლაილას მიმართულებით." },
        { label: "დღე 5", title: "მთა ჩერინდა / ჰაწვალის ტყის ფაუდერი", body: "ამინდის მიხედვით ტყის ფრირაიდი ან ჩერინდას ქედი." },
        { label: "დღეები 6 - 8", title: "უშგული: მთა გურო და ლატფარის უღელტეხილი (3,400 მ)", body: "4x4 გადასვლა უშგულში და 3 სასრიალო დღე გუროსა და ლატფარის ქედებზე, დაბრუნება მესტიაში მე-8 საღამოს." },
        { label: "დღე 9", title: "საუზმე და გამგზავრება", body: "დილით გამგზავრება მესტიიდან." },
      ],
    },
    includes: {
      en: [
        "IFMGA certified ski guides (max 1:4 safety ratio)",
        "All internal Svaneti winter 4x4 transfers across 7 ski days",
        "8 nights Mestia & Ushguli family guesthouses with breakfast & dinner",
        "Optional Kutaisi/Tbilisi transfer, ski rental & avalanche kit (in calculator)",
      ],
      ka: [
        "IFMGA სერტიფიცირებული სქი-გიდები (მაქს. 1:4)",
        "ყველა შიდა ზამთრის 4x4 ტრანსფერი სვანეთში (7 სასრიალო დღე)",
        "8 ღამე მესტიისა და უშგულის გესთჰაუსებში საუზმითა და ვახშმით",
        "სურვილისამებრ ტრანსფერი, აღჭურვილობა და სქი-პასი (კალკულატორში)",
      ],
    },
    excludes: {
      en: ["Transfer to/from Mestia (addable in calculator)", "Ski passes, equipment rental & packed lunches (addable in calculator)", "Off-piste mountain rescue insurance (mandatory)"],
      ka: ["მესტიამდე ტრანსფერი (კალკულატორში)", "სქი-პასები, აღჭურვილობის ქირაობა და ლანჩ-ბოქსები", "ზამთრის სამთო დაზღვევა (სავალდებულოა)"],
    },
    gear: {
      en: ["Ski touring / splitboard setup with climbing skins & crampons", "Mandatory 3-antenna beacon, metal shovel, and probe", "35-40L ski pack, waterproof shell, warm down layer, goggles & spare gloves"],
      ka: ["სქი-ტურის თხილამურები / სპლიტბორდი ქამუსებითა და კატებით", "სავალდებულო ბიპერი, ნიჩაბი და ზონდი", "35-40ლ ზურგჩანთა, წყალგაუმტარი და თბილი ეკიპირება"],
    },
    faqs: {
      en: [
        { q: "What is the difference between the 7-day and 9-day Svaneti ski tours?", a: "The 9-day expedition adds an extra ski day and overnight in the Ushguli/Mestia sector, giving better odds for bluebird summit days on Latpari, Guro, and Guli Pass." },
        { q: "Is transfer from Kutaisi or Tbilisi included?", a: "Base pricing starts in Mestia so guests flying locally or arriving independently don't overpay. Add round-trip Kutaisi or Tbilisi transfers in one click inside the calculator." },
        { q: "Are splitboarders welcome?", a: "Yes! Both ski tourers and experienced splitboarders are welcome." },
      ],
      ka: [
        { q: "რა განსხვავებაა 7-დღიან და 9-დღიან სქი-ტურებს შორის?", a: "9-დღიან ტურში ემატება სასრიალო დღე და მეტი დრო უშგულში, რაც ამინდის უკეთ გამოყენების და დამატებითი მწვერვალების საშუალებას იძლევა." },
        { q: "შედის თუ არა თბილისიდან/ქუთაისიდან ტრანსფერი?", a: "საბაზისო ფასი მესტიიდან იწყება; კალკულატორში ერთი კლიკით შეგიძლიათ დაამატოთ ქუთაისის ან თბილისის ტრანსფერი." },
        { q: "სპლიტბორდერებს შეუძლიათ მონაწილეობა?", a: "დიახ, როგორც სქი-ტურერებს, ისე გამოცდილ სპლიტბორდერებს." },
      ],
    },
  },

  /* ================================================================== *
   * MOUNTAIN EXPEDITIONS - HIGH-ALTITUDE SUMMIT CLIMBS (1)
   * ================================================================== */

  "mount-kazbek-5054m-climb": {
    specs: {
      sectionHeading: { en: "Expedition Telemetry & Safety Specs", ka: "ექსპედიციის პარამეტრები და უსაფრთხოება" },
      labels: [
        { en: "Summit Altitude", ka: "მწვერვალის სიმაღლე" },
        { en: "Base Camps", ka: "საბაზო ქოხები" },
        { en: "Guide Ratio", ka: "გიდის თანაფარდობა" },
        { en: "Best Season", ka: "სეზონი" },
        { en: "Duration", ka: "ხანგრძლივობა" },
      ],
      distance: { en: "5,054 m", ka: "5,054 მ" },
      maxAltitude: { en: "Altihut 3,014 m / Bethlemi 3,653 m", ka: "ალტიჰათი 3,014 მ / მეტეო 3,653 მ" },
      elevationGain: { en: "IFMGA 1:3", ka: "IFMGA 1:3" },
      bestWindow: { en: "Jun - Sep", ka: "ივნისი - სექტემბერი" },
      stayStyle: { en: "7 Days / 6 Nights (+1 Reserve)", ka: "7 დღე / 6 ღამე (+1 სარეზერვო)" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Fit endurance hikers and aspiring mountaineers ready for 10-13 hour summit days on glaciated alpine terrain. Full glacier and crampon training is taught on Day 4.",
        ka: "ძლიერი ფიზიკური გამძლეობის მოლაშქრეებისა და მთამსვლელებისთვის, ვინც მზადაა 10-13 საათიანი საიერიშო დღისთვის მყინვარზე. წრიაპებითა და თოკით სიარული ისწავლება მე-4 დღეს.",
      },
      cardChip: { en: "5,054 m · 7D · 1:3 Guide", ka: "5,054 მ · 7 დღე · 1:3 გიდი" },
    },
    title: {
      en: "Mount Kazbek (5,054 m) Guided Climb - Altihut & Bethlemi Hut",
      ka: "მყინვარწვერზე ასვლა (5,054 მ) - ალტიჰათი და ბეთლემის ქოხი",
    },
    excerpt: {
      en: "7-day guided glacier climb of Georgia's iconic 5,054 m summit with IFMGA guides (strict 1:3 rope ratio), Altihut (3,014 m) & Bethlemi Hut (3,653 m) acclimatization, glacier training, and a built-in weather day.",
      ka: "7-დღიანი სამთო ექსპედიცია მყინვარწვერზე (5,054 მ) IFMGA გიდებთან (1:3 წესი), აკლიმატიზაციით ალტიჰათსა და ბეთლემის ქოხში, მყინვარის ტრენინგითა და სარეზერვო დღით.",
    },
    duration: { en: "7 Days / 6 Nights", ka: "7 დღე / 6 ღამე" },
    difficultyLabel: { en: "Hard - 5,054 m Glaciated Summit", ka: "რთული - 5,054 მ მყინვარული მწვერვალი" },
    overview: {
      en: "Standing 5,054 meters above the Dariali Gorge and Stepantsminda, Mount Kazbek (Mqinvartsveri) is one of the great accessible 5,000-meter glacier climbs in Europe and the Caucasus. Its classic normal route is not a rock-climbing puzzle, yet it demands real alpine respect: sustained steep elevation, crevassed roped travel across the Gergeti Glacier, thin air above 4,500 meters, and a final 35-40 degree snow-and-ice summit cone.\n\nOur 7-day program combines modern alpine infrastructure with proven high-altitude discipline. You acclimatize progressively from Stepantsminda (1,750 m) via Gergeti Trinity Church (2,170 m) and Sabertse Pass to either classic Bethlemi Hut (historic Meteo Station at 3,653 m) or our upgraded Altihut (3,014 m) + Bethlemi Hut schedule. Day 4 pairs an acclimatization ascent to 4,100 m with practical crampon, ice-axe, and roped-travel training. Every summit rope is led by an IFMGA certified guide at a strict maximum 1:3 ratio, backed by a dedicated weather reserve day so your team never has to gamble against storms.",
      ka: "დარიალის ხეობისა და სტეფანწმინდის თავზე აღმართული მყინვარწვერი (5,054 მ) კავკასიონისა და ევროპის ერთ-ერთი ყველაზე გამორჩეული 5,000-მეტრიანი მწვერვალია. კლასიკური მარშრუტი არ მოითხოვს კლდეზე ცოცვის სპორტულ გამოცდილებას, მაგრამ ითხოვს სერიოზულ სამთო დისციპლინას: დიდ ფიზიკურ გამძლეობას, თოკში ჩაბმულ მოძრაობას ნაპრალებიან გერგეტის მყინვარზე და ფინალურ 35-40 გრადუსიან თოვლ-ყინულის ფერდობს.\n\nჩვენი 7-დღიანი პროგრამა აერთიანებს თანამედროვე ალპურ კომფორტსა და გამოცდილ აკლიმატიზაციის გრაფიკს: ეტაპობრივი ასვლა სტეფანწმინდიდან (1,750 მ) გერგეტის სამებისა და საბერწეს გავლით ბეთლემის ქოხში (მეტეოსადგური, 3,653 მ) ან თანამედროვე ალტიჰათის (3,014 მ) + მეტეოს კომბინაციით. მე-4 დღე მთლიანად ეთმობა 4,100 მ-ზე აკლიმატიზაციასა და მყინვარზე წრიაპებითა და წერაყინით ვარჯიშს. საიერიშო ასვლაზე მოქმედებს IFMGA-ს მკაცრი 1:3 სტანდარტი, ხოლო მე-6 დღე სარეზერვოდაა დატოვებული ამინდის ფანჯრისთვის.",
    },
    highlights: {
      en: [
        "Guided ascent of Mount Kazbek (5,054 m) led by IFMGA certified mountain guides (max 1:3 rope ratio)",
        "Selectable hut format in calculator: Classic Bethlemi Hut (3,653 m) or Modern Altihut (3,014 m) + Bethlemi Hut",
        "Structured acclimatization hike to 4,100 m + hands-on crampon, ice-axe, and glacier rope training on Day 4",
        "Built-in reserve weather day (Day 6) for higher summit probability and safe decision-making",
        "Optional horse luggage porterage (up to 15 kg) to Altihut / Bethlemi Hut so you climb light",
        "Optional technical climbing kit, B2/B3 mountaineering boots, and high-altitude hut meals in one calculator",
      ],
      ka: [
        "მყინვარწვერზე (5,054 მ) ასვლა IFMGA სერტიფიცირებულ სამთო გიდებთან (მაქს. 1:3 თოკის წესი)",
        "თავშესაფრის არჩევანი კალკულატორში: კლასიკური მეტეოსადგური (3,653 მ) ან ალტიჰათი (3,014 მ) + მეტეო",
        "აკლიმატიზაცია 4,100 მ-მდე და პრაქტიკული მყინვარის ტრენინგი წრიაპებითა და წერაყინით მე-4 დღეს",
        "სარეზერვო ამინდის დღე (დღე 6) უსაფრთხო და შედეგიანი ასვლისთვის",
        "სურვილისამებრ ბარგის ცხენით ატანა (15 კგ-მდე) ალტიჰათამდე / მეტეოსადგურამდე",
        "ტექნიკური ეკიპირების, სამთო ბათინკებისა და მთის კვების დამატება პირდაპირ კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        {
          label: "Day 1 - Transfer & Check",
          title: "Tbilisi - Stepantsminda (1,750 m) - Gear Inspection & Briefing",
          body: "Private drive along the Georgian Military Highway across Jvari Pass (2,379 m) into Kazbegi. Meet your IFMGA guide for a thorough boot, crampon, clothing, and route briefing. Homemade dinner and overnight in a Stepantsminda guesthouse.",
        },
        {
          label: "Day 2 - 8 km · +1,250 m",
          title: "Gergeti Trinity (2,170 m) - Sabertse Pass (2,950 m) - Altihut (3,014 m)",
          body: "Morning 4x4 shuttle to Gergeti Trinity Church (2,170 m), then steady alpine ascent over Sabertse Pass with wide views over Mount Kazbek and the Gergeti Glacier. Settle into modern Swiss-built Altihut (3,014 m) - or continue directly to Bethlemi Hut on the classic schedule - for first-night altitude adaptation.",
        },
        {
          label: "Day 3 - 5 km · +650 m",
          title: "Gergeti Glacier Approach - Bethlemi Hut / Meteo Station (3,653 m)",
          body: "Cross the lateral moraine and lower ice tongue of the Gergeti Glacier to historic Bethlemi Hut (Meteo Station, 3,653 m). Afternoon rest, hydration, and light walk onto the moraine ridge above the hut.",
        },
        {
          label: "Day 4 - Acclimatization & Skills",
          title: "Climb to Bethlemi Church / 4,100 m & Glacier Rope Training",
          body: "Ascend to the high metal cross and tiny stone Bethlemi Church (~3,950-4,100 m) to sharpen acclimatization, then practice crampon footwork, ice-axe arrest, and roped glacier travel with your guide. Early dinner and gear prep for summit night.",
        },
        {
          label: "Day 5 - Summit Push · 10-13 hrs",
          title: "Mount Kazbek Summit (5,054 m) & Return to Bethlemi Hut",
          body: "Depart around 01:30 AM under headlamps. Rope up on the upper Gergeti Glacier, skirt the Khmaura rockfall zone before sunrise, reach the broad Kazbek Plateau (4,400 m) in first light, climb to the 4,900 m saddle, and ascend the 35-40 degree summit snow cone to 5,054 m. Controlled descent back to Bethlemi Hut.",
        },
        {
          label: "Day 6 - Reserve Day / Descent",
          title: "Weather Reserve Window or Descent to Stepantsminda (1,750 m)",
          body: "Held as a spare summit day if high winds or storms hit Day 5. After summiting, descend via Sabertse Pass and Gergeti back to Stepantsminda for hot showers, celebratory Georgian supra dinner, and guesthouse rest.",
        },
        {
          label: "Day 7 - Departure",
          title: "Stepantsminda - Tbilisi Return Transfer",
          body: "Relaxed breakfast looking up at the 5,054 m glacier cone, followed by private transfer back to Tbilisi.",
        },
      ],
      ka: [
        {
          label: "დღე 1 - ჩასვლა და ბრიფინგი",
          title: "თბილისი - სტეფანწმინდა (1,750 მ) - ეკიპირების შემოწმება",
          body: "მგზავრობა საქართველოს სამხედრო გზითა და ჯვრის უღელტეხილით (2,379 მ) სტეფანწმინდაში. შეხვედრა IFMGA გიდთან, ფეხსაცმლის, წრიაპებისა და აღჭურვილობის შემოწმება, ვახშამი და ღამისთევა სასტუმროში.",
        },
        {
          label: "დღე 2 - 8 კმ · +1,250 მ",
          title: "გერგეტის სამება (2,170 მ) - საბერწე (2,950 მ) - ალტიჰათი (3,014 მ)",
          body: "4x4 ასვლა გერგეტის სამებამდე, შემდეგ ფეხით გადასვლა საბერწეს უღელტეხილზე გერგეტის მყინვარის ძირამდე. განთავსება ალტიჰათში (3,014 მ) ან კლასიკური გრაფიკით ასვლა ბეთლემის ქოხში.",
        },
        {
          label: "დღე 3 - 5 კმ · +650 მ",
          title: "გერგეტის მყინვარი - ბეთლემის ქოხი / მეტეოსადგური (3,653 მ)",
          body: "გადასვლა მორენაზე და გერგეტის მყინვარის ქვედა ნაწილზე ისტორიულ ბეთლემის ქოხამდე (3,653 მ). დასვენება, სითხის ბალანსი და მოკლე გასეირნება აკლიმატიზაციისთვის.",
        },
        {
          label: "დღე 4 - აკლიმატიზაცია და ტრენინგი",
          title: "ასვლა 4,100 მ-მდე და მყინვარის უსაფრთხოების ვარჯიში",
          body: "აკლიმატიზაციური ასვლა ბეთლემის ეკლესიისკენ (~3,950-4,100 მ), შემდეგ პრაქტიკული ტრენინგი გიდთან - წრიაპებით სიარული, წერაყინის გამოყენება და თოკში მოძრაობა. ადრეული ძილი საიერიშო ღამის წინ.",
        },
        {
          label: "დღე 5 - მწვერვალის დღე · 10-13 სთ",
          title: "მყინვარწვერი (5,054 მ) და დაბრუნება მეტეოსადგურში",
          body: "გასვლა 01:30 საათზე ფანრებით. თოკში ჩაბმული გადასვლა გერგეტის მყინვარზე, ასვლა პლატოზე (4,400 მ) მზის ამოსვლაზე, უნაგირზე (4,900 მ) და ფინალურ 35-40 გრადუსიან თოვლის კონუსზე 5,054 მ-მდე. დაბრუნება მეტეოსადგურში.",
        },
        {
          label: "დღე 6 - სარეზერვო დღე / დაშვება",
          title: "სარეზერვო ამინდის ფანჯარა ან დაშვება სტეფანწმინდაში (1,750 მ)",
          body: "გამოიყენება უამინდობის შემთხვევაში მეორე ცდისთვის. წარმატებული ასვლის შემდეგ დაშვება სტეფანწმინდაში, ცხელი შხაპი და სადღესასწაულო სუფრა.",
        },
        {
          label: "დღე 7 - დაბრუნება",
          title: "სტეფანწმინდა - თბილისი",
          body: "მშვიდი საუზმე ყაზბეგში და კერძო ტრანსფერი უკან თბილისში.",
        },
      ],
    },
    includes: {
      en: [
        "IFMGA certified alpine mountain guides (strict max 1:3 safety ratio)",
        "Round-trip private transfer Tbilisi - Stepantsminda + local 4x4 shuttle to Gergeti Trinity",
        "2 nights Stepantsminda guesthouse (half-board) + 4 nights mountain hut accommodation (Bethlemi Hut or Altihut + Bethlemi Hut)",
        "Shared glacier safety ropes, crevasse-rescue hardware, radio & group first-aid kit",
      ],
      ka: [
        "IFMGA სერტიფიცირებული სამთო გიდები (მკაცრი 1:3 უსაფრთხოების წესი)",
        "ორმხრივი ტრანსფერი თბილისი - სტეფანწმინდა + 4x4 გერგეტის სამებამდე",
        "2 ღამე სტეფანწმინდის სასტუმროში (საუზმე + ვახშამი) + 4 ღამე მთის ქოხში (მეტეო ან ალტიჰათი + მეტეო)",
        "საერთო დინამიური თოკები, სამაშველო სისტემები, რაცია და აფთიაქი",
      ],
    },
    excludes: {
      en: [
        "High-altitude meals on Days 2-6 (optional mountain meal package in calculator)",
        "Horse luggage transport up to 15 kg (optional in calculator)",
        "Personal climbing kit & B2/B3 mountaineering boots (both rentable in calculator)",
        "Mandatory high-altitude mountaineering & helicopter rescue insurance up to 5,500 m",
      ],
      ka: [
        "კვება მთაში მე-2-მე-6 დღეებში (დამატება შესაძლებელია კალკულატორში)",
        "ბარგის გადატანა ცხენით 15 კგ-მდე (კალკულატორში)",
        "პირადი წრიაპები, წერაყინი, ქამარი, ჩაფხუტი და B2/B3 ბათინკები (ქირაობა კალკულატორში)",
        "სავალდებულო მაღალმთიანი დაზღვევა ვერტმფრენით ევაკუაციის დაფარვით (5,500 მ-მდე)",
      ],
    },
    gear: {
      en: [
        "Stiff B2/B3 insulated mountaineering boots (compatible with crampons - rentable in calculator)",
        "12-point steel crampons, classic mountaineering ice axe, climbing harness, helmet & 2 locking carabiners",
        "Warm summit down parka (-15C rated), 3-layer Gore-Tex shell jacket & pants, thermal base layers, insulated mittens & liner gloves",
        "-10C comfort sleeping bag for Bethlemi Hut, 45-55L alpine backpack, trekking poles & gaiters",
        "Category 4 glacier sunglasses + ski goggles, headlamp with fresh lithium batteries, 1L thermos & SPF 50+ sunblock",
      ],
      ka: [
        "მყარი თბილი სამთო ფეხსაცმელი B2/B3 (წრიაპებზე თავსებადი - ქირაობა შესაძლებელია კალკულატორში)",
        "12-კბილიანი ფოლადის წრიაპები, წერაყინი, ქამარი, ჩაფხუტი და 2 კარაბინი",
        "თბილი ბუმბულის ქურთუკი (-15C), წყალგაუმტარი მემბრანული ქურთუკი და შარვალი, თერმოტანსაცმელი, თბილი ხელთათმანები",
        "-10C საძილე ტომარა მეტეოსადგურისთვის, 45-55ლ ზურგჩანთა, სალაშქრო ჯოხები და გამაშები",
        "მე-4 კატეგორიის ალპური სათვალე + სათხილამურო ნიღაბი, შუბლის ფანარი ელემენტებით, 1ლ თერმოსი და SPF 50+ კრემი",
      ],
    },
    faqs: {
      en: [
        {
          q: "How hard is Mount Kazbek (5,054 m) and do I need climbing experience?",
          a: "Kazbek is a serious high-altitude glacier climb rated PD- (Alpine). You do not need rock-climbing experience, because our IFMGA guides teach crampon, ice-axe, and roped-glacier skills on Day 4, but you MUST arrive with strong aerobic endurance for 10-13 hours at thin altitude.",
        },
        {
          q: "Altihut (3,014 m) vs Classic Bethlemi Hut (3,653 m) - which should I pick?",
          a: "Both options sleep at Bethlemi Hut before summit push so your start time is optimal. Adding the Altihut option gives you modern Swiss-designed rooms, hot showers, and warm bistro meals at 3,014 m on the ascent/descent, making acclimatization noticeably more comfortable.",
        },
        {
          q: "Can horses carry our heavy gear up to the mountain huts?",
          a: "Yes. You can tick Horse luggage transport right in the calculator - local pack horses carry up to 15 kg per climber from Stepantsminda up to Altihut / Bethlemi Hut so you hike up with just a light daypack.",
        },
        {
          q: "What is the best month to climb Mount Kazbek?",
          a: "Late June through mid-September offers the most stable summer summit windows. July and August are the warmest months, while early September brings crisp skies and quieter huts.",
        },
      ],
      ka: [
        {
          q: "რამდენად რთულია მყინვარწვერი (5,054 მ) და მჭირდება თუ არა ალპინისტური გამოცდილება?",
          a: "ეს არის სერიოზული მაღალმთიანი მყინვარული ასვლა. კლდეზე ცოცვის გამოცდილება არ არის სავალდებულო, რადგან მე-4 დღეს IFMGA გიდი პრაქტიკულად გასწავლით წრიაპებითა და წერაყინით სიარულს, მაგრამ აუცილებელია ძლიერი ფიზიკური გამძლეობა 10-13 საათიანი საიერიშო დღისთვის.",
        },
        {
          q: "რომელი ჯობს - კლასიკური მეტეოსადგური თუ ალტიჰათის კომბინაცია?",
          a: "ორივე შემთხვევაში საიერიშო ღამის წინ ვჩერდებით მეტეოსადგურში (3,653 მ). ალტიჰათის დამატება გთავაზობთ თანამედროვე ალპურ კომფორტს, ცხელ შხაპსა და რესტორანს 3,014 მ-ზე ასვლისა და დაშვებისას, რაც აკლიმატიზაციას ძალიან ამარტივებს.",
        },
        {
          q: "შეიძლება თუ არა ბარგის ცხენით ატანა?",
          a: "დიახ, კალკულატორში ერთი კლიკით შეგიძლიათ დაამატოთ ბარგის ცხენი (15 კგ-მდე ერთ ადამიანზე), რათა ალტიჰათამდე ან მეტეოსადგურამდე მსუბუქი ზურგჩანთით ახვიდეთ.",
        },
        {
          q: "რომელი პერიოდია საუკეთესო მყინვარწვერზე ასასვლელად?",
          a: "ივნისის ბოლოდან სექტემბრის შუა რიცხვებამდე. ივლის-აგვისტო ყველაზე თბილია, სექტემბრის დასაწყისი კი - მშვიდი და მოწმენდილი ცის პერიოდი.",
        },
      ],
    },
  },

  "mount-tetnuldi-4858m-climb": {
    specs: {
      sectionHeading: { en: "Expedition Telemetry & Safety Specs", ka: "ექსპედიციის პარამეტრები და უსაფრთხოება" },
      labels: [
        { en: "Summit Altitude", ka: "მწვერვალის სიმაღლე" },
        { en: "Alpine Grade", ka: "ალპური კატეგორია" },
        { en: "Guide Ratio", ka: "გიდის თანაფარდობა" },
        { en: "Best Season", ka: "სეზონი" },
        { en: "Duration", ka: "ხანგრძლივობა" },
      ],
      distance: { en: "4,858 m", ka: "4,858 მ" },
      maxAltitude: { en: "Grade 2B · High Camp 3,800 m", ka: "კატეგორია 2B · ბანაკი 3,800 მ" },
      elevationGain: { en: "IFMGA 1:3", ka: "IFMGA 1:3" },
      bestWindow: { en: "Jun - Sep", ka: "ივნისი - სექტემბერი" },
      stayStyle: { en: "6 Days / 5 Nights (+1 Reserve)", ka: "6 დღე / 5 ღამე (+1 სარეზერვო)" },
      fitnessLevel: 5,
      whoIsItFor: {
        en: "Experienced endurance hikers and climbers with prior crampon/glacier experience (or Mount Kazbek) ready for steeper 35-45 degree alpine snow-and-ice slopes and high-altitude tent camping.",
        ka: "გამოცდილი მოლაშქრეებისა და მთამსვლელებისთვის, ვისაც უკვე აქვს წრიაპებით სიარულის ან მყინვარწვერის გამოცდილება და მზადაა 35-45 გრადუსიანი თოვლ-ყინულის ფერდობისა და 3,800 მ-ზე კარვებში ღამისთევისთვის.",
      },
      cardChip: { en: "4,858 m · 2B · 6D · 1:3", ka: "4,858 მ · 2B · 6 დღე · 1:3" },
    },
    title: {
      en: "Mount Tetnuldi (4,858 m) Guided Climb - Grade 2B in Svaneti",
      ka: "თეთნულდზე ასვლა (4,858 მ, 2B) - სვანეთის ალპური ექსპედიცია",
    },
    excerpt: {
      en: "6-day guided ascent of Svaneti's iconic 4,858 m white pyramid (Grade 2B) with IFMGA guides (strict 1:3 ratio), 3,800 m high camp, and built-in weather reserve day.",
      ka: "6-დღიანი ალპური ექსპედიცია სვანეთის თეთრ პირამიდაზე (4,858 მ, 2B) IFMGA გიდებთან (1:3), მაღალი ბანაკით 3,800 მ-ზე და სარეზერვო დღით.",
    },
    duration: { en: "6 Days / 5 Nights", ka: "6 დღე / 5 ღამე" },
    difficultyLabel: { en: "Hard - Grade 2B Glaciated Peak", ka: "რთული - 2B მყინვარული მწვერვალი" },
    overview: {
      en: "Rising 4,858 meters directly above Upper Svaneti, Mount Tetnuldi is Georgia's most aesthetic snow-and-ice pyramid and the natural alpine progression after Mount Kazbek. Rated Grade 2B, its south-west ridge climbs through seracs and 35-45 degree snow-and-ice slopes with front-row summit views of Ushba, Shkhara, and the Bezengi Wall.\n\nLed by IFMGA certified mountain guides at a strict 1:3 safety ratio, this 6-day expedition starts from Mestia with 4x4 ridge access, establishes Camp 1 (3,050 m) and High Camp (3,800 m) in 4-season tents, reviews glacier skills, and builds in a full weather reserve day.",
      ka: "ზემო სვანეთის თავზე აღმართული თეთნულდი (4,858 მ) კავკასიონის ერთ-ერთი ულამაზესი თოვლ-ყინულოვანი პირამიდაა და მყინვარწვერის შემდეგ საქართველოში ყველაზე მოთხოვნადი 2B კატეგორიის მწვერვალია. მისი სამხრეთ-დასავლეთ ქედი 35-45 გრადუსიან ფერდობებზე ადის და მწვერვალიდან უშბის, შხარისა და ბეზენგის კედლის შეუდარებელ ხედს შლის.\n\n6-დღიანი პროგრამა IFMGA გიდებთან (მკაცრი 1:3 წესი) იწყება მესტიიდან 4x4 ასვლით, მოიცავს ბანაკებს 3,050 მ-სა და 3,800 მ-ზე, მყინვარის ტექნიკის გამეორებას და სარეზერვო ამინდის დღეს.",
    },
    highlights: {
      en: [
        "Summit Svaneti's iconic 4,858 m Grade 2B pyramid with IFMGA certified guides (max 1:3 ratio)",
        "4x4 approach from Mestia to 2,600 m to conserve energy for high-altitude climbing",
        "High-altitude expedition camps at 3,050 m and 3,800 m in 4-season tents",
        "Unrivaled sunrise summit panorama of Ushba (4,710 m), Shkhara (5,193 m), and Bezengi Wall",
        "Built-in reserve weather day (Day 5) for safe summit decision-making",
      ],
      ka: [
        "თეთნულდზე (4,858 მ, 2B) ასვლა IFMGA სერტიფიცირებულ გიდებთან (მაქს. 1:3 თოკის წესი)",
        "4x4 მიყვანა მესტიიდან 2,600 მ-მდე ძალების დასაზოგად",
        "მაღალმთიანი ბანაკები 3,050 მ-სა და 3,800 მ-ზე 4-სეზონიან კარვებში",
        "უშბის (4,710 მ), შხარის (5,193 მ) და ბეზენგის კედლის გრანდიოზული პანორამა",
        "სარეზერვო ამინდის დღე (დღე 5) უსაფრთხო და შედეგიანი ასვლისთვის",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1 - Mestia (1,500 m)", title: "Arrival, Gear Inspection & Expedition Briefing", body: "Meet your IFMGA guide in Mestia (optional transfer from Kutaisi or Tbilisi). Check boots, crampons, ice axes, tents, and cold layers. Welcome dinner and guesthouse overnight." },
        { label: "Day 2 - +450 m · 3-4 hrs", title: "4x4 to Tetnuldi Ridge - Camp 1 (3,050 m)", body: "Drive by 4x4 up to the 2,600 m access ridge, then hike steadily across alpine moraine to Camp 1 (3,050 m). Pitch expedition tents and hydrate." },
        { label: "Day 3 - +750 m · 4-5 hrs", title: "Ascent to High Camp (3,800 m) & Glacier Review", body: "Climb across moraine and lower snowfields to High Camp on a dramatic 3,800 m ridge shelf. Afternoon crampon, ice-axe, and roped-travel review." },
        { label: "Day 4 - Summit · 10-12 hrs", title: "Mount Tetnuldi Summit (4,858 m) & Return to High Camp", body: "02:00 AM alpine start under headlamps. Rope up across the crevassed glacier, climb the 35-45 degree south-west snow-and-ice ridge to 4,858 m at sunrise, and descend safely to High Camp." },
        { label: "Day 5 - Reserve / Descent", title: "Weather Reserve Window or Descent to Mestia (1,500 m)", body: "Backup summit day in case of storm. After summiting, descend to the 4x4 pickup and return to Mestia for hot showers and celebratory Svan supra." },
        { label: "Day 6 - Departure", title: "Mestia Departure / Optional Return Transfer", body: "Relaxed breakfast in Mestia followed by onward travel or private return transfer to Kutaisi or Tbilisi." },
      ],
      ka: [
        { label: "დღე 1 - მესტია (1,500 მ)", title: "შეხვედრა, ეკიპირების შემოწმება და ბრიფინგი", body: "შეხვედრა IFMGA გიდთან მესტიაში, ფეხსაცმლის, წრიაპებისა და აღჭურვილობის შემოწმება, სვანური ვახშამი და ღამისთევა სასტუმროში." },
        { label: "დღე 2 - +450 მ · 3-4 სთ", title: "4x4 თეთნულდის ქედამდე - ბანაკი 1 (3,050 მ)", body: "4x4 ასვლა 2,600 მ-მდე და მორენით ასვლა პირველ ბანაკში (3,050 მ). საექსპედიციო კარვების გაშლა და აკლიმატიზაცია." },
        { label: "დღე 3 - +750 მ · 4-5 სთ", title: "მაღალი ბანაკი (3,800 მ) და მყინვარის ტრენინგი", body: "ასვლა 3,800 მ სიმაღლის ქედის ბანაკში, წრიაპებისა და წერაყინის პრაქტიკული გამეორება და ადრეული დასვენება." },
        { label: "დღე 4 - მწვერვალი · 10-12 სთ", title: "თეთნულდის მწვერვალი (4,858 მ) და დაშვება ბანაკში", body: "გასვლა 02:00 სთ-ზე, თოკში ჩაბმული ასვლა 35-45 გრადუსიან თოვლ-ყინულოვან ქედზე 4,858 მ-მდე მზის ამოსვლაზე და დაშვება მაღალ ბანაკში." },
        { label: "დღე 5 - სარეზერვო / დაშვება", title: "სარეზერვო ამინდის დღე ან დაბრუნება მესტიაში", body: "უამინდობისას მეორე ცდა, ან დაშვება 4x4-მდე და სადღესასწაულო ვახშამი მესტიაში." },
        { label: "დღე 6 - დაბრუნება", title: "მესტიიდან გამგზავრება", body: "საუზმე მესტიაში და გამგზავრება (სურვილისამებრ კერძო ტრანსფერი ქუთაისში ან თბილისში)." },
      ],
    },
    includes: {
      en: [
        "IFMGA certified alpine mountain guides (strict max 1:3 safety ratio)",
        "2 nights Mestia guesthouse (half-board) + 3 nights 4-season expedition tents & mats",
        "Round-trip local 4x4 transfer Mestia - Tetnuldi access ridge",
        "Shared dynamic ropes, glacier rescue gear, stoves, gas & group first-aid kit",
      ],
      ka: [
        "IFMGA სერტიფიცირებული სამთო გიდები (მკაცრი 1:3 უსაფრთხოების წესი)",
        "2 ღამე მესტიის სასტუმროში (საუზმე + ვახშამი) + 3 ღამე 4-სეზონიან კარვებში",
        "ადგილობრივი 4x4 ტრანსფერი მესტია - თეთნულდის მისადგომი",
        "საერთო დინამიური თოკები, სამაშველო სისტემები, გაზქურები და აფთიაქი",
      ],
    },
    excludes: {
      en: [
        "Intercity transfer to/from Mestia (addable in calculator from Kutaisi or Tbilisi)",
        "High-altitude meals Days 2-5 (optional in calculator)",
        "Personal climbing kit & B2/B3 boots (rentable in calculator)",
        "Mandatory high-altitude mountaineering & helicopter rescue insurance (up to 5,000 m)",
      ],
      ka: [
        "საქალაქთაშორისო ტრანსფერი მესტიამდე (კალკულატორში ქუთაისიდან ან თბილისიდან)",
        "კვების პაკეტი მთაში მე-2-მე-5 დღეებში (კალკულატორში)",
        "პირადი ტექნიკური ეკიპირება და B2/B3 ბათინკები (ქირაობა კალკულატორში)",
        "სავალდებულო მაღალმთიანი დაზღვევა ვერტმფრენით ევაკუაციით (5,000 მ-მდე)",
      ],
    },
    gear: {
      en: [
        "Stiff B2/B3 insulated mountaineering boots, 12-point steel crampons, ice axe, harness & helmet",
        "-10C comfort sleeping bag, 55-65L alpine backpack, trekking poles & gaiters",
        "Summit down parka (-15C), 3-layer waterproof shell jacket & pants, thermal base layers & warm mittens",
        "Category 4 glacier sunglasses + ski goggles, headlamp with spare batteries, 1L thermos & SPF 50+",
      ],
      ka: [
        "B2/B3 თბილი სამთო ბათინკი, 12-კბილიანი წრიაპები, წერაყინი, ქამარი და ჩაფხუტი",
        "-10C კომფორტის საძილე ტომარა, 55-65ლ ზურგჩანთა, ჯოხები და გამაშები",
        "თბილი ბუმბულის ქურთუკი (-15C), Gore-Tex ზედა და შარვალი, თერმოტანსაცმელი და თბილი ხელთათმანი",
        "მე-4 კატეგორიის ალპური სათვალე + ნიღაბი, ფანარი, 1ლ თერმოსი და SPF 50+",
      ],
    },
    faqs: {
      en: [
        { q: "How does Tetnuldi (2B) compare to Mount Kazbek (2A)?", a: "Tetnuldi is slightly lower (4,858 m vs 5,054 m) but steeper and more technical (35-45 degree snow/ice, Grade 2B) with tent camping instead of huts. Prior crampon or Kazbek experience is recommended." },
        { q: "What is the best season to climb Mount Tetnuldi?", a: "Late June through early September offers the most reliable snow bridges and weather windows in Svaneti." },
        { q: "Can I book transfers from Kutaisi or Tbilisi?", a: "Yes - select Kutaisi or Tbilisi directly in the pricing calculator for seamless private round-trip transfers to Mestia." },
      ],
      ka: [
        { q: "რით განსხვავდება თეთნულდი (2B) მყინვარწვერისგან (2A)?", a: "თეთნულდი უფრო ციცაბო და ტექნიკურია (35-45 გრადუსი თოვლ-ყინული, 2B) და ქოხების ნაცვლად მაღალმთიან კარვებში ღამისთევას მოითხოვს. სასურველია წრიაპების ან მყინვარწვერის გამოცდილება." },
        { q: "რომელი სეზონია საუკეთესო თეთნულდისთვის?", a: "ივნისის ბოლოდან სექტემბრის დასაწყისამდე." },
        { q: "შეიძლება ქუთაისიდან ან თბილისიდან ტრანსფერის დამატება?", a: "დიახ, კალკულატორში ერთი კლიკით შეგიძლიათ აირჩიოთ გასვლა ქუთაისიდან ან თბილისიდან." },
      ],
    },
  },

  "mount-laila-4008m-climb": {
    specs: {
      sectionHeading: { en: "Expedition Telemetry & Safety Specs", ka: "ექსპედიციის პარამეტრები და უსაფრთხოება" },
      labels: [
        { en: "Summit Altitude", ka: "მწვერვალის სიმაღლე" },
        { en: "Alpine Grade", ka: "ალპური კატეგორია" },
        { en: "Guide Ratio", ka: "გიდის თანაფარდობა" },
        { en: "Best Season", ka: "სეზონი" },
        { en: "Duration", ka: "ხანგრძლივობა" },
      ],
      distance: { en: "4,008 m", ka: "4,008 მ" },
      maxAltitude: { en: "Grade 1B · Base Camp 3,150 m", ka: "კატეგორია 1B · ბანაკი 3,150 მ" },
      elevationGain: { en: "IFMGA 1:3", ka: "IFMGA 1:3" },
      bestWindow: { en: "Jun - Sep", ka: "ივნისი - სექტემბერი" },
      stayStyle: { en: "4 Days / 3 Nights (Alpine Tents)", ka: "4 დღე / 3 ღამე (კარვები)" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Fit hikers making their first step into 4,000 m glacier mountaineering, or climbers seeking a scenic 4-day acclimatization summit before Kazbek or Tetnuldi.",
        ka: "კარგ ფიზიკურ ფორმაში მყოფი მოლაშქრეებისთვის, ვისაც პირველი 4,000-მეტრიანი მყინვარული მწვერვალი სურს, ან აკლიმატიზაცია მყინვარწვერისა და თეთნულდის წინ.",
      },
      cardChip: { en: "4,008 m · 1B · 4D · 1:3", ka: "4,008 მ · 1B · 4 დღე · 1:3" },
    },
    title: {
      en: "Mount Laila (4,008 m) Guided Climb - First 4,000 m Peak (Grade 1B)",
      ka: "ლაილაზე ასვლა (4,008 მ, 1B) - პირველი 4,000-მეტრიანი მწვერვალი",
    },
    excerpt: {
      en: "4-day guided glacier ascent of Mount Laila (4,008 m, Grade 1B) on the Svaneti Range with IFMGA guides - Georgia's best introductory 4,000 m peak facing Ushba and Shkhara.",
      ka: "4-დღიანი მყინვარული ასვლა ლაილაზე (4,008 მ, 1B) IFMGA გიდებთან (1:3) - იდეალური პირველი 4,000-იანი უშბისა და შხარის პანორამით.",
    },
    duration: { en: "4 Days / 3 Nights", ka: "4 დღე / 3 ღამე" },
    difficultyLabel: { en: "Challenging - Grade 1B First 4,000 m Peak", ka: "რთული - 1B პირველი 4,000-იანი" },
    overview: {
      en: "Mount Laila (Lahili, 4,008 m) is the highest peak of the Svaneti Range and Georgia's #1 introductory 4,000-meter glacier climb. Rated Grade 1B, it sits directly across from the Greater Caucasus main crest, rewarding climbers with a jaw-dropping front-row panorama of Ushba, Tetnuldi, and Shkhara.\n\nOur 4-day IFMGA-guided program starts near Mestia in Tskhumari village, ascends through green valleys and Chizdi Pass (2,950 m) to Laila Glacier Base Camp, includes dedicated hands-on crampon and roped-glacier instruction, and summits 4,008 m on Day 3.",
      ka: "ლაილა (4,008 მ) სვანეთის ქედის უმაღლესი წერტილია და საქართველოში საუკეთესო პირველი 4,000-მეტრიანი მყინვარული მწვერვალია (კატეგორია 1B). მისი მდებარეობის წყალობით, თხემიდან პირდაპირ წინ იშლება უშბის, თეთნულდისა და შხარის სრული პანორამა.\n\n4-დღიანი პროგრამა IFMGA გიდებთან (1:3) იწყება ცხუმარიდან, გადის ჩიზდის უღელტეხილს (2,950 მ), მოიცავს პრაქტიკულ ტრენინგს წრიაპებითა და თოკით სიარულში და მე-3 დღეს ადის 4,008 მ მწვერვალზე.",
    },
    highlights: {
      en: [
        "Climb Georgia's finest introductory 4,000 m glacier peak (Grade 1B) with IFMGA guides (1:3)",
        "Hands-on glacier training (crampons, ice axe, roped travel) taught on Day 2",
        "Unmatched panoramic view straight across to Ushba, Tetnuldi, and Shkhara",
        "Compact 4-day schedule - ideal standalone climb or acclimatization before Kazbek / Tetnuldi",
        "Optional horse luggage support to Chizdi Pass and technical gear rental in the calculator",
      ],
      ka: [
        "საქართველოს საუკეთესო პირველი 4,000-იანი მწვერვალი (1B) IFMGA გიდებთან (1:3)",
        "წრიაპებით, წერაყინითა და თოკით სიარულის პრაქტიკული ტრენინგი მე-2 დღეს",
        "უშბის, თეთნულდისა და შხარის სრული პანორამა მწვერვალიდან",
        "კომპაქტური 4-დღიანი გრაფიკი - იდეალურია აკლიმატიზაციისთვისაც",
        "ბარგის ცხენით ატანა და აღჭურვილობის ქირაობა კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1 - 10 km · +1,400 m", title: "Mestia - Tskhumari - Chizdi Pass Camp (2,900 m)", body: "4x4 transfer from Mestia to Tskhumari (1,480 m), then steady scenic trek through pine forest and alpine meadows to our camp beneath Chizdi Pass." },
        { label: "Day 2 - Training & Camp", title: "Chizdi Pass - Laila Base Camp (3,150 m) & Glacier Skills", body: "Cross Chizdi Pass to Laila Glacier Base Camp. Afternoon hands-on training in crampons, ice-axe arrest, and roped glacier movement." },
        { label: "Day 3 - Summit · 7-9 hrs", title: "Mount Laila Summit (4,008 m) & Return to Base Camp", body: "04:00 AM alpine start. Rope up on Laila Glacier, climb the 25-35 degree snow ridge to 4,008 m at sunrise, and descend back to Base Camp." },
        { label: "Day 4 - Descent", title: "Base Camp - Tskhumari - Mestia", body: "Morning descent through alpine meadows to Tskhumari village and 4x4 transfer back to Mestia." },
      ],
      ka: [
        { label: "დღე 1 - 10 კმ · +1,400 მ", title: "მესტია - ცხუმარი - ჩიზდის ბანაკი (2,900 მ)", body: "4x4 ტრანსფერი ცხუმარამდე და ასვლა წიწვოვანი ტყითა და ალპური მდელოებით ჩიზდის ბანაკამდე." },
        { label: "დღე 2 - ბანაკი და ტრენინგი", title: "ჩიზდის უღელტეხილი - ლაილას ბანაკი (3,150 მ)", body: "გადასვლა ლაილას მყინვარის ძირში. შუადღეს პრაქტიკული ტრენინგი წრიაპებითა და თოკით სიარულში." },
        { label: "დღე 3 - მწვერვალი · 7-9 სთ", title: "ლაილას მწვერვალი (4,008 მ) და დაბრუნება ბანაკში", body: "გასვლა 04:00 სთ-ზე, თოკში ჩაბმული ასვლა მყინვარზე 4,008 მ თხემამდე მზის ამოსვლაზე და დაშვება ბანაკში." },
        { label: "დღე 4 - დაშვება", title: "საბაზო ბანაკი - ცხუმარი - მესტია", body: "დილის დაშვება სოფელ ცხუმარამდე და 4x4 დაბრუნება მესტიაში." },
      ],
    },
    includes: {
      en: [
        "IFMGA certified alpine mountain guides (strict max 1:3 safety ratio)",
        "3 nights 4-season expedition tents, sleeping mats, stoves & gas",
        "Round-trip local 4x4 transfer Mestia - Tskhumari trailhead",
        "Shared dynamic ropes, glacier safety hardware & group first-aid kit",
      ],
      ka: [
        "IFMGA სერტიფიცირებული სამთო გიდები (მკაცრი 1:3 წესი)",
        "3 ღამე 4-სეზონიან კარვებში (კარვები, პარალონები, გაზქურები)",
        "ადგილობრივი 4x4 ტრანსფერი მესტია - ცხუმარი (ორივე გზა)",
        "საერთო თოკები, მყინვარის უსაფრთხოების ინვენტარი და აფთიაქი",
      ],
    },
    excludes: {
      en: [
        "Intercity transfer to/from Mestia (selectable in calculator)",
        "Expedition camp meals Days 1-4 (optional in calculator)",
        "Personal climbing kit & stiff B2 boots (rentable in calculator)",
        "Mandatory mountain & helicopter rescue insurance (up to 4,500 m)",
      ],
      ka: [
        "საქალაქთაშორისო ტრანსფერი მესტიამდე (კალკულატორში)",
        "სალაშქრო კვების პაკეტი (კალკულატორში)",
        "პირადი წრიაპები, წერაყინი, ქამარი და ჩაფხუტი (ქირაობა კალკულატორში)",
        "სავალდებულო სამთო დაზღვევა (4,500 მ-მდე)",
      ],
    },
    gear: {
      en: [
        "Stiff trekking / B2 boots, 12-point crampons, ice axe, harness & helmet",
        "0C to -5C comfort sleeping bag, 50-60L backpack, trekking poles & gaiters",
        "Waterproof shell jacket & pants, warm down jacket, thermal base layers & warm gloves",
        "Category 3/4 glacier sunglasses, headlamp with spare batteries & SPF 50+ sunblock",
      ],
      ka: [
        "მყარი სალაშქრო / B2 ბათინკი, წრიაპები, წერაყინი, ქამარი და ჩაფხუტი",
        "0..-5C საძილე ტომარა, 50-60ლ ზურგჩანთა, ჯოხები და გამაშები",
        "წყალგაუმტარი ქურთუკი და შარვალი, თბილი ბუმბულის ქურთუკი, თერმოტანსაცმელი და ხელთათმანები",
        "3/4 კატეგორიის ალპური სათვალე, ფანარი და SPF 50+ კრემი",
      ],
    },
    faqs: {
      en: [
        { q: "Is Mount Laila suitable for a first glacier climb?", a: "Yes! Rated Grade 1B, Laila is Georgia's best introductory 4,000 m glacier peak. Good hiking endurance is essential, and crampon/rope skills are taught on Day 2." },
        { q: "When is the best season to climb Laila?", a: "Mid-June through September, when Chizdi Pass and the glacier are in prime summer condition." },
        { q: "Can horses carry our luggage to Chizdi Pass?", a: "Yes, you can add horse luggage support (up to 15 kg/person) right inside the pricing calculator." },
      ],
      ka: [
        { q: "გამოდგება ლაილა პირველი მყინვარული ასვლისთვის?", a: "დიახ! 1B კატეგორიის ლაილა საუკეთესო პირველი 4,000-იანი მწვერვალია. მთავარია კარგი გამძლეობა, ტექნიკას კი მე-2 დღეს გიდი გასწავლით." },
        { q: "როდის არის საუკეთესო სეზონი?", a: "ივნისის შუა რიცხვებიდან სექტემბრის ბოლომდე." },
        { q: "შეიძლება ბარგის ცხენით ატანა?", a: "დიახ, კალკულატორში ერთი კლიკით შეგიძლიათ დაამატოთ ბარგის ცხენი ჩიზდის უღელტეხილამდე." },
      ],
    },
  },

  "chaukhi-massif-juta-climbing": {
    specs: {
      sectionHeading: { en: "Expedition Telemetry & Safety Specs", ka: "ექსპედიციის პარამეტრები და უსაფრთხოება" },
      labels: [
        { en: "Highest Spire", ka: "უმაღლესი წვეტი" },
        { en: "Alpine Grade", ka: "ალპური კატეგორია" },
        { en: "Guide Ratio", ka: "გიდის თანაფარდობა" },
        { en: "Best Season", ka: "სეზონი" },
        { en: "Duration", ka: "ხანგრძლივობა" },
      ],
      distance: { en: "3,842 m", ka: "3,842 მ" },
      maxAltitude: { en: "Grade 1B - 2B · Base 2,600 m", ka: "კატეგორია 1B - 2B · ბანაკი 2,600 მ" },
      elevationGain: { en: "IFMGA 1:3", ka: "IFMGA 1:3" },
      bestWindow: { en: "Jul - Sep", ka: "ივლისი - სექტემბერი" },
      stayStyle: { en: "3 Days / 2 Nights (Camp or Hut)", ka: "3 დღე / 2 ღამე (ბანაკი ან ქოხი)" },
      fitnessLevel: 4,
      whoIsItFor: {
        en: "Active hikers and rock climbers wanting an exciting 3-day alpine rock ascent on Georgia's 'Dolomites' from Juta, tailored between Grade 1B and 2B.",
        ka: "აქტიური მოლაშქრეებისა და მეკლდეურებისთვის, ვისაც ჯუთიდან 3 დღეში „საქართველოს დოლომიტების“ (1B-2B) კლდოვანი მწვერვალების დალაშქვრა სურს.",
      },
      cardChip: { en: "3,842 m · 1B-2B · 3D · 1:3", ka: "3,842 მ · 1B-2B · 3 დღე · 1:3" },
    },
    title: {
      en: "Chaukhi Massif Peaks from Juta - Alpine Rock Climbing (Grade 1B-2B)",
      ka: "ჭაუხის მწვერვალები ჯუთიდან (1B-2B) - ალპური კლდოვანი ასვლა",
    },
    excerpt: {
      en: "3-day guided alpine rock climb on the jagged Chaukhi spires (up to 3,842 m, Grade 1B-2B) above Juta with IFMGA guides - Georgia's dramatic Dolomites 3.5 hours from Tbilisi.",
      ka: "3-დღიანი ალპური კლდოვანი ასვლა ჭაუხის წვეტებზე (3,842 მ-მდე, 1B-2B) ჯუთიდან IFMGA გიდებთან (1:3) - საქართველოს დოლომიტები.",
    },
    duration: { en: "3 Days / 2 Nights", ka: "3 დღე / 2 ღამე" },
    difficultyLabel: { en: "Hard - Grade 1B-2B Alpine Rock", ka: "რთული - 1B-2B ალპური კლდე" },
    overview: {
      en: "Rising like a jagged grey cathedral above Juta village (2,200 m) in Kazbegi, the Chaukhi Massif is Georgia's answer to the Dolomites. Its seven dramatic spires - led by Asatiani (3,842 m) and Javakhishvili (3,700 m) - offer exhilarating alpine rock ridges, exposed scrambling, and clean multi-pitch climbing.\n\nOur 3-day IFMGA-guided program runs directly from Tbilisi to Juta with a base camp beside the turquoise alpine lakes (2,600 m) or optional mountain hut comfort, pairing hands-on rope/rappel practice on Day 1 with a tailored Grade 1B-2B summit climb on Day 2.",
      ka: "ყაზბეგში, სოფელ ჯუთის (2,200 მ) თავზე აღმართული ჭაუხის მასივი „საქართველოს დოლომიტების“ სახელითაა ცნობილი. მისი შვიდი კლდოვანი წვეტი - ასათიანი (3,842 მ), ჯავახიშვილი (3,700 მ) და თიკანაძე - საუკეთესო ალპურ კლდოვან ქედებს სთავაზობს მთამსვლელებს.\n\n3-დღიანი პროგრამა თბილისიდან ჯუთამდე IFMGA გიდებთან (1:3) მოიცავს ბანაკს ჭაუხის ტბასთან (2,600 მ) ან ალპურ კოტეჯს, თოკისა და დაშვების ინსტრუქტაჟს და მე-2 დღეს თქვენს დონეზე მორგებულ 1B-2B ასვლას.",
    },
    highlights: {
      en: [
        "Climb Georgia's iconic 'Dolomites' - jagged Chaukhi spires (up to 3,842 m) with IFMGA guides (1:3)",
        "Route grade tailored from 1B (Javakhishvili) to 2B (Asatiani) to match your climbing level",
        "Base camp beside the turquoise alpine lake beneath the Chaukhi wall (or mountain hut upgrade)",
        "Hands-on alpine rock scrambling, roped ridge belaying, and rappel (abseil) skills",
        "Compact 3-day schedule with direct private 4x4 transfer from Tbilisi",
      ],
      ka: [
        "ჭაუხის კლდოვანი წვეტების (3,842 მ-მდე) დალაშქვრა IFMGA გიდებთან (1:3 წესი)",
        "მარშრუტის სირთულის შერჩევა 1B-დან (ჯავახიშვილი) 2B-მდე (ასათიანი)",
        "ბანაკი ჭაუხის ტბასთან 2,600 მ-ზე ან ჯუთის ალპური კოტეჯი კალკულატორში",
        "კლდოვანი ქედების, დაზღვევისა და თოკით დაშვების (აბსეილი) პრაქტიკა",
        "კომპაქტური 3-დღიანი პროგრამა თბილისიდან პირდაპირი 4x4 ტრანსფერით",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1 - Transfer & Camp", title: "Tbilisi - Juta (2,200 m) - Chaukhi Lake Camp (2,600 m)", body: "Drive north to Juta village, hike 4.5 km to our alpine lake camp directly beneath the Chaukhi spires, and practice rope, belay, and rappel skills." },
        { label: "Day 2 - Summit · 8-10 hrs", title: "Chaukhi Peak Ascent (Asatiani 3,842 m or Javakhishvili 3,700 m)", body: "05:00 AM start. Ascend the scree gully and climb the classic 1B-2B alpine rock ridge roped to your IFMGA guide. Panoramic summit views toward Kazbek, followed by rappels back to camp." },
        { label: "Day 3 - Return", title: "Chaukhi Base Camp - Juta - Tbilisi", body: "Unhurried sunrise breakfast beneath the rock towers, scenic walk down to Juta, and private return transfer to Tbilisi." },
      ],
      ka: [
        { label: "დღე 1 - ტრანსფერი და ბანაკი", title: "თბილისი - ჯუთა (2,200 მ) - ჭაუხის ტბის ბანაკი (2,600 მ)", body: "მგზავრობა ჯუთამდე, 4.5 კმ ლაშქრობა ჭაუხის ტბის ბანაკამდე და კლდის თოკის/დაშვების პრაქტიკა." },
        { label: "დღე 2 - მწვერვალი · 8-10 სთ", title: "ჭაუხის მწვერვალი (ასათიანი 3,842 მ ან ჯავახიშვილი 3,700 მ)", body: "გასვლა 05:00 სთ-ზე, კლდოვან 1B-2B ქედზე ასვლა IFMGA გიდის სრული დაზღვევით, მწვერვალი და თოკით დაშვება ბანაკში." },
        { label: "დღე 3 - დაბრუნება", title: "ჭაუხის ბანაკი - ჯუთა - თბილისი", body: "მშვიდი დილა კლდეების ძირში, დაშვება ჯუთაში და კერძო ტრანსფერი უკან თბილისში." },
      ],
    },
    includes: {
      en: [
        "IFMGA certified alpine mountain guides (strict max 1:3 climbing ratio)",
        "Round-trip private 4x4 transfer Tbilisi - Juta",
        "2 nights Chaukhi Lake expedition tents & mats (or optional Juta hut upgrade)",
        "Shared climbing ropes, cams, nuts, quickdraws, belay hardware & first-aid kit",
      ],
      ka: [
        "IFMGA სერტიფიცირებული სამთო გიდები (მკაცრი 1:3 წესი)",
        "ორმხრივი კერძო 4x4 ტრანსფერი თბილისი - ჯუთა",
        "2 ღამე ჭაუხის ბანაკში (კარვები, პარალონები) ან ჯუთის კოტეჯი კალკულატორში",
        "საერთო თოკები, კლდის დაზღვევის ინვენტარი და აფთიაქი",
      ],
    },
    excludes: {
      en: [
        "Base camp meals Days 1-3 (optional in calculator)",
        "Personal helmet & climbing harness (rentable in calculator)",
        "Mandatory alpine climbing & mountain rescue insurance (up to 4,000 m)",
      ],
      ka: [
        "კვება ბანაკში (სურვილისამებრ კალკულატორში)",
        "პირადი ჩაფხუტი და სადაზღვევო ქამარი (ქირაობა კალკულატორში)",
        "სავალდებულო სამთო დაზღვევა (4,000 მ-მდე)",
      ],
    },
    gear: {
      en: [
        "Grippy approach shoes or snug trekking boots (rock climbing shoes optional for 2B pitches)",
        "Climbing helmet, harness, belay device & 2 locking carabiners (rentable in calculator)",
        "30-40L climbing pack, wind/rain shell jacket, warm fleece, thin climbing gloves & headlamp",
        "0C comfort sleeping bag (for tent camp), sunglasses, SPF 50+ sunblock & 2L water",
      ],
      ka: [
        "მოჭიდებიანი approach ან მყარი სალაშქრო ფეხსაცმელი (2B-ზე სურვილისამებრ კლდის ფეხსაცმელი)",
        "ჩაფხუტი, სადაზღვევო ქამარი და 2 კარაბინი (ქირაობა კალკულატორში)",
        "30-40ლ ზურგჩანთა, ქარ-წყალგაუმტარი ქურთუკი, ფლისი, თხელი ხელთათმანი და ფანარი",
        "0C საძილე ტომარა (კარვისთვის), სათვალე, SPF 50+ კრემი და 2ლ წყალი",
      ],
    },
    faqs: {
      en: [
        { q: "Which Chaukhi peak do we climb?", a: "Your IFMGA guide selects the ideal objective for your experience - typically Javakhishvili (3,700 m, 1B-2A) for first-time alpine rock climbers, or Asatiani (3,842 m, 2A-2B) for more experienced scramblers/climbers." },
        { q: "Can we sleep in a mountain hut instead of tents?", a: "Yes! Select the Fifth Season / Zeta Mountain Hut upgrade right inside the calculator for warm lodge comfort above Juta." },
        { q: "What is the best season for Chaukhi climbing?", a: "July through September when the rock ridges are dry and Juta road is fully clear." },
      ],
      ka: [
        { q: "ჭაუხის რომელ მწვერვალზე ავდივართ?", a: "IFMGA გიდი თქვენი დონის მიხედვით არჩევს - ჯავახიშვილი (3,700 მ, 1B-2A) ან ასათიანი (3,842 მ, 2A-2B)." },
        { q: "შეიძლება კარვის ნაცვლად კოტეჯში ღამისთევა?", a: "დიახ, კალკულატორში შეგიძლიათ აირჩიოთ მეხუთე სეზონის / ზეტას ალპური კოტეჯი." },
        { q: "როდის არის საუკეთესო სეზონი ჭაუხზე?", a: "ივლისიდან სექტემბრის ბოლომდე, როცა კლდეები მშრალია." },
      ],
    },
  },
};
