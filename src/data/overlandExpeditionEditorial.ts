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
      elevationGain: { en: "IFMGA / GMGA max 1:4", ka: "IFMGA / GMGA მაქს. 1:4" },
      bestWindow: { en: "Jan - Apr", ka: "იანვარი - აპრილი" },
      stayStyle: { en: "Day trip (Tbilisi / Gudauri)", ka: "1-დღიანი (თბილისი / გუდაური)" },
      fitnessLevel: 3,
      whoIsItFor: {
        en: "Confident off-piste skiers & splitboarders seeking untouched Caucasus powder bowls above 3,000 m with certified avalanche safety leadership.",
        ka: "გამოცდილი მოთხილამურეებისა და სპლიტბორდერებისთვის, ვისაც გუდაურის ხელუხლებელ ფაუდერში სრიალი IFMGA/GMGA სქი-გიდთან სურს.",
      },
      cardChip: { en: "3,279 m · IFMGA/GMGA", ka: "3,279 მ · IFMGA/GMGA" },
    },
    title: {
      en: "Gudauri 1-Day Backcountry Ski Touring & Freeride",
      ka: "1-დღიანი სქი-ტურინგი და ფრირაიდი გუდაურში",
    },
    excerpt: {
      en: "Escape the groomed slopes above 3,000 m in Gudauri and Kobi with a certified IFMGA/GMGA ski guide - private Tbilisi 4x4 transfer or resort-meet option.",
      ka: "1-დღიანი სქი-ტურინგი და ფრირაიდი გუდაურსა და კობში IFMGA/GMGA სერტიფიცირებულ სქი-გიდთან ერთად - თბილისიდან ტრანსფერით ან გუდაურში შეხვედრით.",
    },
    duration: { en: "1 Day (Full Ski Day)", ka: "1 დღე (სრული სასრიალო დღე)" },
    difficultyLabel: { en: "Challenging - Off-Piste / Touring", ka: "მომთხოვნი - სქი-ტურინგი" },
    overview: {
      en: "Sitting high on the southern slopes of the Greater Caucasus at 2,200 to 3,279 meters, Gudauri offers vast, treeless alpine bowls and world-class powder just two hours from Tbilisi. Whether you want lift-assisted freeride laps off Kudebi and Sadzele or pure skin-up ski touring in the quiet Kobi and Bidara valleys, your certified IFMGA / GMGA ski guide selects the safest snowpack and freshest lines of the day.\n\nAlready staying in Gudauri? Choose 'Meet in Gudauri' in our calculator for guide-only pricing, and optionally add a ski pass, touring/splitboard kit, or avalanche transceiver set.",
      ka: "გუდაური (2,200-3,279 მ) კავკასიონის ერთ-ერთი საუკეთესო ფრირაიდისა და სქი-ტურინგის ზონაა თბილისიდან სულ 2 საათის სავალზე. IFMGA / GMGA სერტიფიცირებული სქი-გიდი ამინდისა და ზვავსაშიშროების გათვალისწინებით შეგირჩევთ დღის საუკეთესო ხელუხლებელ ფერდობებს კუდების, საძელეს ან ბიდარას ხეობაში.\n\nთუ უკვე გუდაურში იმყოფებით, კალკულატორში აირჩიეთ „შეხვედრა გუდაურში“ და სურვილისამებრ დაამატეთ სქი-პასი და აღჭურვილობის ქირაობა.",
    },
    highlights: {
      en: [
        "Led by certified IFMGA / GMGA backcountry ski guide (strict 1:4 safety ratio)",
        "Tailored lines: lift-accessed freeride off Sadzele/Kudebi or pure touring in Bidara & Kobi",
        "Complete avalanche transceiver check & snowpack safety briefing before dropping in",
        "Private winter 4x4 transfer from Tbilisi via Ananuri - or 'Meet in Gudauri' guide-only rate",
        "Optional ski pass, ski touring/splitboard set, and avalanche safety kit rentals in calculator",
      ],
      ka: [
        "IFMGA / GMGA სერტიფიცირებული სქი-გიდი (უსაფრთხოების წესი: მაქს. 1:4)",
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
      en: ["IFMGA / GMGA certified backcountry ski guide (max 1:4 ratio)", "Private winter 4x4 transport Tbilisi-Gudauri-Tbilisi (unless 'Meet in Gudauri' selected)", "Route planning and avalanche safety management"],
      ka: ["IFMGA / GMGA სერტიფიცირებული სქი-გიდი (მაქს. 1:4)", "ზამთრის 4x4 ტრანსფერი თბილისიდან (თუ „შეხვედრა გუდაურში“ არ არის არჩეული)", "უსაფრთხოების და მარშრუტის დაგეგმვა"],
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
      elevationGain: { en: "IFMGA / GMGA max 1:4", ka: "IFMGA / GMGA მაქს. 1:4" },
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
      ka: "8-დღიანი (6 სასრიალო დღე) სქი-ტურინგი სვანეთში IFMGA/GMGA გიდებით: თეთნულდი, ლაილას უღელტეხილი, ქორულდი, ჭალაადი და ლატფარი უშგულში.",
    },
    duration: { en: "8 Days / 7 Nights", ka: "8 დღე / 7 ღამე" },
    difficultyLabel: { en: "Challenging - Backcountry Expedition", ka: "მომთხოვნი - სქი-ექსპედიცია" },
    overview: {
      en: "Upper Svaneti is one of the last true frontiers of European ski touring - towering 4,500-5,000 m peaks, medieval tower villages buried in snow, and endless 1,200+ meter vertical powder descents with virtually zero lift queues.\n\nOver 6 guided ski days (8 days / 7 nights total) led by certified IFMGA / GMGA local mountain guides (strict 1:4 ratio), warm up on Tetnuldi's 3,100 m freeride bowls, skin into Laila Pass and Koruldi alpine ridges, ski toward Chalaadi glacier valley, and finish with unforgettable runs off Latpari Pass (3,400 m) above UNESCO Ushguli.",
      ka: "ზემო სვანეთი ევროპის ერთ-ერთი საუკეთესო სქი-ტურინგის მხარეა - 4,500-5,000 მ მწვერვალები, თოვლით დაფარული კოშკოვანი სოფლები და 1,200+ მეტრიანი გაუკვალავი დაშვებები.\n\n6 სასრიალო დღის განმავლობაში (სულ 8 დღე / 7 ღამე) IFMGA / GMGA გიდებთან ერთად მოივლით თეთნულდს, ლაილას უღელტეხილს, ქორულდს, ჭალაადის ხეობასა და უშგულის ლატფარის უღელტეხილს (3,400 მ).",
    },
    highlights: {
      en: [
        "6 full backcountry ski days across Tetnuldi, Laila Pass, Koruldi, Chalaadi, and Ushguli",
        "Led by certified IFMGA / GMGA ski guides (strict 1:4 safety ratio)",
        "Ski long 1,000-1,500 m vertical powder descents ending in medieval stone-tower villages",
        "7 nights in warm Mestia & Ushguli family guesthouses and alpine mountain hut with half-board",
        "All internal Svaneti winter 4x4 shuttles included; Kutaisi/Tbilisi transfer & gear rental in calculator",
      ],
      ka: [
        "6 სრული სასრიალო დღე: თეთნულდი, ლაილა, ქორულდი, ჭალაადი და უშგული",
        "IFMGA / GMGA სერტიფიცირებული სქი-გიდები (უსაფრთხოების სტანდარტი 1:4)",
        "1,000-1,500 მ ვერტიკალური დაშვებები შუასაუკუნეების სოფლებში",
        "7 ღამე მესტიის, უშგულის გესთჰაუსებსა და მთის ქოხში ორჯერადი კვებით",
        "ყველა შიდა ზამთრის 4x4 შატლი შედის; ტრანსფერი და აღჭურვილობა კალკულატორში",
      ],
    },
    itinerary: {
      en: [
        { label: "Day 1", title: "Arrival in Mestia & Gear / Avalanche Check", body: "Arrive in Mestia (or transfer from Kutaisi/Tbilisi), meet your IFMGA/GMGA ski guides, check touring gear & beacons, and enjoy a Svan welcome dinner." },
        { label: "Day 2", title: "Tetnuldi Resort Freeride Warm-Up -> Zhabeshi (1,600 m)", body: "Use Tetnuldi lifts up to 3,100 m to warm up legs on powder bowls and ski all the way down into medieval Zhabeshi village. Shuttle back to Mestia." },
        { label: "Day 3", title: "Laila Pass Backcountry Touring (up to 3,400 m)", body: "4x4 transfer to Tskhumari (1,400 m) and scenic skin up toward Laila Pass with huge views across the Ushba massif and long powder run back to valley." },
        { label: "Day 4", title: "Koruldi Ridge & Alpine Hut Views", body: "Tour up above Mestia toward Koruldi ridges facing Mount Ushba's ice walls for wide open alpine runs." },
        { label: "Day 5", title: "Chalaadi Valley / Hatsvali Tree Skiing", body: "Depending on visibility and snow conditions, explore deep forest powder in Hatsvali or tour up the dramatic Chalaadi glacier valley." },
        { label: "Days 6 - 7", title: "UNESCO Ushguli & Latpari Pass (3,400 m)", body: "4x4 transfer to snowbound Ushguli (2,100 m) beneath Mount Shkhara. Two days of big-mountain touring on Latpari Pass and surrounding bowls. Overnight in Ushguli & return to Mestia." },
        { label: "Day 8", title: "Breakfast in Mestia & Departure", body: "Farewell breakfast and departure from Mestia (or private transfer back to Kutaisi/Tbilisi)." },
      ],
      ka: [
        { label: "დღე 1", title: "ჩასვლა მესტიაში და ბრიფინგი", body: "შეხვედრა IFMGA/GMGA გიდებთან, ეკიპირების შემოწმება და სვანური ვახშამი." },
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
        "IFMGA / GMGA certified ski guides (max 1:4 ratio)",
        "All internal Svaneti winter 4x4 shuttles across 6 ski days",
        "7 nights Mestia & Ushguli guesthouses / mountain hut with breakfast & dinner",
        "Optional Kutaisi/Tbilisi transfers, ski set & avalanche kit rental (in calculator)",
      ],
      ka: [
        "IFMGA / GMGA სერტიფიცირებული სქი-გიდები (მაქს. 1:4)",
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
      elevationGain: { en: "IFMGA / GMGA max 1:4", ka: "IFMGA / GMGA მაქს. 1:4" },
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
      en: "Seven full backcountry ski days across Svaneti's premier summits - Mt. Detsil, Guli Pass, Laila Pass, Mt. Cherinda, Tetnuldi, Mt. Guro, and Latpari Pass with IFMGA/GMGA guides.",
      ka: "7 სრული სასრიალო დღე სვანეთის გამორჩეულ მწვერვალებზე: დეცილი, გულის უღელტეხილი, ლაილა, ჩერინდა, თეთნულდი, გურო და ლატფარი IFMGA/GMGA გიდებით.",
    },
    duration: { en: "9 Days / 8 Nights", ka: "9 დღე / 8 ღამე" },
    difficultyLabel: { en: "Challenging - Multi-Peak Touring", ka: "მომთხოვნი - 7 მწვერვალი" },
    overview: {
      en: "Our most comprehensive winter ski-touring expedition in Georgia. With 7 full backcountry ski days across 9 days / 8 nights, you gain the weather flexibility and range to link Svaneti's classic summits from Becho and Mestia all the way to snowbound UNESCO Ushguli.\n\nTargets include Mt. Detsil, Guli Pass beneath Mount Ushba, Laila Pass, Mt. Cherinda, Tetnuldi powder bowls, Mt. Guro, and sweeping runs off Latpari Pass (3,400 m) - all supported by IFMGA / GMGA certified ski guides (max 1:4), dedicated winter 4x4 shuttles, and warm Svan guesthouses.",
      ka: "სვანეთის ყველაზე სრული ზამთრის სქი-ტურინგ ექსპედიცია - 9 დღე (8 ღამე) და 7 სრული სასრიალო დღე, რაც გაძლევთ იდეალურ მოქნილობას ამინდის მიხედვით საუკეთესო მწვერვალების ასარჩევად.\n\nპროგრამა მოიცავს დეცილს, გულის უღელტეხილს, ლაილას, ჩერინდას, თეთნულდს, გუროსა და ლატფარის უღელტეხილს (3,400 მ) IFMGA / GMGA სქი-გიდებთან და ზამთრის 4x4 შატლთან ერთად.",
    },
    highlights: {
      en: [
        "7 full ski-touring days covering Svaneti's flagship backcountry peaks (1,300 - 3,400 m)",
        "IFMGA / GMGA certified ski guides (strict 1:4 safety ratio)",
        "Link Becho, Mestia, Tetnuldi, and UNESCO Ushguli in one cohesive winter journey",
        "8 nights in warm Svan family guesthouses with breakfasts & traditional dinners",
        "Dedicated winter 4x4 shuttles throughout Svaneti + optional Kutaisi/Tbilisi transfers",
      ],
      ka: [
        "7 სრული სასრიალო დღე სვანეთის საუკეთესო მწვერვალებზე (1,300-3,400 მ)",
        "IFMGA / GMGA სერტიფიცირებული სქი-გიდები (1:4 უსაფრთხოების სტანდარტი)",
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
        "IFMGA / GMGA certified ski guides (max 1:4 safety ratio)",
        "All internal Svaneti winter 4x4 transfers across 7 ski days",
        "8 nights Mestia & Ushguli family guesthouses with breakfast & dinner",
        "Optional Kutaisi/Tbilisi transfer, ski rental & avalanche kit (in calculator)",
      ],
      ka: [
        "IFMGA / GMGA სერტიფიცირებული სქი-გიდები (მაქს. 1:4)",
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
};
