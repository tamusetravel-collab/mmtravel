import { getFromPriceUsd } from "./pricing";
export interface TourFAQ { q: string; a: string; }

export interface TourPricingTier {
  minParticipants: number;
  maxParticipants: number;
  perPersonUsd: number;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  overview: string;
  duration: string;
  price: number | null;
  currency: string;
  priceLabel?: { en: string; ka: string };
  priceNote?: { en: string[]; ka: string[] };
  badge?: { en: string; ka: string };
  seo?: {
    en: { title: string; description: string };
    ka: { title: string; description: string };
  };
  pricingTiers?: TourPricingTier[];
  /** Owner-written group price lines, shown verbatim when a tour is priced per group. */
  groupPriceLines?: { en: string[]; ka: string[] };
  minPax: string;
  maxPax: string;
  destinations: string[];
  activities: string[];
  tripTypes: string[];
  difficulty: string;
  tags: string[];
  itinerary: string;
  costIncludes: string[];
  costExcludes: string[];
  faqs: TourFAQ[];
  featuredImage: string;
  images: string[];
  url: string;
}

export const siteConfig = {
  name: "MM Travel Georgia",
  tagline: "Private tours across Georgia's mountains, coast & wine country",
  email: "mmtravelcompany@yahoo.com",
  phone: "+995 593 43 53 83",
  whatsapp: "https://wa.me/995593435383",
  instagram: "https://www.instagram.com/mmtravelgeorgia?igsh=b3Azb2dxbmIyOXBk&utm_source=qr",
  facebook: "https://www.facebook.com/mtanimaghalni",
  logo: "/images/logo.png",
  heroImage: "/images/hero.png",
} as const;

export const tours: Tour[] = [
{
  "id": "9414",
  "slug": "muradi-wild-cave-speleology-tour",
  "title": "Muradi Cave Vertical Speleology Expedition (1 Day)",
  "badge": {
    "en": "Technical Cave · Rare Stalagmites",
    "ka": "ტექნიკური მღვიმე · იშვიათი სტალაგმიტები"
  },
  "seo": {
    "en": {
      "title": "Muradi Cave Speleology Tour (Racha / Nakerala Pass) | MM Travel Georgia",
      "description": "1-day technical wild speleology expedition into Muradi Cave on the Racha-Imereti border near Nakerala Pass. 20-45 m vertical rope descents, rare sparkling ball-shaped stalagmites, full SRT caving gear included."
    },
    "ka": {
      "title": "მურადის მღვიმე - ტექნიკური სპელეო ტური (რაჭა / ნაქერალა) | MM Travel Georgia",
      "description": "1-დღიანი ტექნიკური სპელეო ექსპედიცია მურადის მღვიმეში რაჭა-იმერეთის საზღვარზე (ნაქერალა). ვერტიკალური თოკის დაშვება, იშვიათი ბურთისებრი სტალაგმიტები და სრული სპელეო ეკიპირება."
    }
  },
  "excerpt": "Descend on ropes into Muradi Cave on the Racha-Imereti limestone massif near Nakerala Pass - discovered in 2014 and famed for its world-rare sparkling spherical stalagmites and deep vertical karst shafts.",
  "overview": "Discovered in 2014 on the forested limestone ridge between Racha and Imereti near Nakerala Pass (~1,400 m elevation), Muradi Cave is one of Georgia's most extraordinary wild speleological treasures. Named after local shepherd Murad Tsnobiladze who guided speleologists to its hidden entrance, the cave remains completely untouched by commercial infrastructure.\n\nWhat makes Muradi Cave famous among international cavers is its astonishing collection of rare, sparkling spherical stalagmites and crystal-encrusted travertine pools alongside dramatic 20-45 m vertical karst shafts. Because entry requires vertical rope descent and ascent (SRT / belayed lowering), this expedition is run strictly in small groups (2-6 guests) with experienced vertical caving guides providing all technical harnesses, ropes, helmets, headlamps, and waterproof overalls.\n\nHighlights\n- Authentic vertical speleology expedition into one of Georgia's rarest wild karst caves (discovered 2014)\n- Witness world-rare spherical, sparkling stalagmites and untouched travertine pools\n- Guided vertical rope descent into deep karst shafts with full technical safety backup\n- Complete caving & vertical kit included: harness, ropes, helmet, headlamp, waterproof overalls, boots, and gloves\n- Scenic 4x4 approach across Nakerala Pass from Kutaisi, Racha (Ambrolauri), Batumi, or Tbilisi\n\nWhat to Bring\n- Warm moisture-wicking thermal base layer (top & trousers) for 10-12C underground temperatures\n- 2 pairs of warm wool or synthetic socks\n- Complete dry change of clothes and comfortable shoes for after the cave\n- Drinking water and high-energy snacks",
  "duration": "1 Day",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "6",
  "destinations": [
    "Racha",
    "Imereti"
  ],
  "activities": [
    "Speleology",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Day Tours",
    "Nature & Adventure",
    "Private Journeys"
  ],
  "difficulty": "Hard",
  "tags": [
    "speleology",
    "muradi cave",
    "racha",
    "nakerala",
    "tkibuli",
    "vertical caving"
  ],
  "itinerary": "08:30 - Departure from Kutaisi (or Ambrolauri): Meet your speleology team and drive up the scenic Nakerala Pass (~1,400 m) to the forested karst massif on the Racha-Imereti border.\n\n10:15 - Approach Hike & Vertical Rope Briefing: Short 4x4 track and forest approach to Muradi Cave entrance. Fit waterproof caving overalls, vertical harnesses, helmets, headlamps, and boots, and practice rope descent/belay technique with your guides.\n\n11:00 - Vertical Descent & Underground Chambers (3.5-4.5 Hours): Rappel down the entrance shaft under full guide belay into Muradi's monumental dark halls. Explore untouched galleries famous for rare spherical, sparkling stalagmites, flowstone curtains, and deep karst wells.\n\n15:30 - Ascent, Dry Change & Warm Tea: Ascend back to the forest surface, change into dry clothes, enjoy hot tea and snacks in the Racha highlands.\n\n17:30 - Return Transfer: Drive back over Nakerala Pass to Kutaisi (or Ambrolauri / Batumi / Tbilisi).",
  "costIncludes": [
    "Experienced vertical speleology guides (strict small-group safety supervision)",
    "Full caving & vertical rope gear (harnesses, ropes, descenders, waterproof overalls, helmet, headlamp, boots, gloves)",
    "Round-trip 4x4 private transport from chosen departure city",
    "Technical rope briefing and full underground safety backup"
  ],
  "costExcludes": [
    "Personal thermal base layer and dry change of clothes",
    "Lunch / picnic (optional add-on in calculator)",
    "Personal adventure travel insurance"
  ],
  "faqs": [
    {
      "q": "Do I need prior vertical rope / SRT experience for Muradi Cave?",
      "a": "Good physical fitness and comfort with heights and enclosed dark spaces are essential. Prior rappelling or climbing experience is a strong plus, though our guides provide full belay control and step-by-step rope instruction before descending."
    },
    {
      "q": "Why is Muradi Cave limited to 6 participants per group?",
      "a": "Muradi features vertical karst shafts (20-45 m) and extremely delicate, rare spherical stalagmites. Small groups of 2-6 ensure both safe vertical rope management and strict conservation of the cave's fragile crystal formations."
    },
    {
      "q": "What is the best season to visit Muradi Cave?",
      "a": "May through October is ideal when the Nakerala Pass forest access road is clear of snow and underground moisture levels are stable."
    }
  ],
  "featuredImage": "/images/tours/muradi-cave/hero.webp",
  "images": [
    "/images/tours/muradi-cave/hero.webp"
  ],
  "url": "https://mmtravelgeorgia.com/tours/muradi-wild-cave-speleology-tour"
},
{
  "id": "9412",
  "slug": "melouri-wild-cave-speleology-tour",
  "title": "Melouri Wild Cave Speleology Expedition (1 Day)",
  "badge": {
    "en": "Wild Karst · 2.7 km System",
    "ka": "ველური მღვიმე · 2.7 კმ"
  },
  "seo": {
    "en": {
      "title": "Melouri Wild Cave Speleology Tour from Kutaisi | MM Travel Georgia",
      "description": "Guided 1-day wild caving and speleology tour in Melouri Cave near Kutaisi & Tskaltubo. Unlit karst halls, underground river, stalactites, full caving gear and certified speleology guide included."
    },
    "ka": {
      "title": "მელოურის ველური მღვიმე - სპელეო ტური ქუთაისიდან | MM Travel Georgia",
      "description": "1-დღიანი ველური სპელეო ტური მელოურის მღვიმეში (წყალტუბო / ქუთაისი). გაუნათებელი კარსტული დარბაზები, მიწისქვეშა მდინარე, სრული სპელეო ეკიპირება და გამოცდილი გიდი."
    }
  },
  "excerpt": "Step far beyond illuminated tourist walkways into Melouri Cave - a raw, unlit 2.7 km karst system near Kutaisi with underground streams, soaring limestone halls, calcite curtains, and full caving gear included.",
  "overview": "Just 30 minutes from Kutaisi in the limestone karst belt of Tskaltubo, Melouri Cave Natural Monument offers one of the most authentic wild speleology experiences in the Caucasus. Unlike developed show caves with paved paths and colored spotlights, Melouri is completely raw and unlit - you explore solely by the beam of your headlamp alongside a trained speleology guide.\n\nThe route begins with a scenic forest walk from Kvilishori to the wild karst entrance. Once underground, the temperature stays a crisp 12-14C year-round as you navigate towering stalactite chambers, narrow limestone galleries, calcite cascades, and shallow subterranean riverbeds. Depending on group fitness and water levels, we tailor the underground exploration to 4-6 hours (or an extended full-system traverse) so both adventurous beginners and experienced cavers enjoy a safe, unforgettable subterranean journey.\n\nHighlights\n- Authentic wild speleology inside Georgia's iconic 2,700 m unlit karst cave system\n- Wade through subterranean streams, climb natural rock steps, and explore towering stalactite & stalagmite halls\n- Complete caving kit provided: waterproof caving overalls, helmet, high-lumen headlamp, waterproof boots, and gloves\n- Small private groups (2-8 guests) led by experienced local speleology guides\n- Easy 30-minute transfer from Kutaisi, or optional pickup from Batumi and Tbilisi\n\nWhat to Bring\n- Warm moisture-wicking base layer (long-sleeve thermal or fleece top + comfortable trousers to wear under the caving suit)\n- Warm wool or synthetic socks (2 pairs)\n- Complete set of dry clothes and casual shoes to change into after exiting the cave\n- Small personal water bottle and light energy snacks",
  "duration": "1 Day",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "8",
  "destinations": [
    "Imereti",
    "Kutaisi"
  ],
  "activities": [
    "Speleology",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Day Tours",
    "Nature & Adventure",
    "Private Journeys"
  ],
  "difficulty": "Challenging",
  "tags": [
    "speleology",
    "wild caving",
    "melouri cave",
    "kutaisi",
    "imereti",
    "karst"
  ],
  "itinerary": "09:00 - Pickup & Transfer from Kutaisi (or Tskaltubo): Meet your speleology guide in Kutaisi and drive ~30 minutes through the Tskaltubo karst foothills to the trailhead near Kvilishori village.\n\n09:45 - Gear Fitting & Safety Briefing: Fit waterproof caving suits, helmets, dual-beam headlamps, waterproof boots, and protective gloves. Review cave conservation rules, hand signals, and movement techniques.\n\n10:15 - Forest Approach & Cave Entry: Short 20-minute hike through lush Imeretian woodland to the natural limestone sinkhole entrance of Melouri Cave.\n\n10:45 - Subterranean Karst Exploration (4-5 Hours): Descend into complete natural darkness illuminated only by headlamps. Traverse massive cathedral-like chambers, admire untouched stalactites, stalagmites, and flowstone draperies, and follow the underground stream past canyon walls and pools.\n\n15:30 - Exit, Warm Tea & Change of Clothes: Emerge back into daylight, change into dry clothes, enjoy hot tea and snacks, and relax before the return drive.\n\n16:30 - Return to Kutaisi: Drop-off at your hotel or meeting point in Kutaisi (later arrival for Batumi or Tbilisi transfer options).",
  "costIncludes": [
    "Experienced local speleology & caving guide",
    "Full technical caving equipment (waterproof overalls, helmet, headlamp with spare batteries, waterproof boots, gloves)",
    "Round-trip private transfer from Kutaisi (Batumi / Tbilisi options available in calculator)",
    "Protected Areas registration and underground safety briefing"
  ],
  "costExcludes": [
    "Personal thermal base layer and dry change of clothes",
    "Lunch / picnic (optional add-on in calculator)",
    "Personal travel & adventure insurance"
  ],
  "faqs": [
    {
      "q": "Do I need previous caving experience for Melouri Cave?",
      "a": "No prior speleology experience is required, but you should have moderate-to-good fitness, be comfortable in dark and enclosed spaces, and be ready to walk on slippery rock, crouch through low passages, and step through shallow cold water."
    },
    {
      "q": "What is the temperature inside Melouri Cave?",
      "a": "The cave maintains a constant 12-14C with high humidity all year round. Wear a warm long-sleeve thermal or fleece layer and comfortable pants underneath the waterproof caving suit we provide."
    },
    {
      "q": "Is Melouri Cave open year-round?",
      "a": "Yes, Melouri can be visited in all seasons, though heavy rainstorms can temporarily raise underground water levels. If water levels are too high for safety, we reschedule or adjust the route."
    }
  ],
  "featuredImage": "/images/tours/melouri-cave/hero.webp",
  "images": [
    "/images/tours/melouri-cave/hero.webp"
  ],
  "url": "https://mmtravelgeorgia.com/tours/melouri-wild-cave-speleology-tour"
},
{
  "id": "9413",
  "slug": "shurubumu-wild-cave-colchis-forest-tour",
  "title": "Shurubumu Cave & Colchis Rainforest Speleology Tour (1 Day)",
  "badge": {
    "en": "Colchis Forest · Wild Cave",
    "ka": "კოლხური ტყე · ველური მღვიმე"
  },
  "seo": {
    "en": {
      "title": "Shurubumu Cave & Colchis Forest Speleology Tour (Samegrelo) | MM Travel Georgia",
      "description": "1-day wild speleology and rainforest hike to Shurubumu Cave in Mukhuri, Samegrelo. Moss-covered Colchis boxwood canyon, underground river, stalactites, and full caving gear included."
    },
    "ka": {
      "title": "შურუბუმუს მღვიმე და კოლხური ტყე - სპელეო ტური (სამეგრელო) | MM Travel Georgia",
      "description": "1-დღიანი სპელეო ტური და ლაშქრობა შურუბუმუს ველურ მღვიმეში (მუხური, სამეგრელო). ხავსით დაფარული კოლხური ტყე, მიწისქვეშა მდინარე, სტალაქტიტები და სრული ეკიპირება."
    }
  },
  "excerpt": "Hike through the moss-draped Colchis rainforest of Mukhuri in Samegrelo to explore Shurubumu - a hidden wild karst cave with underground streams, travertine formations, and untouched stalactite galleries.",
  "overview": "Hidden in the lush Khobistskali River valley near the village of Mukhuri in Samegrelo, Shurubumu Cave (whose Megrelian name translates roughly to 'breathless' or 'hushed in awe') combines two of Western Georgia's greatest natural wonders in a single day: an ancient, moss-carpeted Colchis rainforest and a wild, unlit limestone cave system.\n\nBefore even stepping underground, the approach trail winds through towering boxwood groves, emerald ferns, mossy limestone boulders, and small forest cascades that feel straight out of a fairy tale. At the hidden karst entrance, you gear up with helmets, headlamps, waterproof boots, and caving overalls to explore Shurubumu's natural chambers - home to glistening stalactites, rare helicites, subterranean pools, and flowing karst streams untouched by tourist lighting or concrete walkways.\n\nHighlights\n- Walk through the fairy-tale moss-covered Colchis rainforest and boxwood gorge of Mukhuri\n- Explore Shurubumu's raw, unlit limestone chambers, underground river passages, and delicate helicites\n- Full caving equipment provided: helmet, headlamp, waterproof overalls, boots, and gloves\n- Ideal blend of scenic forest hiking and authentic wild speleology for active travelers\n- Flexible private departure from Kutaisi, Batumi, Zugdidi, or Tbilisi\n\nWhat to Bring\n- Comfortable hiking clothes + warm fleece or thermal layer for inside the cave (12-14C)\n- Extra pair of warm socks and a full dry change of clothes for after the cave\n- Small daypack, drinking water, and light rain jacket for the Colchis forest trail",
  "duration": "1 Day",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "8",
  "destinations": [
    "Samegrelo",
    "Kutaisi"
  ],
  "activities": [
    "Speleology",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Day Tours",
    "Nature & Adventure",
    "Private Journeys"
  ],
  "difficulty": "Moderate",
  "tags": [
    "speleology",
    "shurubumu",
    "samegrelo",
    "mukhuri",
    "wild caving",
    "colchis forest"
  ],
  "itinerary": "08:30 - Departure from Kutaisi (or Batumi / Zugdidi): Scenic drive into the foothills of Samegrelo toward Chkhorotsku and the mountain village of Mukhuri along the turquoise Khobistskali River.\n\n10:30 - Colchis Rainforest Approach Hike (~45 min): Follow a lush, moss-covered trail beneath ancient boxwood trees, ferns, and small forest waterfalls to the hidden karst entrance of Shurubumu Cave.\n\n11:30 - Gear Fitting & Underground Exploration (2.5-3.5 Hours): Put on caving overalls, helmets, headlamps, and waterproof boots. Step into the cool subterranean world of Shurubumu to explore stalactite galleries, delicate helicites, travertine shelves, and clear underground streams.\n\n15:00 - Exit & Optional Megrelian Riverside Lunch: Return to daylight in the mossy forest, change into dry clothes, and optionally enjoy a traditional Megrelian riverside picnic or local lunch in Mukhuri.\n\n16:30 - Return Transfer: Drive back to Kutaisi, Batumi, or Zugdidi with evening drop-off.",
  "costIncludes": [
    "Experienced local speleology & nature guide",
    "Full caving gear (waterproof overalls, helmet, headlamp, waterproof boots, gloves)",
    "Round-trip private transport from chosen departure city",
    "Safety briefing and cave route supervision"
  ],
  "costExcludes": [
    "Lunch / Megrelian picnic (optional add-on in calculator)",
    "Personal thermal base layer and dry change of clothes",
    "Personal travel insurance"
  ],
  "faqs": [
    {
      "q": "How difficult is Shurubumu Cave compared to Melouri Cave?",
      "a": "Shurubumu is slightly more approachable and pairs a gorgeous 45-minute Colchis rainforest walk with 2.5-3.5 hours of wild caving. It is great for active beginners with no claustrophobia, while Melouri offers a longer, deeper underground traverse."
    },
    {
      "q": "When is the best season to visit Shurubumu Cave?",
      "a": "Late spring through autumn (May to October) offers the best trail and water conditions. Because Shurubumu has an active underground stream, heavy spring snowmelt or intense rain can raise water levels, in which case we adjust the depth of entry for safety."
    },
    {
      "q": "Can we start from Batumi or Zugdidi instead of Kutaisi?",
      "a": "Yes! Use the departure city selector in the price calculator to choose Kutaisi, Batumi, Zugdidi, or Tbilisi with instant transparent pricing."
    }
  ],
  "featuredImage": "/images/tours/shurubumu-cave/hero.webp",
  "images": [
    "/images/tours/shurubumu-cave/hero.webp"
  ],
  "url": "https://mmtravelgeorgia.com/tours/shurubumu-wild-cave-colchis-forest-tour"
},
{
  "id": "9411",
  "slug": "mount-kazbek-5054m-climb",
  "title": "Mount Kazbek (5,054 m) Guided Climb - Altihut & Bethlemi Hut",
  "badge": {
    "en": "5,054 m · IFMGA 1:3",
    "ka": "5,054 მ · IFMGA 1:3"
  },
  "seo": {
    "en": {
      "title": "Climb Mount Kazbek (5,054 m) via Altihut & Bethlemi Hut | MM Travel Georgia",
      "description": "7-day guided Mount Kazbek (5,054 m) expedition with IFMGA mountain guides (1:3 rope ratio). Acclimatize at Altihut (3,014 m) and Bethlemi Hut (3,653 m), train on Gergeti Glacier, and summit with a built-in weather reserve day."
    },
    "ka": {
      "title": "მყინვარწვერზე ასვლა (5,054 მ) - ალტიჰათი და ბეთლემის ქოხი | MM Travel Georgia",
      "description": "7-დღიანი სამთო ექსპედიცია მყინვარწვერზე (5,054 მ) IFMGA სერტიფიცირებულ გიდებთან (უსაფრთხოების წესი 1:3). აკლიმატიზაცია ალტიჰათსა (3,014 მ) და მეტეოსადგურში (3,653 მ), მყინვარის ტრენინგი და სარეზერვო დღე."
    }
  },
  "excerpt": "A 7-day guided ascent of Georgia's iconic 5,054 m glaciated peak with IFMGA mountain guides (strict 1:3 rope ratio), structured acclimatization through Altihut (3,014 m) and Bethlemi Hut (3,653 m), glacier skills training, and a reserve summit day.",
  "overview": "Rising 5,054 meters above the Dariali Gorge and Stepantsminda, Mount Kazbek (Mqinvartsveri) is one of the finest accessible 5,000-meter glacier climbs in Europe and the Caucasus. Its classic normal route combines high-altitude endurance, roped travel across the crevassed Gergeti Glacier, and a steep final snow cone with vast sunrise views over the Greater Caucasus crest.\n\nOur 7-day itinerary brings together modern alpine comfort and proven high-altitude safety. Starting in Stepantsminda (1,750 m), you acclimatize gradually via Gergeti Trinity Church (2,170 m), overnight at modern Altihut (3,014 m) or move directly into historic Bethlemi Hut / Meteo Station (3,653 m), complete a dedicated acclimatization and glacier-skills day at 4,100 m (crampons, ice axe, self-arrest, and roped movement), and push for the 5,054 m summit at 1:30 AM under a strict 1:3 IFMGA guide-to-climber ratio. A built-in weather reserve day maximizes summit success without rushing acclimatization.\n\nHighlights\n- Climb Georgia's iconic 5,054 m glaciated volcano with IFMGA certified mountain guides (max 1:3 rope ratio)\n- Choose your hut style in the calculator: Classic Bethlemi Hut (3,653 m) or Modern Altihut (3,014 m) + Bethlemi Hut comfort\n- Dedicated glacier training & acclimatization day up to Bethlemi Church / 4,100 m before summit night\n- Built-in reserve weather day so storms never force an unsafe summit attempt\n- Optional horse luggage porterage up to 3,653 m, technical mountaineering gear rental, and private Tbilisi transfers",
  "duration": "7 Days / 6 Nights",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "9",
  "destinations": [
    "Kazbegi"
  ],
  "activities": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Multi Day Tours",
    "Private Journeys"
  ],
  "difficulty": "Hard",
  "tags": [
    "Mount Kazbek",
    "Mqinvartsveri",
    "5054m",
    "Altihut",
    "Bethlemi Hut",
    "Meteo Station",
    "Gergeti Glacier",
    "IFMGA Guide",
    "Mountain Expeditions Georgia",
    "Kazbegi"
  ],
  "itinerary": "Day 1: Tbilisi - Stepantsminda (1,750 m) - Gear Check & Briefing: Scenic drive north along the Georgian Military Highway over Jvari Pass (2,379 m) to Stepantsminda. Meet your IFMGA mountain guide, inspect all boots, crampons, and personal layers, confirm horse luggage loads, and stay overnight in a family guesthouse with dinner.\n\nDay 2: Stepantsminda - Gergeti Trinity (2,170 m) - Sabertse Pass (2,950 m) - Altihut (3,014 m) (~8 km, +1,250 m, 4-5 hrs): Short 4x4 ride to Gergeti Trinity Church (2,170 m) to save knees before hiking across alpine meadows and rocky moraine over Sabertse Pass to the foot of Gergeti Glacier. Settle into modern Altihut (3,014 m) - or push steadily onward on the classic Bethlemi schedule - for warm meals and crucial first-night altitude adaptation.\n\nDay 3: Altihut (3,014 m) - Gergeti Glacier Crossing - Bethlemi Hut / Meteo Station (3,653 m) (~5 km, +650 m, 3-4 hrs): Cross the lower rocky moraine and icy tongue of the Gergeti Glacier up to the historic stone Meteo Station (Bethlemi Hut, 3,653 m). Afternoon rest, hydration, and acclimatization walk toward the glacier ridge above camp.\n\nDay 4: Acclimatization to 4,100 m & Glacier Rope Training: Climb to the high metal cross and Bethlemi Church (~3,950-4,100 m) to trigger red-blood-cell acclimatization, then practice crampon technique, ice-axe self-arrest, and roped crevasse travel with your guide on the snow slopes of Gergeti Glacier. Early dinner and rest before summit night.\n\nDay 5: Summit Day - Mount Kazbek (5,054 m) (~14 km, +1,400 m / -1,400 m, 10-13 hrs): Alpine start around 01:30 AM under headlamps. Rope up across the upper Gergeti Glacier, climb around Khmaura rockfall zone onto the vast Kazbek Plateau (4,400 m) at sunrise, ascend the snowy saddle (4,900 m), and finish up the steep 35-40 degree summit ice-and-snow cone to 5,054 m. Return carefully to Bethlemi Hut for celebration and hot soup.\n\nDay 6: Reserve Weather Day / Descent to Stepantsminda (1,750 m): Built-in spare summit window in case of wind or whiteout on Day 5. If summit succeeded on Day 5, descend cleanly across the moraine and Sabertse Pass back to Stepantsminda for hot showers, celebratory Georgian supra dinner, and guesthouse overnight.\n\nDay 7: Stepantsminda - Tbilisi: Relaxed breakfast beneath the view of the peak you just climbed, followed by private transfer back to Tbilisi.",
  "costIncludes": [
    "IFMGA certified alpine mountain guides (strict max 1:3 rope ratio on glacier & summit)",
    "Round-trip private transfer between Tbilisi and Stepantsminda plus Gergeti Trinity 4x4 shuttle",
    "2 nights Stepantsminda guesthouse (half-board) + 4 nights mountain hut accommodation (Bethlemi Hut, or Altihut + Bethlemi Hut upgrade)",
    "Shared technical safety gear (dynamic climbing ropes, glacier rescue hardware, navigation & first-aid kit)"
  ],
  "costExcludes": [
    "High-altitude meals on the mountain Days 2-6 (optional hut meal package available in calculator)",
    "Horse luggage transport to 3,014 m / 3,653 m (optional in calculator, up to 15 kg/person)",
    "Personal climbing gear (crampons, ice axe, harness, helmet, B2/B3 boots - rental available in calculator)",
    "Mandatory high-altitude mountaineering & helicopter rescue insurance (up to 5,500 m)"
  ],
  "faqs": [
    {
      "q": "Do I need prior technical mountaineering experience to climb Mount Kazbek?",
      "a": "No advanced climbing resume is required, but strong cardio endurance (able to hike 10-13 hours at altitude) is essential. Day 4 includes hands-on glacier training in crampons, ice-axe use, and roped travel with your IFMGA guide before summit night."
    },
    {
      "q": "What is the difference between Classic Bethlemi Hut and the Altihut Comfort option?",
      "a": "Classic uses historic Bethlemi Hut (Meteo Station, 3,653 m) for all mountain nights - authentic, rustic bunk rooms right next to the glacier. The Altihut option adds nights at Swiss-built Altihut (3,014 m) with warmer modern rooms, hot showers, and alpine bistro meals for smoother acclimatization on the way up and down."
    },
    {
      "q": "Why do you use a strict 1:3 guide-to-climber ratio?",
      "a": "Above 3,800 m, the Gergeti Glacier contains hidden crevasses and the final 150 m summit cone reaches 35-40 degrees on snow and ice. Keeping ropes at max 3 climbers per IFMGA guide guarantees safe belaying, controlled pace, and high summit success."
    }
  ],
  "featuredImage": "/images/tours/mount-kazbek/gallery-07.webp",
  "images": [],
  "url": "/tour/mount-kazbek-5054m-climb"
},
{
  "id": "9415",
  "slug": "mount-tetnuldi-4858m-climb",
  "title": "Mount Tetnuldi (4,858 m) Guided Climb - Grade 2B in Svaneti",
  "badge": {
    "en": "4,858 m · 2B · IFMGA 1:3",
    "ka": "4,858 მ · 2B · IFMGA 1:3"
  },
  "seo": {
    "en": {
      "title": "Climb Mount Tetnuldi (4,858 m, Grade 2B) in Svaneti | MM Travel Georgia",
      "description": "6-day guided Mount Tetnuldi (4,858 m) alpine expedition in Upper Svaneti with IFMGA mountain guides (1:3 rope ratio). High camp at 3,800 m, glacier skills, reserve weather day, and views of Ushba and Shkhara."
    },
    "ka": {
      "title": "თეთნულდზე ასვლა (4,858 მ, 2B) სვანეთში | MM Travel Georgia",
      "description": "6-დღიანი სამთო ექსპედიცია თეთნულდზე (4,858 მ, კატეგორია 2B) IFMGA გიდებთან (1:3 წესი). საბაზო და მაღალი ბანაკი 3,800 მ-ზე, მყინვარის ტრენინგი და სარეზერვო დღე."
    }
  },
  "excerpt": "A 6-day guided ascent of Svaneti's iconic 4,858 m white pyramid (Grade 2B) with IFMGA mountain guides (max 1:3 rope ratio), high camp at 3,800 m, glacier training, and a built-in weather reserve day.",
  "overview": "Known as the White Bride of Svaneti, Mount Tetnuldi (4,858 m) is one of the most aesthetic glaciated peaks in the Greater Caucasus and Georgia's premier Grade 2B alpine expedition after Mount Kazbek. Rising directly above the medieval tower villages of Upper Svaneti, its classic south-west ridge delivers steep snow-and-ice climbing (35-45 degrees), dramatic crevasse scenery, and unmatched summit views of Ushba, Shkhara, and the Bezengi Wall.\n\nOur 6-day expedition runs from Mestia with IFMGA certified mountain guides at a strict 1:3 rope ratio. Starting via Adishi / Tetnuldi ski ridge (2,800 m) to save approach energy, you establish Camp 1 (3,050 m) and High Camp (3,800 m), review crampon and ice-axe technique on the glacier, and push for the 4,858 m summit at 02:00 AM with a built-in weather reserve day.\n\nHighlights\n- Climb Georgia's signature Grade 2B glaciated pyramid (4,858 m) with IFMGA certified guides (1:3 ratio)\n- High-altitude alpine camping at 3,050 m and 3,800 m beneath dramatic Svaneti seracs\n- Unrivaled summit panorama of Ushba (4,710 m), Shkhara (5,193 m), and Bezengi Wall\n- Built-in weather reserve day for high summit success and safe pacing\n- Optional Mestia <-> Kutaisi/Tbilisi transfers, technical gear rental, and mountain meals in the calculator",
  "duration": "6 Days / 5 Nights",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "6",
  "destinations": [
    "Svaneti"
  ],
  "activities": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Multi Day Tours",
    "Private Journeys"
  ],
  "difficulty": "Hard",
  "tags": [
    "Mount Tetnuldi",
    "4858m",
    "Grade 2B",
    "Svaneti",
    "Mestia",
    "IFMGA Guide",
    "Mountain Expeditions Georgia"
  ],
  "itinerary": "Day 1: Mestia (1,500 m) - Gear Check & Expedition Briefing: Meet your IFMGA mountain guide in Mestia (optional transfer from Kutaisi or Tbilisi). Inspect boots, crampons, ice axes, tents, and layers, pack group rations, and enjoy a Svan welcome dinner at the guesthouse.\n\nDay 2: Mestia - Tetnuldi Ridge (4x4) - Camp 1 (3,050 m): Morning 4x4 drive up to the Tetnuldi upper access track (~2,600 m), followed by a 3-4 hour alpine approach across rocky moraine to Camp 1 (3,050 m). Pitch high-altitude tents, hydrate, and acclimatize.\n\nDay 3: Camp 1 (3,050 m) - High Camp (3,800 m) & Glacier Training: Steady 4-5 hour climb across moraine and lower snowfields to High Camp on a scenic moraine shelf at 3,800 m. Afternoon crampon, ice-axe, and roped movement review before an early dinner.\n\nDay 4: Summit Day - Mount Tetnuldi (4,858 m) & Return to High Camp (10-12 hrs): Alpine start at 02:00 AM under headlamps. Rope up across the glacier, ascend the sustained 35-45 degree south-west snow-and-ice ridge, and stand on the 4,858 m summit facing Ushba and Shkhara at sunrise. Careful descent back to High Camp.\n\nDay 5: Weather Reserve Day / Descent to Mestia (1,500 m): Held as a backup summit window in case of high wind or storm on Day 4. After summiting, descend to the 4x4 pickup point and transfer back to Mestia for hot showers and celebratory dinner.\n\nDay 6: Mestia Departure: Breakfast in Mestia with views of the Svaneti peaks, followed by onward travel or optional return transfer to Kutaisi or Tbilisi.",
  "costIncludes": [
    "IFMGA certified alpine mountain guides (strict max 1:3 rope ratio)",
    "2 nights Mestia guesthouse (half-board) + 3 nights high-altitude expedition tents & mats",
    "Local 4x4 transfer between Mestia and Tetnuldi trailhead (both ways)",
    "Shared dynamic climbing ropes, glacier rescue gear, stoves, gas & group first-aid kit"
  ],
  "costExcludes": [
    "Intercity transfer to/from Mestia (selectable in calculator from Kutaisi or Tbilisi)",
    "High-altitude mountain meals Days 2-5 (optional in calculator)",
    "Personal climbing kit & B2/B3 boots (rentable in calculator)",
    "Mandatory high-altitude mountaineering & helicopter rescue insurance (up to 5,000 m)"
  ],
  "faqs": [
    {
      "q": "How does Mount Tetnuldi (2B) compare to Mount Kazbek (2A)?",
      "a": "Tetnuldi is slightly lower (4,858 m vs 5,054 m) but steeper and more technical (Grade 2B, 35-45 degree snow/ice slopes) with alpine tent camping instead of huts. Prior crampon or Kazbek experience is strongly recommended."
    },
    {
      "q": "What is the best season to climb Mount Tetnuldi?",
      "a": "Late June through early September offers the most stable snow bridges and reliable summit weather windows in Upper Svaneti."
    },
    {
      "q": "Are tents and glacier safety ropes included?",
      "a": "Yes. High-altitude 4-season expedition tents, stoves, fuel, dynamic ropes, and glacier rescue hardware are provided by our IFMGA team."
    }
  ],
  "featuredImage": "/images/tours/mount-tetnuldi/hero.webp",
  "images": [
    "/images/tours/mount-tetnuldi/hero.webp",
    "/images/tours/mount-tetnuldi/gallery-02.webp",
    "/images/tours/mount-tetnuldi/gallery-03.webp"
  ],
  "url": "/tour/mount-tetnuldi-4858m-climb"
},
{
  "id": "9416",
  "slug": "mount-laila-4008m-climb",
  "title": "Mount Laila (4,008 m) Guided Climb - First 4,000 m Peak (Grade 1B)",
  "badge": {
    "en": "4,008 m · 1B · IFMGA 1:3",
    "ka": "4,008 მ · 1B · IFMGA 1:3"
  },
  "seo": {
    "en": {
      "title": "Climb Mount Laila (4,008 m, Grade 1B) in Svaneti | MM Travel Georgia",
      "description": "4-day guided Mount Laila (4,008 m) glacier climb on the Svaneti Range with IFMGA mountain guides (1:3 ratio). Georgia's ideal introductory 4,000 m peak with panoramic views of Ushba, Tetnuldi, and Shkhara."
    },
    "ka": {
      "title": "ლაილაზე ასვლა (4,008 მ, 1B) სვანეთში | MM Travel Georgia",
      "description": "4-დღიანი სამთო ასვლა სვანეთის ქედის უმაღლეს მწვერვალ ლაილაზე (4,008 მ, კატეგორია 1B) IFMGA გიდებთან (1:3). იდეალური პირველი 4,000-მეტრიანი მწვერვალი კავკასიონზე."
    }
  },
  "excerpt": "A 4-day guided ascent of Mount Laila (4,008 m, Grade 1B) on the Svaneti Range with IFMGA mountain guides - Georgia's premier introductory 4,000 m glacier summit facing the entire Greater Caucasus wall.",
  "overview": "Mount Laila (Lahili, 4,008 m) is the highest summit of the Svaneti Range and the finest introductory 4,000-meter glacier climb in Georgia. Rated Grade 1B on the Caucasus alpine scale, Laila sits directly opposite the main Greater Caucasus wall - meaning from its broad snowy summit ridge you look straight across at Ushba, Shkhara, Tetnuldi, and Bezengi in one uninterrupted panorama.\n\nThis 4-day IFMGA-guided expedition is designed specifically for strong hikers stepping into mountaineering for the first time, or climbers seeking an ideal acclimatization peak before Kazbek or Tetnuldi. Starting from Tskhumari village near Mestia, you hike through green alpine valleys to Chizdi Pass (2,950 m) and Laila Base Camp, learn crampon and roped glacier basics, and reach 4,008 m via the classic glacier ridge.\n\nHighlights\n- Climb Georgia's best introductory 4,000 m glacier summit (Grade 1B) with IFMGA certified guides (1:3 ratio)\n- Hands-on glacier fundamentals: crampons, ice axe, and roped travel taught on the mountain\n- Front-row panorama of the entire Svaneti Caucasus wall (Ushba, Shkhara, Tetnuldi)\n- Compact 4-day schedule ideal as a standalone climb or warm-up before Kazbek / Tetnuldi\n- Optional horse luggage support to base camp, gear rental, and Mestia transfers in the calculator",
  "duration": "4 Days / 3 Nights",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "6",
  "destinations": [
    "Svaneti"
  ],
  "activities": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Multi Day Tours",
    "Private Journeys"
  ],
  "difficulty": "Challenging",
  "tags": [
    "Mount Laila",
    "Lahili",
    "4008m",
    "Grade 1B",
    "Svaneti",
    "First 4000m Peak",
    "IFMGA Guide",
    "Mountain Expeditions Georgia"
  ],
  "itinerary": "Day 1: Mestia - Tskhumari - Chizdi Pass Camp (2,900 m) (~10 km, +1,400 m, 5-6 hrs): Meet your IFMGA guide in Mestia, transfer by 4x4 to Tskhumari village (1,480 m), and hike steadily through pine forest and flower-filled alpine meadows to our scenic camp below Chizdi Pass (2,900 m).\n\nDay 2: Chizdi Pass - Laila Glacier Base Camp (3,150 m) & Glacier Training: Cross Chizdi Pass with dramatic views of the Laila massif and descend slightly before climbing to Laila Glacier Base Camp (~3,150 m). Afternoon hands-on training in crampons, ice-axe arrest, and roped glacier movement.\n\nDay 3: Summit Day - Mount Laila (4,008 m) & Return to Base Camp (~10 km, +900 m / -900 m, 7-9 hrs): Early 04:00 AM alpine start. Rope up onto the Laila Glacier, ascend the gentle 25-35 degree snowy ridge to the 4,008 m summit dome, and enjoy jaw-dropping sunrise views across Ushba, Tetnuldi, and Shkhara. Return to Base Camp for celebration.\n\nDay 4: Base Camp - Tskhumari - Mestia: Morning descent through alpine meadows back to Tskhumari village and 4x4 transfer to Mestia (optional transfer onward to Kutaisi or Tbilisi).",
  "costIncludes": [
    "IFMGA certified alpine mountain guides (strict max 1:3 rope ratio)",
    "3 nights expedition tent camp (4-season tents, mats, stoves & gas)",
    "Round-trip local 4x4 transfer Mestia - Tskhumari trailhead",
    "Shared climbing ropes, glacier safety hardware & group first-aid kit"
  ],
  "costExcludes": [
    "Intercity transfer to/from Mestia (selectable in calculator)",
    "Expedition meals Days 1-4 (optional mountain meal package in calculator)",
    "Personal climbing kit & B2 boots (rentable in calculator)",
    "Mandatory mountain & helicopter rescue insurance (up to 4,500 m)"
  ],
  "faqs": [
    {
      "q": "Is Mount Laila suitable for a first glacier climb?",
      "a": "Yes! Rated Grade 1B, Laila is Georgia's #1 beginner-friendly 4,000 m glacier peak. Good hiking endurance is essential, while crampon and rope technique are taught on Day 2 by your IFMGA guide."
    },
    {
      "q": "When is the best time to climb Mount Laila?",
      "a": "Mid-June through September, when Chizdi Pass is accessible and the Laila Glacier has firm summer snow conditions."
    },
    {
      "q": "Can I combine Laila with Kazbek or Tetnuldi?",
      "a": "Absolutely - many climbers use Laila (4,008 m) as an ideal 4-day acclimatization and glacier-skills climb right before attempting Mount Tetnuldi or Mount Kazbek."
    }
  ],
  "featuredImage": "/images/tours/mount-laila/hero.webp",
  "images": [
    "/images/tours/mount-laila/hero.webp",
    "/images/tours/mount-laila/gallery-02.webp",
    "/images/tours/mount-laila/gallery-03.webp"
  ],
  "url": "/tour/mount-laila-4008m-climb"
},
{
  "id": "9417",
  "slug": "chaukhi-massif-juta-climbing",
  "title": "Chaukhi Massif Peaks from Juta - Alpine Rock Climbing (Grade 1B-2B)",
  "badge": {
    "en": "3,842 m · 1B-2B · IFMGA 1:3",
    "ka": "3,842 მ · 1B-2B · IFMGA 1:3"
  },
  "seo": {
    "en": {
      "title": "Chaukhi Massif Alpine Climbing from Juta (1B-2B) | MM Travel Georgia",
      "description": "3-day guided alpine rock climbing on the jagged Chaukhi Massif peaks (up to 3,842 m, Asatiani & Javakhishvili) from Juta with IFMGA mountain guides (1:3 ratio). Georgia's Dolomites in Kazbegi."
    },
    "ka": {
      "title": "ჭაუხის მწვერვალებზე ასვლა ჯუთიდან (1B-2B) | MM Travel Georgia",
      "description": "3-დღიანი ალპური კლდოვანი ასვლა ჭაუხის მასივზე (3,842 მ-მდე, ასათიანისა და ჯავახიშვილის მწვერვალები) ჯუთიდან IFMGA გიდებთან (1:3). საქართველოს დოლომიტები ყაზბეგში."
    }
  },
  "excerpt": "A 3-day guided alpine rock climb in the jagged Chaukhi Massif (up to 3,842 m, Grade 1B-2B) above Juta village with IFMGA mountain guides - Georgia's dramatic 'Dolomites' just 3.5 hours from Tbilisi.",
  "overview": "Often called the Georgian Dolomites, the Chaukhi Massif is a dramatic cathedral of seven jagged grey rock spires rising to 3,842 meters directly above the mountain village of Juta (2,200 m) in the Kazbegi region. Unlike glaciated snow climbs, Chaukhi delivers classic alpine rock ridges, exposed scrambling, and multi-pitch roped climbing on peaks such as Asatiani (3,842 m), Javakhishvili (3,700 m), and Tikaidze.\n\nOur 3-day IFMGA-guided program lets you tailor the objective to your experience - from introductory Grade 1B ridges to steeper Grade 2A-2B multi-pitch alpine rock routes. Starting with a scenic drive from Tbilisi to Juta, you camp beside the turquoise alpine lakes below the spires (2,600 m), review alpine rope and belay skills, and summit your chosen Chaukhi peak on Day 2 under a strict 1:3 IFMGA ratio.\n\nHighlights\n- Climb Georgia's iconic 'Dolomites' - jagged Chaukhi rock spires (up to 3,842 m) from Juta village\n- Flexible Grade 1B to 2B alpine rock objectives matched to your climbing level by an IFMGA guide\n- Camp beneath the dramatic Chaukhi wall beside turquoise alpine lakes at 2,600 m\n- Hands-on alpine rock scrambling, roped ridge travel, and abseil (rappel) skills\n- Compact 3-day weekend-friendly expedition with direct round-trip transfer from Tbilisi",
  "duration": "3 Days / 2 Nights",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "6",
  "destinations": [
    "Kazbegi"
  ],
  "activities": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Mountain Expeditions",
    "Highland Expeditions",
    "Multi Day Tours",
    "Private Journeys"
  ],
  "difficulty": "Hard",
  "tags": [
    "Chaukhi Massif",
    "Juta",
    "Asatiani Peak",
    "3842m",
    "Grade 1B-2B",
    "Alpine Rock Climbing",
    "IFMGA Guide",
    "Kazbegi"
  ],
  "itinerary": "Day 1: Tbilisi - Juta (2,200 m) - Chaukhi Base Camp (2,600 m) & Rope Briefing: Morning drive north along the Georgian Military Highway to Juta village (2,200 m). Scenic 2-hour hike (4.5 km) past Fifth Season to our tent camp beside the alpine lake directly beneath the Chaukhi rock walls (2,600 m). Afternoon alpine rock, harness, and rappel refresher.\n\nDay 2: Summit Day - Chaukhi Peak Ascent (Asatiani 3,842 m or Javakhishvili 3,700 m, 8-10 hrs): Early 05:00 AM start from camp. Approach the scree gullies, rope up onto the classic 1B-2B rock ridge, climb exposed pitches with full IFMGA belaying, and stand on top of the Chaukhi spires with sweeping views toward Mount Kazbek and Khevsureti. Rappel and descend carefully back to camp.\n\nDay 3: Chaukhi Base Camp - Juta - Tbilisi: Relaxed sunrise coffee below the spires, easy hike back down to Juta village, and private return transfer to Tbilisi (arriving late afternoon).",
  "costIncludes": [
    "IFMGA certified alpine mountain guides (strict max 1:3 climbing ratio)",
    "Round-trip private transfer Tbilisi - Juta (4x4 final section)",
    "2 nights alpine base camp (tents, mats, stoves & gas) or optional Juta mountain hut upgrade",
    "Shared climbing ropes, cams, nuts, quickdraws, belay devices & first-aid kit"
  ],
  "costExcludes": [
    "Base camp meals Days 1-3 (optional mountain meal package in calculator)",
    "Personal climbing kit: helmet, harness, approach/climbing shoes (rentable in calculator)",
    "Mandatory alpine climbing & mountain rescue insurance (up to 4,000 m)"
  ],
  "faqs": [
    {
      "q": "Which Chaukhi peak do we climb?",
      "a": "Your IFMGA guide selects the best peak for your experience and rock conditions - typically Javakhishvili (3,700 m, 1B-2A) for first-time alpine rock climbers, or Asatiani (3,842 m, 2A-2B) for climbers with prior scrambling or indoor/outdoor climbing experience."
    },
    {
      "q": "Do I need rock climbing shoes or crampons for Chaukhi?",
      "a": "Stiff approach shoes or snug trekking boots work well for Grade 1B-2A routes; rock shoes are helpful on 2B pitches. Early in the season (June), lightweight crampons may be needed for approach snowfields (rentable in calculator)."
    },
    {
      "q": "What is the best season for Chaukhi climbing?",
      "a": "July through September, when the rock ridges are dry and Juta road is fully open."
    }
  ],
  "featuredImage": "/images/tours/chaukhi-peaks/hero.webp",
  "images": [
    "/images/tours/chaukhi-peaks/hero.webp",
    "/images/tours/chaukhi-peaks/gallery-02.webp",
    "/images/tours/chaukhi-peaks/gallery-03.webp"
  ],
  "url": "/tour/chaukhi-massif-juta-climbing"
},
{
  "id": "9410",
  "slug": "black-rock-lake-3-day-trek",
  "title": "Black Rock Lake 3-Day Shelter Trek (Lagodekhi Protected Areas)",
  "badge": {
    "en": "Lagodekhi Alpine Loop · 2,800 m",
    "ka": "ლაგოდეხის ალპური წრე · 2,800 მ"
  },
  "seo": {
    "en": {
      "title": "Black Rock Lake 3-Day Trek in Lagodekhi with Mountain Shelters | MM Travel Georgia",
      "description": "3-day 42 km circular hike to Black Rock Lake (2,800 m) in Lagodekhi Protected Areas, Kakheti. Overnight in Meteo and Demidovi mountain shelters with departures from Tbilisi, Kutaisi, or Batumi."
    },
    "ka": {
      "title": "შავი კლდეების ტბის 3-დღიანი ლაშქრობა ლაგოდეხში (თავშესაფრებით) | MM Travel Georgia",
      "description": "3-დღიანი, 42-45 კმ წრიული ლაშქრობა ლაგოდეხის დაცულ ტერიტორიაზე შავი კლდეების ტბაზე (2,800 მ). ღამისთევა მეტეოსა და დემიდოვის ტურისტულ თავშესაფრებში, გასვლა თბილისიდან, ქუთაისიდან ან ბათუმიდან."
    }
  },
  "excerpt": "Three days on Georgia's classic 42-45 km Lagodekhi alpine loop, climbing from subtropical beech forest (550 m) to glacial Black Rock Lake (2,800 m) on the Caucasus watershed border, sleeping in Meteo and Demidovi mountain shelters.",
  "overview": "Lagodekhi is Georgia's oldest nature reserve, and the Black Rock Lake (Shavi Kldeebis Tba) loop is its flagship high-mountain route. Over three full days and 42-45 kilometers, the trail climbs more than 2,200 vertical meters out of lush Kakheti hornbeam and beech forest onto the open alpine crest of the Greater Caucasus.\n\nBecause the route is long and steep on both the Day 1 ascent (+1,450 m to Meteo Shelter at 2,000 m) and the Day 3 descent (-2,100 m back to Lagodekhi), this is a hard mountain trek for fit walkers. You stay two nights in the park's official wooden mountain shelters (Meteo and Demidovi), which means you do not have to haul tents up the climb. On Day 2 you cross the Kochalo ridge to glacial Black Rock Lake (2,800 m), sitting right on the natural watershed border between Georgia and Dagestan, with wide views over the Alazani Valley and a real chance to spot East Caucasian tur, chamois, or red deer along the upper cliffs.\n\nHighlights\n- Complete the full 42-45 km circular Black Rock Lake loop in Lagodekhi Protected Areas\n- Stay 2 nights in official wooden mountain tourist shelters: Meteo (2,000 m) and Demidovi (2,650 m)\n- Stand beside glacial Black Rock Lake (2,800 m) on the Greater Caucasus border ridge overlooking the Alazani Valley\n- Walk through old-growth beech and hornbeam forests, subalpine wildflower meadows, and alpine wildlife habitat\n- Flexible departures from Tbilisi, Kutaisi, or Batumi priced cleanly by exact road distance, with optional pack-horse support",
  "duration": "3 Days / 2 Nights",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "12",
  "destinations": [
    "Kakheti"
  ],
  "activities": [
    "Trekking",
    "Mountain Hiking",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Trekking",
    "Multi Day Tours",
    "Active & Trekking Holidays",
    "Private Journeys"
  ],
  "difficulty": "Hard",
  "tags": [
    "Black Rock Lake",
    "Shavi Kldeebis Tba",
    "Lagodekhi Protected Areas",
    "Kakheti Trekking",
    "Meteo Shelter",
    "Demidovi Shelter",
    "Caucasus Alpine Loop",
    "East Caucasian Tur"
  ],
  "itinerary": "Day 1: Departure (Tbilisi / Kutaisi / Batumi) - Lagodekhi Visitor Center (550 m) - Meteo Shelter (2,000 m) (~12 km, +1,450 m, 6-7 hrs): Morning drive to Lagodekhi Protected Areas Visitor Center in eastern Kakheti for mandatory passport registration with the park rangers and Border Police. From the gate we cross the Lagodekhi stream and begin a steady, steep climb through untouched hornbeam and tall oriental beech forest. Late afternoon arrival at the yellow wooden Meteo Tourist Shelter (2,000 m) on the forest edge for dinner and overnight on wooden bunk platforms.\n\nDay 2: Meteo Shelter (2,000 m) - Kochalo Ridge - Black Rock Lake (2,800 m) - Demidovi Shelter (2,650 m) (~16 km, +950 m / -300 m, 6-7 hrs): Leave the tree line behind and hike across broad subalpine and alpine ridges with wide views back over the Alazani Valley and Kakheti vineyards. Watch the rocky slopes for herds of East Caucasian tur and chamois as we pass small glacial tarns on our way to Black Rock Lake (2,800 m), cradled beneath dark slate cliffs on the Georgia-Dagestan watershed border. After lunch and photography by the lake, continue along the ridge to Demidovi Tourist Shelter (2,650 m) for sunset and a quiet mountain overnight.\n\nDay 3: Demidovi Shelter (2,650 m) - Lagodekhi Visitor Center (550 m) - Return Transfer (~15 km, -2,100 m, 5-6 hrs): Sunrise over the Greater Caucasus crest and breakfast at Demidovi shelter. We follow the second arm of the circular loop downhill across alpine pastures and back into cool shaded beech forest, completing the long 2,100-meter descent to Lagodekhi headquarters. Meet our vehicle and return to Tbilisi, Kutaisi, or Batumi by evening.",
  "costIncludes": [
    "Round-trip private transport to Lagodekhi Visitor Center from Tbilisi (Kutaisi or Batumi distance options in calculator)",
    "GMGA-certified trekking guide for all 3 days",
    "2 nights reserved bunk stays in official Lagodekhi Protected Areas wooden shelters (Meteo & Demidovi)",
    "National park registration and border-zone permit coordination at Visitor Center"
  ],
  "costExcludes": [
    "Trail meals and snacks (optional 8-meal trail package available in calculator)",
    "Personal sleeping bag (comfort 0C to -5C; rental available in calculator)",
    "Optional pack-horse / riding horse support (selectable in calculator)",
    "Personal hiking boots, poles, rain gear, and travel insurance"
  ],
  "faqs": [
    {
      "q": "Do I need to bring my original passport on the Black Rock Lake hike?",
      "a": "Yes, original passport (or Georgian national ID) is strictly mandatory. Because Black Rock Lake sits directly on the international watershed border with Dagestan (Russia), every hiker must register with Border Police at the Lagodekhi Visitor Center before starting."
    },
    {
      "q": "What are the Meteo and Demidovi tourist shelters like?",
      "a": "Both are simple, sturdy wooden mountain huts managed by Georgia's Agency of Protected Areas. They offer dry indoor wooden sleeping bunks with foam mattresses, basic solar USB charging, picnic tables, and nearby spring water. There is no heating, shower, or restaurant, so you bring (or rent) a warm sleeping bag and trail food."
    },
    {
      "q": "How physically demanding is this 3-day loop?",
      "a": "It is rated Hard because of sustained vertical elevation rather than technical climbing: Day 1 climbs roughly +1,450 m over 12 km, and Day 3 descends ~2,100 m over 15 km. Good cardio fitness and trekking poles make a huge difference, and optional pack horses can carry heavy gear."
    }
  ],
  "featuredImage": "/images/tours/black-rock-lake/hero.webp",
  "images": [],
  "url": "/tour/black-rock-lake-3-day-trek"
},
{
  "id": "9409",
  "slug": "okrotskali-lakes-3-day-trek",
  "title": "Okrotskali Lakes 3-Day Wild Alpine Trek (Kodori Range, Svaneti)",
  "badge": {
    "en": "Hard Alpine Expedition",
    "ka": "რთული ალპური ტური"
  },
  "seo": {
    "en": {
      "title": "Okrotskali Lakes 3-Day Hard Alpine Trek in Upper Svaneti | MM Travel Georgia",
      "description": "Challenging 3-day tent-camping alpine trek to Big Okrotskali Lake (2,400 m) and Small Okrotskali Lake (2,900 m) on the Abkhazia border ridge in Upper Svaneti. Departures from Kutaisi, Batumi, or Tbilisi."
    },
    "ka": {
      "title": "ოქროწყლის ტბების 3-დღიანი რთული ლაშქრობა სვანეთში | MM Travel Georgia",
      "description": "რთული 3-დღიანი კარვებით ლაშქრობა ზემო სვანეთში, კოდორის ქედზე - დიდი ოქროწყლის ტბა (2,400 მ) და პატარა ოქროწყლის ტბა აფხაზეთის საზღვარზე (2,900 მ). გასვლა ქუთაისიდან, ბათუმიდან ან თბილისიდან."
    }
  },
  "excerpt": "A demanding 3-day wild tent trek in Upper Svaneti's remote Kodori Range. Reach turquoise Big Okrotskali Lake (2,400 m) and climb to Small Okrotskali Lake (2,900 m) right on the high-mountain border with Abkhazia.",
  "overview": "Okrotskali (meaning \"golden water\", known in Svan as Teltob) is one of the wildest and least-visited alpine lake basins in all of Upper Svaneti. Tucked deep inside the Ormeleti valley on the eastern flank of the Kodori (Khojali) Range, far west of Mestia's popular trails, these two glacial lakes reward only hikers willing to earn every vertical meter.\n\nThis is a hard mountain trek and should not be underestimated. After a rough 22-25 km 4x4 approach past Khaishi and village Lukhi, you leave vehicles and mobile reception behind for three days of self-supported tent camping. The route crosses cold glacial streams, pushes through tall subalpine grass, faces a 400-meter waterfall cascade, and climbs steep, exposed alpine slopes with full backpacks up to Big Okrotskali Lake (2,400 m, up to 26.5 m deep). On Day 2, fit hikers tackle the steep rocky ridge ascent to Small Okrotskali Lake (~2,900 m), a dark glacial tarn sitting right on the dividing mountain ridge along the border with Abkhazia, where clear days open sweeping views toward the Black Sea.\n\nHighlights\n- Serious, hard 3-day backcountry trek far off Svaneti's main tourist corridors\n- Camp on the wild alpine shore of turquoise Big Okrotskali Lake (2,400 m) beneath glacial peaks and waterfalls\n- Climb the steep rocky ridge to Small Okrotskali Lake (~2,900 m), located right on the administrative border with Abkhazia\n- Rugged 4x4 mountain approach up the remote Ormeleti / Larovani valley from Lukhi\n- Flexible departures from Kutaisi, Batumi, or Tbilisi calculated transparently by exact road distance",
  "duration": "3 Days / 2 Nights",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "12",
  "destinations": [
    "Svaneti"
  ],
  "activities": [
    "Trekking",
    "Mountain Hiking",
    "Highland Expeditions",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Trekking",
    "Multi Day Tours",
    "Highland Expeditions",
    "Private Journeys"
  ],
  "difficulty": "Hard",
  "tags": [
    "Okrotskali Lakes",
    "Big Okrotskali",
    "Small Okrotskali",
    "Kodori Range",
    "Upper Svaneti",
    "Hard Trek Georgia",
    "Abkhazia Border Ridge",
    "Alpine Camping",
    "Khaishi",
    "Lukhi"
  ],
  "itinerary": "Day 1: Departure (Kutaisi / Batumi / Tbilisi) - Khaishi - Lukhi - Ormeleti 4x4 Track - Valley Camp: Early morning departure in high-clearance 4x4 vehicles toward Upper Svaneti via the Enguri Gorge. Turning off near Khaishi toward Lukhi, the asphalt ends and a rugged 22-25 km mountain track leads up the Ormeleti / Larovani valley to the trailhead (~1,500 m). From there we shoulder our full camping packs and hike 4-6 km through dense mountain forest, overgrown meadows, and cold glacial stream crossings to our first riverside camp below the great waterfall wall.\n\nDay 2: Big Okrotskali Lake (2,400 m) & Small Okrotskali Lake on the Abkhazia Border (~2,900 m): Our toughest and most rewarding day. After breaking camp, we climb the steep, relentless alpine slope beside a towering 400-meter waterfall cascade to reach the turquoise glacial amphitheater of Big Okrotskali Lake (2,400 m). Here we pitch our lakeside tents, lighten packs, and ascend the steep rocky ridge and scree passes (+450-500 m, ~2.5 km each way) to Small Okrotskali Lake (~2,900 m). Sitting right on the dividing crest of the Kodori Range along the border with Abkhazia, the ridge offers huge views across the Abkhazian mountains and, in crisp weather, all the way to the Black Sea. Return to Big Okrotskali for a cold starry night in tents.\n\nDay 3: Big Okrotskali Lake - Ormeleti Descent - 4x4 Transfer Back to Kutaisi / Batumi / Tbilisi: Morning coffee beside the turquoise glacier lake before packing camp and carefully descending the steep alpine wall and valley trail back to our waiting 4x4 vehicles. Drive back down the Ormeleti track to Lukhi and Khaishi, returning to your chosen city (Kutaisi, Batumi, or Tbilisi) by late evening.",
  "costIncludes": [
    "High-clearance 4x4 round-trip transport from Kutaisi (Batumi or Tbilisi distance options in calculator)",
    "GMGA-certified mountain guide experienced in wild Svaneti backcountry routes",
    "Alpine camping logistics (3-season mountain tents, sleeping pads, camp stove & gas)",
    "Safety navigation gear, group first-aid kit, and river-crossing rope support"
  ],
  "costExcludes": [
    "Trail meals and personal snacks (optional full 8-meal expedition food package available in calculator)",
    "Personal sleeping bag (comfort 0C to -5C recommended; rental available in calculator)",
    "Personal trekking clothing, waterproof boots, poles, and mountain rescue travel insurance"
  ],
  "faqs": [
    {
      "q": "How hard is the Okrotskali Lakes trek really?",
      "a": "It is genuinely hard and intended only for fit, experienced mountain hikers. You carry a full multi-day backpack (12-15 kg), cross cold glacial streams, walk through tall wet subalpine grass with faint trails, and climb very steep rocky and grassy slopes up to 2,400 m and 2,900 m. Beginners should choose our Mestia-Ushguli or Mtirala treks instead."
    },
    {
      "q": "Is Small Okrotskali Lake really on the border with Abkhazia?",
      "a": "Yes. Small Okrotskali Lake sits high on the Kodori (Khojali) Range directly along the administrative boundary with Abkhazia. We always hike strictly on the Georgian-controlled side of the ridge with an experienced local guide and check current local conditions before every departure."
    },
    {
      "q": "When is the route snow-free and safe to hike?",
      "a": "Only in high summer and early autumn, typically from mid-July through mid-September. Earlier in summer, deep snowfields cover the upper pass to Small Okrotskali and the Ormeleti River runs dangerously high."
    }
  ],
  "featuredImage": "/images/logo-mark.png",
  "images": [],
  "url": "/tour/okrotskali-lakes-3-day-trek"
},
{
  "id": "9408",
  "slug": "mtirala-national-park-2-day-trek",
  "title": "Mtirala National Park 2-Day Rainforest Trek (Tsivtskaro Trail)",
  "badge": {
    "en": "UNESCO Colchic Rainforest",
    "ka": "UNESCO-ს კოლხური ტყე"
  },
  "seo": {
    "en": {
      "title": "Mtirala National Park 2-Day Trek (Tsivtskaro Trail) | MM Travel Georgia",
      "description": "Two-day guided 16 km loop hike on the Tsivtskaro Trail in Mtirala National Park near Batumi. Walk through UNESCO Colchic rainforest, cross the river by cable car, and stay in the mountain cottage or a tent next to it."
    },
    "ka": {
      "title": "მტირალას ეროვნული პარკის 2-დღიანი ტრეკინგი (ცივწყაროს ბილიკი) | MM Travel Georgia",
      "description": "2-დღიანი 16 კმ წრიული ლაშქრობა მტირალას ეროვნულ პარკში, ცივწყაროს ბილიკზე. კოლხური სუბტროპიკული ტყე, წაბლნარის ჩანჩქერი და ღამისთევა მთის კოტეჯში ან კოტეჯთან კარავში."
    }
  },
  "excerpt": "Two days on the 16 km Tsivtskaro loop in Mtirala National Park, just 45 minutes from Batumi. Hike through mossy UNESCO Colchic rainforest from 260 m to 1,250 m and spend the night in the wooden mountain cottage or in a tent right beside it.",
  "overview": "Less than an hour inland from Batumi, the Black Sea coast gives way to one of the wettest mountain forests in Europe. Locals call it Mtirala, meaning \"the weeping mountain\", because warm sea air catches on the Adjara ridges and wraps the valleys in mist and rain for much of the year. That microclimate has kept ancient Colchic forest alive here since before the last Ice Age, earning the park UNESCO World Heritage status.\n\nThis two-day loop follows the 16 km Tsivtskaro Trail from Chakvistavi Visitor Center (260 m) up to the wooden tourist cottage at 1,250 m. Day one begins with a ride across the Chakvistskali River in a hand-pulled cable basket, passes the 15-meter Tsablnari waterfall and forest pool, then climbs steadily under sweet chestnut, boxwood, wild rhododendron, and tall oriental beech. At the top you choose how you want to spend the night: inside the wooden mountain cottage or in a tent pitched on the clearing right beside it, next to a cold spring and campfire pit.\n\nHighlights\n- Complete the 16 km Tsivtskaro loop through UNESCO-listed Colchic rainforest\n- Cross the Chakvistskali River by manual cable car and stop at Tsablnari waterfall and the forest swimming lake\n- Climb from 260 m subtropical valley forest up to 1,250 m old-growth beech groves\n- Choose your overnight setup in the calculator: wooden mountain cottage or a tent right next to the cottage\n- Easy 45-minute transfer from Batumi, with optional departures from Kutaisi or Tbilisi",
  "duration": "2 Days / 1 Night",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "12",
  "destinations": [
    "Adjara",
    "Batumi"
  ],
  "activities": [
    "Trekking",
    "Mountain Hiking",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Trekking",
    "Multi Day Tours",
    "Active & Trekking Holidays",
    "Private Journeys"
  ],
  "difficulty": "Moderate",
  "tags": [
    "Mtirala National Park",
    "Tsivtskaro Trail",
    "Colchic Rainforest",
    "UNESCO Georgia",
    "Batumi Trekking",
    "Adjara",
    "Chakvistavi",
    "Tsablnari Waterfall"
  ],
  "itinerary": "Day 1: Batumi - Chakvistavi (260 m) - Tsablnari Waterfall - Tsivtskaro Cottage (1,250 m) (~9 km, +990 m, 5-6 hrs): Morning pick-up in Batumi and a 45-minute drive up the Chakvistskali valley to Chakvistavi Visitor Center. After registering at the park office, we pull ourselves across the river in the manual cable basket and follow the mossy path past Tsablnari waterfall (15 m) and the emerald forest pool. From there the trail climbs steadily into dense chestnut, liana, and Pontic rhododendron woods before opening into tall beech forest around 1,000 m. Late afternoon arrival at Tsivtskaro tourist cottage (1,250 m), where we settle into the wooden shelter or pitch tents on the grass beside it, fill bottles from the cold mountain spring, and gather around the campfire for dinner.\n\nDay 2: Tsivtskaro Ridge (1,250 m) - Forest Loop Descent - Chakvistavi - Batumi (~7 km, -990 m, 3.5-4.5 hrs): Wake up to mist moving through the beech trees and enjoy a slow breakfast by the cottage. After a short walk to the upper forest ridge for views over the Adjara hills, we take the eastern return branch of the Tsivtskaro loop back down through quiet ravines and mountain streams to Chakvistavi. Depending on the season, there is time for a cool swim in the forest lake or homemade Adjarian khachapuri at a village family house before driving back to Batumi.",
  "costIncludes": [
    "Round-trip private transport from Batumi to Chakvistavi Visitor Center",
    "GMGA-certified trekking guide for 2 days",
    "1 night overnight stay in Tsivtskaro wooden mountain cottage or designated tent clearing next to the cottage",
    "National park registration and manual river cable crossing"
  ],
  "costExcludes": [
    "Meals on the trail (optional 4-meal trail food package available in the calculator)",
    "Tent, sleeping pad, and sleeping bag (available for rent in the calculator)",
    "Personal hiking boots, rain gear, and travel insurance"
  ],
  "faqs": [
    {
      "q": "Can I choose between sleeping in the cottage or in a tent?",
      "a": "Yes. Both options are built directly into the price calculator on this page. Tsivtskaro has a simple wooden tourist cottage (capacity up to 8 inside) with a flat grassy clearing right next to it for tents, spring water, and a campfire pit."
    },
    {
      "q": "How hard is the 16 km Tsivtskaro Trail?",
      "a": "It is a solid moderate hike. Day 1 climbs roughly 990 vertical meters over 9 km on earthen forest trails, tree roots, and wooden steps that can be muddy after rain. Anyone who walks regularly and brings grippy waterproof boots will handle it well."
    },
    {
      "q": "Why should I pack a good rain jacket even on a sunny morning in Batumi?",
      "a": "Mtirala receives around 4,500 mm of rainfall per year, and passing showers or mist can roll in quickly on the mountain even when the Batumi seafront is bright and warm."
    }
  ],
  "featuredImage": "/images/logo-mark.png",
  "images": [],
  "url": "/tour/mtirala-national-park-2-day-trek"
},
{
  "id": "9407",
  "slug": "akhalchala-tsekuri",
  "title": "Akhalchala & Mount Tsekuri: 4x4 Overland and Alpine Hike",
  "badge": {
    "en": "4x4 Overland + 3,173 m Hike",
    "ka": "4x4 ოვერლენდი + 3,173 მ ლაშქრობა"
  },
  "seo": {
    "en": {
      "title": "Akhalchala & Mount Tsekuri: 4-Day 4x4 Overland & Alpine Hike in Lechkhumi | MM Travel Georgia",
      "description": "Four days in remote Lechkhumi from Kutaisi: rugged 4x4 off-road drive from Lukhvano to Akhalchala (1,890 m), natural mineral springs, and a 14 km alpine hike to Mount Tsekuri (3,173 m)."
    },
    "ka": {
      "title": "ახალჭალა და ცეკური: 4-დღიანი 4x4 ოვერლენდი და ალპური ლაშქრობა ლეჩხუმში | MM Travel Georgia",
      "description": "4-დღიანი ტური ქუთაისიდან ლეჩხუმში: 4x4 ოვერლენდი ლუხვანოდან ახალჭალამდე (1,890 მ), მჟავე წყლები და 14 კმ-იანი ლაშქრობა ცეკურის მთაზე (3,173 მ)."
    }
  },
  "excerpt": "Four days in remote Lechkhumi combining a rugged 4x4 off-road drive from Lukhvano to Akhalchala with a 14 km alpine hike to Mount Tsekuri (3,173 m).",
  "overview": "Tucked high in the mountains of Lechkhumi at 1,890 meters, Akhalchala feels like a corner of Georgia that time quietly skipped. There is no asphalt, no tourist crowds, and no city noise here - only wooden summer cabins, wide alpine pastures, cold streams, and naturally carbonated iron mineral springs (Mzhave Tskali) bubbling straight out of the earth.\n\nGetting there is half the adventure. From the Tsageri mountain village of Lukhvano, the road turns into a steep, rocky 4x4 track that climbs through dense forest into open highland meadows. After a relaxed acclimatization day exploring the valley and springs, we set out on foot for a full-day 14 km alpine hike to Mount Tsekuri (3,173 m) - standing above rolling clouds with wide views over Lechkhumi, the Egrisi Range, and the snow-covered ridges of Svaneti.\n\nHighlights\n- True off-the-map 4x4 overland climb from Lukhvano village up to Akhalchala (1,890 m)\n- Unhurried acclimatization day among alpine meadows and natural carbonated mineral springs (Mzhave Tskali)\n- Full-day 14 km alpine summit hike to Mount Tsekuri (3,173 m) overlooking the Egrisi Range and Svaneti peaks\n- Three quiet nights in a local family guesthouse in Akhalchala with hearty homemade full-board meals\n- Small private departures from Kutaisi led by a GMGA-certified mountain guide and experienced off-road driver",
  "duration": "4 Days / 3 Nights",
  "price": null,
  "currency": "USD",
  "minPax": "2",
  "maxPax": "12",
  "destinations": [
    "Lechkhumi"
  ],
  "activities": [
    "4WD Off-Road Adventures",
    "Trekking",
    "Mountain Hiking",
    "Nature & Adventure"
  ],
  "tripTypes": [
    "Overland and Off-road tours",
    "Trekking",
    "Multi Day Tours",
    "Private Journeys"
  ],
  "difficulty": "Moderate to Challenging",
  "tags": [
    "Akhalchala",
    "Mount Tsekuri",
    "Lechkhumi",
    "Lukhvano",
    "4x4 Overland Georgia",
    "Alpine Hike",
    "Mineral Springs",
    "Kutaisi Departure"
  ],
  "itinerary": "Kutaisi to Akhalchala (4x4 Overland): Depart Kutaisi in high-clearance 4x4 vehicles heading north into the green gorges of Lechkhumi. Beyond the village of Lukhvano, the paved road ends and a rugged, technical mountain track climbs steadily through forest and open slopes up to Akhalchala (1,890 m). Settle into our local family guesthouse, enjoy a warm homemade dinner, and unwind in the cool mountain air.\n\nAkhalchala Resort & Mineral Springs: A slow, restorative acclimatization day in the alpine valley. Wander the surrounding pastures, taste the naturally carbonated iron mineral springs (Mzhave Tskali), take in the mountain quiet, and prepare your daypack for tomorrow's summit climb. Homemade meals and overnight at the guesthouse.\n\nMount Tsekuri Alpine Hike (14 km, 3,173 m): Early morning start on foot straight from Akhalchala. The 14 km round-trip trail climbs steadily out of the valley onto open, wildflower-dotted alpine ridges toward Mount Tsekuri (3,173 m). From the high ridge and summit, wide panoramas stretch across Lechkhumi, the Egrisi Range, and the glaciated peaks of Svaneti. Return to Akhalchala in the late afternoon for a well-earned dinner and rest.\n\nReturn to Kutaisi: Unhurried breakfast at the guesthouse, pack up, and descend the 4x4 mountain track back through Lukhvano to Kutaisi.",
  "costIncludes": [
    "Round-trip 4x4 off-road transport from Kutaisi",
    "3 nights accommodation in a local guesthouse in Akhalchala",
    "Full board meals during the tour (breakfast, lunch/trail snacks, dinner)",
    "GMGA-certified mountain guide and experienced off-road driver"
  ],
  "costExcludes": [
    "Personal hiking gear and clothing",
    "Travel insurance",
    "Alcoholic beverages"
  ],
  "faqs": [
    {
      "q": "How difficult is the hike to Mount Tsekuri?",
      "a": "The summit day covers roughly 14 km round-trip up to 3,173 m. No technical climbing gear is required, but you should be comfortable with a full day of steady uphill and downhill mountain hiking."
    },
    {
      "q": "What is accommodation like in Akhalchala?",
      "a": "Akhalchala is a remote highland summer resort with simple, warm family-run wooden guesthouses and homemade Georgian meals - authentic mountain hospitality rather than city hotels."
    },
    {
      "q": "When is the best time for this tour?",
      "a": "July through September, once snow clears from the high 4x4 track above Lukhvano and the Mount Tsekuri alpine ridge."
    }
  ],
  "featuredImage": "/images/tours/akhalchala-tsekuri/hero.jpg",
  "images": [],
  "url": "/tours/akhalchala-tsekuri"
},
{
  "id": "9406",
  "slug": "authentic-racha-village-life-in-ghebi",
  "title": "Authentic Racha: Village Life in Ghebi - 7-Day Upper Racha Tour",
  "badge": {
    "en": "Slow Travel / Exclusive",
    "ka": "Slow Travel / ექსკლუზიური"
  },
  "seo": {
    "en": {
      "title": "Authentic Racha: Village Life in Ghebi - 7-Day Trekking & 4x4 Overland Tour | MM Travel Georgia",
      "description": "Join a 7-day Authentic Racha slow travel and agritourism tour in Ghebi, Upper Racha. Combine trekking in Georgia, a 4x4 off-road tour, horseback riding, and Full Board hospitality from $870."
    },
    "ka": {
      "title": "Authentic Racha: სოფელი ღები - 7-დღიანი ტური ზემო რაჭაში | MM Travel Georgia",
      "description": "7-დღიანი ექსკლუზიური ტური ზემო რაჭაში, სოფელ ღებში - ავთენტური სოფლის ცხოვრება, მთის ტრეკინგი, 4x4 ოვერლენდი, ცხენებით გასეირნება და სრული კვება (Full Board) 870 USD-დან."
    }
  },
  "excerpt": "7-day exclusive slow travel and agritourism journey in Ghebi, Upper Racha - combining authentic village life, light mountain trekking in Georgia, 4x4 overland Georgia routes, horseback riding, and local gastronomy.",
  "overview": "Authentic Racha is a 7-day exclusive tour in Ghebi, Upper Racha (1,350 m above sea level) - one of the most unique and least-touristed high-mountain regions of Georgia. Designed as a private or semi-private Full Board journey for groups of 6 to 30 travelers, this program blends slow travel, agritourism, light mountain trekking in Georgia, and 4x4 off-road tour adventures.\n\nSet in the Rioni River valley across a homeland with 50 centuries of history, Ghebi brings together Bronze Age mines, 10th-11th century stone churches, alpine meadows, and natural healing mineral springs. This rich setting makes Upper Racha an extraordinary base for cultural immersion, scenic trekking in Georgia, and overland Georgia exploration.\n\nGuests here are never passive observers - you join local families in everyday village life, discover Upper Racha's untamed landscapes, and experience true simple luxury far from crowded routes.\n\nHighlights\n- Authentic village life in Ghebi: cook traditional Rachian dishes, bake bread in a tone oven, forage wild mushrooms and mountain herbs, blend alpine herbal teas, and join daily agritourism life with local hosts.\n- Trekking in Georgia and mountain nature: guided walks along Upper Racha forest trails and alpine meadows, exploring the Rioni River valley with scenic outdoor picnics.\n- 4x4 overland Georgia and hidden villages: thrilling 4x4 off-road tour routes visiting historic Upper Racha hamlets including Gona, Tevresho, Chiora, and Notsara.\n- Horseback riding: scenic equestrian rides across alpine meadows and quiet pine forest trails.\n- Cultural heritage: ancient churches and medieval stone towers of Ghebi alongside natural mineral water springs.",
  "duration": "7 days, 6 nights",
  "price": 870,
  "currency": "USD",
  "pricingTiers": [
    { "minParticipants": 6, "maxParticipants": 6, "perPersonUsd": 1090 },
    { "minParticipants": 12, "maxParticipants": 12, "perPersonUsd": 940 },
    { "minParticipants": 18, "maxParticipants": 18, "perPersonUsd": 900 },
    { "minParticipants": 24, "maxParticipants": 24, "perPersonUsd": 880 },
    { "minParticipants": 30, "maxParticipants": 30, "perPersonUsd": 870 }
  ],
  "minPax": "6",
  "maxPax": "30",
  "destinations": [
    "Racha"
  ],
  "activities": [
    "Cultural & Wine Tours",
    "Trekking",
    "4WD Off-Road Adventures",
    "Horseback Riding"
  ],
  "tripTypes": [
    "Cultural & Wine Tours",
    "Trekking",
    "Overland and Off-road tours",
    "Private Journeys"
  ],
  "difficulty": "Easy",
  "tags": [
    "Slow Travel / Exclusive",
    "Authentic Racha",
    "Ghebi",
    "Upper Racha",
    "Agritourism",
    "Trekking in Georgia",
    "Overland Georgia",
    "4x4 Off-Road Tour"
  ],
  "itinerary": "",
  "costIncludes": [
    "Accommodation in handpicked local family homestays (6 nights)",
    "Full Board meals: breakfast, lunch, and dinner prepared with local seasonal ingredients",
    "Regional transfers and all local transportation",
    "Dedicated 4x4 off-road / overland transport",
    "Horseback riding and all cultural and culinary workshops"
  ],
  "costExcludes": [],
  "faqs": [],
  "featuredImage": "/images/tours/authentic-racha-ghebi/ghebi-01.webp",
  "images": [],
  "url": "https://mmtravelgeorgia.com/tours/authentic-racha-village-life-in-ghebi"
},
{
  "id": "9405",
  "slug": "kakhisi-lake-trek",
  "title": "Kakhisi Lake",
  "excerpt": "Historical Tori village, Dabadzveli, and optional visits to Chito and Tsero lakes.",
  "overview": "Kakhisi Lake\nHistorical village - Tori\nDabadzveli\nChito and Tsero lakes\n\nThe route begins on the outskirts of Borjomi and enters the forest. After crossing a small pass, the trail descends to the historical village of Tori.\nFrom Tori, the trail heads west, passing the summer village of Dabadzveli and reaching Kakhisi Lake, at 1752 m above sea level, nestled in a dark spruce forest.\nOptional visits to nearby Tsero and Chito lakes are also possible.\nFrom Dabadzveli, the trail descends along a winding dirt road to Chobiskhevi village, where the route ends.\n\nWalking distance - 30 km\nStarting altitude - 900 m\nHighest point - 1930 m\n\nEquipment - full hiking equipment!\n\nKeep your bag light, select everything by weight, and do not bring unnecessary items. This is a hiking, walking tour.\n\nTour price:\nFrom $105.\n\nIncluded:\nMinibus transportation;\nTrekking leader\n\nMeals are not included (individual). Everyone brings sufficient food, but we eat together.",
  "duration": "",
  "price": 105,
  "currency": "USD",
  "priceLabel": {
    "en": "From $105 / person",
    "ka": "$105-დან / ადამიანი"
  },
  "minPax": "",
  "maxPax": "",
  "destinations": [
    "Samtskhe-Javakheti"
  ],
  "activities": [
    "Trekking"
  ],
  "tripTypes": [
    "Trekking"
  ],
  "difficulty": "",
  "tags": [
    "Borjomi",
    "Tori",
    "Dabadzveli",
    "Kakhisi Lake",
    "Chito Lake",
    "Tsero Lake",
    "Chobiskhevi"
  ],
  "itinerary": "",
  "costIncludes": [
    "Minibus transportation",
    "Trekking leader"
  ],
  "costExcludes": [
    "Meals (individual). Everyone brings sufficient food, but we eat together."
  ],
  "faqs": [],
  "featuredImage": "/images/logo-mark.png",
  "images": [],
  "url": "https://mmtravelgeorgia.com/tours/kakhisi-lake-trek"
},
{
  "id": "9404",
  "slug": "overland-guria-to-upper-adjara",
  "title": "Overland from Guria to Upper Adjara",
  "excerpt": "Bakhmaro, Khulo, Tago, alpine lakes and Chirukhi - an off-road journey from Guria to Upper Adjara.",
  "overview": "This journey is for those who enjoy spending time outdoors, discovering new places and taking beautiful photos. Join us for an Adjarian adventure starting in Guria.\nBakhmaro - a resort above the clouds, with impressive sea and mountain views.\nKhulo - the heart of mountainous Adjara, with traditions and beautiful landscapes.\nTago - a village tucked into green mountains and a memorable cable-car adventure.\nKaragoli Lakes - lakes hidden in alpine nature, with mountain views.\nMareti - green valleys and authentic mountain villages of Adjara.\nChirukhi - alpine meadows, mountain air and wide-open spaces.\nShuamta Lakes - lakes between the mountains and unspoilt nature.\nAbastumani - coniferous forests, healing waters and star-filled skies.\nBehind this list is a real off-road adventure: old villages, local traditions, Adjarian dishes, Tago blending tradition with modern life, and beautiful views. There will be plenty of photo stops along the way. Ordinary cars cannot travel these roads, so we use high-clearance vehicles.\n\nOvernight in Chirukhi: tents or a tourist shelter (+USD 11). Choosing the shelter adds USD 11 to the tour price.\nMeals are not included. Each participant brings their own food, which we can cook and eat together if desired.\nThe price applies to departure from Kutaisi.\n\nWhat to bring\nComfortable clothing\nComfortable closed shoes\nSun hat\nSunglasses\nRaincoat\nChange of clothes\nWarm layer for the evening\nSmall backpack\nPersonal hygiene items\nEnough drinking water\nFood\nSleeping bag - recommended\nDifficulty - Easy\nThere is no walking distance, but comfortable shoes and suitable clothing are needed. Listen to nature and follow the organiser’s instructions.",
  "duration": "2 days, 1 night",
  "price": 75,
  "currency": "USD",
  "priceLabel": {
    "en": "From $75",
    "ka": "$75-დან"
  },
  "minPax": "",
  "maxPax": "",
  "destinations": [
    "Guria",
    "Adjara",
    "Samtskhe-Javakheti"
  ],
  "activities": [
    "4WD Off-Road Adventures",
    "Photography & Landscape Tours",
    "Camping"
  ],
  "tripTypes": [
    "Overland and Off-road tours"
  ],
  "difficulty": "Easy",
  "tags": [
    "Guria",
    "Upper Adjara",
    "Bakhmaro",
    "Khulo",
    "Tago",
    "Karagoli Lakes",
    "Mareti",
    "Chirukhi",
    "Shuamta Lakes",
    "Abastumani"
  ],
  "itinerary": "",
  "costIncludes": [
    "Transportation - Kutaisi - Upper Adjara - Kutaisi",
    "Travel by high-clearance vehicle",
    "Tent",
    "Sleeping mat",
    "Tour leaders",
    "Good mood and lots of beautiful photos"
  ],
  "costExcludes": [
    "Personal meals",
    "Personal expenses",
    "Tourist shelter supplement - +$11"
  ],
  "faqs": [
    {
      "q": "Where do we stay overnight?",
      "a": "In Chirukhi, in tents or a tourist shelter (+$11). Choosing the shelter adds $11 to the tour price."
    },
    {
      "q": "Are meals included?",
      "a": "Meals are not included. Each participant brings their own food, which we can cook and eat together if desired."
    },
    {
      "q": "Is there any walking distance?",
      "a": "There is no walking distance, but comfortable shoes and suitable clothing are needed."
    },
    {
      "q": "Where does the priced departure start?",
      "a": "The $75 price applies to departure from Kutaisi."
    }
  ],
  "featuredImage": "/images/logo-mark.png",
  "images": [],
  "url": "/tours/overland-guria-to-upper-adjara"
},
{
  "id": "9403",
  "slug": "vashlovani-2-day-4x4-semi-desert-tour",
  "title": "Vashlovani 2-Day 4x4 Semi-Desert Tour",
  "excerpt": "Two days in a completely different Georgia: canyons, steppes, cliffs and semi-desert landscapes of Vashlovani",
  "overview": "Spend two days in a completely different Georgia. The semi-desert landscapes of Vashlovani in Kakheti - canyons, wide steppes, striking cliffs and nature unlike anywhere else in the country - await you. This journey is made for those who love time outdoors, discovering new places and taking lots of beautiful photos.\nThe roads of Vashlovani cannot be driven by an ordinary car, so the tour uses high-clearance off-road vehicles (Mitsubishi Delica).\nRoute: Kutaisi - Tbilisi - Dedoplistskaro - Pantishara - Datvis Khevi - Samukhi Valley - Usakhelo Viewpoint - Mijniskure - Tbilisi - Kutaisi\nWhat to bring\nComfortable clothing\nComfortable closed shoes\nSun hat\nSunglasses\nRaincoat\nChange of clothes\nWarm layer for the evening\nSmall backpack\nPersonal hygiene items\nEnough drinking water\nFood\nSleeping bag (recommended)\nDifficulty: Easy",
  "duration": "2 days, 1 night",
  "price": 130,
  "currency": "USD",
  "priceLabel": {
    "en": "From $130",
    "ka": "$130-დან"
  },
  "minPax": "",
  "maxPax": "",
  "destinations": [
    "Kakheti"
  ],
  "activities": [
    "4WD Off-Road Adventures",
    "Nature & Wildlife Exploration",
    "Photography & Landscape Tours",
    "Camping"
  ],
  "tripTypes": [
    "Nature & Adventure"
  ],
  "difficulty": "Easy",
  "tags": [
    "Vashlovani",
    "4x4 Georgia",
    "Kakheti",
    "Semi-desert",
    "Camping"
  ],
  "itinerary": "Kutaisi - Tbilisi - Dedoplistskaro - Pantishara - Datvis Khevi: We depart from Kutaisi, pass through Tbilisi and drive to Dedoplistskaro, where we switch to high-clearance vehicles. We explore the Pantishara gorge and Datvis Khevi, with plenty of photo stops along the way.\nOvernight: tents (cottage optional, +$18, pre-booking required)\n\nSamukhi Valley - Usakhelo Viewpoint - Mijniskure - Tbilisi - Kutaisi: We continue to the Samukhi Valley, enjoy the panorama from the Usakhelo viewpoint and visit Mijniskure on the Alazani river, then return via Tbilisi to Kutaisi.",
  "costIncludes": [
    "Transportation Kutaisi - Vashlovani - Kutaisi",
    "Entry fee to Vashlovani Protected Areas",
    "Travel by high-clearance off-road vehicle",
    "Tent",
    "Sleeping mat",
    "Tour leaders",
    "Good mood and lots of beautiful photos"
  ],
  "costExcludes": [
    "Personal meals",
    "Personal expenses",
    "Cottage supplement - +$18, if chosen"
  ],
  "faqs": [
    {
      "q": "Can I stay in a cottage instead of a tent?",
      "a": "Yes, for an extra $18. Please tell us when registering or in advance, so we can book the cottage in time."
    },
    {
      "q": "Do I need a sleeping bag?",
      "a": "A sleeping bag is recommended. If you do not have one, let us know in advance and we will help."
    },
    {
      "q": "Is food included?",
      "a": "No. Every participant brings their own food, and if you like, we cook and eat together."
    },
    {
      "q": "How much walking is there?",
      "a": "There is no hiking distance, but comfortable shoes and suitable clothing are needed due to Vashlovani's conditions."
    }
  ],
  "featuredImage": "/images/general/category-overland.webp",
  "images": [],
  "url": "/tours/vashlovani-2-day-4x4-semi-desert-tour"
},
  {
    "id": "6669",
    "slug": "snowshoeing-hike-in-kazbegi",
    "title": "Snowshoeing Hike in Kazbegi",
    "excerpt": "2-Day Winter Adventure in the Caucasus Mountains",
    "overview": "Discover the silent beauty of winter in the Greater Caucasus on a private, fully guided snowshoeing adventure in Kazbegi National Park. This 2-day journey is perfect for travelers looking for a winter experience beyond skiing - combining pristine snow-covered valleys, iconic mountain landmarks, and safe exploration led by GMGA-certified mountain guides.\nSafety First \nWinter conditions in the Caucasus can change rapidly. Our GMGA-certified guides continuously assess weather, snow stability, and terrain to ensure a safe and enjoyable experience at all times.\nWho Is This Tour For? \nTravelers seeking a winter adventure without skiing\nBeginners curious about snowshoeing\nCouples & private groups\nNature lovers & photographers\nActive travelers wanting safe, guided winter hikes\nWhat to Bring \nWarm winter layers\nWaterproof jacket & pants\nWinter hiking boots\nGloves, hat, sunglasses\nSmall backpack\nWhy Choose This Snowshoeing Tour? \nGuided by GMGA-certified professional mountain guides \nNo previous snowshoeing experience required\nExplore Truso Valley, Gudauri highlands & Gergeti area\nPrivate tour with flexible pace\nSnowshoes included\nAccommodation & most meals included\nIdeal alternative to skiing in winter\nDifficulty & Terrain \nModerate difficulty\nSnow-covered forest paths, open slopes, alpine terrain\nSuitable for active travelers and beginners with reasonable fitness",
    "duration": "2 days, 1 night",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "Tbilisi - Ananuri - Gudauri - Kazbegi: Your adventure begins with a morning pickup from your hotel in Tbilisi. Together with your GMGA-certified mountain guide and private driver, we head north along the Georgian Military Highway.\nOur first stop is the picturesque Ananuri Fortress Complex, overlooking the turquoise Jinvali Reservoir. This medieval ensemble of churches, towers, and defensive walls offers a magical introduction to Georgia’s mountain history.\nContinuing toward the high Caucasus, we reach Gudauri, Georgia’s most famous winter resort. After a scenic stop at the Friendship Panorama viewpoint, we begin our first snowshoeing hike.\nDepending on weather and snow conditions, we choose the best route of the day:\nChirdili Ridge - panoramic views over Gudauri and surrounding peaks\nAlternative: Lomisa Mountain - a more challenging option (approx. 10 km, 600 m elevation gain)\nYour guide sets a safe and comfortable pace, managing terrain, weather, and group energy levels.\nAfter the hike, we drive to Kazbegi (Stepantsminda) and settle into a cozy guesthouse for dinner and overnight. Accommodation: Guesthouse in Kazbegi\nMeals: Dinner included\n\nKazbegi - Gergeti Trinity Church - Tbilisi: After breakfast, we begin one of Georgia’s most iconic winter hikes - a snowshoe ascent to Gergeti Trinity Church (2,170 m).\nStarting from Kazbegi, we follow a forested trail that gradually climbs above the valley. After approximately 5 km of snowshoeing, the legendary church appears against the dramatic backdrop of Mount Kazbek.Your guide will choose a different descent route, allowing you to experience new perspectives of the valley. After returning to Kazbegi, we begin our scenic drive back to Tbilisi, arriving in the evening.\nMeals: Breakfast + packed lunch",
    "costIncludes": [
      "Private transportation (Tbilisi-Kazbegi-Tbilisi)",
      "2 days of guiding by GMGA-certified mountain guide",
      "Snowshoes",
      "1 overnight stay in Kazbegi guesthouse",
      "Hotel pick-up & drop-off",
      "Breakfast & dinner (Day 1)",
      "Packed lunch (Day 2)"
    ],
    "costExcludes": [
      "Travel insurance",
      "Winter hiking clothing",
      "Lunch on Day 1",
      "Dinner on Day 2"
    ],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-1024x576.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/snowshoeing-hike-in-kazbegi/"
  },
  {
    "id": "6666",
    "slug": "one-day-ski-tour-in-gudauri",
    "title": "One Day Ski Tour in Gudauri",
    "excerpt": "Private one-day guided ski and freeride session in Gudauri, tailored to your skill level.",
    "overview": "Private Ski Experience in the Caucasus Mountains \nExperience a perfect winter escape to Gudauri - Georgia’s premier ski resort - on a fully guided, private day tour led by IFMGA-certified mountain and ski guides. Designed for all levels, from first-timers to confident skiers, this trip combines alpine adventure, breathtaking scenery, and cultural highlights in one seamless day.\nWhy Choose This Gudauri Ski Day? \nGuided by IFMGA-certified ski & mountain guides \nSuitable for beginners, intermediates & advanced skiers \nPrivate tour with dedicated guide & driver\nFlexible pace, personalized assistance on slopes\nStunning Caucasus Mountain landscapes\nOptional ski lessons & full equipment rental arranged by us\nSki Levels & Terrain \nGudauri features:\nBeginner-friendly wide slopes\nIntermediate cruising runs\nAdvanced and freeride terrain for experienced skiers\nYour guide will help choose the best areas based on your skill level and snow conditions.",
    "duration": "1 day",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "Tbilisi - Ananuri - Gudauri - Tbilisi: Your adventure begins with a morning pickup from your hotel in Tbilisi. We head north along the Georgian Military Highway, one of the most scenic mountain roads in the Caucasus.\nOur first stop is the Ananuri Fortress Complex (14th-18th centuries), dramatically set above the turquoise waters of the Zhinvali Reservoir. Explore medieval towers, churches, and defensive walls while your guide shares stories of Georgia’s feudal past.\nContinuing into the high mountains, we arrive at Gudauri Ski Resort (2,200 m). A photo stop at the famous Friendship Monument Panorama offers sweeping views of deep gorges and snow-covered peaks.\nAt Gudauri, your IFMGA-certified guide assists you with ski passes, equipment rental, and slope orientation. You can:\nSki or snowboard independently\nBook a private ski or snowboard instructor \nEnjoy easy beginner slopes or challenge yourself on advanced runs\nGudauri offers multiple piste levels, modern lifts, and wide open terrain - ideal for a relaxed but thrilling ski day.\nIn the late afternoon, we return to Tbilisi, arriving in the evening",
    "costIncludes": [],
    "costExcludes": [],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-1024x576.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/one-day-ski-tour-in-gudauri/"
  },
  {
    "id": "6663",
    "slug": "9-day-ski-tour-in-svaneti",
    "title": "9-Day Ski Tour in Svaneti",
    "excerpt": "",
    "overview": "Day 1: Transfer to Mestia (not included in the tour price). Check-in at hotel. Walk around Mestia. Visit the History and Ethnography Museum. Welcome dinner.\nDay 2: Mount Detsil\nTransfer from hotel to Tvebishi village (Becho community). Ski from Mount Detsil to Etseri village, skiing on the north and south sides. Transfer back from Etseri to hotel in Mestia. Elevation: 1600 - 2500 m.\nDay 3: Guli Pass\nTransfer from hotel to Bagvdanari village (Becho community). Skiing on the west or north side. Transfer back to hotel in Mestia. Elevation: 1550 - 3300 m.\nDay 4: Laila Pass\nTransfer from hotel to Tskhumari village. Ski on the north side. Return to hotel in Mestia. Elevation: 1300 - 2500/3300 m.\nDay 5: Mount Cherinda\nTransfer from hotel to Etseri village. Ski on the south face (not reaching the summit). Return to hotel. Elevation: 1600 - 3000 m.\nDay 6: Tetnuldi Ski Resort - Hadishi village\nTransfer from hotel to Tetnuldi Ski Resort. Ski a few hours on the resort, then ski down to Hadishi village. Transfer from Hadishi to Ushguli. Overnight in a guesthouse in Ushguli.\nDay 7: Mount Guro\nSki on the west or south side. Elevation: 2200 - 3000 m. Overnight in Ushguli.\nDay 8: Latpari Pass\nSki on the north side. Transfer from Ushguli back to hotel in Mestia. Elevation: 2100 - 3000 m.\nDay 9: Final day in Svaneti\nTransfer to Kutaisi, Zugdidi, Batumi, or Tbilisi (not included in the price).\nPricing \nPlease contact us for detailed pricing and group or private booking inquiries.",
    "duration": "9 days, 8 nights",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "",
    "costIncludes": [],
    "costExcludes": [],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg.webp",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/9-day-ski-tour-in-svaneti/"
  },
  {
    "id": "6660",
    "slug": "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure",
    "title": "7-Day Ski Tour in Svaneti: Ultimate Freeride & Backcountry Adventure",
    "excerpt": "",
    "overview": "Experience the raw power and stunning beauty of Svaneti’s Caucasus mountains on this unforgettable 7-day ski touring adventure. From high alpine glaciers to the highest inhabited villages in Europe, this tour offers diverse terrain, epic powder runs, and authentic mountain culture - all guided by local experts.\nWhat to Bring \nSki touring gear (or rent locally)\nWarm layered clothing and waterproof shell\nAvalanche safety equipment (beacon, shovel, probe)\nSunscreen and sunglasses\nPersonal essentials and snacks",
    "duration": "8 days, 7 nights",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "- Resort Freeride on Tetnuldi: Start with a warm-up day at Tetnuldi ski resort. The lift takes you up to 3100m, where powder runs await. For the ambitious, a short skin up to 3800m unlocks even more lines. End your day skiing down to the charming village of Zhabeshi at 1600m.\nOvernight in Mestia.\n\nLaila Pass Exploration: Depart early from Mestia to Tskhumari village (1400m), base for the majestic Mount Laila. Skin uphill up to 3400m depending on the group’s stamina, choosing the best snow lines along the way.\nOvernight in Mestia.\n\nKoruldi Mountain Ascent: Begin skinning from Mestia (1500m) and ascend to 2800m. Tonight, spend a rustic night in a wooden mountain hut at 2300m, soaking in alpine tranquility.\nOvernight in mountain hut.\n\nSkiing Chalaadi Glacier: From the hut, skin to the glacier’s summit at 3700m. The 6 km long Chalaadi Glacier offers some of the finest powder skiing in Svaneti. After the run, a shuttle will bring you back to Mestia.\nOvernight in Mestia.\n\nUshguli and Lamaria Mountain: Travel to Ushguli, Europe’s highest inhabited village (2200m). From here, start your ski tour ascending to the summit of Lamaria Mountain at 3100m.\nOvernight in Ushguli.\n\nLatpari Pass Traverse: Cross the impressive Latpari Pass at 3400m, the high route connecting Upper and Lower Svaneti with breathtaking panoramic views of the Caucasus range. Shuttle back to Mestia in the evening.\nOvernight in Mestia.\n\nLight Ski Day in Etseri: Finish your tour with a lighter ski day near Etseri village (1600m). Ascend to approximately 2700m near Mount Cherinda, enjoying relaxed runs and stunning landscapes before your final night in Mestia.\nOvernight in Mestia.",
    "costIncludes": [
      "Local experienced mountain guides",
      "All transfers within Svaneti",
      "Accommodation in Mestia, Ushguli, and mountain hut",
      "Ski touring equipment rental (optional)",
      "Shuttle service as described"
    ],
    "costExcludes": [],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/dato-2.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/dato-2.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/dato-2-1024x767.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure/"
  },
  {
    "id": "6656",
    "slug": "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem",
    "title": "Koruldi Lakes Trek & Adventure - Svaneti’s Majestic Alpine Gem",
    "excerpt": "",
    "overview": "Imagine standing on top of the world, where Ushba and Tetnuldi-towering giants of the Caucasus-pierce the sky, and three crystal-clear glacial lakes shimmer like scattered sapphires beneath your feet. Nestled at over 2700 meters above sea level and easily accessible from Mestia, Koruldi Lakes offer an unforgettable panorama that captures the wild heart of Georgia’s Svaneti region.\nWhether you crave a physically rewarding full-day trek, prefer a comfortable jeep-assisted excursion, or seek the thrill of horseback riding, we offer three tailored ways to experience this iconic \nYour Journey Options \nOption 1: Full-Day Guided Hike - Earn Every Vista \nEmbark on a challenging full-day trek from Mestia with our expert local guide. Traverse alpine meadows bursting with wildflowers, rugged rocky plateaus, and stunning ridges. Each step rewards you with increasingly breathtaking views culminating in the serene Koruldi Lakes. This is a true mountaineering experience designed for those seeking a deep connection with the mountains.\nOption 2: Jeep-Assisted Trek - Majestic Views with Ease\nFor a more accessible adventure, ride a 4×4 jeep along exhilarating mountain roads to the highest reachable point. From there, enjoy a moderate, shorter hike across beautiful alpine landscapes to the lakes. Ideal for visitors wanting unforgettable views with less physical strain.\nOption 3: Horseback Adventure - For Experienced Riders\nExplore the rugged Svaneti terrain on horseback, guided by a local equestrian expert. This route is steep and rocky, suitable only for confident, experienced riders. Feel the rhythm of the mountains and the spirit of Svan horsemen as you journey through forest and pasture to the alpine lakes.landscape.\nSample Itineraries \nFull-Day Hike:\nPickup from Mestia → Steady ascent through pastures & ski area → Mestia Cross viewpoint → Koruldi Lakes rest & photo break → Scenic descent → Return by late afternoon.\nJeep-Assisted Trek:\nPickup from Mestia → Scenic 4×4 drive → Moderate hike from jeep drop-off to lakes → Leisure time at lakes → Return hike → Jeep ride back to Mestia by early afternoon.\nHorseback Adventure:\nPickup from Mestia → Ride through mountain trails and forests → Steep ascent to lakes → Rest and photos → Horseback descent → Return by evening.\nThe Koruldi Experience \nAt the lakes, a silent amphitheater of sky and stone opens before you. The air is crisp, carrying alpine scents; the lakes’ glassy surfaces reflect Ushba, Tetnuldi, and Laila peaks in stunning clarity. Below, Mestia’s rooftops sparkle like a toy village. The profound silence, broken only by wind and wildlife, invites reflection and awe. It’s a place where nature’s grandeur etches lasting memories.\nKoruldi Lakes FAQ \nQ: How hard is the Koruldi Lakes trek or ride?\nA: The full hike is physically demanding. The jeep-assisted option is moderate. Horseback riding is challenging and for experienced riders only.\nQ: When is the best time to visit?\nA: Late June to mid-October offers snow-free trails and stable weather.\nQ: What should I pack?\nA: Sturdy hiking boots, layered waterproof clothing, sunscreen, hat, water, snacks, trekking poles (recommended). Horse riders should wear suitable riding gear.\nQ: Are there safety concerns?\nA: Weather can change rapidly; altitude effects are possible. Guided tours provide safety and support. Horse riders must follow guide instructions carefully.\nKoruldi Lakes at a Glance: Plan Your Perfect Adventure \nAspect Full-Day Hike Jeep-Assisted Trek Horseback Adventure (Expert Only) \nDifficulty Challenging Moderate Challenging \nDuration 7-9 hours 4-5 hours 6-8 hours \nTrail Distance ~18-20 km round trip 4-6 km round trip ~15-18 km riding \nElevation Gain ~1400-1500 m ~300-400 m Significant (similar to hike) \nMax Altitude ~2740 m (9000 ft) ~2740 m ~2740 m \nPrime Season Late June - Mid Oct Late June - Mid Oct Late June - Mid Oct",
    "duration": "1 day",
    "price": 35,
    "currency": "USD",
    "priceLabel": {
      "en": "From $35 / person",
      "ka": "$35-დან / ადამიანი"
    },
    "priceNote": {
      "en": [
        "Minimum 2 people: $85 per person",
        "6 people: $35 per person"
      ],
      "ka": [
        "მინიმუმ 2 ადამიანი: $85 ერთ ადამიანზე",
        "6 ადამიანი: $35 ერთ ადამიანზე"
      ]
    },
    "minPax": "2",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "",
    "costIncludes": [],
    "costExcludes": [],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/shutterstock_540785134.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/shutterstock_540785134.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem/"
  },
  {
    "id": "6648",
    "slug": "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage",
    "title": "5-Day Svaneti Cultural & Hiking Tour: Explore Georgia’s Mountain Heritage",
    "excerpt": "",
    "overview": "Svaneti is unlike anywhere else in Georgia-or the world. Here, medieval stone towers rise dramatically beneath towering 5,000-meter peaks. Time stands still in remote villages where centuries-old traditions thrive. The fiercely independent and welcoming Svan people invite you to explore their unique culture and stunning mountain landscapes.\nLed by local guides born and raised in Svaneti, this immersive 5-day tour combines authentic cultural experiences with light hiking adventures. Visit UNESCO World Heritage sites, hidden villages, glacial landscapes, and medieval tower houses rarely seen by tourists.\nDuration:  5 days / 4 nights\nDifficulty:  Easy to Moderate\nBest Season:  June - September\nGetting to Svaneti \nDaily marshrutkas from Tbilisi, Kutaisi, and Zugdidi\nPrivate transfers and domestic flights available upon request\nPricing (per person) \nGroup Size 2 4 6 8 10 12 \nPrice USD $810 $750 $700 $650 $600 $580 \nSolo travelers and larger groups: Contact us for custom pricing.\nPractical Information \nModerate hikes (3-5 hours daily, 300-500m elevation gain)\nBest time to visit: June to September for optimal weather and access\nComfortable hiking boots, layered clothing, sun protection recommended\nMobile signal good in Mestia; limited in remote areas",
    "duration": "5 days, 4 nights",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "Arrival in Mestia or Becho - historic town walk, Margiani Tower visit, welcome dinner with traditional Svan cuisine.\n\nHike or horseback ride to Shdugra Waterfall in Becho Valley, with stunning views of Mount Ushba.\n\n4×4 excursion to Ushguli village, explore medieval towers, local cafes, and breathtaking mountain vistas.\n\nGlacier hike to Chalaadi Glacier followed by visit to Lakhushdi Village and Tangili Church; dinner with a local family.\n\nVisit Mestia Museum of History and Ethnography; departure assistance and onward travel arrangements.",
    "costIncludes": [
      "English-speaking local Svan guides",
      "All in-region transport by 4×4 vehicle",
      "4 nights accommodation in family guesthouses",
      "Daily breakfast and 4 dinners",
      "Entrance fees and permits (Margiani House, Mestia Museum, Ushguli)"
    ],
    "costExcludes": [
      "Transport to/from Svaneti (can be arranged separately)",
      "Lunches and personal expenses",
      "Optional horseback riding on Day 2 ($40-50)",
      "Travel insurance and tips"
    ],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/ushguli-ushguli-svaneti-ushguli-svaneti-4.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/ushguli-ushguli-svaneti-ushguli-svaneti-4.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/ushguli-ushguli-svaneti-ushguli-svaneti-4-1024x575.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage/"
  },
  {
    "id": "6636",
    "slug": "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek",
    "title": "Chalaadi Glacier Hike - Svaneti’s Beginner-Friendly Glacier Trek",
    "excerpt": "",
    "overview": "Discover the perfect introduction to Svaneti’s stunning mountain landscape with the Chalaadi Glacier hike - a gentle and scenic trek ideal for first-timers and families.\nStarting from Mestia, you’ll travel along the Mestiachala River, crossing a charming suspension bridge that sways gently over the roaring waters below. From here, the trail leads you through tall pine forests and open valleys, revealing the breathtaking Chalaadi Glacier tongue framed by rugged blue-grey ice.\nThis easy, approximately 1.5 to 2-hour trek is an excellent confidence-builder, guided by experienced GMGA-certified local guides who share insights about the flora, fauna, and geology along the way.\nEnjoy stunning glacier views from a safe viewpoint, savor a snack, and absorb the fresh mountain air before returning to Mestia, leaving you plenty of time for afternoon activities.\nWHAT TO BRING \nSturdy hiking shoes\nLightweight rain jacket\nWarm layer for glacier viewpoint\nSun protection (hat, sunscreen, sunglasses)\nWater bottle and snacks\nPassport/ID (for occasional border police checks)\nACCESS \nDrive approx. 20-25 minutes from Mestia to suspension bridge trailhead\nHorseback ride available from Mestia to the suspension bridge (approx. 1 hour)\nSUITABILITY \nIdeal for beginners and families, this hike is accessible, scenic, and safe. The trail builds confidence with gradual elevation gain and offers stunning views without technical challenges.",
    "duration": "1 day",
    "price": 45,
    "currency": "USD",
    "priceLabel": {
      "en": "From $45 / person",
      "ka": "$45-დან / ადამიანი"
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "",
    "costIncludes": [],
    "costExcludes": [],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/chalaadi-glacier-hiking-gnta-1.webp",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/chalaadi-glacier-hiking-gnta-1.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/chalaadi-glacier-hiking-gnta-1-1024x576.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek/"
  },
  {
    "id": "6628",
    "slug": "10-day-svaneti-trekking-tour",
    "title": "10-Day Svaneti Trekking Tour",
    "excerpt": "",
    "overview": "Discover the ultimate trekking adventure in the heart of the Great Caucasus Mountains. This immersive 10-day Svaneti trekking tour leads you through pristine alpine wilderness, ancient medieval towers, rushing rivers, and glaciers crowned peaks.\nKnown as the “Green Pearl of the Caucasus,” Svaneti offers a remote landscape few travelers experience. Led by GMGA-certified mountain guides, you’ll spend 7 full days trekking demanding and breathtaking routes, enriched by authentic local culture and stunning natural beauty.\nThis journey is not a casual walk _ it’s a challenging, rewarding exploration for experienced trekkers seeking true adventure.",
    "duration": "10 days, 9 nights",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "Day 1: Arrival in Etseri Village: Begin your adventure in the remote village of Etseri, nestled 30 km west of Mestia. Experience authentic mountain life and prepare for your trek with a traditional dinner.\nAccommodation: Guesthouse in Etseri\n\nDay 2: Etseri → Mazeri via Meziri Mountain: Start trekking over Meziri Mountain, rewarded with spectacular views of Mount Ushba -the “Matterhorn of the Caucasus”-and the Dolra Valley below. Descend to Becho community for the night.\nDistance & Difficulty: 6 hours, moderate (3/5), 800 m elevation gain\nAccommodation: Guesthouse in Becho\n\nUshba Waterfall or Ushba Glacier Trek: Choose your challenge: a moderate hike to the stunning Ushba Waterfall (2200m), or a harder trek to the Ushba Glacier (2700m). Horses are available for parts of the route on request.\nDistance: ~14 km\nDifficulty: Moderate to Hard (3-4/5)\nAccommodation: Guesthouse in Becho\n\nDay 4: Guli Pass Trek to Mestia: Tackle the legendary Guli Pass, the most demanding and rewarding part of your trek. This high-altitude trail offers unforgettable panoramas before descending to Mestia.\nDifficulty: Very Hard (5/5)\nAccommodation: Guesthouse in Mestia\n\nDay 5: Rest Day in Mestia: Relax and explore Mestia’s rich history. Visit museums, ride the cable car to Hatsvali ski resort, and stroll through historic villages with iconic Svan towers.\nAccommodation: Guesthouse in Mestia\n\nMestia → Jabeshi: Resume trekking with a scenic 12 km hike from Mestia to Jabeshi village, crossing elevations from 1500 to 1900m.\nTime: 6-7 hours\nDifficulty: Moderate (3/5)\nAccommodation: Guesthouse or camping in Jabeshi\n\nDay 7: Jabeshi → Adishi: Trek from Mulakhura Valley to Adishischala, climbing from 1656 to 2540m before descending to the ancient village of Adishi, famed for its glaciated surroundings and hospitality.\nTime: ~6 hours\nDifficulty: Hard (4/5)\nAccommodation: Guesthouse or camping in Adishi\n\nDay 8: Adishi → Iprali via Chkhutnier Pass: Cross the spectacular Chkhutnier Pass (2700m) on your way to Iprali village, experiencing some of Georgia’s most photogenic mountain terrain.\nDifficulty: Hard (4/5)\nAccommodation: Guesthouse or camping in Iprali\n\nDay 9: Iprali → Ushguli & Return to Mestia: Drive to Ushguli, Europe’s highest inhabited settlement and UNESCO site. Explore the village, then hike to Shkhara glacier. Return to Mestia by vehicle for your final night.\nDifficulty: Moderate (3/5)\nAccommodation: Guesthouse in Mestia\n\nDay 10: Departure from Svaneti: Say farewell to the mountains and depart with unforgettable memories.",
    "costIncludes": [
      "✔ 9 nights in mountain guesthouses",
      "✔ Half-board meals (breakfast & dinner) except in Mestia (breakfast only)",
      "✔ Horse transport for luggage between Etseri and Becho",
      "✔ Jeep transport for luggage from Becho to Mestia",
      "✔ Horses for crossing Adishichala river",
      "✔ Professional GMGA-certified mountain guide throughout the trek"
    ],
    "costExcludes": [
      "✖ Luggage transport after Mestia to Ushguli",
      "✖ Hatsvali ski lift pass",
      "✖ Museum entrance fees in Mestia",
      "✖ Lunches on Day 1, rest day in Mestia, Day 9, and departure day",
      "✖ Transport to Etseri and return from Mestia",
      "✖ Alcoholic beverages",
      "✖ Tips for guides and guesthouse staff",
      "✖ Travel insurance"
    ],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/10-day-svaneti-trekking-tour/"
  },
  {
    "id": "6623",
    "slug": "mestia-to-ushguli-4-day-classical-trek",
    "title": "Mestia to Ushguli - 4-Day Classical Trek",
    "excerpt": "",
    "overview": "Embark on Georgia’s most iconic trek - a truly unforgettable 4-day journey from Mestia to Ushguli, the highest permanently inhabited village in Europe and a UNESCO World Heritage Site.\nThis is more than a hike. It is a journey through medieval Svan villages, dramatic alpine landscapes, ancient watchtowers, glaciers, and some of the most breathtaking scenery in the Caucasus Mountains.\nEvery step brings you closer to Georgia’s raw nature, mountain culture, and centuries-old traditions - all guided safely by GMGA-certified trekking guides.",
    "duration": "4 days, 3 nights",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [],
    "activities": [],
    "tripTypes": [],
    "difficulty": "",
    "tags": [],
    "itinerary": "Day 1: Mestia → Zhabeshi: Distance: ~18 km\nElevation: +700 m / -400 m\nHiking time: 6-7 hours\nYour adventure begins in Mestia, climbing through forests and alpine meadows. Along the way, you pass traditional Svan villages and enjoy expanding views over the valley and surrounding peaks.\nArrival in Zhabeshi, a quiet village dotted with iconic Svan towers.\nOvernight: Guesthouse in Zhabeshi\nMeals: Dinner & breakfast\n\nDay 2: Zhabeshi → Adishi: Distance: ~12 km\nElevation: +800 m / -500 m\nHiking time: 5-6 hours\nA scenic and rewarding day. You ascend toward the Tetnuldi area, with panoramic views of Mount Tetnuldi, before descending into the dramatic Adishi Valley.\nThe impressive Adishi Glacier dominates the landscape before you reach the remote village of Adishi.\nOvernight: Guesthouse in Adishi\nMeals: Dinner & breakfast\n\nDay 3: Adishi → Iprari (via Chkhunderi Pass): Distance: ~19 km\nElevation: +850 m / -950 m\nHiking time: 7-8 hours\nThe most adventurous day of the trek. The route begins with the famous Adishi River crossing, managed safely by your guide (horses are used when necessary, depending on conditions).\nYou then climb to Chkhunderi Pass (≈2740 m), offering breathtaking 360° views of glaciers and Caucasus peaks.\nA long descent leads to Iprari or Lalkhori, villages rich in Svan history.\nOvernight: Guesthouse in Iprari / Lalkhori\nMeals: Dinner & breakfast\n\nDay 4: Iprari → Ushguli: Distance: ~11 km\nElevation: +400 m / -350 m\nHiking time: 4-5 hours\nA shorter and gentler final day. Rolling landscapes and open pastures lead you toward Ushguli, with constant views of Mount Shkhara, Georgia’s highest peak.\nExplore Ushguli’s medieval towers and feel the atmosphere of one of Europe’s most remote settlements.\nAfter lunch, a pre-arranged transfer back to Mestia concludes your trek.",
    "costIncludes": [
      "✔ GMGA-certified trekking guide",
      "✔ All accommodation in guesthouses",
      "✔ All meals during the trek",
      "✔ Packed lunches",
      "✔ Horse assistance for river crossing (if required)",
      "✔ Transfer from Ushguli to Mestia"
    ],
    "costExcludes": [
      "✖ Flights to/from Georgia",
      "✖ Transfers to Mestia (can be arranged)",
      "✖ Personal travel insurance (mandatory)",
      "✖ Personal trekking gear",
      "✖ Snacks, drinks, personal expenses"
    ],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/01/images.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/01/images.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/mestia-to-ushguli-4-day-classical-trek/"
  },
  {
    "id": "6058",
    "slug": "trek-to-kelitsadi-lake",
    "title": "TREK TO KELITSADI LAKE",
    "excerpt": "Trek explores Keli plateau - a rocky piece of land west of Georgian Military Highway.",
    "overview": "This trek, starting in picturesque Truso valley, explores the Keli volcanic plateau -  barren, rocky, but incredibly colorful  piece of land lying west of Georgian Military Highway. Only a few people ever come hiking here as this  area is in the proximity of the separatist territory of South Ossetia  (or, in Georgian, Samachablo) and the terrain is quite difficult.",
    "duration": "3 days, 2 nights",
    "price": null,
    "currency": "USD",
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Caucasus Mountain",
      "Mtskheta-Mtianeti",
      "Svaneti"
    ],
    "activities": [],
    "tripTypes": [
      "Mountain Expeditions"
    ],
    "difficulty": "Hard",
    "tags": [
      "trekking"
    ],
    "itinerary": "",
    "costIncludes": [],
    "costExcludes": [],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/00_Kelitsadi-1.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/00_Kelitsadi-1.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/00_Kelitsadi-1-1024x576.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/06b_Kelitsadi-1024x576.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/00_Kelitsadi-1024x576.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/trek-to-kelitsadi-lake/"
  },
  {
    "id": "6235",
    "slug": "tusheti-4-day-overland-adventure",
    "title": "Tusheti Overland: 4-Day Adventure",
    "excerpt": "Four unhurried days in Tusheti - tower villages, Abano Pass and the highest inhabited settlement in Europe.",
    "overview": "Tusheti is one of the last corners of Georgia where mountain life still follows its own rhythm. This four-day overland journey is built for travellers who want time rather than speed: two full days are spent inside the region, so you can walk the old tower villages, sit down to a slow guesthouse dinner and watch the light move across the ridges instead of chasing the next stop.\nWe cross Abano Pass at 2,826 m - the highest driveable pass in the Caucasus - in a 4x4 with a driver-guide who knows every bend of the road. From our base in Omalo we visit Shenako, Diklo, Dartlo, Kvavlo and Bochorna, mixing short scenic hikes with village walks and local food.\nThe walking is gentle and optional; the long off-road drives on day one and day four are the demanding part of the trip. Groups of any size are welcome, and pick-up and drop-off are arranged wherever suits you.\nSeason: June to October. Distance covered: around 450 km. Accommodation: shared twin, double or single rooms in traditional family guesthouses.\nPricing starts from USD 340 per person for groups of five or more; smaller groups are quoted individually, so contact us for an exact price.",
    "duration": "4 days, 3 nights",
    "price": 340,
    "currency": "USD",
    "priceLabel": {
      "en": "From $340",
      "ka": "$340-დან"
    },
    "minPax": "1",
    "maxPax": "12",
    "destinations": [
      "Tusheti",
      "Kakheti",
      "Tbilisi"
    ],
    "activities": [],
    "tripTypes": [
      "Overland adn Off-road tours"
    ],
    "difficulty": "Easy",
    "tags": [],
    "itinerary": "Tbilisi - Gombori Pass - Lechuri - Abano Pass - Omalo: An early start out of Tbilisi takes us over Gombori Pass and into the foothills of the Greater Caucasus. At the village of Lechuri the asphalt ends and the gravel mountain road to Abano Pass begins - roughly three hours of climbing to the top at 2,826 m, then another two to three hours down into Tusheti. It is a slow, spectacular and genuinely demanding drive, with stops wherever the view deserves one.\nWe settle into our guesthouse in Omalo, then walk up to Keselo - a cluster of medieval defensive towers built into the slope above the village, and the best place to watch the first evening light over the Tusheti valleys.\n\nOmalo - Shenako - Diklo - Dartlo - Kvavlo: A full day among the villages. Shenako sits on an open green shoulder facing the Caucasus wall and is known for its handsome St. George church, unusual in this region for its basilica shape. From here we hike towards the ruined fortress of Diklo, perched on a rocky spur near the border - an 8 km round trip with about 368 m of ascent, and one of the finest viewpoints in Tusheti.\nIn the afternoon we reach Dartlo, the most photographed village of the region: slate roofs, stone houses and defensive towers stacked along the Pirikiti Alazani river. A short but steep hike of 3 km and 320 m of ascent brings us to Kvavlo, an almost abandoned tower village hanging directly above Dartlo. We finish the day with Tushetian home cooking - khinkali, kotori and local sheep cheese.\n\nOmalo - Bochorna - Omalo: Today we drive up to Bochorna, at 2,345 m the highest permanently inhabited settlement in Europe, famous for the doctor who still rides between villages to reach his patients. The scale of the landscape here, with alpine meadows running up to bare ridgelines, is the reason people come back to Tusheti.\nThe afternoon is deliberately free: rest at the guesthouse, walk the shepherd paths around Omalo, or take an optional horse ride to see the area from the saddle - just tell your guide a day or two in advance.\n\nOmalo - Abano Pass - Lechuri - Tbilisi: A late breakfast and a couple of final hours in the mountains before we begin the long descent. We take the road back over Abano Pass slowly, with breaks at the best viewpoints to break up the ride. Once we are back on asphalt there is time for a proper lunch at a local restaurant in Kakheti before the final stretch to Tbilisi, where we arrive in the late evening. End of the tour.",
    "costIncludes": [
      "All transfers in a 4x4 vehicle, including pick-up and drop-off at the address you choose",
      "Full sightseeing and hiking programme with an English-speaking guide who knows Tusheti in depth",
      "3 nights in shared twin, double or single rooms in traditional local guesthouses",
      "Breakfasts and dinners, including Tushetian home cooking",
      "All entrance fees listed in the itinerary"
    ],
    "costExcludes": [
      "Lunches",
      "Optional horse ride in Omalo",
      "Travel insurance",
      "Personal expenses and drinks"
    ],
    "faqs": [
      {
        "q": "When can this tour run?",
        "a": "Between June and October. Abano Pass is closed by snow for the rest of the year, so Tusheti is effectively unreachable by road outside this window."
      },
      {
        "q": "How difficult is the trip?",
        "a": "The hiking is easy to moderate - the longest walk is 8 km with 368 m of ascent, and every hike is optional. The real challenge is the two long off-road drives on narrow, steep mountain roads on day one and day four."
      },
      {
        "q": "Do I need a passport?",
        "a": "Yes. Tusheti lies in a border zone, so please bring your passport with you on the tour."
      },
      {
        "q": "How much does it cost?",
        "a": "The price depends on group size and starts from $340 per person for groups of five or more. Contact us with your dates and number of travellers for an exact quote."
      },
      {
        "q": "What is the accommodation like?",
        "a": "Family-run guesthouses in Omalo with simple, clean rooms - twin, double or single - shared or private bathrooms depending on availability, and generous home-cooked meals."
      },
      {
        "q": "Is the road really that bad?",
        "a": "It is unpaved, narrow and exposed in places, which is exactly why Tusheti has stayed as it is. We drive it in a suitable 4x4 with an experienced local driver and stop regularly, so most travellers enjoy it as part of the adventure."
      },
      {
        "q": "Can the itinerary be adjusted?",
        "a": "Yes. Pick-up and drop-off points, the pace of the days and optional activities such as the horse ride can all be tailored to your group."
      },
      {
        "q": "Is the tour suitable for children or older travellers?",
        "a": "Generally yes, as long as everyone is comfortable with several hours in a vehicle on a mountain road. Tell us the ages in your group and we will adjust the walking programme."
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2025/11/IMG_0642.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/11/IMG_0642.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp"
    ],
    "url": "/tours/tusheti-4-day-overland-adventure"
  },

  {
    "id": "6233",
    "slug": "tbilisi-kakheti",
    "title": "Tbilisi, Mtskheta & Kakheti: 4-Day Heritage and Wine Journey",
    "excerpt": "From Old Tbilisi's carved balconies and UNESCO-listed Mtskheta to Sighnaghi's hilltop walls and Kakheti's subterranean wine tunnels.",
    "overview": "Discover the cultural soul of eastern Georgia on a thoughtfully paced 4-day journey blending cosmopolitan charm, ancient spiritual heritage, and the country's 8,000-year winemaking tradition. Based comfortably in Tbilisi throughout your stay, you can explore the capital's layered architecture, journey across the sunlit hills of Kakheti, and stand where Georgia's Christian story began in Mtskheta without constantly unpacking.\n\nIn Tbilisi, wander between golden-domed cathedrals, modern glass landmarks, cobblestone lanes, and hilltop parks overlooking the Mtkvari River. In Kakheti - the cradle of Georgian wine - stroll the terracotta alleys and 18th-century defensive walls of Sighnaghi, visit peaceful Bodbe Monastery above the Alazani Valley, and step inside Kvareli's remarkable 7-kilometer Khareba Wine Tunnel carved deep into the Caucasus mountainside. Complete your journey at the monumental Chronicle of Georgia and UNESCO-listed Mtskheta, where Jvari Monastery and Svetitskhoveli Cathedral watch over the confluence of the Mtkvari and Aragvi rivers.\n\nHighlights\n- Panoramic views of Old Tbilisi from Sameba Cathedral, Narikala Fortress, and Mtatsminda Park\n- Scenic stroll through Rike Park, across the Bridge of Peace, and a cable car ride to Mother of Georgia\n- Peaceful gardens of Bodbe Monastery overlooking the Alazani Valley and the Greater Caucasus\n- Romantic hilltop walk through Sighnaghi, the \"City of Love\", and its 4.5 km 18th-century fortification wall\n- Visit to Winery Khareba's famous 7 km rock-carved Wine Tunnel in Kvareli (wine tasting optional)\n- Monumental Chronicle of Georgia and UNESCO World Heritage sites in ancient Mtskheta (Jvari and Svetitskhoveli)",
    "duration": "4 days / 3 nights",
    "price": 330,
    "priceLabel": {
      "en": "From $330",
      "ka": "330$-დან"
    },
    "currency": "USD",
    "minPax": "1",
    "maxPax": "10",
    "destinations": [
      "Tbilisi",
      "Kakheti"
    ],
    "activities": [
      "Cultural Sightseeing",
      "Wine Tasting"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Cultural & Wine"
    ],
    "itinerary": "Old Tbilisi Panorama, Historic Landmarks & Mtatsminda Heights: After breakfast at your hotel, begin your exploration of Georgia's capital at the Holy Trinity Cathedral (Sameba), rising above the city with sweeping views across Tbilisi's rooftops. Stroll through Rike Park and cross the futuristic glass-and-steel Bridge of Peace before gliding up by cable car to the Mother of Georgia monument and ancient Narikala Fortress. After soaking in views of Old Tbilisi's domes and sulfur-bath quarter, continue to Mtatsminda Park - the city's oldest hilltop park - for elevated panoramas, and finish the afternoon with a relaxing walk around wooded Turtle Lake.\nOvernight in Tbilisi.\n\nKakheti Wine Country - Bodbe, Sighnaghi & Khareba Wine Tunnel: After breakfast, head east into Kakheti, Georgia's premier wine region. Your first stop is Bodbe Monastery, the tranquil resting place of St. Nino, who brought Christianity to Georgia in the 4th century. Take in expansive views over the Alazani Valley from the monastery's terraced gardens before continuing to Sighnaghi, fondly known as the \"City of Love\". Wander its pastel balconies, stepped lanes, and 4.5 km 18th-century defensive walls built under King Erekle II, with time for lunch at a local Kakhetian restaurant. In the afternoon, drive to Kvareli to explore Winery Khareba's extraordinary 7 km Wine Tunnel carved into the Caucasus foothills, where natural year-round coolness preserves award-winning Georgian vintages (optional wine tasting).\nOvernight in Tbilisi.\n\nChronicle of Georgia & Sacred Mtskheta (UNESCO Heritage): After breakfast, visit the towering Chronicle of Georgia overlooking the Tbilisi Sea - a monumental sculpture complex whose bronze pillars depict Georgia's kings, heroes, and Christian heritage. Continue to Mtskheta, the ancient capital of the Kingdom of Kartli and spiritual heart of the nation. Stand at 6th-century Jvari Monastery for the iconic postcard view of the turquoise Aragvi and Mtkvari rivers merging below, then descend into town to visit 11th-century Svetitskhoveli Cathedral, a UNESCO World Heritage masterpiece revered as the burial site of the Robe of Christ.\nOvernight in Tbilisi.\n\nFarewell Breakfast & Tbilisi Airport Transfer: Enjoy a relaxed final breakfast at your hotel, followed by free time before your comfortable private transfer to Tbilisi International Airport.",
    "costIncludes": [
      "Pick-up and drop-off transfers at Tbilisi International Airport",
      "Comfortable air-conditioned transportation (minivan, minibus, or coach depending on group size)",
      "3 nights hotel accommodation in Tbilisi (twin or double room)",
      "Daily breakfast at the hotel",
      "Professional local guide throughout the tour"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting at Winery Khareba (optional, tailored to your preferred tasting package)",
      "Lunches and dinners",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "What is the pace and difficulty level of this tour?",
        "a": "This is an easy, comfortably paced cultural and wine tour with private or small-group transport between every stop. Expect light walking along cobblestone streets, monastery gardens, and scenic viewpoints, making it suitable for couples, friends, and families."
      },
      {
        "q": "What does the starting price of $330 per person depend on?",
        "a": "Prices start from $330 per person, with the final rate depending on your group size, preferred hotel category in Tbilisi, and travel season. Reach out with your dates and number of travelers for an exact quote."
      },
      {
        "q": "Is wine tasting at Winery Khareba included?",
        "a": "The visit to Winery Khareba's famous Wine Tunnel in Kvareli is part of the itinerary, while wine tasting itself is optional so you can choose your preferred package on-site or in advance, from classic European-style wines to traditional Georgian qvevri vintages."
      },
      {
        "q": "What should I pack for Tbilisi, Mtskheta, and Kakheti?",
        "a": "Pack comfortable walking shoes for the cobblestones of Old Tbilisi and Sighnaghi, light layers suited to the season, sunglasses, and a scarf or modest attire for entering Orthodox churches and monasteries."
      },
      {
        "q": "Can we customize the itinerary or add food and wine experiences?",
        "a": "Yes, the schedule is flexible. We can easily add a traditional family wine cellar visit, a Georgian culinary masterclass (khinkali, churchkhela, and shoti bread baking), or adjust sightseeing times around your flight arrival and departure."
      },
      {
        "q": "When is the best time of year to take this tour?",
        "a": "Tbilisi, Mtskheta, and Kakheti can be enjoyed year-round. Spring (April-June) and autumn (September-November, especially during the Rtveli grape harvest) offer the mildest temperatures and most vibrant vineyard scenery."
      }
    ],
    "featuredImage": "/images/tours/tbilisi-kakheti/tbilisi-kakheti-01.webp",
    "images": [
      "/images/tours/tbilisi-kakheti/tbilisi-kakheti-01.webp",
      "/images/tours/tbilisi-kakheti/tbilisi-kakheti-02.webp",
      "/images/tours/tbilisi-kakheti/tbilisi-kakheti-03.webp",
      "/images/tours/tbilisi-kakheti/tbilisi-kakheti-04.webp",
      "/images/tours/tbilisi-kakheti/tbilisi-kakheti-05.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/tbilisi-kakheti/"
  },
  {
    "id": "6231",
    "slug": "kutaisi-bakuriani-batumi",
    "title": "Kutaisi, Borjomi, Bakuriani & Batumi: 7-Day Mountains to Black Sea Tour",
    "excerpt": "Journey from pine-forested mountain resorts and medieval Rabati Castle to Batumi's subtropical coast, Adjarian waterfalls, and the emerald canyons of Imereti.",
    "overview": "Experience the extraordinary geographic diversity of southern and western Georgia on one seamless 7-day circular route starting and ending in Kutaisi. In a single week, you will travel from crisp alpine forests and mineral springs to a centuries-old multicultural citadel, the lively Black Sea promenade of Batumi, and underground karst caverns.\n\nBegin in the forested highlands of Samtskhe-Javakheti - tasting natural mineral water in Borjomi Central Park, riding 4WD jeeps to mountain overlooks, relaxing in the year-round resort of Bakuriani (1,700 m), and wandering the mosques, churches, gardens, and towers of 12th-century Rabati Castle. Then descend to the Black Sea coast to explore Batumi's iconic seafront and the waterfalls of mountainous Adjara, before looping back through Petra Fortress, the Musicians' Park, Prometheus Cave, and emerald Martvili Canyon.\n\nHighlights\n- 4WD panoramic excursion and mineral springs in lush Borjomi Central Park\n- Alpine pine forests and mountain air in the four-season resort of Bakuriani\n- 12th-century Rabati Castle in Akhaltsikhe - museum, courtyards, mosque, and fortress towers\n- Black Sea highlights in Batumi - Ali and Nino statue, Alphabet Tower, and Europe Square\n- Mountainous Adjara adventure at Makhuntseti Waterfall and Queen Tamar's arched stone bridge\n- Coastal Petra Fortress, Shekvetili Musicians' Park, Prometheus Cave, and Martvili Canyon",
    "duration": "7 days / 6 nights",
    "price": 560,
    "priceLabel": {
      "en": "From $560",
      "ka": "560$-დან"
    },
    "currency": "USD",
    "minPax": "1",
    "maxPax": "6",
    "destinations": [
      "Imereti",
      "Samtskhe-Javakheti",
      "Adjara"
    ],
    "activities": [
      "Cultural Sightseeing",
      "Nature & Canyons"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Cultural & Nature"
    ],
    "itinerary": "Arrival in Kutaisi & Scenic Transfer to Bakuriani: Meet your driver and guide in Kutaisi and set out on a scenic drive into the evergreen highlands of the Lesser Caucasus. Arrive in the mountain resort town of Bakuriani (1,700 m), check into your hotel, and unwind in the crisp pine-scented air.\nOvernight in Bakuriani.\n\nBorjomi Central Park (4WD Panoramas) & Medieval Rabati Castle: After breakfast, head to Borjomi to stroll through its historic Central Park and sample warm, naturally carbonated mineral water right from the source. Board 4WD vehicles to ascend into the surrounding forested ridges for panoramic valley views, then travel to Akhaltsikhe to explore Rabati Castle - an atmospheric 12th-century citadel uniting medieval ramparts, a museum, church, mosque, synagogue, and serene Oriental-style courtyards.\nOvernight in Bakuriani.\n\nOverland Drive to the Black Sea & Batumi City Walk: After breakfast, embark on a scenic 4-5 hour drive from the southern highlands down to Georgia's subtropical Black Sea coast. Arrive in Batumi and explore its vibrant seaside boulevard, the kinetic Ali and Nino sculpture, the towering Alphabet Tower, and elegant Europe Square.\nOvernight in Batumi.\n\nMountainous Adjara - Makhuntseti Waterfall & Arched Bridge: After breakfast, drive about an hour inland into lush mountainous Adjara to visit Makhuntseti village, renowned for its dramatic waterfall and the medieval Queen Tamar arched stone bridge. Enjoy free time for optional local thrills - mountain jeep rides, ziplining, buggies, or river rafting - and savor authentic Adjarian khachapuri and regional dishes at a riverside restaurant.\nOvernight in Batumi.\n\nBlack Sea Coast to Kutaisi - Petra Fortress & Musicians' Park: After breakfast, depart north toward Kutaisi, one of the oldest continuously inhabited cities in the region. Stop along the coast at 6th-century Petra Fortress for a scenic 20-30 minute walk among cliffside ruins overlooking the sea, followed by a relaxing stroll through Shekvetili's Musicians' Park, where sculptures of Georgian and world music icons play their melodies as you approach.\nOvernight in Kutaisi.\n\nPrometheus Cave & Emerald Martvili Canyon: After breakfast, step into the subterranean wonderland of Prometheus Cave, illuminated with colorful lights along vast chambers of stalactites and stalagmites. Continue to Martvili Canyon to walk the cliffside trail above cascading waterfalls, with optional boat rides through the mossy turquoise gorge, ziplining, or 4WD waterfall exploration.\nOvernight in Kutaisi.\n\nFarewell Breakfast & Kutaisi Airport Transfer: Enjoy a leisurely breakfast at your hotel with free time for last-minute souvenirs before your comfortable transfer to Kutaisi International Airport.",
    "costIncludes": [
      "Pick-up and drop-off transfers at Kutaisi International Airport",
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "6 nights hotel accommodation (twin or double rooms)",
      "Daily breakfast at the hotels",
      "Professional local guide throughout the tour",
      "4WD vehicle excursion in Borjomi"
    ],
    "costExcludes": [
      "International flight tickets",
      "Lunches, dinners, and optional wine tastings",
      "Optional activities (boat rides, zipline, buggies, and extra 4WD excursions)",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "Is this 7-day tour suitable for families with children?",
        "a": "Yes, this is one of Georgia's best family-friendly circular routes. Travel is by comfortable private transport with easy walks, cable cars, parks, caves, waterfalls, and plenty of optional fun activities in Bakuriani, Batumi, and Martvili."
      },
      {
        "q": "What determines the final price (starting from $560)?",
        "a": "The starting price of $560 per person depends on your group size, preferred hotel standard, and travel season. Share your dates and group size and we will prepare an exact quote."
      },
      {
        "q": "How long are the drives between regions?",
        "a": "Most daily drives are 1 to 2.5 hours with scenic stops along the way. The longest transfer is Day 3 from Bakuriani to Batumi (about 4-5 hours), broken up with comfortable rest and photo stops."
      },
      {
        "q": "What kind of clothing should I pack for both mountains and sea?",
        "a": "Because you travel from Bakuriani (1,700 m) down to the warm Black Sea coast, pack layered clothing: comfortable walking shoes, a light jacket or sweater for mountain evenings and Prometheus Cave, and light breathable outfits for Batumi."
      },
      {
        "q": "Can we customize the itinerary or start from Tbilisi instead?",
        "a": "Yes, we can tailor the pace, swap in extra stops such as Bagrati Cathedral or Batumi Botanical Garden, or adapt airport transfers for Tbilisi or Batumi airports upon request."
      },
      {
        "q": "When is the best time of year for this route?",
        "a": "This route runs year-round. May through October offers lush green canyons and warm Black Sea evenings, while winter turns Bakuriani into a snowy alpine retreat."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/rabati-day.webp",
    "images": [
      "/images/tours/georgia-cultural/rabati-day.webp",
      "/images/tours/georgia-cultural/borjomi-park.webp",
      "/images/tours/georgia-cultural/bakuriani-pines.webp",
      "/images/tours/georgia-cultural/makhuntseti-bridge.webp",
      "/images/tours/georgia-cultural/martvili-canyon.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/kutaisi-bakuriani-batumi/"
  },
  {
    "id": "6229",
    "slug": "kutaisi-martvili-batumi",
    "title": "Kutaisi, Martvili Canyon & Batumi: 3-Day Canyons, Caves & Coast Tour",
    "excerpt": "A compact 3-day west Georgia escape linking Prometheus Cave, emerald Martvili Canyon, Batumi's subtropical Botanical Garden, and Kutaisi's ancient monasteries.",
    "overview": "Short on time but eager to experience the best of western Georgia? This well-paced 3-day journey from Kutaisi pairs Imereti's ancient heritage and dramatic karst wonders with a refreshing day along the subtropical Black Sea coast of Batumi.\n\nExplore the glowing stalactite halls of Prometheus Cave and the emerald waters of Martvili Canyon by foot and 4WD, stroll through 108 hectares of world flora overlooking the sea at Batumi Botanical Garden, stand before Batumi's iconic Ali and Nino sculpture, and wrap up your adventure among dinosaur footprints at Sataplia Nature Reserve and Kutaisi's centuries-old spiritual landmarks - Bagrati Cathedral, Gelati Monastery, and cliffside Motsameta.\n\nHighlights\n- Illuminated subterranean halls of Prometheus Cave and emerald waterfalls of Martvili Canyon\n- Included 4WD exploration around Martvili's scenic canyon surroundings\n- Shekvetili Musicians' Park and 108-hectare Batumi Botanical Garden overlooking the Black Sea\n- Batumi's iconic kinetic Ali and Nino sculpture and seaside promenade\n- Sataplia Nature Reserve glass overlook and Kutaisi's historic triad: Bagrati, Gelati, and Motsameta\n- Authentic Imeretian cuisine and relaxed evening strolls in 4,000-year-old Kutaisi",
    "duration": "3 days / 2 nights",
    "price": 260,
    "priceLabel": {
      "en": "From $260",
      "ka": "260$-დან"
    },
    "currency": "USD",
    "minPax": "2",
    "maxPax": "10",
    "destinations": [
      "Imereti",
      "Samegrelo",
      "Adjara"
    ],
    "activities": [
      "Nature & Canyons",
      "Cultural Sightseeing"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Canyons & Coast"
    ],
    "itinerary": "Prometheus Cave & Martvili Canyon Exploration: Begin your west Georgia adventure from Kutaisi with a visit to Prometheus Cave, an underground labyrinth stretching several kilometers and filled with dramatic stalactites, stalagmites, and petrified waterfalls (optional underground boat exit available). Continue into Samegrelo to explore Martvili Canyon - walking its mossy viewpoints above turquoise cascades and exploring the surrounding waterfalls with an included 4WD excursion.\nOvernight in Kutaisi.\n\nBlack Sea Day Trip - Musicians' Park, Botanical Garden & Batumi: After breakfast, head toward the Black Sea coast with a lively first stop at Shekvetili Musicians' Park, where sculptures of Georgian and international music legends play their signature melodies as you pass. At the northern edge of Batumi, explore the 108-hectare Batumi Botanical Garden, where subtropical flora from Asia, the Americas, Australia, and the Mediterranean cascade down toward the sea (optional electric shuttle and coastal zipline available; your guide coordinates pickup seamlessly at the exit). Continue into central Batumi to see the moving Ali and Nino sculpture - inspired by the famed 1937 love story - and stroll the seaside boulevard before returning to Kutaisi.\nOvernight in Kutaisi.\n\nSataplia Nature Reserve & Historic Kutaisi Monasteries: After breakfast, visit Sataplia Nature Reserve to see preserved dinosaur footprints, karst caves, and a panoramic glass viewpoint above Imereti. Return to explore Kutaisi's storied spiritual heritage: 11th-century Bagrati Cathedral crowning Ukimerioni Hill, UNESCO-recognized Gelati Monastery with its golden mosaics, and scenic Motsameta Monastery perched above a dramatic river bend. End the day savoring traditional Imeretian khachapuri and local hospitality in Kutaisi.",
    "costIncludes": [
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "2 nights hotel accommodation in Kutaisi (twin or double rooms)",
      "Daily breakfast at the hotel",
      "Bottled mineral water",
      "Professional local guide throughout the tour",
      "4WD vehicle excursion in Martvili"
    ],
    "costExcludes": [
      "International flight tickets",
      "Entrance tickets and optional activities (cave/canyon boats, botanical shuttle, zipline)",
      "Lunches, dinners, and optional wine tastings",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "Why do we stay in Kutaisi on both nights?",
        "a": "Staying both nights in Kutaisi keeps this 3-day escape relaxed and effortless - you enjoy full days at Martvili Canyon, Batumi, and Kutaisi's monasteries without packing and changing hotels each morning."
      },
      {
        "q": "What determines the starting price of $260 per person?",
        "a": "The $260 starting rate depends on group size (2 to 10 travelers), hotel category, and travel season. Contact us with your travel dates for a tailored quote."
      },
      {
        "q": "Are boat rides at Martvili Canyon and Prometheus Cave available year-round?",
        "a": "Walking trails in both sites operate most of the year, while boat rides depend on safe river water levels (typically best from spring through autumn)."
      },
      {
        "q": "What should I wear for the cave, canyon, and botanical garden?",
        "a": "Wear comfortable non-slip walking shoes and bring a light jacket - Prometheus Cave stays cool at around 14 degrees Celsius even on warm summer days."
      },
      {
        "q": "Can we end the tour in Batumi or add Kutaisi Airport transfers?",
        "a": "Yes! We can easily arrange Kutaisi Airport pick-up/drop-off or adjust Day 2 so you stay overnight and finish in Batumi instead."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/martvili-canyon.webp",
    "images": [
      "/images/tours/georgia-cultural/martvili-canyon.webp",
      "/images/tours/georgia-cultural/prometheus-cave.webp",
      "/images/tours/georgia-cultural/batumi-botanical.webp",
      "/images/tours/georgia-cultural/batumi-ali-nino.webp",
      "/images/tours/georgia-cultural/bagrati-cathedral.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/kutaisi-martvili-batumi/"
  },
  {
    "id": "6227",
    "slug": "tbilisi-kazbegi",
    "title": "Tbilisi, Kazbegi & Mtskheta: 5-Day Greater Caucasus Discovery",
    "excerpt": "Combine Old Tbilisi's vibrant streets and UNESCO-listed Mtskheta with two alpine nights in Stepantsminda beneath 5,047-meter Mount Kazbek.",
    "overview": "Travel from the storied cobbled lanes of Tbilisi into the soaring peaks of the Greater Caucasus on this classic 5-day cultural and mountain escape. Designed at an unhurried pace with two full nights in Stepantsminda (Kazbegi), the route gives you time to soak in high-alpine scenery rather than rushing through on a single day trip.\n\nExplore Tbilisi's hilltop cathedrals, cable car views, and modern landmarks before following the legendary Georgian Military Highway past turquoise Zhinvali Reservoir, 17th-century Ananuri Fortress, and the Gudauri Panorama. In Stepantsminda, ride 4WD vehicles to iconic Gergeti Trinity Church (2,170 m) facing Mount Kazbek (5,047 m), visit hidden Gveleti Big Waterfall and serene Dariali Monastery Gorge, and return via ancient Mtskheta's UNESCO-listed Jvari Monastery and Svetitskhoveli Cathedral.\n\nHighlights\n- Full-day Tbilisi discovery: Sameba Cathedral, Bridge of Peace, Narikala cable car, and Mtatsminda Park\n- Legendary Georgian Military Highway stops at Zhinvali Reservoir, Ananuri Fortress, and Gudauri Panorama\n- Included 4WD ascent to 14th-century Gergeti Trinity Church (2,170 m) beneath Mount Kazbek (5,047 m)\n- Two alpine nights in Stepantsminda with 4WD excursion to Gveleti Big Waterfall and Dariali Gorge\n- UNESCO World Heritage treasures of Mtskheta: 6th-century Jvari Monastery and Svetitskhoveli Cathedral",
    "duration": "5 days / 4 nights",
    "price": 420,
    "priceLabel": {
      "en": "From $420",
      "ka": "420$-დან"
    },
    "currency": "USD",
    "minPax": "1",
    "maxPax": "10",
    "destinations": [
      "Tbilisi",
      "Mtskheta-Mtianeti"
    ],
    "activities": [
      "Cultural Sightseeing",
      "Mountain Scenery"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Kazbegi & Caucasus"
    ],
    "itinerary": "Tbilisi City Tour - Sameba, Old Town & Mtatsminda Heights: After breakfast at your hotel, start at the monumental Holy Trinity Cathedral (Sameba) for wide views across the capital. Walk through Rike Park and across the glass-and-steel Bridge of Peace, then glide by cable car up to the Mother of Georgia statue and historic Narikala Fortress. Continue by transport to Mtatsminda Park for sweeping city panoramas and unwind with a peaceful stroll around wooded Turtle Lake.\nOvernight in Tbilisi.\n\nGeorgian Military Highway to Kazbegi & Gergeti Trinity Church: After breakfast, journey north along the historic Georgian Military Highway. Pause at shimmering Zhinvali Reservoir and explore the medieval towers and carved church facades of Ananuri Fortress. Climb over the Cross Pass with a scenic stop at the Gudauri Friendship Monument before arriving in Stepantsminda. Transfer to 4WD vehicles to reach Gergeti Trinity Church (2,170 m), dramatically framed by glacier-draped Mount Kazbek (5,047 m) on clear days.\nOvernight in Stepantsminda (Kazbegi).\n\nGveleti Big Waterfall & Dariali Monastery Gorge: After breakfast, board your 4WD vehicle for a scenic mountain excursion north of Stepantsminda. Follow a short rocky gorge path to photogenic Gveleti Big Waterfall tumbling down dramatic cliffs, then continue deeper into the towering granite walls of Dariali Gorge to visit the peaceful Dariali Monastery Complex near the northern border.\nOvernight in Stepantsminda (Kazbegi).\n\nReturn via Sacred Mtskheta (UNESCO World Heritage): After breakfast, descend the Caucasus valleys toward Tbilisi, stopping at Georgia's ancient spiritual capital, Mtskheta. Admire the famous confluence of the Mtkvari and Aragvi rivers from 6th-century Jvari Monastery, then explore 11th-century Svetitskhoveli Cathedral - one of Christianity's most revered sanctuaries, traditionally regarded as the burial site of Christ's Robe.\nOvernight in Tbilisi.\n\nFarewell Breakfast & Tbilisi Airport Transfer: Enjoy breakfast at your hotel and any free time before your private transfer to Tbilisi International Airport.",
    "costIncludes": [
      "Pick-up and drop-off transfers at Tbilisi International Airport",
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "4 nights hotel accommodation (2 nights in Tbilisi, 2 nights in Stepantsminda - twin or double rooms)",
      "Daily breakfast at the hotels",
      "Professional local guide throughout the tour",
      "4WD vehicle excursions in Kazbegi (Gergeti, Gveleti, and Dariali)"
    ],
    "costExcludes": [
      "International flight tickets",
      "Lunches, dinners, and optional wine tastings",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "Do I need trekking experience for this Tbilisi and Kazbegi tour?",
        "a": "No trekking experience is required. All steep mountain sections - including Gergeti Trinity Church and Gveleti Gorge - are accessed by included 4WD vehicles, with only short, gentle walks to viewpoints and waterfalls."
      },
      {
        "q": "What affects the starting price of $420 per person?",
        "a": "The starting price of $420 per person depends on group size (1 to 10 guests), hotel category in Tbilisi and Stepantsminda, and travel season. Contact us with your dates for an exact quote."
      },
      {
        "q": "Why spend two nights in Kazbegi instead of a single day trip?",
        "a": "Two nights in Stepantsminda give you much better odds of seeing Mount Kazbek crystal-clear at sunrise, unhurried time at Gergeti Trinity Church, and an extra day to explore Gveleti Waterfall and Dariali Gorge."
      },
      {
        "q": "What should I pack for the Caucasus Mountains?",
        "a": "Mountain weather changes quickly even in summer. Bring comfortable walking shoes, a warm fleece or windproof jacket for Gergeti (2,170 m), sunglasses, and modest attire for monasteries."
      },
      {
        "q": "Is the tour available in winter?",
        "a": "Yes, though heavy winter snowfall can occasionally close the Cross Pass temporarily. In that case, our team adapts the route seamlessly with alternative scenic valleys and cultural stops."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/gergeti-kazbek.webp",
    "images": [
      "/images/tours/georgia-cultural/gergeti-kazbek.webp",
      "/images/tours/georgia-cultural/ananuri-zhinvali.webp",
      "/images/tours/georgia-cultural/gudauri-panorama.webp",
      "/images/tours/georgia-cultural/gveleti-waterfall.webp",
      "/images/tours/georgia-cultural/dariali-gorge.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/tbilisi-kazbegi/"
  },
  {
    "id": "6225",
    "slug": "tbilisi-kazbegi-borjomi-bakuriani",
    "title": "Tbilisi, Kazbegi, Borjomi & Bakuriani: 7-Day Caucasus & Resorts Tour",
    "excerpt": "A grand 7-day circuit uniting Tbilisi, UNESCO-listed Mtskheta, high-altitude Kazbegi, Borjomi's mineral forests, Bakuriani mountain resort, and ancient Uplistsikhe.",
    "overview": "Discover Georgia's greatest mountain and heritage icons on a relaxed, family-friendly 7-day circuit from Tbilisi. Blending soaring Greater Caucasus panoramas with pine-scented spa towns and millennia-old rock architecture, this route showcases why Georgia is one of Europe's most varied year-round destinations.\n\nBegin with Old Tbilisi's viewpoints and the sacred UNESCO cathedrals of Mtskheta before ascending the Georgian Military Highway to Ananuri Fortress, Gudauri Panorama, and 4WD-accessed Gergeti Trinity Church under Mount Kazbek (5,047 m). Continue southwest to taste warm mineral springs in Borjomi Central Park, spend two refreshing nights in the alpine resort of Bakuriani with its mountain rail toboggan, and journey back to Tbilisi via Uplistsikhe - an extraordinary Iron Age cave town carved straight into riverside sandstone cliffs.\n\nHighlights\n- Comprehensive Tbilisi city tour: Sameba Cathedral, Bridge of Peace, Narikala cable car, and Mtatsminda Park\n- Sacred UNESCO World Heritage monuments of Mtskheta: Jvari Monastery and Svetitskhoveli Cathedral\n- Georgian Military Highway: Zhinvali Reservoir, Ananuri Fortress, and Gudauri Friendship Monument\n- Included 4WD ascent to Gergeti Trinity Church (2,170 m) facing Mount Kazbek (5,047 m)\n- Forested mineral-water trails in Borjomi Central Park and two relaxing nights in Bakuriani resort\n- Mountain rail toboggan ride in Bakuriani and ancient rock-cut tunnels of Uplistsikhe Cave Town",
    "duration": "7 days / 6 nights",
    "price": 580,
    "priceLabel": {
      "en": "From $580",
      "ka": "580$-დან"
    },
    "currency": "USD",
    "minPax": "1",
    "maxPax": "8",
    "destinations": [
      "Tbilisi",
      "Mtskheta-Mtianeti",
      "Samtskhe-Javakheti"
    ],
    "activities": [
      "Cultural Sightseeing",
      "Mountain Resorts"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Mountains & Heritage"
    ],
    "itinerary": "Tbilisi City Tour - Cathedrals, Cable Car & Hilltop Parks: After breakfast at your hotel, visit the grand Holy Trinity Cathedral (Sameba) overlooking the city. Stroll through Rike Park and cross the Bridge of Peace before taking the cable car up to Mother of Georgia and medieval Narikala Fortress. Continue by transport to historic Mtatsminda Park for sweeping panoramas and finish the afternoon with a quiet lakeside walk at Turtle Lake.\nOvernight in Tbilisi.\n\nSacred Mtskheta - Jvari Monastery & Svetitskhoveli Cathedral: After breakfast, take a short scenic drive from Tbilisi to Mtskheta, the ancient capital of Kartli and spiritual cradle of Georgia. Stand at 6th-century Jvari Monastery overlooking the turquoise confluence of the Mtkvari and Aragvi rivers, then explore 11th-century Svetitskhoveli Cathedral - a UNESCO World Heritage masterpiece revered as the resting place of Christ's Robe - with time to browse Mtskheta's artisan lanes.\nOvernight in Tbilisi.\n\nGeorgian Military Highway & Gergeti Trinity Church in Kazbegi: After breakfast, travel north into the Greater Caucasus along the Georgian Military Highway. Stop at Zhinvali Reservoir, explore 17th-century Ananuri Fortress, and admire the dramatic gorge views from Gudauri's Friendship Monument. Upon reaching Stepantsminda, transfer to 4WD vehicles to ascend to Gergeti Trinity Church (2,170 m) beneath snow-capped Mount Kazbek (5,047 m).\nOvernight in Stepantsminda (Kazbegi).\n\nKazbegi to Borjomi Mineral Park & Bakuriani Resort: After breakfast, depart the high Caucasus and journey southwest into the emerald forests of Samtskhe-Javakheti. Explore Borjomi Central Park, taste natural warm mineral water from the spring, and optionally take a 4WD jeep ride to forested mountain overlooks before checking into your hotel in Bakuriani.\nOvernight in Bakuriani.\n\nBakuriani Mountain Toboggan & Alpine Leisure Day: After breakfast, enjoy a thrilling ride on Bakuriani's rail-mounted alpine toboggan winding down pine-covered slopes. Spend the rest of the day at your own pace - skiing or snow tubing in winter, or horseback riding, cable car views, and forest walks in warmer months.\nOvernight in Bakuriani.\n\nAncient Uplistsikhe Cave Town & Return to Tbilisi: After breakfast, descend from Bakuriani toward Shida Kartli to explore Uplistsikhe - a remarkable Iron Age rock-hewn city of carved halls, secret tunnels, ancient wine cellars, and sunlit cliffside terraces overlooking the Mtkvari River. Return to Tbilisi in the late afternoon.\nOvernight in Tbilisi.\n\nFarewell Breakfast & Tbilisi Airport Transfer: Enjoy a final breakfast at your hotel followed by your private transfer to Tbilisi International Airport.",
    "costIncludes": [
      "Pick-up and drop-off transfers at Tbilisi International Airport",
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "6 nights hotel accommodation (Tbilisi, Kazbegi, and Bakuriani - twin or double rooms)",
      "Daily breakfast at the hotels",
      "Professional local guide throughout the tour",
      "4WD vehicle ascent to Gergeti Trinity Church in Kazbegi"
    ],
    "costExcludes": [
      "International flight tickets",
      "Lunches, dinners, and optional wine tastings",
      "Optional activities (Bakuriani toboggan, Borjomi 4WD jeeps, ski passes, entrance tickets)",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "Is this tour physically demanding?",
        "a": "Not at all! All long distances are covered in a comfortable vehicle and Gergeti Trinity Church is reached by 4WD. Expect easy walking through city parks, monastery grounds, and Uplistsikhe's rock paths, making it great for families and all ages."
      },
      {
        "q": "What determines the final price (from $580 per person)?",
        "a": "The starting rate of $580 per person depends on your group size (1 to 8 travelers), hotel standard, and travel season. Reach out with your dates for an exact quote."
      },
      {
        "q": "Is Bakuriani worth visiting outside the winter ski season?",
        "a": "Absolutely! In spring, summer, and autumn, Bakuriani is beloved for cool pine-forest air, scenic cable cars, the mountain toboggan ride, cycling, and family-friendly alpine trails."
      },
      {
        "q": "What should we pack for this 7-day mountain circuit?",
        "a": "Pack comfortable walking shoes with good grip (helpful on Uplistsikhe's smooth stone slopes), layered clothing, a warm windproof jacket for Kazbegi and Bakuriani evenings, and modest attire for churches."
      },
      {
        "q": "Can we customize the hotels or add Rabati Castle / Kakheti?",
        "a": "Yes, our private itineraries are flexible. We can easily add a side trip to Rabati Castle from Bakuriani or extend your stay with a day in Kakheti wine country."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/ananuri-zhinvali.webp",
    "images": [
      "/images/tours/georgia-cultural/ananuri-zhinvali.webp",
      "/images/tours/georgia-cultural/gergeti-kazbek.webp",
      "/images/tours/georgia-cultural/borjomi-forest.webp",
      "/images/tours/georgia-cultural/bakuriani-pines.webp",
      "/images/tours/georgia-cultural/uplistsikhe-caves.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/tbilisi-kazbegi-borjomi-bakuriani/"
  },
  {
    "id": "6223",
    "slug": "batumi-mestia",
    "title": "Batumi, Makhuntseti & Svaneti: 7-Day Black Sea to Ushguli Tour",
    "excerpt": "Travel from Batumi's palm-lined Black Sea coast and Adjara's waterfalls up into Upper Svaneti's medieval watchtowers and UNESCO-listed Ushguli.",
    "overview": "Experience Georgia's most dramatic contrast in a single 7-day journey from Batumi - rising from subtropical Black Sea palms and waterfalls into the glacier-ringed valleys of Upper Svaneti, home to medieval stone defense towers and centuries-old mountain traditions.\n\nBegin along the Black Sea coast exploring Batumi's modern skyline, 108-hectare Botanical Garden, and the waterfalls and medieval stone bridge of mountainous Adjara. Then journey north along the dramatic Enguri Gorge to Mestia, where dedicated 4WD vehicles carry you into high-mountain overlooks and out to UNESCO-listed Ushguli (2,100 m) beneath snow-capped Mount Shkhara - Georgia's highest peak - with welcoming Svan guesthouses and warm kubdari waiting at every turn.\n\nHighlights\n- Batumi seaside city tour: Ali and Nino sculpture, Alphabet Tower, Europe Square, and Botanical Garden\n- Mountainous Adjara day trip to Makhuntseti Waterfall, Queen Tamar's arched bridge, and Adjarian cuisine\n- Scenic overland ascent through the turquoise Enguri Dam reservoir into Upper Svaneti\n- Included 4WD mountain excursion around Mestia's medieval stone towers and alpine viewpoints\n- Full-day 4WD journey to UNESCO World Heritage Ushguli beneath towering Mount Shkhara (5,193 m)\n- Authentic Svan hospitality and local specialties including traditional kubdari meat pie",
    "duration": "7 days / 6 nights",
    "price": 590,
    "priceLabel": {
      "en": "From $590",
      "ka": "590$-დან"
    },
    "currency": "USD",
    "minPax": "1",
    "maxPax": "6",
    "destinations": [
      "Adjara",
      "Svaneti"
    ],
    "activities": [
      "Cultural Sightseeing",
      "4WD Mountain Scenery"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Sea to Mountains"
    ],
    "itinerary": "Batumi City Tour & Subtropical Botanical Garden: After breakfast at your hotel, explore Georgia's vibrant Black Sea capital. Stroll past the moving Ali and Nino sculpture, the Alphabet Tower, and Europe Square, and visit the lush 108-hectare Batumi Botanical Garden terraced above the sea with flora from across the globe.\nOvernight in Batumi.\n\nMountainous Adjara - Makhuntseti Waterfall & Arched Stone Bridge: After breakfast, drive about an hour into the green gorges of mountainous Adjara to visit Makhuntseti Waterfall and the graceful medieval Queen Tamar arched stone bridge. Enjoy free time for optional local adventures - mountain jeeps, ziplining, buggies, or boating - followed by traditional Adjarian cuisine at a scenic local restaurant.\nOvernight in Batumi.\n\nScenic Drive from the Black Sea to Mestia (Upper Svaneti): After breakfast, depart the coast and climb steadily into the Greater Caucasus along the spectacular Enguri River Gorge and turquoise Enguri Reservoir. Arrive in Mestia (1,500 m), the historic heart of Upper Svaneti, surrounded by medieval stone watchtowers and snow-dusted peaks.\nOvernight in Mestia.\n\nMestia 4WD Mountain Discovery & Svaneti Heritage: After breakfast, meet your dedicated 4WD vehicle right at your hotel for an unforgettable day exploring the alpine ridges, glaciers, and historic villages surrounding Mestia. Enjoy panoramic Caucasus views, wander beneath centuries-old Svan koshkebi towers, and sample warm kubdari in a cozy local cafe.\nOvernight in Mestia.\n\nUNESCO Ushguli 4WD Expedition Beneath Mount Shkhara: After breakfast, travel by 4WD along the high mountain road to Ushguli (2,100 m) - a UNESCO World Heritage ensemble of four fortified stone villages sitting at the foot of glaciated Mount Shkhara (5,193 m). Explore the ancient Lamaria Church, cobbled lanes, and timeless tower silhouettes before returning to Mestia in the late afternoon.\nOvernight in Mestia.\n\nReturn Drive Through the Enguri Gorge to Batumi: After breakfast, enjoy one last morning breath of crisp Svaneti air before descending back through the mountain gorges to the Black Sea coast. Arrive in Batumi with free evening time along the illuminated boulevard.\nOvernight in Batumi.\n\nFarewell Breakfast & Batumi Airport Transfer: Enjoy breakfast at your hotel followed by your private transfer to Batumi International Airport.",
    "costIncludes": [
      "Pick-up and drop-off transfers at Batumi International Airport",
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "6 nights hotel accommodation (3 nights in Batumi, 3 nights in Mestia - twin or double rooms)",
      "Daily breakfast at the hotels",
      "Professional local guide throughout the tour",
      "4WD vehicle excursions in Mestia and Ushguli"
    ],
    "costExcludes": [
      "International flight tickets",
      "Lunches, dinners, and optional wine tastings",
      "Optional activities (Botanical Garden electric shuttle, Makhuntseti zipline/buggies, museum tickets)",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "Is the road to Mestia and Ushguli safe and comfortable?",
        "a": "Yes! The road from Batumi to Mestia is paved and scenic, and for all high-mountain routes around Mestia and out to Ushguli we switch to reliable 4WD vehicles with experienced local mountain drivers."
      },
      {
        "q": "What determines the starting price of $590 per person?",
        "a": "The starting price of $590 per person depends on your group size (1 to 6 travelers), hotel category in Batumi and Mestia, and travel season. Contact us with your dates for an exact quote."
      },
      {
        "q": "Do I need hiking experience for Mestia and Ushguli?",
        "a": "No hiking experience is required - our 4WD vehicles bring you close to every major viewpoint and village. Short, gentle walks are all that is needed to enjoy the towers, churches, and mountain vistas."
      },
      {
        "q": "What should I pack for both Batumi and high-altitude Svaneti?",
        "a": "Pack light summer clothes for the Black Sea coast plus a warm jacket, comfortable walking shoes, and a light rain shell for Upper Svaneti, where evenings at 1,500-2,100 m stay crisp even in July and August."
      },
      {
        "q": "When is the best season for this Batumi to Svaneti tour?",
        "a": "May through October is ideal for combining Batumi's coast with easy 4WD access to Ushguli. Late spring wildflowers and golden October foliage in Svaneti are especially photogenic."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/mestia-twilight.webp",
    "images": [
      "/images/tours/georgia-cultural/mestia-twilight.webp",
      "/images/tours/georgia-cultural/batumi-skyline.webp",
      "/images/tours/georgia-cultural/makhuntseti-bridge.webp",
      "/images/tours/georgia-cultural/mestia-towers.webp",
      "/images/tours/georgia-cultural/ushguli-shkhara.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/batumi-mestia/"
  },
  {
    "id": "6221",
    "slug": "batumi-borjomi-bakuriani",
    "title": "Batumi, Martvili, Borjomi & Bakuriani: 7-Day Coast, Canyons & Mountains Tour",
    "excerpt": "Loop from Batumi's Black Sea coast through Petra Fortress and emerald Martvili Canyon into Borjomi's mineral forests, Bakuriani resort, and Rabati Castle.",
    "overview": "Starting and ending on the sunlit Black Sea coast, this 7-day circular journey takes you across the full spectrum of western and southern Georgia - from botanical gardens and coastal ruins to emerald canyons, evergreen spa towns, and a 12th-century multicultural fortress.\n\nBegin in Batumi with its moving Ali and Nino sculpture and 108-hectare Botanical Garden, then travel inland via cliffside Petra Fortress and Shekvetili's Musicians' Park to explore Martvili Canyon by trail and 4WD. Ascend into the cool pine forests of Borjomi and Bakuriani (1,700 m) for 4WD panoramic overlooks, a mountain rail toboggan ride, and a visit to majestic Rabati Castle in Akhaltsikhe before returning to Batumi for a relaxing finale.\n\nHighlights\n- Batumi highlights: kinetic Ali and Nino sculpture and 108-hectare Batumi Botanical Garden\n- Coastal heritage & art: 6th-century Petra Fortress ruins and Shekvetili Musicians' Park\n- Emerald waterfalls of Martvili Canyon with included 4WD exploration\n- Borjomi Central Park mineral springs and included 4WD mountain panorama excursion\n- Two refreshing nights in Bakuriani resort (1,700 m) with mountain rail toboggan ride\n- 12th-century Rabati Castle in Akhaltsikhe: church, mosque, synagogue, towers, and gardens",
    "duration": "7 days / 6 nights",
    "price": 560,
    "priceLabel": {
      "en": "From $560",
      "ka": "560$-დან"
    },
    "currency": "USD",
    "minPax": "2",
    "maxPax": "8",
    "destinations": [
      "Adjara",
      "Imereti",
      "Samtskhe-Javakheti"
    ],
    "activities": [
      "Cultural Sightseeing",
      "Nature & Canyons"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Coast & Resorts"
    ],
    "itinerary": "Batumi City Tour - Ali & Nino and Botanical Garden: Begin your coastal adventure at Batumi's seaside promenade and the iconic Ali and Nino kinetic sculpture, inspired by the 1937 novel of love and separation where the two towering figures glide together and part again. Continue to the 108-hectare Batumi Botanical Garden perched above the Black Sea, where plants from Asia, the Americas, Australia, and the Mediterranean flourish side by side (optional electric shuttle and coastal zipline available, with seamless pickup coordinated by your driver at the garden exit).\nOvernight in Batumi.\n\nBlack Sea Coast to Kutaisi - Petra Fortress & Musicians' Park: After breakfast, journey north toward historic Kutaisi. Stop at 6th-century Petra Fortress for a scenic 20-30 minute walk among Byzantine-era ramparts overlooking the Black Sea, then stroll through Shekvetili Musicians' Park where sculptures of Georgian and world music legends play melodies as you pass. Arrive in Kutaisi in the evening.\nOvernight in Kutaisi.\n\nMartvili Canyon Trails & 4WD Waterfall Adventure: After breakfast, head into lush Samegrelo to explore Martvili Canyon. Walk the scenic cliffside trails overlooking cascading turquoise pools (optional boat ride and zipline available), then explore surrounding waterfalls and hidden valley trails aboard an included 4WD vehicle.\nOvernight in Kutaisi.\n\nKutaisi to Borjomi Mineral Park (4WD Views) & Bakuriani: After breakfast, drive east into the evergreen gorges of Samtskhe-Javakheti. Stroll through Borjomi Central Park, sample warm natural mineral water from the source, and ride included 4WD vehicles to forested mountain viewpoints overlooking the valley before settling into the mountain resort of Bakuriani (1,700 m).\nOvernight in Bakuriani.\n\nBakuriani Mountain Toboggan & Akhaltsikhe Rabati Castle: After breakfast, enjoy an exhilarating ride on Bakuriani's rail-mounted alpine toboggan, then travel to Akhaltsikhe to explore 12th-century Rabati Castle - an unforgettable fortified hilltop complex featuring a medieval church, mosque, synagogue, historical museum, gardens, and panoramic towers.\nOvernight in Bakuriani.\n\nReturn Drive to Batumi & Seaside Leisure: After breakfast, enjoy a scenic drive back down from the mountains to the Black Sea coast, with free time for shopping at Batumi Mall and a farewell evening along the waterfront.\nOvernight in Batumi.\n\nFarewell Breakfast & Batumi Airport Transfer: Enjoy breakfast at your hotel followed by your comfortable transfer to Batumi International Airport.",
    "costIncludes": [
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "6 nights hotel accommodation (Batumi, Kutaisi, and Bakuriani - twin or double rooms)",
      "Daily breakfast at the hotels",
      "Bottled mineral water",
      "Professional local guide throughout the tour",
      "4WD vehicle excursions in both Martvili and Borjomi"
    ],
    "costExcludes": [
      "International flight tickets",
      "Lunches, dinners, and optional wine tastings",
      "Optional activities (Botanical shuttle, Martvili boat/zipline, Bakuriani toboggan, entrance tickets)",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "Is this Batumi to Bakuriani loop good for families?",
        "a": "Yes! With gentle walking trails, the Musicians' Park, Martvili Canyon boats, Borjomi Central Park, and the Bakuriani rail toboggan, this is one of our most enjoyable family itineraries."
      },
      {
        "q": "What determines the starting price of $560 per person?",
        "a": "The starting rate of $560 per person depends on your group size (2 to 8 guests), hotel tier, and travel season. Reach out with your preferred dates for a personalized quote."
      },
      {
        "q": "Are 4WD excursions really included in both Martvili and Borjomi?",
        "a": "Yes, both the 4WD waterfall exploration in Martvili and the 4WD panoramic ridge excursion in Borjomi are included in your package."
      },
      {
        "q": "What should I pack for the coast, canyon, and mountains?",
        "a": "Bring light coastal clothing for Batumi, comfortable non-slip walking shoes for Martvili and Petra Fortress, and a sweater or light jacket for cool mountain evenings in Bakuriani."
      },
      {
        "q": "Can we add Batumi Airport transfers or Prometheus Cave?",
        "a": "Absolutely! We can add private airport pick-up/drop-off in Batumi and easily include Prometheus Cave on Day 3 alongside Martvili Canyon."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/batumi-skyline.webp",
    "images": [
      "/images/tours/georgia-cultural/batumi-skyline.webp",
      "/images/tours/georgia-cultural/petra-fortress.webp",
      "/images/tours/georgia-cultural/borjomi-park.webp",
      "/images/tours/georgia-cultural/bakuriani-pines.webp",
      "/images/tours/georgia-cultural/rabati-dusk.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/batumi-borjomi-bakuriani/"
  },
  {
    "id": "6219",
    "slug": "batumi-svaneti",
    "title": "Batumi to Svaneti: 5-Day Mestia & UNESCO Ushguli Mountain Tour",
    "excerpt": "A focused 5-day high-mountain adventure from Batumi into Upper Svaneti - three nights in Mestia, 4WD alpine ridges, and UNESCO-listed Ushguli.",
    "overview": "Escape straight from the subtropical Black Sea coast into Georgia's most legendary alpine sanctuary on this focused 5-day Batumi to Svaneti tour. With three consecutive nights based in Mestia, you have ample time to explore Svaneti's medieval watchtowers, glacier-fed valleys, and Europe's highest continuously inhabited mountain villages without rushing.\n\nAscend the dramatic Enguri Gorge from Batumi to Mestia (1,500 m), spend a full day exploring the peaks and viewpoints around Mestia by 4WD, and journey by 4WD to UNESCO World Heritage Ushguli (2,100 m) beneath the towering glacier wall of Mount Shkhara (5,193 m). Return to Batumi for a final coastal evening, souvenir shopping, and a smooth airport transfer.\n\nHighlights\n- Scenic overland climb from Batumi through turquoise Enguri Reservoir into Upper Svaneti\n- Three comfortable alpine nights in Mestia surrounded by medieval Svan stone towers\n- Full-day 4WD mountain adventure exploring alpine viewpoints and valleys around Mestia\n- Full-day 4WD excursion to UNESCO-listed Ushguli beneath Mount Shkhara (5,193 m)\n- Authentic Svan hospitality, cozy mountain cafes, and traditional kubdari\n- Relaxing return night in Batumi with seaside strolls and souvenir shopping",
    "duration": "5 days / 4 nights",
    "price": 440,
    "priceLabel": {
      "en": "From $440",
      "ka": "440$-დან"
    },
    "currency": "USD",
    "minPax": "1",
    "maxPax": "10",
    "destinations": [
      "Adjara",
      "Svaneti"
    ],
    "activities": [
      "4WD Mountain Scenery",
      "Cultural Sightseeing"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [
      "Multi-Day Tours",
      "Svaneti & Ushguli"
    ],
    "itinerary": "Batumi to Upper Svaneti (Mestia) via Enguri Gorge: Depart Batumi after breakfast and follow the dramatic mountain highway climbing past the emerald waters of Enguri Reservoir into the heart of the Greater Caucasus. Arrive in Mestia (1,500 m), check into your hotel, and take an evening stroll beneath illuminated medieval Svan towers.\nOvernight in Mestia.\n\nMestia 4WD Alpine Discovery & Svan Towers: After breakfast, your dedicated 4WD vehicle picks you up directly from your hotel to explore the breathtaking mountains, valleys, and panoramic overlooks surrounding Mestia. Discover centuries-old Svan architecture, soak in crisp glacier air, and enjoy traditional Svan cuisine including kubdari.\nOvernight in Mestia.\n\nFull-Day 4WD Expedition to UNESCO Ushguli: After breakfast, head out by 4WD deeper into Upper Svaneti to explore Ushguli (2,100 m) - a timeless UNESCO World Heritage community of medieval stone watchtowers framed by snow-clad Mount Shkhara (5,193 m). Wander historic village lanes, visit hilltop Lamaria Church, and capture unforgettable mountain photos before returning to Mestia.\nOvernight in Mestia.\n\nScenic Descent from Svaneti Back to Batumi: After breakfast, bid farewell to the Caucasus peaks and descend through the dramatic Enguri Gorge back toward the Black Sea coast. Arrive in Batumi with a free evening to enjoy the boulevard and sea breeze.\nOvernight in Batumi.\n\nBatumi Leisure, Shopping & Airport Transfer: After breakfast, enjoy relaxed free time in Batumi for local markets, souvenirs, or coffee by the sea before your comfortable transfer to Batumi International Airport.",
    "costIncludes": [
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "4 nights hotel accommodation (3 nights in Mestia, 1 night in Batumi - twin or double rooms)",
      "Daily breakfast at the hotels",
      "Bottled mineral water",
      "Professional local guide throughout the tour",
      "4WD vehicle excursions in Mestia and Ushguli"
    ],
    "costExcludes": [
      "International flight tickets",
      "Lunches, dinners, and optional wine tastings",
      "Museum tickets and optional cable car rides (Hatsvali)",
      "Travel insurance",
      "Single room supplement",
      "Personal expenses and services not listed in the itinerary"
    ],
    "faqs": [
      {
        "q": "How is this 5-day Batumi-Svaneti tour different from the 7-day Batumi-Mestia tour?",
        "a": "This 5-day route takes you straight into Upper Svaneti for three full nights in Mestia and Ushguli, whereas the 7-day version adds two extra days sightseeing in Batumi, the Botanical Garden, and Makhuntseti Waterfall."
      },
      {
        "q": "What affects the starting price of $440 per person?",
        "a": "The starting price of $440 per person depends on your group size (1 to 10 travelers), preferred hotel category, and travel season. Message us with your dates for an exact quote."
      },
      {
        "q": "Do I need trekking gear or high fitness for this tour?",
        "a": "No - this is a comfortable sightseeing and 4WD scenic tour rather than a multi-day trek. Short walks through Mestia and Ushguli are easy for most travelers."
      },
      {
        "q": "What should I pack for Upper Svaneti?",
        "a": "Bring sturdy walking shoes, sunglasses, a warm fleece or light down jacket for crisp evenings at 1,500-2,100 m, and a rain jacket for fast-changing mountain weather."
      },
      {
        "q": "When is the best time to visit Svaneti from Batumi?",
        "a": "Late May through October offers the best road access to Ushguli, wildflower meadows in summer, and brilliant golden autumn colors in September and October."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/ushguli-shkhara.webp",
    "images": [
      "/images/tours/georgia-cultural/ushguli-shkhara.webp",
      "/images/tours/georgia-cultural/batumi-boulevard.webp",
      "/images/tours/georgia-cultural/mestia-towers.webp",
      "/images/tours/georgia-cultural/mestia-twilight.webp",
      "/images/tours/georgia-cultural/ushguli-valley.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/batumi-svaneti/"
  },
  {
    "id": "6217",
    "slug": "10-day-georgia-tour",
    "title": "10-Day Grand Georgia Tour: Tbilisi, Kakheti, Kazbegi, Borjomi & Batumi",
    "excerpt": "Georgia's ultimate coast-to-Caucasus loop - uniting Old Tbilisi, Kakheti wine valleys, high-altitude Kazbegi, ancient Mtskheta, Borjomi, Rabati Castle, Batumi, and Imereti's canyons.",
    "overview": "Experience the full majesty of Georgia from east to west in one seamless 10-day grand journey. Thoughtfully paced to showcase the country's greatest cultural, culinary, mountain, and coastal treasures, this flagship route connects seven distinct regions - with airport transfers, hotels, daily breakfasts, 4WD mountain rides, and major entrance tickets already taken care of.\n\nBegin in vibrant Tbilisi, raise a glass in Kakheti's sunlit wine valleys, and ascend the Greater Caucasus to Gergeti Trinity Church (2,170 m). Continue through UNESCO-listed Mtskheta into the evergreen forests of Borjomi and Bakuriani and the fairy-tale ramparts of Rabati Castle, before descending to Batumi's Black Sea promenade, mountainous Adjara, coastal Petra Fortress, Prometheus Cave, and emerald Martvili Canyon.\n\nHighlights\n- Tbilisi and Mtskheta - Georgia's lively capital, Narikala cable car, and UNESCO spiritual heritage\n- Kakheti wine country - Bodbe Monastery, hilltop Sighnaghi, and Kvareli wine tasting\n- Greater Caucasus in Kazbegi - Zhinvali Reservoir, Ananuri Fortress, Gudauri, and 4WD to Gergeti Trinity Church (2,170 m)\n- Samtskhe-Javakheti highlands - Borjomi Central Park (with 4WD views), Bakuriani resort, and medieval Rabati Castle\n- Black Sea & mountainous Adjara - Batumi boulevard, Ali and Nino, Makhuntseti Waterfall, and Queen Tamar's bridge\n- West Georgia wonders - coastal Petra Fortress, Musicians' Park, Prometheus Cave, and Martvili Canyon",
    "duration": "10 days / 9 nights",
    "price": 680,
    "currency": "USD",
    "priceLabel": {
      "en": "From $680",
      "ka": "680$-დან"
    },
    "pricingTiers": [
      { "minParticipants": 2, "maxParticipants": 2, "perPersonUsd": 1350 },
      { "minParticipants": 3, "maxParticipants": 5, "perPersonUsd": 980 },
      { "minParticipants": 6, "maxParticipants": 10, "perPersonUsd": 790 },
      { "minParticipants": 11, "maxParticipants": 15, "perPersonUsd": 680 }
    ],
    "minPax": "2",
    "maxPax": "15",
    "destinations": [
      "Tbilisi",
      "Kakheti",
      "Kazbegi",
      "Samtskhe-Javakheti",
      "Adjara",
      "Imereti",
      "Samegrelo"
    ],
    "activities": [
      "Cultural Sightseeing",
      "Wine Tasting",
      "Nature & Canyons"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [
      "Multi-Day Tours",
      "Grand Georgia"
    ],
    "itinerary": "Tbilisi City Tour - Old Town, Cable Car & Hilltop Views: After breakfast, begin your grand journey at Holy Trinity Cathedral (Sameba), stroll through Rike Park, and cross the Bridge of Peace. Glide by cable car up to Narikala Fortress and the Mother of Georgia statue, wander the atmospheric lanes of Old Tbilisi, and cap off the afternoon at Mtatsminda Park and peaceful Turtle Lake.\nOvernight in Tbilisi.\n\nKakheti Wine Country - Bodbe, Sighnaghi & Kvareli: Head east into Georgia's cradle of winemaking. Visit Bodbe Monastery for sweeping panoramas over the Alazani Valley, stroll the terracotta alleys and medieval walls of romantic Sighnaghi, and continue to Kvareli for a local Georgian wine experience.\nOvernight in Tbilisi.\n\nGeorgian Military Highway & Kazbegi (Gergeti Trinity Church): Travel north into the dramatic Greater Caucasus along the Georgian Military Highway - stopping at turquoise Zhinvali Reservoir, medieval Ananuri Fortress, and the Gudauri Friendship Monument. From Stepantsminda, transfer to 4WD vehicles to reach Gergeti Trinity Church (2,170 m) facing Mount Kazbek before returning to Tbilisi.\nOvernight in Tbilisi.\n\nSacred Mtskheta, Borjomi Park & Bakuriani Resort: Depart Tbilisi in the morning to explore UNESCO-listed Mtskheta (Jvari Monastery and Svetitskhoveli Cathedral). Continue southwest into the lush forests of Borjomi Central Park, take included 4WD vehicles to scenic mountain overlooks, and settle into the pine-scented resort town of Bakuriani.\nOvernight in Bakuriani.\n\nBakuriani Alpine Morning & Medieval Rabati Castle: Enjoy a relaxed morning in Bakuriani with free time for an optional mountain toboggan ride, then journey to Akhaltsikhe to explore Rabati Castle - a striking 12th-century fortress complex blending Georgian, Ottoman, and Oriental architecture.\nOvernight in Bakuriani.\n\nOverland Drive to the Black Sea & Batumi City Tour: Travel from the southern highlands down to Georgia's subtropical coast (approximately 4-5 hours). Upon arrival in Batumi, explore the palm-lined seaside boulevard, the kinetic Ali and Nino sculpture, the Alphabet Tower, and Europe Square.\nOvernight in Batumi.\n\nMountainous Adjara - Makhuntseti Waterfall & Arched Bridge: Venture one hour inland into green mountainous Adjara to admire Makhuntseti Waterfall and the historic Queen Tamar arched stone bridge. Enjoy free time for optional local activities and a hearty feast of authentic Adjarian cuisine.\nOvernight in Batumi.\n\nCoastal Drive to Kutaisi - Petra Fortress & Musicians' Park: Head north along the coast toward ancient Kutaisi, pausing at 6th-century Petra Fortress for a scenic 20-30 minute cliffside walk overlooking the sea and strolling through Shekvetili's Musicians' Park. Arrive in Kutaisi in the evening.\nOvernight in Kutaisi.\n\nPrometheus Cave & Emerald Martvili Canyon: Spend your final sightseeing day discovering western Georgia's karst marvels - walking through the illuminated stalactite chambers of Prometheus Cave and along the cliffside boardwalk of Martvili Canyon (optional canyon boat ride and zipline available).\nOvernight in Kutaisi.\n\nFarewell Breakfast & Airport Departure: Enjoy a final breakfast at your hotel, free time for last-minute souvenirs, and your included transfer to Kutaisi or Tbilisi International Airport.",
    "costIncludes": [
      "Airport transfers on arrival and departure (Tbilisi or Kutaisi)",
      "Comfortable air-conditioned transportation (minivan, minibus, or coach)",
      "9 nights hotel accommodation (twin or double rooms with daily breakfast)",
      "Professional local guide throughout the entire tour",
      "4WD transfers in Kazbegi (Gergeti) and Borjomi",
      "Main entrance tickets (Narikala cable car, Borjomi Park, Rabati Castle, Petra Fortress, Prometheus Cave, and Martvili Canyon)"
    ],
    "costExcludes": [
      "International airfare",
      "Lunches, dinners, and wine tastings",
      "Optional activities (Bakuriani toboggan, Martvili boat ride, zipline, and buggies)",
      "Travel insurance and single room supplement"
    ],
    "faqs": [
      {
        "q": "How does the group pricing table work for this 10-day tour?",
        "a": "Rates per person decrease as your private group grows - from $1,350 per person for 2 travelers down to $980 (3-5 guests), $790 (6-10 guests), and $680 per person for 11-15 guests."
      },
      {
        "q": "Are major entrance tickets already included?",
        "a": "Yes! Unlike many packages, this 10-day tour already includes entrance tickets for the Narikala cable car, Borjomi Park, Rabati Castle, Petra Fortress, Prometheus Cave, and Martvili Canyon, plus 4WD rides in Kazbegi and Borjomi."
      },
      {
        "q": "Which airport should we fly into and out of?",
        "a": "We recommend arriving in Tbilisi and departing from either Kutaisi or Tbilisi International Airport - both departure transfer options are supported on Day 10."
      },
      {
        "q": "What should we pack for a 10-day coast-to-mountains trip across Georgia?",
        "a": "Pack versatile layers: comfortable walking shoes, a warm jacket for Kazbegi (2,170 m) and Bakuriani evenings, light clothing for Batumi, and modest attire for churches and monasteries."
      }
    ],
    "featuredImage": "/images/tours/georgia-cultural/rabati-dusk.webp",
    "images": [
      "/images/tours/georgia-cultural/rabati-dusk.webp",
      "/images/tours/georgia-cultural/gergeti-kazbek.webp",
      "/images/tours/tbilisi-kakheti/tbilisi-kakheti-02.webp",
      "/images/tours/georgia-cultural/batumi-ali-nino.webp",
      "/images/tours/georgia-cultural/martvili-canyon.webp"
    ],
    "url": "/tours/10-day-georgia-tour"
  },
  {
    "id": "9001",
    "slug": "winter-activities-in-georgia",
    "title": "Winter Activities in Georgia - Skiing, Rafting & Canyoning",
    "excerpt": "An 8-day winter adventure combining skiing in Svaneti (Hatsvali and Tetnuldi), winter rafting on the Rioni River at the foot of snowy Khvamli Mountain, and extreme canyoning in Tkhopra Canyon.",
    "overview": "An 8-day winter adventure combining skiing in Svaneti (Hatsvali and Tetnuldi), winter rafting on the Rioni River at the foot of snowy Khvamli Mountain, and extreme canyoning in Tkhopra Canyon.\n\nHighlights\n- 4 days of skiing and freeriding in Svaneti - Hatsvali, Tetnuldi, Zabeshi, Adishi, and Ushguli\n- Winter rafting on the Rioni River (15 km, Class II, full neoprene gear included)\n- Extreme canyoning in Samegrelo at Tkhopra Canyon (highest waterfall 55 m)\n- Authentic Svanetian and Imeretian cuisine, local wine, and certified instructors",
    "duration": "8 Days, 7 Nights",
    "price": null,
    "currency": "USD",
    "priceLabel": {
      "en": "Price on request",
      "ka": "ფასი შეთანხმებით"
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Svaneti",
      "Racha-Lechkhumi",
      "Samegrelo"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "Transfer to Mestia: Airport pickup (Kutaisi, Tbilisi, or Batumi) and transfer to Mestia. Check-in at a local hotel (4 nights with breakfast). Overnight in Mestia.\n\nHatsvali Ski Resort: Full day skiing at Hatsvali Ski Resort with panoramic views of the Caucasus. Overnight in Mestia.\n\nTetnuldi - Zabeshi Village: Transfer to Tetnuldi Ski Resort (2,000 m), ascent by lifts, and descent to Zabeshi village (1,600 m). Return and overnight in Mestia.\n\nTetnuldi - Adishi - Ushguli: Ascent at Tetnuldi and descent to Adishi village (2,000 m), followed by a drive to Ushguli. Return and overnight in Mestia.\n\nMestia - Kutaisi: Breakfast, check-out, and transfer from Mestia to Kutaisi (departure by 14:00). Check-in and overnight in Kutaisi.\n\nWinter Rafting on Rioni River: Transfer to Racha-Lechkhumi (70 km from Kutaisi). Safety briefing and full winter gear (neoprene wetsuit and boots, helmet, life jacket). 15 km rafting descent on the Rioni River (Class II, easy-medium, 2 hours), followed by a light lunch with Georgian wine and chacha. Overnight in Kutaisi.\n\nCanyoning in Tkhopra Canyon (Samegrelo): Transfer to Salkhino village (70 km, 1.5 hours from Kutaisi). 30-minute hike and challenging canyoning descent with 2 internationally certified guides (5-6 hours, highest waterfall 55 m). Full technical gear and energy snacks included - bring only your own sneakers. Overnight in Kutaisi.\n\nDeparture: Breakfast at the hotel and transfer to Kutaisi International Airport.",
    "costIncludes": [
      "All airport and internal transfers",
      "Hotels with breakfast - 4 nights in Mestia, 3 nights in Kutaisi",
      "Winter rafting in Racha-Lechkhumi with full gear and lunch",
      "Canyoning in Samegrelo with 2 certified guides, full technical gear, and energy snacks"
    ],
    "costExcludes": [
      "International flights and travel insurance",
      "Lunches and dinners (except as mentioned)",
      "Ski passes and ski equipment rental"
    ],
    "faqs": [],
    "featuredImage": "",
    "images": [],
    "url": "/tours/winter-activities-in-georgia"
  },
  {
    "id": "9002",
    "slug": "rafting-in-kutaisi-city",
    "title": "Rafting in Kutaisi City - Rioni River",
    "excerpt": "A 5 km urban rafting descent on the Rioni River right through the historic heart of Kutaisi - ideal for beginners. In 25 exciting minutes on the water, see the city from a completely new perspective, passing ancient river structures and iconic 19th-century overhanging balconies.",
    "overview": "A 5 km urban rafting descent on the Rioni River right through the historic heart of Kutaisi - ideal for beginners. In 25 exciting minutes on the water, see the city from a completely new perspective, passing ancient river structures and iconic 19th-century overhanging balconies.\n\nHighlights\n- Historic Kutaisi from a fresh perspective - 19th-century balconies and river cliffs\n- 5 km route (approx. 25 min on water) - short, lively, and beginner-friendly\n- IRF-certified rafting instructors and full international-standard equipment\n- Best season - March 15 to August 1 (available in other periods upon request)",
    "duration": "1 Day (25 min on water)",
    "price": 25,
    "currency": "USD",
    "priceLabel": {
      "en": "From $25",
      "ka": "$25-დან"
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Imereti",
      "Kutaisi"
    ],
    "activities": [
      "Rafting"
    ],
    "tripTypes": [
      "Day Tours"
    ],
    "difficulty": "Easy - Beginner-friendly",
    "tags": [],
    "itinerary": "Pickup & Safety Briefing: Pickup from your accommodation in Kutaisi and transfer to the starting point. Fitting full gear and a thorough safety briefing with an IRF-certified instructor.\n\nRioni River Descent (5 km): A lively 25-minute descent through the most scenic part of the city. Suitable for beginners and families (children must be accompanied by an adult).\n\nFinish & Drop-off: Change into dry clothes and transfer back to your accommodation in Kutaisi. Recommended to bring a towel, a dry bag for personal items, and sunscreen.",
    "costIncludes": [
      "Pick-up and drop-off within Kutaisi",
      "Full rafting equipment - neoprene suit, neoprene socks, life jacket, and helmet",
      "Professional IRF-certified rafting instructor"
    ],
    "costExcludes": [
      "Travel insurance",
      "Meals and accommodation",
      "Additional services"
    ],
    "faqs": [],
    "featuredImage": "",
    "images": [],
    "url": "/tours/rafting-in-kutaisi-city"
  },
  {
    "id": "9003",
    "slug": "rafting-in-racha-lechkhumi",
    "title": "Rafting in Racha-Lechkhumi - Rioni River",
    "excerpt": "A full-day rafting adventure on the Rioni River from Chrebalo to Nikordziri (55 km from Kutaisi) - passing Tvishi Canyon, Gvirishi Waterfall, and finishing near Nikordziri Waterfall at the foot of Khvamli Mountain. No prior rafting experience required.",
    "overview": "A full-day rafting adventure on the Rioni River from Chrebalo to Nikordziri (55 km from Kutaisi) - passing Tvishi Canyon, Gvirishi Waterfall, and finishing near Nikordziri Waterfall at the foot of Khvamli Mountain. No prior rafting experience required.\n\nHighlights\n- Route from Chrebalo to Nikordziri - 25 km (Spring) / 16 km (Summer), 2-3 hours on the water\n- Scenic stops - Tvishi Canyon, Gvirishi Waterfall, Nikordziri Waterfall, and Khvamli Mountain\n- IRF-certified guides and full equipment (neoprene suit, boots, helmet, life jacket, waterproof phone bag)\n- Open year-round with daily scheduled departures upon booking",
    "duration": "1 Day (2-3 hrs on water)",
    "price": 95,
    "currency": "USD",
    "priceLabel": {
      "en": "From $95",
      "ka": "$95-დან"
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Racha-Lechkhumi"
    ],
    "activities": [
      "Rafting"
    ],
    "tripTypes": [
      "Day Tours"
    ],
    "difficulty": "Easy - Medium (season-dependent)",
    "tags": [],
    "itinerary": "Departure from Kutaisi (10:00): Pickup from your accommodation in Kutaisi and scenic drive to Racha-Lechkhumi (approx. 1.5 hours). Short break at the adventure base camp.\n\nBriefing & Rioni River Descent: Transfer to the starting point in Chrebalo village, gear fitting, and safety briefing with IRF-certified guides. 2-3 hours of lively rafting through Tvishi Canyon and Lechkhumi Valley.\n\nRelaxation & Return (19:00-20:00): Time to swim, relax, and take photos at Nikordziri Waterfall (optional barbecue picnic at camp). Return transfer to Kutaisi in the evening. Bring a swimsuit, towel, and sunscreen.",
    "costIncludes": [
      "Rafting tour on the Rioni River (Racha-Lechkhumi)",
      "Round-trip transportation from Kutaisi",
      "Full equipment - neoprene suit and boots, helmet, life jacket, waterproof phone bags",
      "Licensed International Rafting Federation (IRF) guides"
    ],
    "costExcludes": [
      "Overnight accommodation",
      "Barbecue picnic at camp (optional - $18 per person)",
      "Alcoholic drinks and additional services"
    ],
    "faqs": [],
    "featuredImage": "",
    "images": [],
    "url": "/tours/rafting-in-racha-lechkhumi"
  },
  {
    "id": "9004",
    "slug": "canyoning-dzmuisi-canyon",
    "title": "Dzmuisi Canyon Adventure - Canyoning in Imereti",
    "excerpt": "A raw, high-intensity canyoning route near Dzmuisi village in Imereti (55 km from Kutaisi) along the Lekhidari River. Covering 1.5 km with a 400-meter vertical drop, 12 waterfalls, and 8 technical rappels, it is one of the most thrilling canyoning routes in Georgia.",
    "overview": "A raw, high-intensity canyoning route near Dzmuisi village in Imereti (55 km from Kutaisi) along the Lekhidari River. Covering 1.5 km with a 400-meter vertical drop, 12 waterfalls, and 8 technical rappels, it is one of the most thrilling canyoning routes in Georgia.\n\nHighlights\n- 12 waterfalls, 8 technical rappels (highest - 20 m), 2 natural water slides, and 2 jumps\n- 400 m vertical drop over 1.5 km of wild terrain - high water level and powerful flows\n- 2 certified canyoning guides and full technical gear (5 mm wetsuits, harnesses, helmets, ropes)\n- 1-hour forest approach hike into the Imereti highlands",
    "duration": "1 Day (3.5-4 hrs in canyon)",
    "price": 108,
    "currency": "USD",
    "priceLabel": {
      "en": "From $108",
      "ka": "$108-დან"
    },
    "groupPriceLines": {
      "en": [
        "2 people - $325 per group (+ $15 photos)",
        "4 people - $540 per group (+ $20 photos)",
        "6 people - $715 per group (+ $25 photos)",
        "8 people - $865 per group (+ $45 photos)"
      ],
      "ka": [
        "2 ადამიანი - $325 ჯგუფზე (+ $15 ფოტოები)",
        "4 ადამიანი - $540 ჯგუფზე (+ $20 ფოტოები)",
        "6 ადამიანი - $715 ჯგუფზე (+ $25 ფოტოები)",
        "8 ადამიანი - $865 ჯგუფზე (+ $45 ფოტოები)"
      ]
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Imereti",
      "Dzmuisi"
    ],
    "activities": [
      "Canyoning"
    ],
    "tripTypes": [
      "Day Tours"
    ],
    "difficulty": "Hard - For fit, confident adventurers",
    "tags": [],
    "itinerary": "Transfer & Forest Approach: A 2-hour drive from Kutaisi into the Imereti highlands (Dzmuisi village, 55 km), followed by a 1-hour hike through untouched forest to reach the canyon entry.\n\nDzmuisi Canyon Descent (3.5-4 hours): Gear fitting, safety briefing, and 3.5-4 hours of non-stop canyoning with 2 certified guides - 12 waterfalls, 8 rappels (highest 20 m), 2 natural slides, and 2 jumps.\n\nFinish & Return: Change into dry clothes and transfer back to Kutaisi.",
    "costIncludes": [
      "2 certified canyoning guides",
      "Top-tier equipment - 5 mm wetsuits, helmets, harnesses, ropes, and safety gear",
      "Full technical setup for demanding canyon conditions"
    ],
    "costExcludes": [
      "Optional professional photo package ($15-$45 depending on group size)",
      "Travel insurance and meals"
    ],
    "faqs": [],
    "featuredImage": "/images/logo-mark.png",
    "images": [],
    "url": "/tours/canyoning-dzmuisi-canyon"
  },
  {
    "id": "9005",
    "slug": "canyoning-shkhmeri-canyon",
    "title": "Shkhmeri Canyon & Hidden Cave Expedition - Racha",
    "excerpt": "A unique blend of canyoning and subterranean exploration in Georgia's Racha region, starting at 1,700 m near Shkhmeri village. The route combines 7 waterfalls, 7 rappels, and a 300-meter limestone cave explored with headlamps, with a scenic stop at Shaori Lake on the way.",
    "overview": "A unique blend of canyoning and subterranean exploration in Georgia's Racha region, starting at 1,700 m near Shkhmeri village. The route combines 7 waterfalls, 7 rappels, and a 300-meter limestone cave explored with headlamps, with a scenic stop at Shaori Lake on the way.\n\nHighlights\n- 7 waterfalls and 7 rappels (max drop - 20 m) with a low, comfortable water level\n- Exploration of a raw, untouched 300-meter limestone cave with headlamps\n- 3-hour scenic drive from Kutaisi to Racha with a rest stop at Shaori Lake\n- Full canyoning and caving gear (5 mm wetsuits, headlamps), certified guides, and energy snacks",
    "duration": "1 Day (3-4 hrs in canyon & cave)",
    "price": 101,
    "currency": "USD",
    "priceLabel": {
      "en": "From $101",
      "ka": "$101-დან"
    },
    "groupPriceLines": {
      "en": [
        "2 people - $400 per group (+ $15 photos)",
        "4 people - $540 per group (+ $25 photos)",
        "6 people - $670 per group (+ $35 photos)",
        "8 people - $810 per group (+ $45 photos)"
      ],
      "ka": [
        "2 ადამიანი - $400 ჯგუფზე (+ $15 ფოტოები)",
        "4 ადამიანი - $540 ჯგუფზე (+ $25 ფოტოები)",
        "6 ადამიანი - $670 ჯგუფზე (+ $35 ფოტოები)",
        "8 ადამიანი - $810 ჯგუფზე (+ $45 ფოტოები)"
      ]
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Racha",
      "Shkhmeri"
    ],
    "activities": [
      "Canyoning"
    ],
    "tripTypes": [
      "Day Tours"
    ],
    "difficulty": "Medium - Suitable for adventurous beginners",
    "tags": [],
    "itinerary": "Scenic Drive to Racha & Shaori Lake: A 3-hour drive from Kutaisi through the Caucasus foothills with a rest stop at Shaori Lake, followed by a 30-minute hike through pristine alpine forest near Shkhmeri village (1,700 m).\n\nShkhmeri Canyon & 300 m Cave (3-4 hours): Gear fitting, safety briefing, and descent through 7 waterfalls (max drop 20 m), followed by exploring a 300-meter limestone cave with headlamps alongside certified guides.\n\nFinish & Return: Change into dry clothes and transfer back to Kutaisi.",
    "costIncludes": [
      "Full canyoning and caving equipment - 5 mm wetsuits, helmet, harness, ropes, and headlamps",
      "Certified canyoning guides for safety, support, and instruction",
      "Energetic food and snacks in the canyon"
    ],
    "costExcludes": [
      "Optional professional photo package ($15-$45 depending on group size)",
      "Travel insurance and main meals"
    ],
    "faqs": [],
    "featuredImage": "",
    "images": [],
    "url": "/tours/canyoning-shkhmeri-canyon"
  },
  {
    "id": "9006",
    "slug": "canyoning-lekhidari-canyon",
    "title": "Canyoning in Lekhidari Canyon - Imereti",
    "excerpt": "The ideal canyoning route for beginners and families in Imereti's Lekhidari River Valley (45 km from Kutaisi). An emerald green canyon with 8 waterfalls, a natural rock slide, and 5 rappels (max 15 m) - every jump is optional and can be safely bypassed using a rope descent.",
    "overview": "The ideal canyoning route for beginners and families in Imereti's Lekhidari River Valley (45 km from Kutaisi). An emerald green canyon with 8 waterfalls, a natural rock slide, and 5 rappels (max 15 m) - every jump is optional and can be safely bypassed using a rope descent.\n\nHighlights\n- 8 waterfalls - 5 rappels (max height - 15 m), 2 optional cliff jumps, and 1 natural rock slide\n- Accessible for beginners and families - every jump can be safely bypassed by rappelling\n- 4x4 transfer from Kutaisi and a light 20-30 minute forest hike to the canyon head\n- Premium technical gear (5 mm wetsuits), certified canyoning guides, and energy snacks",
    "duration": "1 Day (Full Day)",
    "price": 86,
    "currency": "USD",
    "priceLabel": {
      "en": "From $86",
      "ka": "$86-დან"
    },
    "groupPriceLines": {
      "ka": [
        "2 ადამიანი - $290 ჯგუფზე (+ $15 ფოტოები)",
        "4 ადამიანი - $430 ჯგუფზე (+ $25 ფოტოები)",
        "6 ადამიანი - $550 ჯგუფზე (+ $35 ფოტოები)",
        "8 ადამიანი - $690 ჯგუფზე (+ $45 ფოტოები)"
      ],
      "en": [
        "2 people - $290 per group (+ $15 photos)",
        "4 people - $430 per group (+ $25 photos)",
        "6 people - $550 per group (+ $35 photos)",
        "8 people - $690 per group (+ $45 photos)"
      ]
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Imereti",
      "Lekhidari Valley"
    ],
    "activities": [
      "Canyoning"
    ],
    "tripTypes": [],
    "difficulty": "Easy - Beginner & Family-friendly",
    "tags": [],
    "itinerary": "Departure from Kutaisi & Forest Hike: Scenic drive from Kutaisi in a comfortable 4x4 vehicle into the Imereti highlands (45 km), followed by a light 20-30 minute hike through dense forest to the head of the canyon.\n\nGear-up & Safety Training: Fitting professional gear (5 mm wetsuit, helmet, harness) and a thorough safety briefing with certified guides covering water movement, rappelling technique, and safety rules.\n\nCanyoning Adventure - 8 Waterfalls: Navigate 8 waterfalls through crystal-clear mountain pools - 5 rappels (up to 15 m), 2 optional cliff jumps, 1 natural rock toboggan slide, plus swimming and floating down the river.\n\nCanyon Exit & Return: Change into dry clothes, take a short rest to share impressions, and return to Kutaisi by 4x4 vehicle.",
    "costIncludes": [
      "Round-trip 4x4 transportation from Kutaisi",
      "Premium technical gear - 5 mm wetsuits, helmets, harnesses, and ropes",
      "Supervision and training by certified canyoning guides",
      "Energetic snacks during the tour"
    ],
    "costExcludes": [
      "Optional professional photo package ($15-$45 depending on group size)",
      "Travel insurance and main meals"
    ],
    "faqs": [],
    "featuredImage": "",
    "images": [],
    "url": "/tours/canyoning-lekhidari-canyon"
  },
  {
    "id": "9401",
    "slug": "9-day-georgia-4x4-off-road-tour",
    "title": "9-Day Georgia 4x4 Off-Road Tour",
    "excerpt": "Tusheti, Abano Pass & Kazbegi - the ultimate Caucasus off-road expedition",
    "overview": "Embark on the ultimate Georgia 4x4 off-road tour through the Caucasus' most spectacular landscapes. This hand-crafted itinerary is designed for thrill-seekers and culture lovers alike, taking you from the vibrant streets of Tbilisi to the remote, tower-dotted valleys of Tusheti, and along the legendary Georgian Military Road to the majestic peaks of Kazbegi. Experience dramatic 4x4 mountain passes, alpine ridge trekking, medieval stone villages, and unparalleled Georgian hospitality.\nHighlights\nUltimate 4x4 mountain expedition: conquer the legendary Abano Pass (2,826 m), the highest and most thrilling drivable road in the Caucasus.\nStep back in time in Tusheti: explore the fairy-tale medieval stone towers of Dartlo, Kvavlo and Girevi.\nVisit Bochorna, the highest permanently inhabited settlement in Europe, and trek the panoramic Unagira Ridge.\nDiscover hidden alpine gems: a scenic trek to the pristine Lake Oreti at 2,600 m.\nJourney along the Military Road: turquoise Jinvali Reservoir, medieval Ananuri Fortress and a Gudauri cable car ride.\nIconic Caucasus views: the world-famous Gergeti Trinity Church beneath glacier-capped Mount Kazbek (5,054 m).\nTrek the \"Georgian Dolomites\": the breathtaking Juta Valley toward the sharp peaks of the Chaukhebi Massif.\nAuthentic cultural immersion: handpicked local boutique guesthouses, traditional shepherds and hearty mountain cuisine.\nEssential Tour Information\nAccommodation: hotels and boutique guesthouses. Arrival and departure city: Tbilisi. Best season: June - October.\nGuide: professional English-speaking driver-guide. Languages: English, Russian. Airport pick-up and drop-off included.\nTransportation: private comfortable vehicle plus 4WD in mountain regions. Maximum altitude: 2,826 m (Abano Pass). Wi-Fi available in most hotels and guesthouses.\nDifficulty: Medium",
    "duration": "9 days, 8 nights",
    "price": null,
    "currency": "USD",
    "minPax": "2",
    "maxPax": "8",
    "destinations": [
      "Tbilisi",
      "Tusheti",
      "Kazbegi",
      "Kakheti"
    ],
    "activities": [
      "4WD Off-Road Adventures",
      "Cable Car Riding",
      "Cultural & Heritage Tours",
      "Mountain Trekking & Hiking",
      "Nature & Wildlife Exploration",
      "Photography & Landscape Tours",
      "Sightseeing & Panoramic Views"
    ],
    "tripTypes": [
      "Active & Trekking Holidays",
      "Highland Expeditions",
      "Multi-Region Crossings",
      "Nature & Adventure",
      "Private Journeys",
      "Tailor-Made & Custom Tours"
    ],
    "difficulty": "Medium",
    "tags": [
      "4x4 Georgia",
      "Abano Pass",
      "Alaverdi Monastery",
      "Alpine Trekking",
      "Caucasus Peaks",
      "Dartlo towers",
      "Georgia Private Tour",
      "Gergeti Trinity Church",
      "High-Mountain Georgia",
      "Juta Valley",
      "Kazbegi Hiking",
      "Lake Oreti",
      "Shepherd Hut Experience",
      "Tusheti Tour",
      "Tusheti Towers",
      "Unagira Ridge"
    ],
    "itinerary": "Arrival in Tbilisi: Welcome to Georgia! Upon arrival at Tbilisi International Airport (TBS) at 00:25, your private driver meets you in the arrivals hall and transfers you directly to your hotel. After an early check-in, enjoy the rest of the day at leisure to rest and gather energy before the big mountain journey begins.\nActivities: Airport VIP transfer & hotel check-in\nStay: Hotel Cherry Garden, Tbilisi\nDriving distance: 15 km\n\nDrive to Tusheti (Tbilisi - Omalo): Your high-mountain adventure officially begins. We drive through the wine region of Kakheti, stopping at the majestic Alaverdi Monastery. From there we transition to 4x4 vehicles and cross the spectacular Abano Pass (2,826 m), the highest drivable road in the Caucasus, with jaw-dropping views. A scenic picnic lunch on the route before arriving in Omalo.\nStay: Guesthouse Mgzavri, Upper Omalo\nMeals: Breakfast, lunch, dinner\nElevation: 450 m (Tbilisi) - 1,600 m (Gombori Pass) - 250 m (Alazani Valley) - 2,826 m (Abano Pass) - 1,880 m (Upper Omalo)\nDriving distance: 220 km (approx. 6-7 hours)\n\nInto the Heart of Pirikiti (Omalo - Dartlo): Today our trekking experience begins. We hike through lush alpine landscapes and pine forest paths into the Pirikiti valley to Dartlo. This picture-perfect medieval village is famous for its historic stone towers and unique architectural heritage.\nActivities: Alpine trekking, cultural exploration of Dartlo\nStay: Guesthouse Samtsikhe, Dartlo\nMeals: Breakfast, lunch, dinner\nElevation: 1,880 m (Upper Omalo) - 2,050 m (Ghele) - 1,800 m (Dartlo)\nWalking distance: 15 km\n\nTowers, Villages & Hidden Trails (Dartlo - Kvavlo - Chesho - Girevi): Trek deeper into traditional Tushetian culture. First we hike up to Kvavlo, a fortress village perched high above Dartlo with stunning panoramic views. We continue along the river valley through the ancient villages of Chesho and Parsma, finally reaching the remote settlement of Girevi.\nActivities: Fortress hike, cultural exploration of remote stone villages\nStay: Guesthouse Nakudurta, Girevi\nMeals: Breakfast, lunch, dinner\nElevation: 1,800 m (Dartlo) - 2,050 m (Kvavlo) - 1,880 m (Girevi)\nWalking distance: 19 km\n\nMountain Ridges & Ancient Towers (Bochorna - Unagira Ridge - Keselo): Morning 4x4 transfer to Bochorna, Europe's highest permanently inhabited village. From there we embark on a spectacular hike along the Unagira Ridge with dramatic 360-degree views of the Greater Caucasus. Before heading to our guesthouse we visit the historic Keselo Towers in Upper Omalo.\nActivities: Ridge hiking, Keselo Towers history tour\nStay: Guesthouse Mgzavri, Upper Omalo\nMeals: Breakfast, lunch, dinner\nElevation: 1,880 m (Girevi) - 2,050 m (Ghele) - 2,950 m (Unagira Mount) - 1,880 m (Upper Omalo)\nWalking distance: 16 km\nDriving distance: 32 km\n\nHidden Gem - Lake Oreti (Omalo - Kumelaurta - Oreti Lake): We drive to Kumelaurta village to begin our alpine hike to Lake Oreti, a stunning hidden gem at 2,600 m. Along the way we pass through deep valleys, visit a traditional shepherd's hut to see the local way of life, and enjoy panoramic views of the Tushetian gorges before descending.\nActivities: High-altitude lake trekking, shepherd's hut visit\nStay: Guesthouse Mgzavri, Upper Omalo\nMeals: Breakfast, lunch, dinner\nElevation: 1,880 m (Upper Omalo) - 1,500 m (Kumelaurta) - 2,600 m (Oreti Lake) - 1,880 m (Upper Omalo)\nWalking distance: 16 km\nDriving distance: 15 km\n\nThe Historic Military Road (Tusheti - Kazbegi): We say goodbye to Tusheti and descend the Abano Pass, then head north along the legendary Georgian Military Road. Along the way we explore the turquoise Jinvali Reservoir, the medieval Ananuri Fortress, and stop at the Gudauri Russia-Georgia Friendship Panorama for a scenic cable car ride over the valleys. Arrive in Stepantsminda (Kazbegi).\nActivities: Off-road descent, cultural sightseeing, Gudauri cable car ride\nStay: Guesthouse Diana, Kazbegi\nMeals: Breakfast, lunch, dinner\nElevation: 1,880 m (Upper Omalo) - 2,826 m (Abano Pass) - 250 m (Alazani Valley) - 1,740 m (Kazbegi)\nDriving distance: 290 km (approx. 7-8 hours)\n\nGergeti Trinity Church & Juta Chaukhebi Hike: In the morning we visit the iconic Gergeti Trinity Church (2,100 m), standing proudly against the backdrop of Mount Kazbek (5,054 m). Next we drive to the remote village of Juta and hike toward the dramatic Chaukhebi Massif, often called the \"Georgian Dolomites\" for its sharp, majestic peaks.\nActivities: Church visit, mountain trekking in Juta\nStay: Guesthouse Diana, Kazbegi\nMeals: Breakfast, dinner (packed lunch on route)\nElevation: 1,740 m - 2,200 m (Juta Valley) - 2,600 m (Chaukhebi Base) - 1,740 m (Kazbegi)\nTrek distance: 6-8 km\n\nDrive to Tbilisi & Departure: After breakfast we drive back to Tbilisi via the Jvari Pass. Depending on your flight schedule, enjoy last-minute souvenir shopping at the famous Dry Bridge flea market or a stroll through Mtskheta, the ancient capital. Afterwards your private transfer takes you to Tbilisi International Airport for your departure flight.\nActivities: Scenic drive to Tbilisi, optional city walk and shopping, airport departure transfer\nMeals: Breakfast\nElevation: 1,740 m - 2,395 m (Jvari Pass) - 500 m (Tbilisi)\nDriving distance: 160 km",
    "costIncludes": [
      "Private transportation: premium 4WD vehicles for mountain sectors and a comfortable vehicle for highway transfers",
      "English-speaking driver-guide with deep knowledge of routes, culture and safety in remote mountain areas",
      "Private airport pick-up and drop-off at Tbilisi International Airport",
      "8 nights in handpicked hotels and traditional boutique guesthouses (private rooms with amenities)",
      "All breakfasts, lunches and dinners as described in the daily schedule",
      "All driver/guide expenses: overnight stays, meals and logistics",
      "Guided treks to Oreti Lake, Unagira Ridge and Juta Valley",
      "On-ground coordination: itinerary management, reservation assistance and 24/7 support"
    ],
    "costExcludes": [
      "International flights to and from Tbilisi International Airport",
      "Meals not mentioned in the schedule (approx. 60-80 USD per day for the group)",
      "Entrance fees: museums, protected area entry and Gudauri cable car",
      "Personal expenses: souvenirs, tips, alcoholic drinks and minibar",
      "Travel insurance - comprehensive adventure travel insurance is strongly advised"
    ],
    "faqs": [
      {
        "q": "How difficult is this tour?",
        "a": "The difficulty is medium. Driving days are long on rough mountain roads, and daily hikes range from 6 to 19 km on alpine terrain. A reasonable level of fitness is required, but no technical mountaineering skills are needed."
      },
      {
        "q": "When is the best time to travel?",
        "a": "June to October. The Abano Pass road into Tusheti is only open during these months and is closed by snow for the rest of the year."
      },
      {
        "q": "What vehicles are used?",
        "a": "A comfortable private vehicle for highway sections and premium 4WD (4x4) vehicles for all mountain and off-road sectors, driven by an experienced local driver-guide."
      },
      {
        "q": "Can the itinerary be customized?",
        "a": "Yes. The route, pace, accommodation level and trekking days can all be tailored to your group. Contact us to customize this itinerary."
      }
    ],
    "featuredImage": "/images/kazbegi.png",
    "images": [],
    "url": "/tours/9-day-georgia-4x4-off-road-tour"
  },
  {
    "id": "9402",
    "slug": "trek-to-tobavarchkhili-lake",
    "title": "Trek to Tobavarchkhili Lake - Egrisi Alpine Traverse",
    "excerpt": "5 days across the wild Egrisi range: four alpine lakes, four high passes and nights under the stars",
    "overview": "Hidden in the wild Egrisi mountains - the range that separates Svaneti from the Samegrelo lowlands - Tobavarchkhili is one of the most rewarding alpine treks in Georgia. Over five days you will cross four mountain passes above 2,600 m, camp beside four turquoise alpine lakes, walk through rocky gorges and waterfalls, and share the trail with nobody but shepherds and a few adventurous souls. Many consider the greater Tobavarchkhili lake to be the most beautiful lake in Georgia - and by day three you will see why.\nHighlights\nFour stunning alpine lakes: Okhoje, the greater Tobavarchkhili, Kailashi and Didi Ghele\nFour mountain passes over 2,600 m, including the eastern Toba pass at 2,900 m\nOn clear days, views all the way to Elbrus and the Greater Caucasus\nUnforgettable sunsets and sunrises over the water at Tobavarchkhili\nTraditional food and tea at remote shepherd huts along the trail\nWorth knowing: this trek runs through pure wilderness - there are no medieval stone villages like the ones typical for other Georgian regions. If this is your first visit and you have time for only one trek with cultural sights, a different route may suit you better. But if you want raw, untouched alpine nature, this is one of the finest treks in the country.\nPricing: the price depends on your group size. Contact us with your preferred dates and number of participants, and we will prepare an individual quote together.\nEssential Tour Information\nDifficulty: strenuous. Horses carry the shared camping gear and food, but you will carry a personal backpack with clothes, snacks and daily essentials. Previous multi-day trekking experience is strongly recommended - if you are unsure whether this trek is right for you, just ask and we will help you decide.\nDeparture and return: Tbilisi or Kutaisi. Best season: July - September.\nProgram flexibility: the itinerary includes buffer time for delays or bad weather, so the guide may slightly adjust the daily plan. The guide always has the final say to keep you safe and give you the best possible experience.\nDifficulty: Hard",
    "duration": "5 days, 4 nights",
    "price": null,
    "currency": "USD",
    "minPax": "2",
    "maxPax": "10",
    "destinations": [
      "Samegrelo",
      "Svaneti"
    ],
    "activities": [
      "Mountain Trekking & Hiking",
      "Camping & Wilderness",
      "Nature & Wildlife Exploration",
      "Photography & Landscape Tours"
    ],
    "tripTypes": [
      "Active & Trekking Holidays",
      "Highland Expeditions",
      "Nature & Adventure"
    ],
    "difficulty": "Hard",
    "tags": [
      "Tobavarchkhili",
      "Egrisi Mountains",
      "Alpine Lakes",
      "Camping Trek Georgia",
      "Mountain Passes",
      "Shepherd Huts",
      "Wilderness Trek",
      "Okhoje Lake",
      "Elbrus Views"
    ],
    "itinerary": "Tbilisi/Kutaisi - Natipuru Hut: We set off from Tbilisi in the morning and pick up the rest of the group in Kutaisi. After a lunch stop we turn north toward Mukhuri, where we switch to an old Soviet Ural truck - the only machine that handles these roads. For about 30 km we grind along rough forest tracks deeper into the Egrisi mountains, slowly gaining height beneath the slopes of Natipuru. A short final walk brings us to the Natipuru hut, where the first panorama of the Egrisi peaks opens in front of us. We pitch our tents beside the hut and settle in for our first night in the mountains.\nStay: tents by the Natipuru hut\nDriving distance: approx. 300 km\n\nNatipuru Hut - Okhoje Lake: The day starts gently as we traverse the eastern slopes of the Egrisi range. Then the real work begins - a long, demanding climb to the Okhoje pass at 2,750 m. From the saddle the trail drops toward Okhoje lake, a beautiful alpine lake where, in clear weather, you can even spot the distant summit of Elbrus. We camp on the lakeshore as the evening light plays on the water.\nStay: tents by Okhoje lake\nTrek distance: 10.2 km, +1,168 m / -561 m\n\nOkhoje Lake - Tobavarchkhili Lake: A relatively easy but wonderfully scenic day. We climb out of the Okhoje basin, cross a small hidden valley and ascend once more to the eastern Toba pass at 2,900 m, with sweeping views back over the route and toward the rugged Chitaghvala mountain. As we start descending, the greater Tobavarchkhili lake reveals itself below - a huge mirror of silver-blue water ringed by rock. Many travelers call it the most beautiful lake in Georgia, and today you will judge for yourself. We camp right on its shore.\nStay: tents by Tobavarchkhili lake\nTrek distance: 6 km, +550 m / -312 m\n\nDay by the Lake - Kailashi and Didi Ghele: Today we leave the tents standing and explore the lake surroundings with light daypacks. We cross the northern Toba pass and visit the small alpine lakes of Kailashi and Didi Ghele - quiet, turquoise basins tucked between the ridges. If conditions are good, we can also push on to Tshakatskali, a far harder lake to reach. Sunset by Tobavarchkhili is something you will remember for years.\nStay: tents by Tobavarchkhili lake\nTrek distance: 10 km, +632 m / -632 m\n\nTobavarchkhili - Natipuru - Kutaisi: Our final morning in the high mountains. We cross the Okhoje pass at 2,750 m one last time and descend through a chain of changing natural zones back to Natipuru, where the truck waits to carry us down to the guesthouse where our excess luggage is stored. Time for a hot shower, clean clothes and a well-earned dinner. Afterwards a private bus transfers the group to Kutaisi (approx. 2 hours). End of the tour.\nStay: transfer to Kutaisi\nTrek distance: 8.6 km, +286 m / -910 m",
    "costIncludes": [
      "Professional English-speaking GMGA-certified mountain guide(s)",
      "Tents and sleeping pads for all camping nights",
      "Horses with experienced horse guides to carry shared camping gear and food",
      "All transfers: Tbilisi or Kutaisi pick-up, mountain truck and private bus return to Kutaisi",
      "One night at a guesthouse with a hot shower and dinner on the final day",
      "Meals during the tour (unless stated otherwise)"
    ],
    "costExcludes": [
      "Travel insurance - you must arrange your own trekking insurance before the tour",
      "Sleeping bags - we recommend bringing your own; rental with a sleeping liner is possible on request",
      "Lunch during the transport on the first and last day (we stop at restaurants so you can choose freely)",
      "Snacks and alcoholic beverages",
      "International flights to and from Georgia"
    ],
    "faqs": [
      {
        "q": "Who is this trek for?",
        "a": "For hikers with multi-day trekking experience who are comfortable carrying a daypack and camping for several nights. The days involve long climbs and high passes, so good physical condition is essential. If you are unsure, contact us and we will help you decide."
      },
      {
        "q": "How does food and luggage work on the trek?",
        "a": "Horses carry the shared kitchen equipment and food supplies, which are available at the campsites. Each participant can bring a maximum of 4 kg of personal food - plan for breakfasts, lunches, dinners and snacks across the trekking days. Avoid canned food and glass jars to save weight, and skip fragile foods, as everything travels on horseback."
      },
      {
        "q": "Where do we sleep?",
        "a": "Four nights in tents at campsites by the Natipuru hut, Okhoje lake and Tobavarchkhili lake. Tents and sleeping pads are provided; you bring or rent a sleeping bag. On the final evening there is a guesthouse stop with a hot shower and dinner before the transfer to Kutaisi."
      },
      {
        "q": "What happens in bad weather?",
        "a": "The itinerary is built with buffer time for delays and poor weather. The guide may adjust the daily program and always has the final say - safety comes first, and the goal is to give you the best possible experience."
      },
      {
        "q": "How is the price calculated?",
        "a": "The price depends on the size of your group. Contact us with your dates and number of participants and we will prepare an individual quote together."
      }
    ],
    "featuredImage": "/images/koruldi-lakes.png",
    "images": [],
    "url": "/tours/trek-to-tobavarchkhili-lake"
  },
  {
    "id": "9007",
    "slug": "snowshoeing-bakhmaro-sunset-hill",
    "title": "Bakhmaro Snowshoeing Tour - Sunset Hill Winter Trek",
    "excerpt": "A 2-day guided winter snowshoeing adventure in Bakhmaro (2,050 m), Guria's untouched alpine resort buried under 4-5 meters of snow. Designed for non-skiers and hikers alike, featuring a thrilling snowcat/snowmobile transfer from Chkhakoura, a cozy wooden cottage stay, and a scenic hike to Sunset Hill (2,148 m) overlooking the Black Sea.",
    "overview": "A 2-day guided winter snowshoeing adventure in Bakhmaro (2,050 m), Guria's untouched alpine resort buried under 4-5 meters of snow. Designed for non-skiers and hikers alike, featuring a thrilling snowcat/snowmobile transfer from Chkhakoura, a cozy wooden cottage stay, and a scenic hike to Sunset Hill (2,148 m) overlooking the Black Sea.\n\nHighlights\n- 10 km snowmobile or snowcat transfer from Chkhakoura village (910 m) to snow-covered Bakhmaro (30 min)\n- Guided snowshoeing hike to Sunset Hill (2,148 m) - 2.8 km trail taking 1 to 1.5 hours\n- Breathtaking sunset views over the Black Sea surrounded by 4-5 meters of pristine winter snow\n- No skiing experience needed - led by GMGA-certified mountain guides\n- Authentic overnight stay in a traditional wooden Bakhmaro cottage warmed by a wood stove",
    "duration": "2 Days / 1 Night",
    "price": null,
    "currency": "USD",
    "priceLabel": {
      "en": "On Request",
      "ka": "მოთხოვნით"
    },
    "seo": {
      "en": {
        "title": "Snowshoeing in Bakhmaro, Georgia - 2-Day Sunset Hill Winter Trek | MM Travel",
        "description": "Join a 2-day guided snowshoeing tour in Bakhmaro from Kutaisi with GMGA guides. Snowcat transfer from Chkhakoura, wooden cottage stay, and Sunset Hill hike over 4-5m snow."
      },
      "ka": {
        "title": "თხილმარის ტური ბახმაროში - 2-დღიანი ზამთრის ლაშქრობა | MM Travel Georgia",
        "description": "2-დღიანი თოვლფეხსაცმელების (თხილმარის) ტური ბახმაროში GMGA გიდებთან ერთად - თოვლმავლით ასვლა ჩხაკოურადან, მზის ჩასვლის გორა (2148 მ) და ღამისთევა ხის კოტეჯში."
      }
    },
    "minPax": "",
    "maxPax": "",
    "destinations": [
      "Guria",
      "Bakhmaro"
    ],
    "activities": [
      "Trekking",
      "Snowshoeing"
    ],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy - Moderate (No skiing skills required)",
    "tags": [
      "Bakhmaro",
      "Sunset Hill",
      "Snowshoeing",
      "Winter"
    ],
    "itinerary": "Kutaisi - Chkhakoura - Bakhmaro - Sunset Hill Snowshoe Hike: Morning departure from Kutaisi to Chkhakoura village (910 m), the final winter access point by car. Transfer 10 km up into the mountains by snowcat or snowmobile (30 min) to reach Bakhmaro (1,928 m). After checking into a cozy wooden cottage and fitting our snowshoes, we hike 2.8 km (1 - 1.5 hours) via Bukhnari Street and old Bakhmaro up to Sunset Hill (2,148 m) to watch the sun set over the Black Sea. Return to the cottage for a warm dinner by the wood stove.\n\nMorning in Bakhmaro & Return to Kutaisi: Breakfast at the cottage followed by a relaxed morning walk on snowshoes around the snow-buried wooden cabins. Afternoon snowcat descent back to Chkhakoura and private transfer to Kutaisi.",
    "costIncludes": [
      "Round-trip transfer from Kutaisi to Chkhakoura",
      "Snowcat or snowmobile transfer Chkhakoura - Bakhmaro - Chkhakoura",
      "GMGA-certified mountain guide service",
      "Snowshoes and trekking poles rental",
      "1 night accommodation in a traditional wooden Bakhmaro cottage"
    ],
    "costExcludes": [
      "Personal winter hiking boots and warm layered clothing",
      "Meals (please note that no shops operate in Bakhmaro in winter, so food supplies are arranged in advance)",
      "Travel insurance"
    ],
    "faqs": [],
    "featuredImage": "",
    "images": [],
    "url": "/tours/snowshoeing-bakhmaro-sunset-hill"
  }
];

// Tours priced by the shared formula (src/data/pricing.ts) - USD "from" price.
for (const t of tours) {
  const from = getFromPriceUsd(t.slug);
  if (from !== null) {
    t.price = from;
    t.currency = "USD";
    delete t.priceLabel;
    delete t.priceNote;
    delete t.pricingTiers;
  }
}

/** Retired template slugs mapped to their Georgian-route slugs so old links keep working. */
export const legacyTourSlugs: Record<string, string> = {
  "experience-the-incredible-india": "tbilisi-kakheti",
  "bhutan-cultural-tour-explore-the-himalayan-kingdom": "kutaisi-bakuriani-batumi",
  "romantic-sri-lanka-honeymoon-package": "kutaisi-martvili-batumi",
  "7-days-tour-to-explore-the-beauty-of-philippines": "tbilisi-kazbegi-borjomi-bakuriani",
  "fantastic-maldives-tour-package": "tbilisi-kazbegi",
  "maldives-the-travel-and-experience-of-the-lifetime": "batumi-mestia",
  "lake-boating-in-peru": "batumi-borjomi-bakuriani",
  "paris-effiel-tower-tour-1-day-tour": "batumi-svaneti",
  "everest-base-camp-trek-see-the-majestic-mt-everest": "tusheti-4-day-overland-adventure",
};

export const FEATURED_TOUR_SLUGS: string[] = [
  "mount-kazbek-5054m-climb",
  "mestia-to-ushguli-4-day-classical-trek",
  "canyoning-shkhmeri-canyon",
  "vashlovani-2-day-4x4-semi-desert-tour",
  "melouri-wild-cave-speleology-tour",
  "rafting-in-racha-lechkhumi",
  "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure",
  "tbilisi-kazbegi",
];

export const getTourBySlug = (slug: string) => tours.find((t) => t.slug === slug);
export const getFeaturedTours = (count = 8): Tour[] => {
  const curated = FEATURED_TOUR_SLUGS.map((slug) => getTourBySlug(slug)).filter(
    (t): t is Tour => Boolean(t),
  );
  if (curated.length >= count) {
    return curated.slice(0, count);
  }
  const seen = new Set(curated.map((t) => t.slug));
  const extras = tours.filter((t) => !seen.has(t.slug));
  return [...curated, ...extras].slice(0, count);
};
export const destinations = Array.from(new Set(tours.flatMap((t) => t.destinations))).sort();
export const tripTypeFilters = Array.from(new Set(tours.flatMap((t) => t.tripTypes))).sort();
