import {
  Backpack,
  Car,
  ChefHat,
  Compass,
  Droplets,
  Flashlight,
  Footprints,
  Mountain,
  ShieldCheck,
  Shirt,
  Snowflake,
  Sun,
  Tent,
  Utensils,
  Waves,
  type LucideIcon,
} from "lucide-react";

export type Bi = { en: string; ka: string };

export type ActivityChecklistId =
  | "day-hike"
  | "multi-day-trek"
  | "alpine-expedition"
  | "ski-winter"
  | "water-canyoning"
  | "speleology"
  | "overland-4x4";

export interface ChecklistCategory {
  icon: LucideIcon;
  title: Bi;
  items: Bi[];
}

export interface ActivityChecklist {
  id: ActivityChecklistId;
  icon: LucideIcon;
  label: Bi;
  shortLabel: Bi;
  intro: Bi;
  providedByUs?: Bi[];
  categories: ChecklistCategory[];
}

export const activityChecklists: ActivityChecklist[] = [
  {
    id: "day-hike",
    icon: Footprints,
    label: { en: "1-Day Hike", ka: "ერთდღიანი ლაშქრობა" },
    shortLabel: { en: "1-Day Hike", ka: "1-დღიანი" },
    intro: {
      en: "For single-day mountain and forest routes without an overnight stay. Keep your daypack light (under 6-7 kg).",
      ka: "ერთდღიანი სამთო და ტყის მარშრუტებისთვის ღამისთევის გარეშე. ეცადეთ ზურგჩანთის წონა 6-7 კგ-ს არ ასცდეს.",
    },
    providedByUs: [
      { en: "GMGA-certified local mountain guide", ka: "GMGA სერტიფიცირებული ადგილობრივი გიდი" },
      { en: "Group first-aid kit and route navigation", ka: "ჯგუფური აფთიაქი და მარშრუტის ნავიგაცია" },
    ],
    categories: [
      {
        icon: Footprints,
        title: { en: "Footwear & Daypack", ka: "ფეხსაცმელი და ზურგჩანთა" },
        items: [
          {
            en: "Hiking shoes or trail boots: grippy profiled sole (Vibram or similar) for mud, rock, and wet grass. Smooth city sneakers are not safe on mountain trails.",
            ka: "სალაშქრო ფეხსაცმელი: მყარი, მოჭიდებიანი ძირით (მაგ. Vibram) ტალახზე, ქვაზე და სველ ბალახზე სასიარულოდ. გლუვძირიანი ქალაქის კედები მთაში უსაფრთხო არ არის.",
          },
          {
            en: "Daypack (20-30 L): comfortable straps to fit water, layers, and snacks.",
            ka: "დღის ზურგჩანთა (20-30 ლ): წყლის, სათადარიგო ტანსაცმლისა და საკვებისთვის.",
          },
          {
            en: "Hiking socks: synthetic or merino wool (avoid cotton to prevent blisters).",
            ka: "სალაშქრო წინდები: სინთეტიკა ან მერინოს მატყლი (ბამბის წინდა ოფლს იწოვს და კოჟრებს აჩენს).",
          },
        ],
      },
      {
        icon: Shirt,
        title: { en: "Clothing (3-Layer Rule)", ka: "ტანსაცმელი (3 ფენის პრინციპი)" },
        items: [
          {
            en: "Breathable base layer: quick-dry synthetic or merino T-shirt.",
            ka: "პირველი ფენა: სუნთქვადი სინთეტიკური ან მერინოს მაისური.",
          },
          {
            en: "Warm mid-layer: lightweight fleece or packable vest for windy ridges and rest stops.",
            ka: "თბილი ფენა: მსუბუქი ფლისი (Fleece) ან თხელი ქურთუკი შესვენებებისა და ქარიანი ქედებისთვის.",
          },
          {
            en: "Waterproof / windproof shell: lightweight rain jacket with hood or quality poncho.",
            ka: "საწვიმარი / ქარსაცავი: წყალგაუმტარი კაპიუშონიანი ქურთუკი ან ხარისხიანი საწვიმარი.",
          },
          {
            en: "Trekking trousers: stretchy and quick-drying (avoid jeans).",
            ka: "სალაშქრო შარვალი: ელასტიკური და სწრაფადშრობადი (ჯინსი დაუშვებელია).",
          },
        ],
      },
      {
        icon: Sun,
        title: { en: "Protection & Essentials", ka: "დაცვა და აქსესუარები" },
        items: [
          {
            en: "Trekking poles: reduce load on knees and spine by up to 25-30% on steep descents.",
            ka: "სალაშქრო ჯოხები: მუხლებსა და ხერხემალზე დატვირთვას 25-30%-ით ამცირებს დაღმართზე.",
          },
          {
            en: "Sunglasses (UV400), sun hat, and SPF 50 sunscreen.",
            ka: "მზის სათვალე (UV400), კეპი და SPF 50 მზისგან დამცავი კრემი.",
          },
          {
            en: "Light warm beanie and thin gloves (temperatures drop quickly above 2,000 m).",
            ka: "თხელი თბილი ქუდი და ხელთათმანები (2,000 მ-ზე ზემოთ ტემპერატურა უცებ ეცემა).",
          },
          {
            en: "Personal mini first-aid kit (blister plasters, personal meds) and wet wipes.",
            ka: "პირადი მინი-აფთიაქი (კოჟრის პლასტირები, ინდივიდუალური წამლები) და სველი ხელსახოცები.",
          },
        ],
      },
      {
        icon: Utensils,
        title: { en: "Food & Hydration", ka: "კვება და წყალი" },
        items: [
          {
            en: "Water: 1.5-2 L reusable bottle or hydration bladder.",
            ka: "წყალი: მინიმუმ 1.5-2 ლიტრიანი ბოთლი ან ჰიდრატორი.",
          },
          {
            en: "Trail lunch & quick energy snacks: sandwiches, nuts, dried fruit, chocolate, or energy bars.",
            ka: "ლანჩი და წასახემსებელი: სენდვიჩი, თხილეული, ჩირი, შოკოლადი ან ენერგეტიკული ბარები.",
          },
          {
            en: "Compact power bank (cold mountain air drains phone batteries faster).",
            ka: "Power Bank (სიცივეში ტელეფონის ელემენტი სწრაფად ჯდება).",
          },
        ],
      },
    ],
  },
  {
    id: "multi-day-trek",
    icon: Tent,
    label: { en: "Multi-Day Trek (2-10 Days)", ka: "მრავალდღიანი ლაშქრობა" },
    shortLabel: { en: "Multi-Day", ka: "მრავალდღიანი" },
    intro: {
      en: "For multi-day routes with overnight stays in tents, mountain shelters, or village guesthouses (e.g., Mestia-Ushguli, Tobavarchkhili, Okrotskali, Black Rock Lake).",
      ka: "მრავალდღიანი მარშრუტებისთვის კარვებში, მთის თავშესაფრებში ან საოჯახო სასტუმროებში ღამისთევით (მესტია-უშგული, ტობავარჩხილი, ოქროწყალი, შავი კლდეების ტბა).",
    },
    providedByUs: [
      { en: "Mountain tents, sleeping mats, and group kitchen gear on camping treks", ka: "მთის კარვები, პარალონები და ჯგუფური სამზარეულო კარვებიან ტურებზე" },
      { en: "Luggage vehicle transfer on guesthouse routes (like Mestia-Ushguli)", ka: "მთავარი ბარგის გადატანა ავტომობილით საოჯახო სასტუმროების ტურებზე" },
    ],
    categories: [
      {
        icon: Tent,
        title: { en: "Pack & Camp Gear", ka: "ზურგჩანთა და საბანაკე" },
        items: [
          {
            en: "Trekking backpack: 50-65 L (women) / 65-80 L (men) for camping treks, or 25-35 L daypack when luggage transfer is included. Bring a rain cover.",
            ka: "სალაშქრო ზურგჩანთა: 50-65 ლ (ქალებისთვის) / 65-80 ლ (მამაკაცებისთვის) კარვებიან ტურზე, ან 25-35 ლ დღის ჩანთა ბარგის ტრანსფერისას. აუცილებელია საწვიმარი შალითა.",
          },
          {
            en: "Sleeping bag: choose by Comfort rating (0 to +5 C for summer alpine camps), not Extreme.",
            ka: "საძილე ტომარა: შეარჩიეთ Comfort (და არა Extreme) მაჩვენებლით - ზაფხულის ალპური ბანაკებისთვის 0..+5 C.",
          },
          {
            en: "Headlamp with fresh spare batteries and a 10,000+ mAh power bank.",
            ka: "შუბლის ფანარი სათადარიგო ელემენტებით და 10,000+ mAh Power Bank.",
          },
        ],
      },
      {
        icon: Backpack,
        title: { en: "Footwear & Extra Layers", ka: "ფეხსაცმელი და ტანსაცმელი" },
        items: [
          {
            en: "Broken-in mid/high-cut waterproof trekking boots with firm ankle support.",
            ka: "წინასწარ მორგებული მაღალყელიანი წყალგაუმტარი სალაშქრო ბათინკი კოჭის ფიქსაციით.",
          },
          {
            en: "Camp / guesthouse shoes: light sandals or Crocs to rest feet in the evening and for river crossings.",
            ka: "გამოსაცვლელი ფეხსაცმელი: მსუბუქი სანდლები ან კროქსები ბანაკში მოსასვენებლად და მდინარის გადასაკვეთად.",
          },
          {
            en: "Thermal base layers (top & bottom, merino or synthetic) dedicated for sleeping and cold evenings.",
            ka: "თერმოთეთრეული (ზედა და ქვედა) ძილისა და ცივი საღამოებისთვის.",
          },
          {
            en: "3-4 pairs of dedicated hiking socks + 2-3 quick-dry shirts + warm down/insulated jacket.",
            ka: "3-4 წყვილი სალაშქრო წინდა + 2-3 სწრაფადშრობადი მაისური + თბილი ქურთუკი საღამოსთვის.",
          },
        ],
      },
      {
        icon: ChefHat,
        title: { en: "Personal Kit & Hygiene", ka: "პირადი ნივთები და ჰიგიენა" },
        items: [
          {
            en: "Lightweight personal mug, bowl, and spoon (for camping treks).",
            ka: "მსუბუქი პირადი ჭიქა, ჯამი და კოვზი (კარვებიანი ლაშქრობებისთვის).",
          },
          {
            en: "Quick-dry microfiber towel, toothbrush, biodegradable soap, and blister plasters.",
            ka: "მიკროფიბრის პირსახოცი, კბილის ჯაგრისი, ბიოდეგრადირებადი საპონი და კოჟრის პლასტირები.",
          },
          {
            en: "Passport / ID in a waterproof zip pouch (required near border zones such as Okrotskali & Lagodekhi).",
            ka: "პასპორტი / პირადობა წყალგაუმტარ პარკში (აუცილებელია სასაზღვრო ზონებში, მაგ. ოქროწყალი და ლაგოდეხი).",
          },
        ],
      },
    ],
  },
  {
    id: "alpine-expedition",
    icon: Mountain,
    label: { en: "Alpine Expedition (Kazbek 5,054m)", ka: "ალპური ექსპედიცია (მყინვარწვერი)" },
    shortLabel: { en: "Alpine 5,000m", ka: "ალპური" },
    intro: {
      en: "For glaciated high-altitude peaks (1A-6B) like Mount Kazbek (5,054 m). High UV, sub-zero summit nights, and glacier travel require proper mountaineering gear.",
      ka: "მყინვარული მაღალმთიანი მწვერვალებისთვის (1A-6B), მაგ. მყინვარწვერი (5,054 მ). ღამის ყინვა, ძლიერი ქარი და მყინვარზე გადაადგილება სპეციალურ ალპურ ეკიპირებას მოითხოვს.",
    },
    providedByUs: [
      { en: "IFMGA-certified mountain guides, climbing ropes, and crevasse rescue gear", ka: "IFMGA სერტიფიცირებული სამთო გიდები, თოკები და ნაპრალიდან ამოყვანის აღჭურვილობა" },
      { en: "Crampons, ice axe, harness, and helmet available to rent locally in Stepantsminda", ka: "წრიაპები, ყინულის ცული, სისტემა და ჩაფხუტი ხელმისაწვდომია სტეფანწმინდაში ქირაობით" },
    ],
    categories: [
      {
        icon: Footprints,
        title: { en: "Alpine Boots & Technical Kit", ka: "ალპური ბათინკი და ტექნიკური ეკიპირება" },
        items: [
          {
            en: "Insulated mountaineering boots (B2/B3 crampon-compatible) + gaiters to keep snow out.",
            ka: "დათბილული ალპინისტური ბათინკი (B2/B3, წრიაპებზე თავსებადი) + გამაშები (ბახილები) თოვლისგან დასაცავად.",
          },
          {
            en: "Climbing harness, helmet, 12-point steel crampons, and classic mountaineering ice axe.",
            ka: "ალპინისტური სისტემა (აბვიაზკა), ჩაფხუტი, 12-კბილიანი წრიაპები და ყინულის ცული.",
          },
          {
            en: "55-65 L alpine backpack + trekking poles with snow baskets.",
            ka: "55-65 ლ ალპური ზურგჩანთა + სალაშქრო ჯოხები თოვლის რგოლებით.",
          },
        ],
      },
      {
        icon: Shirt,
        title: { en: "High-Altitude Cold Protection", ka: "სიცივისგან დაცვა (5,000 მ)" },
        items: [
          {
            en: "Warm down expedition parka (for summit push at -10 to -15 C) + Gore-Tex hardshell jacket & pants.",
            ka: "თბილი ბუმბულის ქურთუკი (მწვერვალის ღამისთვის -10..-15 C) + Gore-Tex ქარ-წყალგაუმტარი ზედა და შარვალი.",
          },
          {
            en: "Two pairs of gloves: windproof liner gloves + heavy insulated summit mittens/gloves.",
            ka: "ორი წყვილი ხელთათმანი: თხელი ქარსაცავი + თბილი საექსპედიციო ხელთათმანი მწვერვალისთვის.",
          },
          {
            en: "Category 3 or 4 glacier sunglasses + ski goggles (for spindrift/wind) + SPF 50 sunscreen & lip balm.",
            ka: "კატეგორია 3 ან 4 მყინვარის სათვალე + სათხილამურო ნიღაბი (ქარბუქისთვის) + SPF 50 კრემი და ტუჩის ბალზამი.",
          },
          {
            en: "Thermos (1 L) for hot tea on summit night + sleeping bag rated Comfort -5 to -10 C.",
            ka: "1-ლიტრიანი თერმოსი ცხელი ჩაისთვის + საძილე ტომარა (Comfort -5..-10 C).",
          },
        ],
      },
    ],
  },
  {
    id: "ski-winter",
    icon: Snowflake,
    label: { en: "Ski Tour & Winter Snowshoeing", ka: "სკიტური და ზამთრის ტურები" },
    shortLabel: { en: "Ski & Winter", ka: "ზამთარი" },
    intro: {
      en: "For backcountry ski touring in Svaneti or Gudauri and winter snowshoe hikes in Bakhmaro or Kazbegi.",
      ka: "სვანეთისა და გუდაურის სკიტურებისთვის, ასევე ბახმაროსა და ყაზბეგის თოვლის ფეხსაცმელებით ლაშქრობებისთვის.",
    },
    providedByUs: [
      { en: "IFMGA ski guides on ski touring routes / GMGA guides on snowshoe treks", ka: "IFMGA სქი-გიდები სკიტურებზე / GMGA გიდები თოვლის ფეხსაცმელებით ლაშქრობებზე" },
      { en: "Snowshoes & poles provided on Bakhmaro and Kazbegi winter treks", ka: "თოვლის ფეხსაცმელები და ჯოხები უზრუნველყოფილია ბახმაროსა და ყაზბეგის ზამთრის ტურებზე" },
    ],
    categories: [
      {
        icon: Snowflake,
        title: { en: "Winter Clothing & Layers", ka: "ზამთრის ტანსაცმელი" },
        items: [
          {
            en: "Merino wool thermal base layers (top & bottom) + breathable fleece mid-layer.",
            ka: "მერინოს მატყლის თერმოთეთრეული (ზედა და ქვედა) + სუნთქვადი ფლისი.",
          },
          {
            en: "Waterproof hardshell ski jacket & snow pants + packable down jacket for transitions.",
            ka: "წყალგაუმტარი სამთო-სათხილამურო ქურთუკი და შარვალი + მსუბუქი ბუმბულის ქურთუკი შესვენებისთვის.",
          },
          {
            en: "Insulated waterproof gloves (plus dry spare pair), warm ski socks, neck gaiter (buff), and beanie.",
            ka: "თბილი წყალგაუმტარი ხელთათმანი (და მშრალი სათადარიგო), თბილი წინდები, ბაფი და ქუდი.",
          },
        ],
      },
      {
        icon: ShieldCheck,
        title: { en: "Safety & Backcountry Kit", ka: "უსაფრთხოება და ეკიპირება" },
        items: [
          {
            en: "Ski touring only: avalanche transceiver (beacon), shovel, probe, touring skis/splitboard, skins, and 30-35 L ski pack.",
            ka: "სკიტურისთვის: ზვავის გადამცემი (ბიპერი), ნიჩაბი, ზონდი, სკიტურის თხილამური/სპლიტბორდი, ქამუსები და 30-35 ლ ჩანთა.",
          },
          {
            en: "Snowshoeing only: waterproof insulated winter boots + gaiters.",
            ka: "თოვლის ფეხსაცმელების ტურზე: წყალგაუმტარი დათბილული ზამთრის ბათინკი + გამაშები.",
          },
          {
            en: "Ski goggles (low-light + sunny lens), UV sunglasses, SPF 50 sunscreen, and 0.75-1 L thermos.",
            ka: "სათხილამურო სათვალე (მზისა და ნისლისთვის), UV სათვალე, SPF 50 კრემი და თერმოსი.",
          },
        ],
      },
    ],
  },
  {
    id: "water-canyoning",
    icon: Waves,
    label: { en: "Rafting & Canyoning", ka: "რაფტინგი და კანიონინგი" },
    shortLabel: { en: "Water & Canyons", ka: "წყალი / კანიონი" },
    intro: {
      en: "For Rioni River rafting (Kutaisi & Racha-Lechkhumi) and waterfall canyoning in Shkhmeri, Dzmuisi, and Lekhidari canyons.",
      ka: "მდინარე რიონზე რაფტინგისთვის (ქუთაისი, რაჭა-ლეჩხუმი) და შქმერის, ძმუისისა და ლეხიდარის კანიონინგისთვის.",
    },
    providedByUs: [
      { en: "5 mm neoprene wetsuits, neoprene socks, helmets, harnesses, ropes (canyoning)", ka: "5 მმ ნეოპრენის ჰიდროკოსტიუმი, ნეოპრენის წინდები, ჩაფხუტი, სისტემა და თოკები (კანიონინგი)" },
      { en: "IRF-certified guides, life jackets (PFD), helmets, paddles, and splash gear (rafting)", ka: "IRF გიდები, სამაშველო ჟილეტები, ჩაფხუტები და ნიჩბები (რაფტინგი)" },
    ],
    categories: [
      {
        icon: Waves,
        title: { en: "What to Wear Under the Wetsuit", ka: "რა ჩაიცვათ ჰიდროკოსტიუმის ქვეშ" },
        items: [
          {
            en: "Swimsuit or quick-dry athletic shorts to wear directly underneath the neoprene wetsuit.",
            ka: "საცურაო კოსტიუმი ან სწრაფადშრობადი შორტი ნეოპრენის ჰიდროკოსტიუმის ქვეშ.",
          },
          {
            en: "Closed-toe sports shoes or trail sneakers that can get completely wet (flip-flops are not allowed in canyons!).",
            ka: "დახურული სპორტული ფეხსაცმელი, რომელიც არ დაგენანებათ დასასველებლად (ჩუსტებით კანიონში დაშვება აკრძალულია!).",
          },
          {
            en: "Eyeglass retainer strap if you wear prescription glasses (or contact lenses).",
            ka: "სათვალის დამჭერი თასმა, თუ მხედველობის სათვალეს ატარებთ.",
          },
        ],
      },
      {
        icon: Droplets,
        title: { en: "Dry Bag for After the Tour", ka: "მშრალი ჩანთა ტურის შემდეგ" },
        items: [
          {
            en: "Complete change of dry clothes, warm hoodie/fleece, and dry shoes left safely in our vehicle.",
            ka: "სრული სათადარიგო მშრალი ტანსაცმელი, თბილი ჯემპრი და მშრალი ფეხსაცმელი (ტოვებთ ჩვენს ავტომობილში).",
          },
          {
            en: "Quick-dry towel + plastic bag for your wet swimsuit and shoes.",
            ka: "პირსახოცი + პარკი სველი საცურაო კოსტიუმისა და ფეხსაცმლისთვის.",
          },
          {
            en: "Waterproof phone pouch or action camera (GoPro) with wrist/helmet mount.",
            ka: "წყალგაუმტარი ჩასადები ტელეფონისთვის ან GoPro დამჭერით.",
          },
        ],
      },
    ],
  },
  {
    id: "speleology",
    icon: Flashlight,
    label: { en: "Speleology (Wild Caves)", ka: "სპელეო ტურები (ველური მღვიმეები)" },
    shortLabel: { en: "Speleology", ka: "სპელეო" },
    intro: {
      en: "For Melouri, Shurubumu, and Muradi wild cave expeditions. Wild caves stay cool (8-12 C) and humid year-round - even in July and August!",
      ka: "მელოურის, შურუბუმუსა და მურადის ველური მღვიმეებისთვის. მღვიმეებში მთელი წლის განმავლობაში 8-12 C სიგრილე და მაღალი ტენიანობაა - ივლის-აგვისტოშიც კი!",
    },
    providedByUs: [
      { en: "Waterproof caving overalls, helmets, dual-beam headlamps, and spare batteries", ka: "წყალგაუმტარი სპელეო კომბინეზონები, ჩაფხუტები, ორმაგი სხივის ფანრები და სათადარიგო ელემენტები" },
      { en: "Certified speleology guides, waterproof rubber boots, and SRT rope gear (Muradi Cave)", ka: "სერტიფიცირებული სპელეო გიდები, წყალგაუმტარი ჩექმები და ვერტიკალური თოკის სისტემები (მურადის მღვიმე)" },
    ],
    categories: [
      {
        icon: Shirt,
        title: { en: "Under-Suit Warmth", ka: "კომბინეზონის ქვეშ ჩასაცმელი" },
        items: [
          {
            en: "Warm synthetic or merino base layer (long-sleeve top + thermal leggings) to wear under the waterproof caving suit.",
            ka: "თბილი სინთეტიკური ან მერინოს თერმოთეთრეული (გრძელმკლავიანი ზედა და შარვალი) სპელეო კომბინეზონის ქვეშ.",
          },
          {
            en: "Thick warm socks (plus 1-2 extra dry pairs for inside rubber boots and after exit).",
            ka: "სქელი თბილი წინდები (და 1-2 სათადარიგო მშრალი წყვილი რეზინის ჩექმებისა და გამოსვლისთვის).",
          },
          {
            en: "Hair tie (for long hair under the helmet) and thin grippy work/caving gloves if you have a personal pair.",
            ka: "თმის რეზინი (ჩაფხუტის ქვეშ) და სურვილისამებრ თხელი სამუშაო ხელთათმანები.",
          },
        ],
      },
      {
        icon: Flashlight,
        title: { en: "After-Cave Kit & Electronics", ka: "გამოსვლის შემდეგ და ტექნიკა" },
        items: [
          {
            en: "Full set of clean, dry clothes and dry shoes left in the vehicle (wild caves are muddy and wet!).",
            ka: "სრული სუფთა, მშრალი ტანსაცმელი და ფეხსაცმელი მანქანაში (ველური მღვიმეები ტალახიანი და სველია).",
          },
          {
            en: "Waterproof phone case with lanyard (caves have clay, drips, and underground streams).",
            ka: "წყალგაუმტარი ჩასადები ტელეფონისთვის თასმით (მღვიმეში წყალი და თიხაა).",
          },
          {
            en: "Small snack & 1 L water bottle + towel for washing up after the expedition.",
            ka: "მსუბუქი წასახემსებელი, 1 ლ წყალი და პატარა პირსახოცი.",
          },
        ],
      },
    ],
  },
  {
    id: "overland-4x4",
    icon: Car,
    label: { en: "4x4 Overland & Cultural", ka: "4x4 ავტოტურები და კულტურული" },
    shortLabel: { en: "4x4 Overland", ka: "4x4 ტურები" },
    intro: {
      en: "For Tusheti, Vashlovani semi-desert, Guria-Upper Adjara, Akhalchala, and multi-day Georgia 4x4 journeys.",
      ka: "თუშეთის, ვაშლოვნის, გურია-ზემო აჭარის, ახალჭალას და მრავალდღიანი 4x4 ექსპედიციებისთვის.",
    },
    providedByUs: [
      { en: "High-clearance 4x4 expedition vehicles with experienced Georgian mountain drivers", ka: "მაღალი გამავლობის 4x4 ავტომობილები გამოცდილი მთის მძღოლებით" },
      { en: "Recovery gear, spare fuel/tires, and local guide logistics", ka: "საევაკუაციო აღჭურვილობა, სათადარიგო ინვენტარი და ადგილობრივი ლოგისტიკა" },
    ],
    categories: [
      {
        icon: Car,
        title: { en: "Smart Vehicle Packing", ka: "ჭკვიანური ჩალაგება 4x4-ისთვის" },
        items: [
          {
            en: "Soft duffle bag or backpack instead of a hard-shell suitcase (fits far better in 4x4 trunks on mountain roads).",
            ka: "რბილი სპორტული ჩანთა ან ზურგჩანთა მყარი ჩემოდნის ნაცვლად (4x4-ის საბარგულში ბევრად უკეთ ეტევა).",
          },
          {
            en: "Small daypack for the cabin (water, camera, light jacket, snacks, and documents within arm's reach).",
            ka: "პატარა ზურგჩანთა სალონში (წყალი, კამერა, ქურთუკი, დოკუმენტები ხელთ რომ გქონდეთ).",
          },
          {
            en: "Motion sickness tablets if winding high mountain passes (like Abano Pass) affect you.",
            ka: "მგზავრობისას გულისრევის საწინააღმდეგო აბები, თუ სერპანტინები (მაგ. აბანოს უღელტეხილი) გაწუხებთ.",
          },
        ],
      },
      {
        icon: Compass,
        title: { en: "Comfort Across Changing Climates", ka: "კომფორტი ცვალებად კლიმატში" },
        items: [
          {
            en: "Versatile layers: warm fleece for 2,800 m passes + light breathable clothes for warm valleys and Vashlovani steppe.",
            ka: "უნივერსალური ფენები: თბილი ფლისი 2,800 მ უღელტეხილებისთვის + მსუბუქი ტანსაცმელი ბარისა და ვაშლოვნისთვის.",
          },
          {
            en: "Comfortable walking shoes for village walks, medieval towers, and short viewpoint hikes.",
            ka: "კომფორტული ფეხსაცმელი სოფლებში სეირნობისა და მოკლე პანორამული გასეირნებებისთვის.",
          },
          {
            en: "Sunglasses, sun hat, SPF 50 sunscreen, insect repellent (for summer valleys), and a power bank.",
            ka: "მზის სათვალე, ქუდი, SPF 50 კრემი, კოღოების საწინააღმდეგო სპრეი და Power Bank.",
          },
        ],
      },
    ],
  },
];
