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
  "overview": "Kakhisi Lake\nHistorical village - Tori\nDabadzveli\nChito and Tsero lakes\n\nThe route begins on the outskirts of Borjomi and enters the forest. After crossing a small pass, the trail descends to the historical village of Tori.\nFrom Tori, the trail heads west, passing the summer village of Dabadzveli and reaching Kakhisi Lake, at 1752 m above sea level, nestled in a dark spruce forest.\nOptional visits to nearby Tsero and Chito lakes are also possible.\nFrom Dabadzveli, the trail descends along a winding dirt road to Chobiskhevi village, where the route ends.\n\nWalking distance - 30 km\nStarting altitude - 900 m\nHighest point - 1930 m\n\nEquipment - full hiking equipment!\n\nKeep your bag light, select everything by weight, and do not bring unnecessary items. This is a hiking, walking tour.\n\nTour price:\n90 GEL.\n\nIncluded:\nMinibus transportation;\nTrekking leader\n\nMeals are not included (individual). Everyone brings sufficient food, but we eat together.",
  "duration": "",
  "price": 90,
  "currency": "GEL",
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
  "overview": "This journey is for those who enjoy spending time outdoors, discovering new places and taking beautiful photos. Join us for an Adjarian adventure starting in Guria.\nBakhmaro - a resort above the clouds, with impressive sea and mountain views.\nKhulo - the heart of mountainous Adjara, with traditions and beautiful landscapes.\nTago - a village tucked into green mountains and a memorable cable-car adventure.\nKaragoli Lakes - lakes hidden in alpine nature, with mountain views.\nMareti - green valleys and authentic mountain villages of Adjara.\nChirukhi - alpine meadows, mountain air and wide-open spaces.\nShuamta Lakes - lakes between the mountains and unspoilt nature.\nAbastumani - coniferous forests, healing waters and star-filled skies.\nBehind this list is a real off-road adventure: old villages, local traditions, Adjarian dishes, Tago blending tradition with modern life, and beautiful views. There will be plenty of photo stops along the way. Ordinary cars cannot travel these roads, so we use high-clearance vehicles.\n\nOvernight in Chirukhi: tents or a tourist shelter (+30 GEL). Choosing the shelter adds 30 GEL to the tour price.\nMeals are not included. Each participant brings their own food, which we can cook and eat together if desired.\nThe price applies to departure from Kutaisi.\n\nWhat to bring\nComfortable clothing\nComfortable closed shoes\nSun hat\nSunglasses\nRaincoat\nChange of clothes\nWarm layer for the evening\nSmall backpack\nPersonal hygiene items\nEnough drinking water\nFood\nSleeping bag - recommended\nDifficulty - Easy\nThere is no walking distance, but comfortable shoes and suitable clothing are needed. Listen to nature and follow the organiser’s instructions.",
  "duration": "2 days, 1 night",
  "price": 200,
  "currency": "GEL",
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
    "Tourist shelter supplement - +30 GEL"
  ],
  "faqs": [
    {
      "q": "Where do we stay overnight?",
      "a": "In Chirukhi, in tents or a tourist shelter (+30 GEL). Choosing the shelter adds 30 GEL to the tour price."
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
      "a": "The 200 GEL price applies to departure from Kutaisi."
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
  "price": 350,
  "currency": "GEL",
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
  "itinerary": "Kutaisi - Tbilisi - Dedoplistskaro - Pantishara - Datvis Khevi: We depart from Kutaisi, pass through Tbilisi and drive to Dedoplistskaro, where we switch to high-clearance vehicles. We explore the Pantishara gorge and Datvis Khevi, with plenty of photo stops along the way.\nOvernight: tents (cottage optional, +50 GEL, pre-booking required)\n\nSamukhi Valley - Usakhelo Viewpoint - Mijniskure - Tbilisi - Kutaisi: We continue to the Samukhi Valley, enjoy the panorama from the Usakhelo viewpoint and visit Mijniskure on the Alazani river, then return via Tbilisi to Kutaisi.",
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
    "Cottage supplement - +50 GEL, if chosen"
  ],
  "faqs": [
    {
      "q": "Can I stay in a cottage instead of a tent?",
      "a": "Yes, for an extra 50 GEL. Please tell us when registering or in advance, so we can book the cottage in time."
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
    "overview": "Discover the silent beauty of winter in the Greater Caucasus on a private, fully guided snowshoeing adventure in Kazbegi National Park. This 2-day journey is perfect for travelers looking for a winter experience beyond skiing - combining pristine snow-covered valleys, iconic mountain landmarks, and safe exploration led by GMGA-certified mountain guides .\nSafety First \nWinter conditions in the Caucasus can change rapidly. Our GMGA-certified guides continuously assess weather, snow stability, and terrain to ensure a safe and enjoyable experience at all times.\nWho Is This Tour For? \nTravelers seeking a winter adventure without skiing\nBeginners curious about snowshoeing\nCouples & private groups\nNature lovers & photographers\nActive travelers wanting safe, guided winter hikes\nWhat to Bring \nWarm winter layers\nWaterproof jacket & pants\nWinter hiking boots\nGloves, hat, sunglasses\nSmall backpack\nWhy Choose This Snowshoeing Tour? \nGuided by GMGA-certified professional mountain guides \nNo previous snowshoeing experience required\nExplore Truso Valley, Gudauri highlands & Gergeti area\nPrivate tour with flexible pace\nSnowshoes included\nAccommodation & most meals included\nIdeal alternative to skiing in winter\nDifficulty & Terrain \nModerate difficulty\nSnow-covered forest paths, open slopes, alpine terrain\nSuitable for active travelers and beginners with reasonable fitness",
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
    "itinerary": "Tbilisi - Ananuri - Gudauri - Kazbegi: Your adventure begins with a morning pickup from your hotel in Tbilisi. Together with your GMGA-certified mountain guide and private driver, we head north along the Georgian Military Highway.\nOur first stop is the picturesque Ananuri Fortress Complex , overlooking the turquoise Jinvali Reservoir. This medieval ensemble of churches, towers, and defensive walls offers a magical introduction to Georgia’s mountain history.\nContinuing toward the high Caucasus, we reach Gudauri , Georgia’s most famous winter resort. After a scenic stop at the Friendship Panorama viewpoint, we begin our first snowshoeing hike.\nDepending on weather and snow conditions, we choose the best route of the day:\nChirdili Ridge - panoramic views over Gudauri and surrounding peaks\nAlternative: Lomisa Mountain - a more challenging option (approx. 10 km, 600 m elevation gain)\nYour guide sets a safe and comfortable pace, managing terrain, weather, and group energy levels.\nAfter the hike, we drive to Kazbegi (Stepantsminda) and settle into a cozy guesthouse for dinner and overnight. Accommodation: Guesthouse in Kazbegi\nMeals: Dinner included\n\nKazbegi - Gergeti Trinity Church - Tbilisi: After breakfast, we begin one of Georgia’s most iconic winter hikes - a snowshoe ascent to Gergeti Trinity Church (2,170 m).\nStarting from Kazbegi, we follow a forested trail that gradually climbs above the valley. After approximately 5 km of snowshoeing, the legendary church appears against the dramatic backdrop of Mount Kazbek .Your guide will choose a different descent route , allowing you to experience new perspectives of the valley. After returning to Kazbegi, we begin our scenic drive back to Tbilisi, arriving in the evening.\nMeals: Breakfast + packed lunch",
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
    "excerpt": "",
    "overview": "Private Ski Experience in the Caucasus Mountains \nExperience a perfect winter escape to Gudauri - Georgia’s premier ski resort - on a fully guided, private day tour led by GMGA-certified mountain and ski guides . Designed for all levels, from first-timers to confident skiers, this trip combines alpine adventure, breathtaking scenery, and cultural highlights in one seamless day.\nWhy Choose This Gudauri Ski Day? \nGuided by GMGA-certified ski & mountain guides \nSuitable for beginners, intermediates & advanced skiers \nPrivate tour with dedicated guide & driver\nFlexible pace, personalized assistance on slopes\nStunning Caucasus Mountain landscapes\nOptional ski lessons & full equipment rental arranged by us\nSki Levels & Terrain \nGudauri features:\nBeginner-friendly wide slopes\nIntermediate cruising runs\nAdvanced and freeride terrain for experienced skiers\nYour guide will help choose the best areas based on your skill level and snow conditions.",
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
    "itinerary": "Tbilisi - Ananuri - Gudauri - Tbilisi: Your adventure begins with a morning pickup from your hotel in Tbilisi. We head north along the Georgian Military Highway, one of the most scenic mountain roads in the Caucasus.\nOur first stop is the Ananuri Fortress Complex (14th-18th centuries), dramatically set above the turquoise waters of the Zhinvali Reservoir. Explore medieval towers, churches, and defensive walls while your guide shares stories of Georgia’s feudal past.\nContinuing into the high mountains, we arrive at Gudauri Ski Resort (2,200 m). A photo stop at the famous Friendship Monument Panorama offers sweeping views of deep gorges and snow-covered peaks.\nAt Gudauri, your GMGA-certified guide assists you with ski passes, equipment rental, and slope orientation. You can:\nSki or snowboard independently\nBook a private ski or snowboard instructor \nEnjoy easy beginner slopes or challenge yourself on advanced runs\nGudauri offers multiple piste levels, modern lifts, and wide open terrain - ideal for a relaxed but thrilling ski day.\nIn the late afternoon, we return to Tbilisi, arriving in the evening",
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
    "overview": "Discover the perfect introduction to Svaneti’s stunning mountain landscape with the Chalaadi Glacier hike - a gentle and scenic trek ideal for first-timers and families.\nStarting from Mestia, you’ll travel along the Mestiachala River, crossing a charming suspension bridge that sways gently over the roaring waters below. From here, the trail leads you through tall pine forests and open valleys, revealing the breathtaking Chalaadi Glacier tongue framed by rugged blue-grey ice.\nThis easy, approximately 1.5 to 2-hour trek is an excellent confidence-builder, guided by experienced GMGA-certified local guides who share insights about the flora, fauna, and geology along the way.\nEnjoy stunning glacier views from a safe viewpoint, savor a snack, and absorb the fresh mountain air before returning to Mestia, leaving you plenty of time for afternoon activities.\nWHAT TO BRING \nSturdy hiking shoes\nLightweight rain jacket\nWarm layer for glacier viewpoint\nSun protection (hat, sunscreen, sunglasses)\nWater bottle and snacks\nPassport/ID (for occasional border police checks)\nACCESS \nDrive approx. 20-25 minutes from Mestia to suspension bridge trailhead\nHorseback ride available from Mestia to the suspension bridge (approx. 1 hour)\nSUITABILITY \nIdea\nl for beginners and families, this hike is accessible, scenic, and safe. The trail builds confidence with gradual elevation gain and offers stunning views without technical challenges.\nPRICING (per person) \nGroup Size 2 4 6 8 10 \nTrek Price (EUR) 80 70 40 35 30 \nWith Horse Ride (EUR) 110 90 80 75 70",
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
    "overview": "Discover the ultimate trekking adventure in the heart of the Great Caucasus Mountains. This immersive 10-day Svaneti trekking tour leads you through pristine alpine wilderness, ancient medieval towers, rushing rivers, and glaciers crowned peaks.\nKnown as the “Green Pearl of the Caucasus,” Svaneti offers a remote landscape few travelers experience. Led by GMGA-certified mountain guides , you’ll spend 7 full days trekking demanding and breathtaking routes, enriched by authentic local culture and stunning natural beauty.\nThis journey is not a casual walk _ it’s a challenging, rewarding exploration for experienced trekkers seeking true adventure.",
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
    "overview": "Embark on Georgia’s most iconic trek - a truly unforgettable 4-day journey from Mestia to Ushguli , the highest permanently inhabited village in Europe and a UNESCO World Heritage Site .\nThis is more than a hike. It is a journey through medieval Svan villages, dramatic alpine landscapes, ancient watchtowers, glaciers, and some of the most breathtaking scenery in the Caucasus Mountains.\nEvery step brings you closer to Georgia’s raw nature, mountain culture, and centuries-old traditions - all guided safely by GMGA-certified trekking guides .",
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
    "itinerary": "Day 1: Mestia → Zhabeshi: Distance: ~18 km\nElevation: +700 m / -400 m\nHiking time: 6-7 hours\nYour adventure begins in Mestia, climbing through forests and alpine meadows. Along the way, you pass traditional Svan villages and enjoy expanding views over the valley and surrounding peaks.\nArrival in Zhabeshi , a quiet village dotted with iconic Svan towers.\nOvernight: Guesthouse in Zhabeshi\nMeals: Dinner & breakfast\n\nDay 2: Zhabeshi → Adishi: Distance: ~12 km\nElevation: +800 m / -500 m\nHiking time: 5-6 hours\nA scenic and rewarding day. You ascend toward the Tetnuldi area, with panoramic views of Mount Tetnuldi , before descending into the dramatic Adishi Valley .\nThe impressive Adishi Glacier dominates the landscape before you reach the remote village of Adishi.\nOvernight: Guesthouse in Adishi\nMeals: Dinner & breakfast\n\nDay 3: Adishi → Iprari (via Chkhunderi Pass): Distance: ~19 km\nElevation: +850 m / -950 m\nHiking time: 7-8 hours\nThe most adventurous day of the trek. The route begins with the famous Adishi River crossing , managed safely by your guide (horses are used when necessary, depending on conditions).\nYou then climb to Chkhunderi Pass (≈2740 m) , offering breathtaking 360° views of glaciers and Caucasus peaks.\nA long descent leads to Iprari or Lalkhori , villages rich in Svan history.\nOvernight: Guesthouse in Iprari / Lalkhori\nMeals: Dinner & breakfast\n\nDay 4: Iprari → Ushguli: Distance: ~11 km\nElevation: +400 m / -350 m\nHiking time: 4-5 hours\nA shorter and gentler final day. Rolling landscapes and open pastures lead you toward Ushguli , with constant views of Mount Shkhara , Georgia’s highest peak.\nExplore Ushguli’s medieval towers and feel the atmosphere of one of Europe’s most remote settlements.\nAfter lunch, a pre-arranged transfer back to Mestia concludes your trek.",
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
    "slug": "everest-base-camp-trek-see-the-majestic-mt-everest",
    "title": "Tusheti Overland: 4-Day Adventure",
    "excerpt": "Four unhurried days in Tusheti - tower villages, Abano Pass and the highest inhabited settlement in Europe.",
    "overview": "Tusheti is one of the last corners of Georgia where mountain life still follows its own rhythm. This four-day overland journey is built for travellers who want time rather than speed: two full days are spent inside the region, so you can walk the old tower villages, sit down to a slow guesthouse dinner and watch the light move across the ridges instead of chasing the next stop.\nWe cross Abano Pass at 2,826 m - the highest driveable pass in the Caucasus - in a 4x4 with a driver-guide who knows every bend of the road. From our base in Omalo we visit Shenako, Diklo, Dartlo, Kvavlo and Bochorna, mixing short scenic hikes with village walks and local food.\nThe walking is gentle and optional; the long off-road drives on day one and day four are the demanding part of the trip. Groups of any size are welcome, and pick-up and drop-off are arranged wherever suits you.\nSeason: June to October. Distance covered: around 450 km. Accommodation: shared twin, double or single rooms in traditional family guesthouses.\nPricing starts from 920 GEL per person for groups of five or more; smaller groups are quoted individually, so contact us for an exact price.",
    "duration": "4 days, 3 nights",
    "price": 920,
    "currency": "GEL",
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
        "a": "The price depends on group size and starts from 920 GEL per person for groups of five or more. Contact us with your dates and number of travellers for an exact quote."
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
    "url": "https://mmtravelgeorgia.com/trip/everest-base-camp-trek-see-the-majestic-mt-everest/"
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
    "title": "Kutaisi - Bakuriani, Batumi.",
    "excerpt": "",
    "overview": "Kutaisi - a city where history and everyday life intertwine. As you stroll through the streets of Kutaisi, you encounter old-style architectural buildings and small charming bridges. Along the way, you’ll come across traditional underground markets where you can buy local handmade items and souvenirs, as well as taste Georgian, traditional, and truly delicious Imeretian cuisine. Kutaisi is about 4,000 years old; since the Bronze Age, it has been an inhabited area. Moreover, Kutaisi is the ancient capital of Georgia\nBorjomi - a city nestled deep within forests and mountains. A peaceful place with fresh air and stunning nature. Borjomi’s Central Park, along with the mountain peaks and panoramic views, is a must-see location.\nBakuriani is a well-known ski resort located at about 1,700 meters above sea level in the Southern Caucasus. In winter, it attracts skiing and snowboarding enthusiasts, while in summer visitors come to enjoy the beauty of nature and the purity of the air. The town is known for its green forests, mountainous landscapes, and outstanding resort infrastructure, making it an ideal destination year-round.\nRabat - history in one space. Rabati is an ancient fortress-city dating back to the 12th century. There you will find a museum, a medieval church, a mosque, a synagogue, towers, oriental-style courtyards, gardens, and fountains.\nPetra Fortress - a fortress built on a mountainside overlooking the Black Sea. It was the site of significant episodes in the long-lasting Byzantine-Persian wars.\nMusicians’ Park - a park located near the town of Kobuleti. It features monuments and sculptures of Georgian and world-renowned musicians, and if you approach them, you can hear their music.\nMartvili Canyon - the Martvili area is distinguished by its canyons and waterfalls, making it one of the best destinations for nature lovers.\nPrometheus Cave - located near Kutaisi, Prometheus Cave is filled with stalactites and stalagmites and holds centuries of history",
    "duration": "7 days, 6 nights",
    "price": null,
    "currency": "USD",
    "minPax": "1",
    "maxPax": "6",
    "destinations": [
      "Adjara",
      "Imereti"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "Kutaisi > Transfer to Bakuriani: Transfer to Bakuriani\nOvernight Bakuriani\n\nBakuriani > Borjomi > Rabati Fortress: After breakfast in the morning, we will visit Borjomi, where we will explore Borjomi Central Park. 4WD jeeps to discover Borjomi’s panoramic views. We then continue our journey toward the fortress-city Rabati, where we will capture unforgettable photos and videos. Overnight stay in Bakuriani.\nOvernight Bakuriani\n\nBakuriani > Transfer To Batumi & city Tour: Reminder: the drive takes approximately 4-5 hours. Once we arrive in Batumi, we will explore the city center, Ali and Nino, the Alphabet Tower, and Europe Square.\nOvernight Batumi\n\nBatumi > Makhuntseti: After breakfast at the hotel in the morning, we will head toward Makhuntsedi village, located about one hour’s drive from Batumi. The area is known for its extreme bridges and large waterfalls, where many types of activities are available, such as jeep tours to the peaks of the Makhuntsedi mountains, shooting ranges, buggies, ziplining, boat rides, and much more. Around the Makhuntsedi Waterfall area, you will find many cottages and restaurants offering Adjarian cuisine.\nOvernight Batumi\n\nBatumi > Transfer to Kutaisi: After breakfast, we will head toward Kutaisi, the ancient capital of Georgia, and on the way we will visit Petra Fortress, where there are many hiking trails that take approximately 20-30 minutes to walk. Our next stop is the Musical Park, where we will take a walk and enjoy art and nature. Afterwards, we continue our trip to Kutaisi.\nOvernight Kutaisi\n\nKutaisi > Prometeus Cave, Martvili Canyon: After breakfast in the morning, we will visit Martvili Canyon, where it is possible to enter via a hiking trail and take a boat ride through the canyon, as well as experience a zipline ride toward the canyon. There are also 4WD vehicles available, which take visitors to the waterfalls and difficult terrain. By renting a 4WD vehicle, you will be able to fully explore the town of Martvili.\nOvernight Kutaisi\n\nKutaisi > Transfer To Airport",
    "costIncludes": [
      "Pick-up or Drop-off service from and to Airport",
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Guide service for whole the trip",
      "4WD car rental in Borjomi"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [
      {
        "q": "How fit do I need to be to do this trek?",
        "a": "A good base fitness level is recommended. You should be comfortable with moderate hiking distances and some steeper sections. Regularly going for hikes or participating in cardio activities beforehand will help prepare you for the trek."
      },
      {
        "q": "How much do guides and porters cost?",
        "a": "While guides are included in our trek package, porters are an optional add-on.  Contact MM Travel Georgia for current rates on porter services."
      },
      {
        "q": "Do I need travel insurance?",
        "a": "Travel insurance is not included but highly recommended.  It's important to protect yourself against unforeseen circumstances like trip cancellations or medical emergencies."
      },
      {
        "q": "What kind of clothing should I pack?",
        "a": "Layers are key! Pack comfortable hiking clothes, a warm jacket, waterproof gear, and good hiking shoes.  You can find a detailed packing list in our pre-departure information email."
      },
      {
        "q": "Is it possible to customize the itinerary?",
        "a": "We offer some flexibility in customizing the itinerary to fit your preferences.  Please contact us to discuss any potential modifications."
      },
      {
        "q": "What are the payment options?",
        "a": "We offer various secure payment options for your convenience.  Please refer to our booking information page for details."
      },
      {
        "q": "Will I have access to Wi-Fi during the trek?",
        "a": "Wi-Fi access may be limited in remote areas.  Some teahouses offer Wi-Fi for a fee, but it's best to be prepared to disconnect and enjoy the scenery!"
      },
      {
        "q": "What is your cancellation policy?",
        "a": "Our cancellation policy is clearly outlined in our booking terms and conditions.  We recommend reviewing this information before booking your trip."
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/interior-of-the-rabati-castle-akhaltsikhe-georgia-JGB02W.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/interior-of-the-rabati-castle-akhaltsikhe-georgia-JGB02W.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/interior-of-the-rabati-castle-akhaltsikhe-georgia-JGB02W-1024x751.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/bagrati-photo-3.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/bakuriani-winter-1024x576.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/tiktok_thumbnail_7531685103039221048.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/6.-Ali-Nino-statue-Batumi-1024x682.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/petra-1024x576.jpeg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/kutaisi-bakuriani-batumi/"
  },
  {
    "id": "6229",
    "slug": "kutaisi-martvili-batumi",
    "title": "KUTAISI - MARTVILI - BATUMI",
    "excerpt": "",
    "overview": "Kutaisi is approximately 4,000 years old. Since the Bronze Age, it has been an inhabited area. Moreover, Kutaisi was the ancient capital of Georgia.\nMartvili - The Martvili area is distinguished by its canyons and waterfalls, making it one of the best destinations in Georgia for nature lovers. \nBatumi - Batumi is one of the most remarkable cities on the Black Sea coast. It is known for its modern architectural buildings and cultural centers, which make it one of the most attractive tourist cities in Georgia. During the seaside season, it hosts more than 2 million visitors.",
    "duration": "3 days, 2 nights",
    "price": null,
    "currency": "USD",
    "minPax": "2",
    "maxPax": "10",
    "destinations": [
      "Adjara",
      "Imereti",
      "Samegrelo"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "Kutaisi > Martvili: Kutaisi > Prometheus Cave > Martvili Canyon \nThe Prometheus Cave is several kilometers long and is filled with stalactites and stalagmites that create its unique appearance. During the tour, you can either walk through the cave or use a boat. The next stop is Martvili Canyon.\n\nKutaisi - Batumi: Batumi>Musicians Park >Batumi Botanical Garden> Ali and Nino & Batumi Center. \nAfter breakfast in the morning, we will set off towards Batumi and stop at Musicians Park along the way. The park features statues and sculptures of both Georgian and world-famous musicians; as you approach, you can hear their music.\nOur next stop will be at the entrance to Batumi, where the Batumi Botanical Garden awaits us. The garden is known for its rich flora, featuring plants from nearly every climatic zone in the world, growing side by side: Asia, America, Australia, the Mediterranean region, and more. The garden offers a service of electric buses, which makes the visit much more comfortable and necessary, as the Batumi Botanical Garden spans 108 hectares. In this garden, you will also find the famously popular zipline, which is very well-known and seen on social media. [P.S. The garden has an entrance and a back exit; if you book the electric bus, the driver must be informed so that the transport can be brought to the exit...]\nNext stop: Ali and Nino. Here I will tell you the story you need to know: In 1937, the novel \"Ali and Nino\" was published, depicting the relationship and love between a young Muslim (Ali) and a Georgian Christian (Nino), which tragically ends due to historical, political, and social circumstances. The concept of the statue consists of two figures, \"Ali\" and \"Nino,\" who move toward each other and unite for just a brief moment-before separating again. This movement symbolically represents the moments of love, separation, and unity. Ali and Nino is one of Batumi's visiting cards.\nOvernight in Kutaisi.\n\nKutaisi City Tour: City Tour. > Overnight Kutaisi \nAfter breakfast, we will arrival - Sataplia nature reserve. After that as part of the tour, we will visit Bagrati Cathedral, a remarkable monument of the 11th century, as well as the Gelati and Motsameta monasteries, which are parts of Georgia's cultural heritage.\nThe overnight stay will be in Kutaisi, which will give you the opportunity to fully enjoy the city's beauty and the local Imeretian cuisine for the entire day.",
    "costIncludes": [
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Bottle of mineral water",
      "Guide service for whole the trip",
      "4WD car rental in Martvili"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/46516750_332019687577174_20227165660381184_n-1.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/46516750_332019687577174_20227165660381184_n-1.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/46516750_332019687577174_20227165660381184_n-1-768x1024.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/martvili-navit-1024x683.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/imereti-bagratis-tadzari-2.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/46516750_332019687577174_20227165660381184_n-768x1024.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/kutaisi-martvili-batumi/"
  },
  {
    "id": "6227",
    "slug": "tbilisi-kazbegi",
    "title": "TBILISI - KAZBEGI",
    "excerpt": "",
    "overview": "Georgia is an attractive country located at the crossroads of Europe and Asia, renowned for its rich history and breathtaking nature. The magnificent Caucasus Mountains and the Black Sea coast provide diverse opportunities for travelers.\nTbilisi - The city of Tbilisi is a hub of diverse culture. While strolling through the streets of Tbilisi, you will discover galleries, small shops, bakeries, and enjoy local wines in street-side cafes while listening to local musicians who convey the spirit of the city.\nKazbegi/Stepantsminda - The official name for Kazbegi is Stepantsminda. It is surrounded by giant mountains, and the view of Mount Kazbek (5047 m) makes the region one of the most attractive tourist destinations in Georgia. The Gergeti Trinity Church, perched in the mountains, offers stunning views.",
    "duration": "5 days, 4 nights",
    "price": null,
    "currency": "USD",
    "minPax": "1",
    "maxPax": "10",
    "destinations": [
      "Mtskheta-Mtianeti",
      "Tbilisi"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "Tbilisi > Sameba Cathedral > Rike Park >Mother of Georgia > Mtatsminda Park > Turtle Lake: In the morning, after breakfast at the hotel, we will head to visit the Holy Trinity Cathedral (Sameba), where the Patriarch of the Georgian Orthodox Church - Ilia II - serves. The cathedral area offers a beautiful panoramic view of Tbilisi. Next, we will take a walk through Rike Park, where one of Tbilisi’s main symbols - the Bridge of Peace - is located. From Rike, we will take the cable car up to see the Mother of Kartli, also known as the Mother of Georgia (the monument), and Narikala Fortress. We will explore the historic stronghold and then return to our transport to continue toward Mtatsminda Park, Tbilisi’s oldest amusement park, which also offers an amazing panoramic view of the city. After this, we will visit Turtle Lake, known for its romantic atmosphere and peaceful natural surroundings.\nOvernight stay in Tbilisi.\n\nTbilisi > Jinvali Reservoir > Ananuri Fortress > Gudauri Panorama > Kazbegi: In the morning, after breakfast at the hotel, we will head north along the military road. We will visit the Ananuri complex and Jinvali Reservoir. Our journey continues to Gudauri's Friendship Monument, famous for its breathtaking views. In Stepantsminda, we will take 4WD vehicles to the Gergeti Trinity Church (2170 m), from where, in good weather, we can see Mount Kazbek (5047 m).\nOvernight in Kazbegi.\n\nKazbegi > Gveleti Big Waterfall > Dariali Monastery Complex: Breakfast at the hotel > Kazbegi > Gveleti Big Waterfall > Dariali Monastery Complex > Overnight Kazbegi\nIn the morning, after breakfast at the hotel, we will head towards the Gveleti Waterfall (just 7 kilometers from Stepantsminda) using 4WD. The waterfall is located in a narrow, rocky gorge in the village of Gveleti, known for its beautiful and photogenic scenery. After visiting the Gveleti Waterfall, we will head north towards the Russian border, where we will find the Dariali Monastery Complex, set in a beautiful and incredibly peaceful mountain landscape.\nOvernight Kazbegi\n\nMtskheta Tour: Transfer to Mtskheta > Jvari Monastery > Svetitskhoveli Cathedral \nIn the morning, after breakfast at the hotel, we will depart towards Tbilisi, stopping en route at Jvari Monastery, built in the 6th century, which offers stunning views at the confluence of the Mtkvari and Aragvi rivers. Our next stop is the Svetitskhoveli Cathedral-considered one of the most important sanctuaries in the Christian world, as it houses the Christ's robe.\nOvernight in Tbilisi.\n\nTransfer to Airport: Transfer to Airport",
    "costIncludes": [
      "Pick-up or Drop-off service from and to Airport",
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Guide service for whole the trip",
      "4WD car rental in Kazbegi"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [
      {
        "q": "How fit do I need to be to do this trek?",
        "a": "A good base fitness level is recommended. You should be comfortable with moderate hiking distances and some steeper sections. Regularly going for hikes or participating in cardio activities beforehand will help prepare you for the trek."
      },
      {
        "q": "How much do guides and porters cost?",
        "a": "While guides are included in our trek package, porters are an optional add-on.  Contact MM Travel Georgia for current rates on porter services."
      },
      {
        "q": "Do I need travel insurance?",
        "a": "Travel insurance is not included but highly recommended.  It's important to protect yourself against unforeseen circumstances like trip cancellations or medical emergencies."
      },
      {
        "q": "What kind of clothing should I pack?",
        "a": "Layers are key! Pack comfortable hiking clothes, a warm jacket, waterproof gear, and good hiking shoes.  You can find a detailed packing list in our pre-departure information email."
      },
      {
        "q": "Is it possible to customize the itinerary?",
        "a": "We offer some flexibility in customizing the itinerary to fit your preferences.  Please contact us to discuss any potential modifications."
      },
      {
        "q": "What are the payment options?",
        "a": "We offer various secure payment options for your convenience.  Please refer to our booking information page for details."
      },
      {
        "q": "Will I have access to Wi-Fi during the trek?",
        "a": "Wi-Fi access may be limited in remote areas.  Some teahouses offer Wi-Fi for a fee, but it's best to be prepared to disconnect and enjoy the scenery!"
      },
      {
        "q": "What is your cancellation policy?",
        "a": "Our cancellation policy is clearly outlined in our booking terms and conditions.  We recommend reviewing this information before booking your trip."
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/kazbegi-gergeti.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/kazbegi-gergeti.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/ananuri-1024x578.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/jinvali-1024x890.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/Gudauri-Friendship-Monument-Winter-1.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2024/04/db76e4484bfe984a2a42764abd5ad854-1.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp"
    ],
    "url": "https://mmtravelgeorgia.com/trip/tbilisi-kazbegi/"
  },
  {
    "id": "6225",
    "slug": "tbilisi-kazbegi-borjomi-bakuriani",
    "title": "Tbilisi - Kazbegi - Borjomi - Bakuriani",
    "excerpt": "",
    "overview": "Tbilisi - The city of Tbilisi is a hub of diverse culture. While strolling through the streets of Tbilisi, you will discover galleries, small shops, bakeries, and enjoy local wines in street-side cafes while listening to local musicians who convey the spirit of the city.\nKazbegi/Stepantsminda - The official name for Kazbegi is Stepantsminda. It is surrounded by giant mountains, and the view of Mount Kazbek (5047 m) makes the region one of the most attractive tourist destinations in Georgia. The Gergeti Trinity Church, perched in the mountains, offers stunning views.\nBakuriani is a well-known ski resort located at about 1,700 meters above sea level in the Southern Caucasus. In winter, it attracts skiing and snowboarding enthusiasts, while in summer visitors come to enjoy the beauty of nature and the purity of the air. The town is known for its green forests, mountainous landscapes, and outstanding resort infrastructure, making it an ideal destination year-round.",
    "duration": "7 days, 6 nights",
    "price": null,
    "currency": "USD",
    "minPax": "1",
    "maxPax": "8",
    "destinations": [
      "Mtskheta-Mtianeti",
      "Samtskhe-Javakheti",
      "Tbilisi"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Hard",
    "tags": [],
    "itinerary": "Tbilisi City Tour: In the morning, after breakfast at the hotel, we will head to visit the Holy Trinity Cathedral (Sameba), where the Patriarch of the Georgian Orthodox Church - Ilia II - serves. The cathedral area offers a beautiful panoramic view of Tbilisi. Next, we will take a walk through Rike Park, where one of Tbilisi’s main symbols - the Bridge of Peace - is located. From Rike, we will take the cable car up to see the Mother of Kartli, also known as the Mother of Georgia (the monument), and Narikala Fortress. We will explore the historic stronghold and then return to our transport to continue toward Mtatsminda Park, Tbilisi’s oldest amusement park, which also offers an amazing panoramic view of the city. After this, we will visit Turtle Lake, known for its romantic atmosphere and peaceful natural surroundings.\nOvernight stay in Tbilisi.\n\nMtskheta City Tour: In the morning, after breakfast at the hotel, we will depart towards Tbilisi, stopping en route at Jvari Monastery, built in the 6th century, which offers stunning views at the confluence of the Mtkvari and Aragvi rivers. Our next stop is the Svetitskhoveli Cathedral-considered one of the most important sanctuaries in the Christian world, as it houses the Christ’s robe.\nOvernight in Tbilisi.\n\nTbilisi > Jinvali Reservoir > Ananuri Fortress > Gudauri Panorama > Kazbegi: In the morning, after breakfast at the hotel, we will head north along the military road. We will visit the Ananuri complex and Jinvali Reservoir. Our journey continues to Gudauri’s Friendship Monument, famous for its breathtaking views. In Stepantsminda, we will take 4WD vehicles to the Gergeti Trinity Church (2170 m), from where, in good weather, we can see Mount Kazbek (5047 m).\nOvernight in Kazbegi.\n\nKazbegi > Borjomi Central Park > Bakuriani: After breakfast in the morning, we will visit Borjomi, where we will explore Borjomi Central Park. Additionally, it is possible to rent 4WD jeeps to discover Borjomi’s panoramic views.\nOvernight Bakuriani\n\nBakuriani: After breakfast at the hotel, we will visit Toboggan.\nA mountain ride operating on rails - Free Time.\nOvernight Bakuriani\n\nBakuriani > Uplistsikhe-Ruins of a rock-cut Iron Age Town > Transfer to Tbilisi: In the morning, after breakfast, we will head to Uplistsikhe, the ancient rock-hewn city, where you will see a completely different environment from anything you have encountered during this tour. Here you will find secret tunnels, halls, and residential chambers. Our next stop is Tbilisi.\n\nTransfer to Airport: Transfer to Airport",
    "costIncludes": [
      "Pick-up or Drop-off service from and to Airport",
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Guide service for whole the trip",
      "4WD car rental in Kazbegi"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [
      {
        "q": "How fit do I need to be to do this trek?",
        "a": "A good base fitness level is recommended. You should be comfortable with moderate hiking distances and some steeper sections. Regularly going for hikes or participating in cardio activities beforehand will help prepare you for the trek."
      },
      {
        "q": "How much do guides and porters cost?",
        "a": "While guides are included in our trek package, porters are an optional add-on.  Contact MM Travel Georgia for current rates on porter services."
      },
      {
        "q": "Do I need travel insurance?",
        "a": "Travel insurance is not included but highly recommended.  It's important to protect yourself against unforeseen circumstances like trip cancellations or medical emergencies."
      },
      {
        "q": "What kind of clothing should I pack?",
        "a": "Layers are key! Pack comfortable hiking clothes, a warm jacket, waterproof gear, and good hiking shoes.  You can find a detailed packing list in our pre-departure information email."
      },
      {
        "q": "Is it possible to customize the itinerary?",
        "a": "We offer some flexibility in customizing the itinerary to fit your preferences.  Please contact us to discuss any potential modifications."
      },
      {
        "q": "What are the payment options?",
        "a": "We offer various secure payment options for your convenience.  Please refer to our booking information page for details."
      },
      {
        "q": "Will I have access to Wi-Fi during the trek?",
        "a": "Wi-Fi access may be limited in remote areas.  Some teahouses offer Wi-Fi for a fee, but it's best to be prepared to disconnect and enjoy the scenery!"
      },
      {
        "q": "What is your cancellation policy?",
        "a": "Our cancellation policy is clearly outlined in our booking terms and conditions.  We recommend reviewing this information before booking your trip."
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/tbilisi-kazbegi-borjomi-bakuriani/"
  },
  {
    "id": "6223",
    "slug": "batumi-mestia",
    "title": "BATUMI - MESTIA",
    "excerpt": "",
    "overview": "Batumi is one of the most remarkable cities on the Black Sea coast. It is known for its modern architectural buildings and cultural centers, which make it one of the most attractive tourist cities in Georgia. During the seaside season, it hosts more than 2 million visitors.\nMestia and Ushguli are located in northern Georgia, close to the Russian border. These destinations are known for their impressive mountains and high peaks. Both Mestia and Ushguli are also famous for their numerous ancient stone towers, which were historically used for protection against enemies. In winter, the area is especially popular for skiing, while in summer it attracts visitors with its hiking trails and 4x4 mountain routes. In both Mestia and Ushguli you’ll find cozy guesthouses, welcoming cafés, and a local cuisine where Kubdari is one of the most famous traditional dishes.",
    "duration": "7 days, 6 nights",
    "price": null,
    "currency": "USD",
    "minPax": "1",
    "maxPax": "6",
    "destinations": [
      "Adjara",
      "Svaneti"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "BATUMI - city Tour: After breakfast at the hotel in the morning, we will explore the city center, Ali and Nino, the Alphabet Tower, Botanical Garden and Europe Square.\nOvernight Batumi\n\nBATUMI - Makhuntseti Waterfall: After breakfast at the hotel in the morning, we will head toward Makhuntsedi village, located about one hour’s drive from Batumi. The area is known for its extreme bridges and large waterfalls, where many types of activities are available, such as jeep tours to the peaks of the Makhuntsedi mountains, shooting ranges, buggies, ziplining, boat rides, and much more. Around the Makhuntsedi Waterfall area, you will find many cottages and restaurants offering Adjarian cuisine.\nOvernight Batumi\n\nBATUMI - Transfer to Mestia: Transfer to Mestia\nOvernight Mestia\n\nMESTIA: After breakfast at the hotel, our rented 4WD vehicle(s) will arrive at the hotel entrance. We will explore the mountains surrounding Mestia and enjoy a day full of exciting and adventurous experiences.\nOvernight Mestia\n\nUshguli: After breakfast at the hotel, the same vehicle will pick us up again, and we will head out to explore Ushguli.\nOvernight Mestia\n\nTransfer to Batumi: Transfer to Batumi\nOvernight Batumi\n\nTransfer to Airport: Transfer to Airport",
    "costIncludes": [
      "Pick-up or Drop-off service from and to Airport",
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Guide service for whole the trip",
      "4WD car rental in Mestia"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [
      {
        "q": "How fit do I need to be to do this trek?",
        "a": "A good base fitness level is recommended. You should be comfortable with moderate hiking distances and some steeper sections. Regularly going for hikes or participating in cardio activities beforehand will help prepare you for the trek."
      },
      {
        "q": "How much do guides and porters cost?",
        "a": "While guides are included in our trek package, porters are an optional add-on.  Contact MM Travel Georgia for current rates on porter services."
      },
      {
        "q": "Do I need travel insurance?",
        "a": "Travel insurance is not included but highly recommended.  It's important to protect yourself against unforeseen circumstances like trip cancellations or medical emergencies."
      },
      {
        "q": "What kind of clothing should I pack?",
        "a": "Layers are key! Pack comfortable hiking clothes, a warm jacket, waterproof gear, and good hiking shoes.  You can find a detailed packing list in our pre-departure information email."
      },
      {
        "q": "Is it possible to customize the itinerary?",
        "a": "We offer some flexibility in customizing the itinerary to fit your preferences.  Please contact us to discuss any potential modifications."
      },
      {
        "q": "What are the payment options?",
        "a": "We offer various secure payment options for your convenience.  Please refer to our booking information page for details."
      },
      {
        "q": "Will I have access to Wi-Fi during the trek?",
        "a": "Wi-Fi access may be limited in remote areas.  Some teahouses offer Wi-Fi for a fee, but it's best to be prepared to disconnect and enjoy the scenery!"
      },
      {
        "q": "What is your cancellation policy?",
        "a": "Our cancellation policy is clearly outlined in our booking terms and conditions.  We recommend reviewing this information before booking your trip."
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/batumi-mestia/"
  },
  {
    "id": "6221",
    "slug": "batumi-borjomi-bakuriani",
    "title": "BATUMI - BORJOMI/BAKURIANI",
    "excerpt": "",
    "overview": "Batumi is one of the most remarkable cities on the Black Sea coast. It is known for its modern architectural buildings and cultural centers, which make it one of the most attractive tourist cities in Georgia. During the seaside season, it hosts more than 2 million visitors.\nMusicians’ Park - a park located near the town of Kobuleti. It features monuments and sculptures of Georgian and world-renowned musicians, and if you approach them, you can hear their music.\nMartvili Canyon - the Martvili area is distinguished by its canyons and waterfalls, making it one of the best destinations for nature lovers.\nBorjomi - a city nestled deep within forests and mountains. A peaceful place with fresh air and stunning nature. Borjomi’s Central Park, along with the mountain peaks and panoramic views, is a must-see location.\nRabat - history in one space. Rabati is an ancient fortress-city dating back to the 12th century. There you will find a museum, a medieval church, a mosque, a synagogue, towers, oriental-style courtyards, gardens, and fountains.\nBakuriani is a well-known ski resort located at about 1,700 meters above sea level in the Southern Caucasus. In winter, it attracts skiing and snowboarding enthusiasts, while in summer visitors come to enjoy the beauty of nature and the purity of the air. The town is known for its green forests, mountainous landscapes, and outstanding resort infrastructure, making it an ideal destination year-round.",
    "duration": "7 days, 6 nights",
    "price": null,
    "currency": "USD",
    "minPax": "2",
    "maxPax": "8",
    "destinations": [
      "Adjara",
      "Samtskhe-Javakheti"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "BATUMI CITY TOUR: Our first Destination will be - Ali and Nino. Here I will tell you the story you need to know: In 1937, the novel “Ali and Nino” was published, depicting the relationship and love between a young Muslim (Ali) and a Georgian Christian (Nino), which tragically ends due to historical, political, and social circumstances. The concept of the statue consists of two figures, “Ali” and “Nino,” who move toward each other and unite for just a brief moment-before separating again. This movement symbolically represents the moments of love, separation, and unity. Ali and Nino is one of Batumi’s visiting cards.\nNext Stop: Batumi Botanical Garden - The garden is known for its rich flora, featuring plants from nearly every climatic zone in the world, growing side by side: Asia, America, Australia, the Mediterranean region, and more. The garden offers a service of electric buses, which makes the visit much more comfortable and necessary, as the Batumi Botanical Garden spans 108 hectares. In this garden, you will also find the famously popular zipline, which is very well-known and seen on social media. [P.S. The garden has an entrance and a back exit; if you book the electric bus, the driver must be informed so that the transport can be brought to the exit…]\nOvernight BATUMI\n\nBATUMI > Transfer to Kutaisi: After breakfast, we will head toward Kutaisi, the ancient capital of Georgia, and on the way we will visit Petra Fortress, where there are many hiking trails that take approximately 20-30 minutes to walk. Our next stop is the Musical Park, where we will take a walk and enjoy art and nature. Afterwards, we continue our trip to Kutaisi.\nOvernight Kutaisi\n\nKUTAISI - Martvili Canyon: After breakfast in the morning, we will visit Martvili Canyon, where it is possible to enter via a hiking trail and take a boat ride through the canyon, as well as experience a zipline ride toward the canyon. There are also 4WD vehicles available, which take visitors to the waterfalls and difficult terrain. By renting a 4WD vehicle, you will be able to fully explore the town of Martvili.\nOvernight Kutaisi\n\nKUTAISI > Transfer to Borjomi/Bakuriani: After breakfast in the morning, we will visit Borjomi, where we will explore Borjomi Central Park. 4WD jeeps to discover Borjomi’s panoramic views.\nOvernight BAKURIANI\n\nBAKURIANI > Toboggan > Akhaltsikhe (rabati) Castle: After breakfast in the morning, we will visit Toboggan roller coaster and after that \"Rabati Castle\" - Rabati includes churches, mosques, synagogues, museums, towers and panoramic views of the city.\nOvernight BAKURIANI\n\nBAKURIANI > Transfer to Batumi, Batumi Mall: Transfer to Batumi, Batumi Mall.\n\nTransfer to Airport: Transfer to Airport.",
    "costIncludes": [
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Bottle of mineral water",
      "Guide service for whole the trip",
      "4WD car rental in Martvili & Borjomi"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [
      {
        "q": "How fit do I need to be to do this trek?",
        "a": "A good base fitness level is recommended. You should be comfortable with moderate hiking distances and some steeper sections. Regularly going for hikes or participating in cardio activities beforehand will help prepare you for the trek."
      },
      {
        "q": "How much do guides and porters cost?",
        "a": "While guides are included in our trek package, porters are an optional add-on.  Contact MM Travel Georgia for current rates on porter services."
      },
      {
        "q": "Do I need travel insurance?",
        "a": "Travel insurance is not included but highly recommended.  It's important to protect yourself against unforeseen circumstances like trip cancellations or medical emergencies."
      },
      {
        "q": "What kind of clothing should I pack?",
        "a": "Layers are key! Pack comfortable hiking clothes, a warm jacket, waterproof gear, and good hiking shoes.  You can find a detailed packing list in our pre-departure information email."
      },
      {
        "q": "Is it possible to customize the itinerary?",
        "a": "We offer some flexibility in customizing the itinerary to fit your preferences.  Please contact us to discuss any potential modifications."
      },
      {
        "q": "What are the payment options?",
        "a": "We offer various secure payment options for your convenience.  Please refer to our booking information page for details."
      },
      {
        "q": "Will I have access to Wi-Fi during the trek?",
        "a": "Wi-Fi access may be limited in remote areas.  Some teahouses offer Wi-Fi for a fee, but it's best to be prepared to disconnect and enjoy the scenery!"
      },
      {
        "q": "What is your cancellation policy?",
        "a": "Our cancellation policy is clearly outlined in our booking terms and conditions.  We recommend reviewing this information before booking your trip."
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/batumi-borjomi-bakuriani/"
  },
  {
    "id": "6219",
    "slug": "batumi-svaneti",
    "title": "BATUMI - SVANETI",
    "excerpt": "",
    "overview": "Batumi - Batumi is one of the most remarkable cities on the Black Sea coast. It is known for its modern architectural buildings and cultural centers, which make it one of the most attractive tourist cities in Georgia. During the seaside season, it hosts more than 2 million visitors.\nSVANETI - Mestia and Ushguli are located in northern Georgia, close to the Russian border. These destinations are known for their impressive mountains and high peaks. Both Mestia and Ushguli are also famous for their numerous ancient stone towers, which were historically used for protection against enemies. In winter, the area is especially popular for skiing, while in summer it attracts visitors with its hiking trails and 4x4 mountain routes. In both Mestia and Ushguli you’ll find cozy guesthouses, welcoming cafés, and a local cuisine where Kubdari is one of the most famous traditional dishes.",
    "duration": "5 days, 4 nights",
    "price": null,
    "currency": "USD",
    "minPax": "1",
    "maxPax": "10",
    "destinations": [
      "Adjara",
      "Svaneti"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "BATUMI > Transfer to Svaneti ( Mestia ): Transfer to Svaneti ( Mestia )\nOvernight Mestia\n\nSVANETI ( MESTIA TOUR ): After breakfast at the hotel, our rented 4WD vehicle(s) will arrive at the hotel entrance. We will explore the mountains surrounding Mestia and enjoy a day full of exciting and adventurous experiences.\nOvernight Mestia\n\nSVANETI ( USHGULI TOUR ): After breakfast at the hotel, the same vehicle will pick us up again, and we will head out to explore Ushguli.\nOvernight Mestia\n\nSVANETI ( MESTIA ) > Transfer to Batumi: SVANETI ( MESTIA ) > Transfer to Batumi\nOvernight Batumi\n\nBATUMI > Shopping > Transfer to Airport: BATUMI > Shopping > Transfer to Airport",
    "costIncludes": [
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Bottle of mineral water",
      "Guide service for whole the trip",
      "4WD car rental in Mestia"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [
      {
        "q": "How fit do I need to be to do this trek?",
        "a": "A good base fitness level is recommended. You should be comfortable with moderate hiking distances and some steeper sections. Regularly going for hikes or participating in cardio activities beforehand will help prepare you for the trek."
      },
      {
        "q": "How much do guides and porters cost?",
        "a": "While guides are included in our trek package, porters are an optional add-on.  Contact MM Travel Georgia for current rates on porter services."
      },
      {
        "q": "Do I need travel insurance?",
        "a": "Travel insurance is not included but highly recommended.  It's important to protect yourself against unforeseen circumstances like trip cancellations or medical emergencies."
      },
      {
        "q": "What kind of clothing should I pack?",
        "a": "Layers are key! Pack comfortable hiking clothes, a warm jacket, waterproof gear, and good hiking shoes.  You can find a detailed packing list in our pre-departure information email."
      },
      {
        "q": "Is it possible to customize the itinerary?",
        "a": "We offer some flexibility in customizing the itinerary to fit your preferences.  Please contact us to discuss any potential modifications."
      },
      {
        "q": "What are the payment options?",
        "a": "We offer various secure payment options for your convenience.  Please refer to our booking information page for details."
      },
      {
        "q": "Will I have access to Wi-Fi during the trek?",
        "a": "Wi-Fi access may be limited in remote areas.  Some teahouses offer Wi-Fi for a fee, but it's best to be prepared to disconnect and enjoy the scenery!"
      },
      {
        "q": "What is your cancellation policy?",
        "a": "Our cancellation policy is clearly outlined in our booking terms and conditions.  We recommend reviewing this information before booking your trip."
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/batumi-svaneti/"
  },
  {
    "id": "6217",
    "slug": "10-day-georgia-tour",
    "title": "10-Day Grand Georgia Tour",
    "excerpt": "10-day cultural and nature tour through Georgia's main regions - Tbilisi, Kakheti, Kazbegi, Mtskheta, Borjomi, Bakuriani, Rabati, Batumi and the canyons of Imereti.",
    "overview": "10-day cultural and nature tour through Georgia's main regions - Tbilisi, Kakheti, Kazbegi, Mtskheta, Borjomi, Bakuriani, Rabati, Batumi and the canyons of Imereti.\n\nHighlights\n- Tbilisi and Mtskheta - Georgia's modern and ancient capitals\n- Kakheti - Bodbe Monastery, Sighnaghi and wine tasting in Kvareli\n- Kazbegi - Ananuri, Gudauri and Gergeti Trinity Church (2,170 m)\n- Samtskhe-Javakheti - Borjomi Park, Bakuriani and Rabati Castle\n- Adjara and Imereti - Batumi, Makhuntseti, Prometheus Cave and Martvili Canyon",
    "duration": "10 days, 9 nights",
    "price": 680,
    "currency": "USD",
    "priceLabel": {
      "en": "From 680 USD",
      "ka": "680 USD-დან"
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
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "",
    "tags": [],
    "itinerary": "Tbilisi City Tour: After breakfast, we will visit Holy Trinity Cathedral, walk through Rike Park and cross the Bridge of Peace. We will take the cable car to Narikala Fortress and the Mother of Georgia monument, explore Old Tbilisi, then visit Mtatsminda Park and Turtle Lake. Overnight in Tbilisi.\n\nKakheti Tour: We will travel to Bodbe Monastery, which offers panoramic views over the Alazani Valley. We will then explore Sighnaghi and continue to Kvareli for a local wine tasting. Overnight in Tbilisi.\n\nKazbegi Tour: We will travel north along the Georgian Military Highway - visiting Zhinvali Reservoir, Ananuri Fortress and the Gudauri Friendship Monument. From Stepantsminda, we will take 4WD vehicles to Gergeti Trinity Church (2,170 m). Overnight in Tbilisi.\n\nMtskheta - Borjomi - Bakuriani: In the morning, we will visit the ancient capital of Mtskheta (Jvari Monastery and Svetitskhoveli Cathedral), then continue to Borjomi Central Park and take 4WD vehicles to see Borjomi's panoramic views. Overnight in Bakuriani.\n\nBakuriani - Rabati Castle: The morning is free in Bakuriani (optional toboggan ride), followed by a trip to Akhaltsikhe to explore Rabati Castle. Overnight in Bakuriani.\n\nTransfer to Batumi - Batumi City Tour: Travel to Batumi (approximately 4-5 hours). After arrival, we will explore the boulevard, the Ali and Nino statue, the Alphabet Tower and Europe Square. Overnight in Batumi.\n\nMakhuntseti: We will travel to mountainous Adjara (1 hour from Batumi) - visiting Makhuntseti Waterfall and Queen Tamar's arched bridge. Free time for local activities and to sample Adjarian cuisine. Overnight in Batumi.\n\nBatumi - Petra Fortress - Kutaisi: On the way to Kutaisi, we will visit Petra Fortress (a 20-30 minute walk) and the Musicians' Park in Shekvetili. Arrival in Kutaisi in the evening. Overnight in Kutaisi.\n\nPrometheus Cave - Martvili Canyon: We will visit Prometheus Cave, followed by the walking trail at Martvili Canyon (optional boat ride and zipline). Overnight in Kutaisi.\n\nDeparture: Breakfast at the hotel, free time for souvenirs and a transfer to the airport (Kutaisi or Tbilisi).",
    "costIncludes": [
      "Airport transfers (arrival and departure)",
      "Transportation by comfortable minivan, minibus or bus",
      "9 nights in hotels (twin rooms with breakfast)",
      "Professional guide service throughout the tour",
      "4WD transfers in Kazbegi and Borjomi",
      "Main entrance tickets (Narikala cable car, Borjomi Park, Rabati Castle, Petra Fortress, Prometheus Cave and Martvili Canyon)"
    ],
    "costExcludes": [
      "International airfare",
      "Lunches, dinners and wine tasting",
      "Optional activities (toboggan, Martvili boat ride, zipline and buggies)",
      "Travel insurance and single room supplement"
    ],
    "faqs": [],
    "featuredImage": "/images/logo-mark.png",
    "images": [],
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
    "price": 65,
    "currency": "GEL",
    "priceLabel": {
      "en": "From 65 GEL",
      "ka": "65 ლარიდან"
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
    "price": 250,
    "currency": "GEL",
    "priceLabel": {
      "en": "From 250 GEL",
      "ka": "250 ლარიდან"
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
      "Barbecue picnic at camp (optional - 50 GEL per person)",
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
    "price": 100,
    "currency": "EUR",
    "priceLabel": {
      "en": "From 100 EUR",
      "ka": "100 EUR-დან"
    },
    "groupPriceLines": {
      "en": [
        "2 people - 300 EUR per group (+ 15 EUR photos)",
        "4 people - 500 EUR per group (+ 20 EUR photos)",
        "6 people - 660 EUR per group (+ 25 EUR photos)",
        "8 people - 800 EUR per group (+ 40 EUR photos)"
      ],
      "ka": [
        "2 ადამიანი - 300 EUR ჯგუფზე (+ 15 EUR ფოტოები)",
        "4 ადამიანი - 500 EUR ჯგუფზე (+ 20 EUR ფოტოები)",
        "6 ადამიანი - 660 EUR ჯგუფზე (+ 25 EUR ფოტოები)",
        "8 ადამიანი - 800 EUR ჯგუფზე (+ 40 EUR ფოტოები)"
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
      "Optional professional photo package (15-40 EUR depending on group size)",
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
    "price": 94,
    "currency": "EUR",
    "priceLabel": {
      "en": "From 94 EUR",
      "ka": "94 EUR-დან"
    },
    "groupPriceLines": {
      "en": [
        "2 people - 370 EUR per group (+ 15 EUR photos)",
        "4 people - 500 EUR per group (+ 25 EUR photos)",
        "6 people - 620 EUR per group (+ 30 EUR photos)",
        "8 people - 750 EUR per group (+ 40 EUR photos)"
      ],
      "ka": [
        "2 ადამიანი - 370 EUR ჯგუფზე (+ 15 EUR ფოტოები)",
        "4 ადამიანი - 500 EUR ჯგუფზე (+ 25 EUR ფოტოები)",
        "6 ადამიანი - 620 EUR ჯგუფზე (+ 30 EUR ფოტოები)",
        "8 ადამიანი - 750 EUR ჯგუფზე (+ 40 EUR ფოტოები)"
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
      "Optional professional photo package (15-40 EUR depending on group size)",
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
    "price": 80,
    "currency": "EUR",
    "priceLabel": {
      "en": "From 80 EUR",
      "ka": "80 EUR-დან"
    },
    "groupPriceLines": {
      "ka": [
        "2 ადამიანი - 270 EUR ჯგუფზე (+ 15 EUR ფოტოები)",
        "4 ადამიანი - 400 EUR ჯგუფზე (+ 25 EUR ფოტოები)",
        "6 ადამიანი - 510 EUR ჯგუფზე (+ 30 EUR ფოტოები)",
        "8 ადამიანი - 640 EUR ჯგუფზე (+ 40 EUR ფოტოები)"
      ],
      "en": [
        "2 people - 270 EUR per group (+ 15 EUR photos)",
        "4 people - 400 EUR per group (+ 25 EUR photos)",
        "6 people - 510 EUR per group (+ 30 EUR photos)",
        "8 people - 640 EUR per group (+ 40 EUR photos)"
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
      "Optional professional photo package (15-40 EUR depending on group size)",
      "Travel insurance and main meals"
    ],
    "faqs": [],
    "featuredImage": "",
    "images": [],
    "url": "/tours/canyoning-lekhidari-canyon"
  },
  {
    "id": "4514",
    "slug": "west-georgia-10-day",
    "title": "West Georgia 10 DAY",
    "excerpt": "",
    "overview": "Kutaisi - a city where history and everyday life intertwine. As you stroll through the streets of Kutaisi, you encounter old-style architectural buildings and small charming bridges. Along the way, you’ll come across traditional underground markets where you can buy local handmade items and souvenirs, as well as taste Georgian, traditional, and truly delicious Imeretian cuisine. Kutaisi is about 4,000 years old; since the Bronze Age, it has been an inhabited area. Moreover, Kutaisi is the ancient capital of Georgia\nBorjomi - a city nestled deep within forests and mountains. A peaceful place with fresh air and stunning nature. Borjomi’s Central Park, along with the mountain peaks and panoramic views, is a must-see location.\nBakuriani is a well-known ski resort located at about 1,700 meters above sea level in the Southern Caucasus. In winter, it attracts skiing and snowboarding enthusiasts, while in summer visitors come to enjoy the beauty of nature and the purity of the air. The town is known for its green forests, mountainous landscapes, and outstanding resort infrastructure, making it an ideal destination year-round.\nBatumi - Batumi is one of the most remarkable cities on the Black Sea coast. It is known for its modern architectural buildings and cultural centers, which make it one of the most attractive tourist cities in Georgia. During the seaside season, it hosts more than 2 million visitors.\nMestia and Ushguli are located in northern Georgia, close to the Russian border. These destinations are known for their impressive mountains and high peaks. Both Mestia and Ushguli are also famous for their numerous ancient stone towers, which were historically used for protection against enemies. In winter, the area is especially popular for skiing, while in summer it attracts visitors with its hiking trails and 4x4 mountain routes. In both Mestia and Ushguli you’ll find cozy guesthouses, welcoming cafés, and a local cuisine where Kubdari is one of the most famous traditional dishes.",
    "duration": "10 days, 9 nights",
    "price": null,
    "currency": "USD",
    "minPax": "2",
    "maxPax": "8",
    "destinations": [
      "Adjara",
      "Imereti",
      "Lechkhumi",
      "Racha"
    ],
    "activities": [],
    "tripTypes": [
      "Multi Day Tours"
    ],
    "difficulty": "Easy",
    "tags": [],
    "itinerary": "Kutaisi city Tour: We will begin by visiting the Prometheus Cave, which can be explored both on foot and by boat. Our next stop will be the Bagrati Cathedral, offering a stunning panoramic view of Kutaisi from its courtyard. We will then continue our journey to the Gelati Monastery and the Motsameta Monastery.\nOvernight Kutaisi\n\nTransfer to Borjomi Park / Bakuriani: After breakfast in the morning, we will visit Borjomi, where we will explore Borjomi Central Park. 4WD jeeps to discover Borjomi’s panoramic views.\nOvernight Bakuriani\n\nBakuriani Tour: After breakfast at the hotel, we will visit Toboggan. A mountain ride operating on rails - Free Time.\nOvernight Bakuriani\n\nTransfer to Batumi Center: Reminder: the drive takes approximately 4-5 hours. Once we arrive in Batumi, we will explore the city center, Ali and Nino, the Alphabet Tower, and Europe Square.\nOvernight Batumi\n\nBatumi > Makhuntseti: After breakfast at the hotel in the morning, we will head toward Makhuntsedi village, located about one hour’s drive from Batumi. The area is known for its extreme bridges and large waterfalls, where many types of activities are available, such as jeep tours to the peaks of the Makhuntsedi mountains, shooting ranges, buggies, ziplining, boat rides, and much more. Around the Makhuntsedi Waterfall area, you will find many cottages and restaurants offering Adjarian cuisine.\nOvernight Batumi\n\nBATUMI - Transfer to Mestia: Transfer to Mestia\nOvernight Mestia\n\nMESTIA: After breakfast at the hotel, our rented 4WD vehicle(s) will arrive at the hotel entrance. We will explore the mountains surrounding Mestia and enjoy a day full of exciting and adventurous experiences.\nOvernight Mestia\n\nUshguli: After breakfast at the hotel, the same vehicle will pick us up again, and we will head out to explore Ushguli.\nOvernight Mestia\n\nTransfer to Kutaisi: Transfer to Batumi\nOvernight Kutaisi\n\nTransfer to Airport: Transfer to Airport",
    "costIncludes": [
      "Pick-up or Drop-off service from and to Airport",
      "Transportation by comfortable minivan, minibus or bus",
      "Accommodation in twin or double rooms at the hotels",
      "Catering service - breakfasts at the hotels",
      "Guide service for whole the trip",
      "4WD car rental in SVANETI"
    ],
    "costExcludes": [
      "International flight tickets",
      "Wine tasting / Depends on demand",
      "Travel insurance",
      "Single room supplement",
      "Service except described"
    ],
    "faqs": [
      {
        "q": "What is the best time to take the Taj Mahal 5 Day Tour from Delhi?",
        "a": "The best time for this tour is during the winter months (October to March) when the weather is pleasant for sightseeing. Avoiding the extreme summer heat and the monsoon season ensures a more enjoyable experience."
      },
      {
        "q": "What should I wear during the tour?",
        "a": "Comfortable and modest clothing is recommended, especially when visiting religious sites. It's advisable to wear layers, as mornings can be cool, and afternoons may get warm. Don't forget comfortable walking shoes for exploring historical sites."
      },
      {
        "q": "Are meals included in the tour package?",
        "a": "Most tour packages include daily breakfast, and some may include additional meals. However, lunches and dinners are often left open for participants to explore local cuisine independently. This allows for a more flexible and diverse dining experience."
      },
      {
        "q": "Is transportation provided during the tour?",
        "a": "Yes, transportation is typically included in the tour package. This includes transfers from the airport, comfortable transportation between cities, and any specified excursions. The mode of transport may vary, but it is usually by air-conditioned vehicle."
      },
      {
        "q": "Are entrance fees to historical sites included in the tour cost?",
        "a": "Yes, the entrance fees to specified historical sites mentioned in the itinerary are usually included in the tour cost. This ensures a seamless experience, and participants do not need to worry about individual entry fees."
      },
      {
        "q": "Can the itinerary be customized or extended?",
        "a": "Many tour operators offer the flexibility to customize the itinerary or extend the tour based on individual preferences. Additional days can be added, and specific interests can be accommodated. It's advisable to discuss customization options with the tour operator during the booking process"
      }
    ],
    "featuredImage": "https://mmtravelgeorgia.com/wp-content/uploads/2023/12/delhi-4.jpg",
    "images": [
      "https://mmtravelgeorgia.com/wp-content/uploads/2023/12/delhi-4.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2023/12/delhi-2-min.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2023/12/delhi-3-min-1024x683.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/maxresdefault-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/gudauri-ski-resort-990x490.jpg",
      "https://mmtravelgeorgia.com/wp-content/uploads/2026/02/svanetia_hatsvalii_feb_22-39-768x768.jpg-768x490.webp",
      "https://mmtravelgeorgia.com/wp-content/uploads/2025/12/476836013_639724375070568_4527812820965105970_n.jpg"
    ],
    "url": "https://mmtravelgeorgia.com/trip/west-georgia-10-day/"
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

// Trekking tours priced by the shared formula (src/data/pricing.ts) - USD "from" price.
for (const t of tours) {
  const from = getFromPriceUsd(t.slug);
  if (from !== null) {
    t.price = from;
    t.currency = "USD";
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
  "taj-mahal-5-day-tour-from-delhi": "west-georgia-10-day",
};

export const getTourBySlug = (slug: string) => tours.find((t) => t.slug === slug);
export const getFeaturedTours = (count = 6) => tours.slice(0, count);
export const destinations = Array.from(new Set(tours.flatMap((t) => t.destinations))).sort();
export const tripTypeFilters = Array.from(new Set(tours.flatMap((t) => t.tripTypes))).sort();
