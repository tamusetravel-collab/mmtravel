import { useMemo, useState, type ReactNode } from "react";
import {
  Lightbulb,
  Footprints,
  Shirt,
  Sun,
  Utensils,
  Tent,
  Backpack,
  ChefHat,
  
  CloudLightning,
  Mountain,
  Leaf,
  ListChecks,
  AlertTriangle,
  Flame,
  Droplets,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { destinationImages } from "@/data/images";
import { TourImage } from "@/components/TourImage";

type Bi = { en: string; ka: string };
type Category = { icon: LucideIcon; title: Bi; items: Bi[] };
type Section = { eyebrow: Bi; title: Bi; intro: Bi; categories: Category[] };

const page = {
  eyebrow: { en: "Hiking Academy", ka: "ლაშქრობის აკადემია" },
  title: {
    en: "🎓 Hiking Academy",
    ka: "🎓 ლაშქრობის აკადემია",
  },
  subtitle: {
    en: "Everything you need to know for a safe, comfortable and unforgettable adventure.",
    ka: "ყველაფერი, რაც უნდა იცოდე უსაფრთხო, კომფორტული და დაუვიწყარი თავგადასავლისათვის.",
  },
  golden: {
    label: { en: "Guide's Golden Rule", ka: "გიდის ოქროს წესი" },
    text: {
      en: "Mountain weather is unpredictable. Even if the city is hot and sunny, in the mountains you must always be ready for rain, wind and sudden temperature drops.",
      ka: "მთაში ამინდი არაპროგნოზირებადია. ქალაქში მზიანი და ცხელი ამინდიც რომ იყოს, მთაში ყოველთვის მზად უნდა ვიყოთ წვიმის, ქარისა და ტემპერატურის მკვეთრი ვარდნისთვის.",
    },
  },
  reset: { en: "Reset checklist", ka: "სიის განულება" },
  progress: { en: "packed", ka: "შეფუთულია" },
  tabs: {
    gear: { en: "🎒 Gear Checklist", ka: "🎒 აღჭურვილობის სია" },
    weather: { en: "🌦️ Weather & Safety", ka: "🌦️ ამინდი და უსაფრთხოება" },
    equipment: { en: "🥾 Choosing Equipment", ka: "🥾 ეკიპირების შერჩევა" },
    nature: { en: "🌲 Nature Care", ka: "🌲 ბუნების მოვლა" },
  },
};

const sections: Section[] = [
  {
    eyebrow: { en: "Part 1", ka: "ნაწილი 1" },
    title: { en: "One-day hike", ka: "ერთ დღიანი ლაშქრობა" },
    intro: {
      en: "For short, single-day routes where no overnight stay is needed.",
      ka: "ეს სია განკუთვნილია ერთდღიანი ლაშქრობებისთვის, რომლებიც ღამისთევას არ ითვალისწინებს.",
    },
    categories: [
      {
        icon: Footprints,
        title: { en: "Footwear & backpack (most important!)", ka: "ფეხსაცმელი და ზურგჩანთა (ყველაზე მნიშვნელოვანი!)" },
        items: [
          {
            en: "Hiking shoes: solid, profiled sole (Vibram or similar) that grips soil, rock and mud. Waterproof (Gore-Tex) preferred. Sneakers or thin-soled trainers are not allowed on the route!",
            ka: "სალაშქრო ფეხსაცმელი:\nმყარი ძირით (მაგ.: Vibram), რომელიც არ სრიალებს სველ და ტალახიან ზედაპირზე. სასურველია, იყოს წყალგაუმტარი (Gore-Tex). კედებით ან თხელძირიანი სპორტული ფეხსაცმლით ტურზე არ დაიშვებით.",
          },
          {
            en: "Small backpack: 20-30 L capacity to fit your water, food and spare clothing.",
            ka: "მცირე ზურგჩანთა:\n20-30 ლიტრის ტევადობის, რომელშიც ჩაგეტევათ წყალი, საკვები და სათადარიგო ტანსაცმელი.",
          },
        ],
      },
      {
        icon: Shirt,
        title: { en: "Clothing (layering principle)", ka: "ტანსაცმელი (შრეებად ჩაცმის პრინციპი)" },
        items: [
          {
            en: "Rain / wind jacket: lightweight membrane jacket or quality rain poncho.",
            ka: "საწვიმარი / ქარსაცავი ქურთუკი:\nმსუბუქი, წყალგაუმტარი ქურთუკი ან ხარისხიანი საწვიმარი (პონჩო).",
          },
          {
            en: "Warm layer: fleece jacket or thin puffer to wear at rest stops or on the summit / pass.",
            ka: "თბილი შრე:\nთბილი ფლისის (Fleece) ჯემპრი ან თხელი ქურთუკი, რომელსაც შესვენებისას ან სიცივეში ჩაიცვამთ.",
          },
          {
            en: "Hiking trousers: elastic, quick-drying fabric. Avoid jeans - they get heavy when wet, don't dry and restrict movement.",
            ka: "სალაშქრო შარვალი:\nაუცილებლად უნდა იყოს ელასტიკური და სწრაფადშრობადი მასალის. ჯინსის შარვალი დაუშვებელია - სველდება, მძიმდება, არ შრება და მოძრაობას ზღუდავს.",
          },
          {
            en: "Sun hat: cap or wide-brim hat.",
            ka: "მზისგან დამცავი ქუდი: კეპი ან ფართოფარფლებიანი ქუდი.",
          },
        ],
      },
      {
        icon: Sun,
        title: { en: "Accessories & protection", ka: "აქსესუარები და თავდაცვა" },
        items: [
          {
            en: "Trekking poles: essential - reduce load on knees and spine by up to 30% on ascents and descents.",
            ka: "სალაშქრო ჯოხები (Trekking poles): ძალიან მნიშვნელოვანი აღჭურვილობაა. აღმართ-დაღმართზე სიარულისას მუხლებსა და ხერხემალზე დატვირთვას 30%-ით ამცირებს.",
          },
          {
            en: "Sunglasses and sunscreen: UV radiation is much stronger in the mountains (SPF 30 or 50).",
            ka: "თბილი ქუდი და თხელი ხელთათმანები:\nმაღალ მთაში ტემპერატურა, დღისითაც კი, შეიძლება მკვეთრად დაეცეს.",
          },
          {
            en: "Personal first-aid kit: your individual medication, blister plasters and painkillers.",
            ka: "პირადი აფთიაქი:\nინდივიდუალური მედიკამენტები, ბაქტერიციდული პლასტირები და ტკივილგამაყუჩებელი.",
          },
          {
            en: "Personal hygiene: wet and dry wipes, pocket hand sanitizer.",
            ka: "პირადი ჰიგიენის ნივთები:\nსველი და მშრალი ხელსახოცები.",
          },
        ],
      },
      {
        icon: Utensils,
        title: { en: "Food & water", ka: "კვება და წყალი" },
        items: [
          {
            en: "Water: at least 1.5-2 liters (hydration bladder or hard bottle).",
            ka: "წყალი:\nმინიმუმ 1.5 - 2 ლიტრი (მათარით ან მრავალჯერადი გამოყენების ბოთლით).",
          },
          {
            en: "Lunch: light and nourishing (sandwich, boiled egg, khachapuri or whatever suits you).",
            ka: "საკვები ლაშქრობისთვის:\nმსუბუქი, ნოყიერი საკვები (მაგ.: სენდვიჩები, მოხარშული კვერცხი, ხაჭაპური).",
          },
          {
            en: "Quick energy snacks: dried fruit, nuts, chocolate or energy bars for the trail.",
            ka: "წასახემსებელი:\nჩირი, თხილეული, შოკოლადი ან ენერგეტიკული ბარები ენერგიის სწრაფად აღსადგენად.",
          },
        ],
      },
    ],
  },
  {
    eyebrow: { en: "Part 2", ka: "ნაწილი 2" },
    title: { en: "Multi-day hike (1-5 days)", ka: "მრავალდღიანი ლაშქრობა (1-5 დღე)" },
    intro: {
      en: "For longer tours where nights are spent in tents or mountain guesthouses.",
      ka: "ეს ნაწილი ეხება ხანგრძლივ ტურებს, სადაც ღამეს კარვებში ან საოჯახო სასტუმროებში ვათევთ.",
    },
    categories: [
      {
        icon: Tent,
        title: { en: "Camp & core gear", ka: "საბანაკე აღჭურვილობა" },
        items: [
          {
            en: "Large backpack: 65-80 L for men, 50-65 L for women. Always bring a rain cover.",
            ka: "დიდი სალაშქრო ზურგჩანთა: მამაკაცებისთვის 65-80 ლიტრი, ქალებისთვის 50-65 ლიტრი. აუცილებელია, თან გქონდეთ ჩანთის საწვიმარი შალითაც (Rain cover).",
          },
          {
            en: "Tent: double-wall and waterproof (if the tour is tent-based).",
            ka: "კარავი:\nორშრიანი და წყალგაუმტარი (თუ ტური კარავში ღამისთევას ითვალისწინებს).",
          },
          {
            en: "Sleeping bag: comfort temperature matching the route and season (rely on Comfort, not Extreme rating).",
            ka: "საძილე ტომარა (Sleeping Bag): მარშრუტისა და სეზონის შესაბამისი. შეარჩიეთ კომფორტის (Comfort) და არა ექსტრემალური (Extreme) ტემპერატურის მაჩვენებლის მიხედვით.",
          },
          {
            en: "Sleeping mat (foam or inflatable): blocks cold from the ground.",
            ka: "საგებელი (პარალონი ან გასაბერი ლეიბი):\nაუცილებელია მიწისგან თბოიზოლაციისთვის და კომფორტული ძილისთვის.",
          },
          {
            en: "Headlamp: with fresh spare batteries (for camp movement and emergencies).",
            ka: "შუბლის ფანარი (Headlamp):\nსათადარიგო, ახალი ელემენტებით (აუცილებელია ბანაკში გადასაადგილებლად და გაუთვალისწინებელი შემთხვევებისთვის).",
          },
          {
            en: "Powerbank: to charge phone and camera (batteries drain fast in the cold).",
            ka: "Powerbank (გარე დამტენი):\nტელეფონისა და ფოტოაპარატის დასატენად. გაითვალისწინეთ, რომ სიცივეში ელემენტი უფრო სწრაფად ჯდება.",
          },
        ],
      },
      {
        icon: Backpack,
        title: { en: "Footwear & clothing (extra)", ka: "ფეხსაცმელი და ტანსაცმელი" },
        items: [
          {
            en: "Main footwear: high-cut trekking boots that firmly support the ankle and protect from rocks.",
            ka: "სალაშქრო ფეხსაცმელი:\nმაღალყელიანი სალაშქრო ბუცი (Trekking Boots), რომელიც კოჭს საიმედოდ აფიქსირებს.",
          },
          {
            en: "Change of shoes: light sneakers, sandals or Crocs to rest your feet at camp or the guesthouse.",
            ka: "გამოსაცვლელი ფეხსაცმელი:\nმსუბუქი კედები, სანდლები ან „კროქსები“ ბანაკში ან საოჯახო სასტუმროში ფეხების მოსასვენებლად.",
          },
          {
            en: "Thermal layers: top and bottom (synthetic or merino wool) - ideal for sleeping and cold days.",
            ka: "თერმოთეთრეული (Thermal layers):\nზედა და ქვედა (სინთეტიკური ან მერინოს მატყლის). აუცილებელია როგორც ძილისთვის, ისე ცივ ამინდში ლაშქრობისას.",
          },
          {
            en: "Hiking socks: 3-4 pairs (thick, dedicated hiking socks - avoid regular cotton, they get sweaty and cause blisters).",
            ka: "სალაშქრო წინდები:\n3-4 წყვილი სპეციალური, სქელი სალაშქრო წინდა. ბამბის წინდები არ გამოგადგებათ, რადგან ოფლისგან ადვილად სველდება და კოჟრებს აჩენს.",
          },
          {
            en: "Spare shirts: 2-3 (preferably sport / synthetic that dries quickly).",
            ka: "გამოსაცვლელი მაისურები:\n2-3 ცალი, სასურველია სინთეტიკური, რომელიც სწრაფად შრება (და არა ბამბის).",
          },
          {
            en: "Warm hat and thin gloves: high in the mountains, night temperatures often drop.",
            ka: "თბილი ქუდი და თხელი ხელთათმანები:\nაუცილებელია, რადგან მაღალ მთაში, განსაკუთრებით ღამით, ტემპერატურა საგრძნობლად ეცემა.",
          },
        ],
      },
      {
        icon: ChefHat,
        title: { en: "Personal kitchen & hygiene", ka: "პირადი ჭურჭელი და ჰიგიენა" },
        items: [
          {
            en: "Cookware set: lightweight (metal or plastic) bowl, cup and spoon.",
            ka: "პირადი ჭურჭელი:\nმსუბუქი ჯამი, ჭიქა და კოვზი (ლითონის ან პლასტმასის).",
          },
          {
            en: "Knife: multi-tool or regular pocket knife.",
            ka: "ჯიბის დანა:\nმრავალფუნქციური ან ჩვეულებრივი დასაკეცი დანა.",
          },
          {
            en: "Full personal hygiene kit: toothpaste, toothbrush, quick-dry microfiber towel, biodegradable soap.",
            ka: "ჰიგიენის ნივთები:\nკბილის ჯაგრისი და პასტა, სწრაფადშრობადი (მიკროფიბრის) პირსახოცი, ბიოდეგრადირებადი საპონი.",
          },
        ],
      },
    ],
  },
];

const STORAGE_KEY = "mmtravel-checklist";

type TabKey = "gear" | "weather" | "equipment" | "nature";

const Checklist = () => {
  const { t, lang } = useLang();
  const [tab, setTab] = useState<TabKey>("gear");

  const allKeys = useMemo(() => {
    const keys: string[] = [];
    sections.forEach((s, si) =>
      s.categories.forEach((c, ci) =>
        c.items.forEach((_, ii) => keys.push(`${si}-${ci}-${ii}`)),
      ),
    );
    return keys;
  }, []);

  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const persist = (next: Record<string, boolean>) => {
    setChecked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const toggle = (key: string) => persist({ ...checked, [key]: !checked[key] });
  const reset = () => persist({});

  const packed = allKeys.filter((k) => checked[k]).length;
  const total = allKeys.length;
  const pct = total ? Math.round((packed / total) * 100) : 0;

  const tabs: { key: TabKey; icon: LucideIcon; label: Bi }[] = [
    { key: "gear", icon: ListChecks, label: page.tabs.gear },
    { key: "weather", icon: CloudLightning, label: page.tabs.weather },
    { key: "equipment", icon: Mountain, label: page.tabs.equipment },
    { key: "nature", icon: Leaf, label: page.tabs.nature },
  ];

  return (
    <>
      <Seo
        title={t({
          en: "Hiking Academy - Packing Guide | MM Travel Georgia",
          ka: "ლაშქრობის აკადემია - სალაშქრო სია | MM Travel Georgia",
        })}
        description={t({
          en: "Everything you need to know for a safe, comfortable and unforgettable adventure - gear, weather and packing checklists.",
          ka: "ყველაფერი, რაც უნდა იცოდე უსაფრთხო თავგადასავლისათვის - აღჭურვილობა, ამინდი და სალაშქრო სიები.",
        })}
        path="/checklist"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      {/* HERO */}
      <section className="relative pt-28 pb-9 md:pt-32 md:pb-12 bg-secondary overflow-hidden">
        <TourImage
          src={destinationImages.academy}
          alt={t(page.eyebrow)}
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_46%] opacity-20 md:w-[48%] md:opacity-55"
          width={489}
          height={1071}
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 opacity-70"
          style={{ background: "var(--gradient-hero)" }}
          aria-hidden
        />
        <div className="container-luxe relative">
          <Reveal>
            <p className="eyebrow mb-3">{t(page.eyebrow)}</p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight max-w-3xl">
              {t(page.title)}
            </h1>
            <div className="hairline w-16 my-5" />
            <p className="max-w-2xl text-foreground/75 leading-relaxed text-[15px] md:text-base">
              {t(page.subtitle)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* TABS */}
      <section className="sticky top-[64px] z-30 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container-luxe">
          <div className="flex gap-1 md:gap-2 overflow-x-auto no-scrollbar py-3">
            {tabs.map((tb) => {
              const Icon = tb.icon;
              const active = tab === tb.key;
              return (
                <button
                  key={tb.key}
                  onClick={() => setTab(tb.key)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 md:px-5 py-2.5 rounded-full text-[11px] md:text-[12px] uppercase tracking-[0.18em] transition-all border ${
                    active
                      ? "bg-gold text-white border-gold shadow-[0_4px_16px_-6px_hsl(var(--gold)/0.5)]"
                      : "bg-card text-foreground/70 border-border hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  <Icon size={14} strokeWidth={1.5} />
                  <span>{t(tb.label)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {tab === "gear" && (
        <GearTab
          checked={checked}
          toggle={toggle}
          reset={reset}
          packed={packed}
          total={total}
          pct={pct}
          t={t}
        />
      )}
      {tab === "weather" && <WeatherTab lang={lang} />}
      {tab === "equipment" && <EquipmentTab lang={lang} />}
      {tab === "nature" && <NatureTab lang={lang} />}
    </>
  );
};

/* -------------------- TAB 1: GEAR -------------------- */

const GearTab = ({
  checked,
  toggle,
  reset,
  packed,
  total,
  pct,
  t,
}: {
  checked: Record<string, boolean>;
  toggle: (k: string) => void;
  reset: () => void;
  packed: number;
  total: number;
  pct: number;
  t: <T,>(v: { en: T; ka: T }) => T;
}) => {
  return (
    <>
      {/* Golden rule + progress */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container-luxe grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="border border-gold/30 bg-card rounded-sm p-6 md:p-8 flex gap-5 h-full">
              <Lightbulb className="text-gold shrink-0 mt-1" size={28} strokeWidth={1.2} />
              <div>
                <p className="eyebrow mb-2">{t(page.golden.label)}</p>
                <p className="font-serif text-xl md:text-2xl text-foreground leading-snug italic">
                  {t(page.golden.text)}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="border border-border bg-card rounded-sm p-6 md:p-8 h-full flex flex-col justify-center">
              <div className="flex items-end justify-between mb-3">
                <span className="eyebrow">
                  {packed} / {total} {t(page.progress)}
                </span>
                <button
                  onClick={reset}
                  className="text-[11px] uppercase tracking-[0.22em] text-gold hover:underline"
                >
                  {t(page.reset)}
                </button>
              </div>
              <div className="h-[3px] w-full bg-gold/15 overflow-hidden rounded-full">
                <div
                  className="h-full bg-gold transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {sections.map((section, si) => (
        <section
          key={si}
          className={`py-16 md:py-24 ${si % 2 === 0 ? "bg-secondary" : "bg-background"}`}
        >
          <div className="container-luxe">
            <Reveal>
              <p className="eyebrow mb-4 text-gold">{t(section.eyebrow)}</p>
              <h2 className="font-serif text-3xl md:text-5xl text-foreground leading-tight">
                {t(section.title)}
              </h2>
              <div className="hairline w-16 my-6" />
              <p className="max-w-2xl text-foreground/70 leading-relaxed">
                {t(section.intro)}
              </p>
            </Reveal>

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              {section.categories.map((cat, ci) => {
                const Icon = cat.icon;
                return (
                  <Reveal key={ci} delay={ci * 80}>
                    <div className="bg-card border border-gold/15 rounded-sm p-7 h-full">
                      <div className="flex items-center gap-3 mb-6">
                        <Icon className="text-gold" size={24} strokeWidth={1.2} />
                        <h3 className="font-serif text-xl text-foreground">
                          {t(cat.title)}
                        </h3>
                      </div>
                      <ul className="space-y-3">
                        {cat.items.map((item, ii) => {
                          const key = `${si}-${ci}-${ii}`;
                          const isChecked = !!checked[key];
                          return (
                            <li key={ii}>
                              <label className="flex gap-3 cursor-pointer group items-start">
                                <span
                                  className={`mt-1 shrink-0 h-4 w-4 border rounded-[2px] flex items-center justify-center transition-all ${
                                    isChecked
                                      ? "bg-gold border-gold"
                                      : "border-gold/40 group-hover:border-gold"
                                  }`}
                                  aria-hidden
                                >
                                  {isChecked && (
                                    <svg
                                      viewBox="0 0 12 12"
                                      className="h-3 w-3 text-background"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                    >
                                      <path d="M2 6.5L5 9.5L10 3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  )}
                                </span>
                                <input
                                  type="checkbox"
                                  className="sr-only"
                                  checked={isChecked}
                                  onChange={() => toggle(key)}
                                />
                                <span
                                  className={`text-[14px] leading-relaxed transition-colors ${
                                    isChecked
                                      ? "text-muted-foreground line-through"
                                      : "text-foreground/85"
                                  }`}
                                >
                                  {t(item)}
                                </span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

/* -------------------- SHARED ARTICLE COMPONENTS -------------------- */

const ArticleShell = ({ children }: { children: ReactNode }) => (
  <section className="py-14 md:py-20 bg-background">
    <div className="container-luxe max-w-4xl">{children}</div>
  </section>
);

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="font-serif text-2xl md:text-4xl text-foreground leading-tight mt-2 mb-4">
    {children}
  </h2>
);

const H3 = ({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) => (
  <h3 className="font-serif text-xl md:text-2xl text-foreground leading-snug mt-10 mb-4 flex items-center gap-3">
    {Icon && <Icon className="text-gold shrink-0" size={22} strokeWidth={1.4} />}
    <span>{children}</span>
  </h3>
);

const P = ({ children }: { children: ReactNode }) => (
  <p className="text-foreground/80 leading-relaxed text-[15px] md:text-base mb-4">
    {children}
  </p>
);

const UL = ({ children }: { children: ReactNode }) => (
  <ul className="space-y-2 mb-4 pl-1">{children}</ul>
);

const LI = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-3 text-foreground/80 leading-relaxed text-[15px]">
    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" aria-hidden />
    <span>{children}</span>
  </li>
);

const Callout = ({
  variant = "warning",
  icon: Icon,
  title,
  children,
}: {
  variant?: "warning" | "info" | "danger";
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) => {
  const styles =
    variant === "danger"
      ? "border-destructive/40 bg-destructive/5"
      : variant === "info"
      ? "border-gold/30 bg-gold/5"
      : "border-gold/40 bg-gold/[0.06]";
  return (
    <div className={`border-l-4 ${styles} rounded-sm p-5 md:p-6 my-6 flex gap-4`}>
      <Icon className="text-gold shrink-0 mt-0.5" size={22} strokeWidth={1.4} />
      <div>
        <p className="eyebrow mb-2">{title}</p>
        <div className="text-foreground/85 text-[15px] leading-relaxed space-y-2">
          {children}
        </div>
      </div>
    </div>
  );
};

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="eyebrow mb-3">{children}</p>
);

/* -------------------- TAB 2: WEATHER -------------------- */

const WeatherTab = ({ lang }: { lang: "en" | "ka" }) => {
  if (lang === "ka") {
    return (
      <ArticleShell>
        <Reveal>
          <Eyebrow>ნაწილი 1</Eyebrow>
          <H2>🌦️ როგორ მოვემზადოთ ამინდისთვის და უსაფრთხოდ ვიმოძრაოთ მთაში</H2>
          <P>
            მთაში ამინდი წამებში შეიძლება შეიცვალოს. ქალაქის ამინდის პროგნოზი ხშირად არ შეესაბამება მთის პირობებს, რადგან სიმაღლის მატებასთან ერთად ტემპერატურა საშუალოდ ყოველ 100 მეტრზე 0.6°C-ით იკლებს, ხოლო ქარი შეგრძნებად ტემპერატურას კიდევ უფრო ამცირებს.
          </P>

          <H3 icon={CloudLightning}>⚡ როგორ მოვიქცეთ ჭექა-ქუხილისა და ელვის დროს</H3>
          <UL>
            <LI>
              <strong>არ დარჩეთ ყველაზე მაღალ წერტილზე.</strong> თუ ქედზე, უღელტეხილზე ან ღია ფერდობზე იმყოფებით, რაც შეიძლება სწრაფად გადაინაცვლეთ შედარებით დაბალ ადგილზე, ღარტაფში ან დაცულ რელიეფზე.
            </LI>
            <LI>
              <strong>მოერიდეთ განცალკევებით მდგომ ხეებს.</strong> ელვა ყველაზე ხშირად სწორედ ცალკე მდგომ მაღალ ხეებს ეცემა. თუ ტყეში ხართ, დარჩით დაბალი და ერთმანეთთან ახლოს მდგომი ხეების ქვეშ.
            </LI>
            <LI>
              <strong>მოიშორეთ ლითონის ნივთები.</strong> სალაშქრო ჯოხები, ლითონის ჭურჭელი და ზურგჩანთა, თუ მას ლითონის კარკასი აქვს, მოათავსეთ თქვენგან მინიმუმ 10-15 მეტრის მოშორებით.
            </LI>
          </UL>

          <Callout variant="danger" icon={AlertTriangle} title="მიიღეთ „ელვის პოზა“">
            <p>
              ჩაიმუხლეთ, ფეხები ერთმანეთთან ახლოს მიიტანეთ, თავი მუხლებში ჩარგეთ და ხელებით ყურები დაიფარეთ. <strong>არასოდეს დაწვეთ მიწაზე სრულად.</strong>
            </p>
          </Callout>

          <H3 icon={Sun}>☀️ მზის დარტყმა და დეჰიდრატაცია</H3>
          <P>
            ულტრაიისფერი (UV) გამოსხივება მაღალ მთაში გაცილებით ძლიერია, რადგან ატმოსფერული შრე უფრო თხელია. ამიტომ მზის დამწვრობის რისკი მნიშვნელოვნად იზრდება, განსაკუთრებით თოვლიან და მყინვარულ ზონებში.
          </P>
          <p className="text-foreground/85 font-medium mb-2">დაიცავით თავი მზისგან:</p>
          <UL>
            <LI>გამოიყენეთ SPF 50+ მზის დამცავი კრემი და განაახლეთ ყოველ 2 საათში.</LI>
            <LI>ატარეთ UV400 დაცვის მქონე მზის სათვალე.</LI>
            <LI>გამოიყენეთ ფართოფარფლებიანი ქუდი ან პანამა.</LI>
          </UL>
          <P>
            <strong>შეინარჩუნეთ წყლის ბალანსი.</strong> ნუ დაელოდებით წყურვილის შეგრძნებას, დალიეთ წყალი მცირე ყლუპებით ყოველ 15-20 წუთში. ელექტროლიტებისა და ენერგიის აღსადგენად შეგიძლიათ გამოიყენოთ იზოტონიკური სასმელი, ან წყალს დაუმატოთ თაფლი და ლიმონი.
          </P>

          <Callout variant="warning" icon={AlertTriangle} title="🚫 რატომ არ არის რეკომენდებული ჯინსის შარვალი?">
            <p>
              ჯინსი (ბამბის ქსოვილი) სწრაფად იწოვს ოფლსა და წვიმის წყალს. დასველების შემდეგ მძიმე ხდება, დიდხანს ინარჩუნებს ტენიანობას და ქარში მნიშვნელოვნად ზრდის ჰიპოთერმიის (გადაციების) რისკს.
            </p>
            <p>
              ლაშქრობისთვის გამოიყენეთ მხოლოდ სინთეტიკური, ელასტიკური და სწრაფად შრობადი სალაშქრო შარვალი.
            </p>
          </Callout>
        </Reveal>
      </ArticleShell>
    );
  }
  return (
    <ArticleShell>
      <Reveal>
        <Eyebrow>Part 1</Eyebrow>
        <H2>🌦️ How to prepare for the weather and move safely in the mountains</H2>
        <P>
          Mountain weather can change in seconds. City forecasts rarely match mountain conditions - temperature drops about 0.6°C per 100 m of altitude, and wind lowers the felt temperature even further.
        </P>
        <H3 icon={CloudLightning}>⚡ What to do during thunder and lightning</H3>
        <UL>
          <LI><strong>Don't stay on the highest point.</strong> If you're on a ridge, pass or open slope, move down to sheltered terrain as quickly as possible.</LI>
          <LI><strong>Avoid isolated trees.</strong> Lightning most often strikes tall, standalone trees. In a forest, stay low and among shorter, densely growing trees.</LI>
          <LI><strong>Move metal items away.</strong> Trekking poles, metal cookware and framed backpacks should be placed at least 10-15 meters away from you.</LI>
        </UL>
        <Callout variant="danger" icon={AlertTriangle} title="Take the lightning position">
          <p>Kneel down, keep your feet close together, tuck your head between your knees and cover your ears. <strong>Never lie flat on the ground.</strong></p>
        </Callout>
        <H3 icon={Sun}>☀️ Sunstroke and dehydration</H3>
        <P>UV radiation is much stronger at altitude because the atmospheric layer is thinner - sunburn risk rises sharply, especially on snow and glaciers.</P>
        <p className="text-foreground/85 font-medium mb-2">Protect yourself from the sun:</p>
        <UL>
          <LI>Use SPF 50+ sunscreen and reapply every 2 hours.</LI>
          <LI>Wear UV400 sunglasses.</LI>
          <LI>Use a wide-brimmed hat or panama.</LI>
        </UL>
        <P><strong>Stay hydrated.</strong> Don't wait for thirst - sip water every 15-20 minutes. Use isotonic drinks or add honey and lemon to your water for electrolytes and energy.</P>
        <Callout variant="warning" icon={AlertTriangle} title="🚫 Why jeans are not recommended">
          <p>Cotton absorbs sweat and rain fast. Once wet, it becomes heavy, stays wet for hours and dramatically increases the risk of hypothermia in wind.</p>
          <p>For hiking use only synthetic, stretchy, quick-drying trekking trousers.</p>
        </Callout>
      </Reveal>
    </ArticleShell>
  );
};

/* -------------------- TAB 3: EQUIPMENT -------------------- */

const EquipmentTab = ({ lang }: { lang: "en" | "ka" }) => {
  if (lang === "ka") {
    return (
      <ArticleShell>
        <Reveal>
          <Eyebrow>ნაწილი 2</Eyebrow>
          <H2>🥾 როგორ შევარჩიოთ სალაშქრო ეკიპირება</H2>
          <P>სწორად შერჩეული ეკიპირება უსაფრთხოებისა და კომფორტის ერთ-ერთი მთავარი პირობაა.</P>

          <H3 icon={Footprints}>👢 სალაშქრო ფეხსაცმელი</H3>
          <p className="text-foreground/85 font-medium mb-2">რით განსხვავდება ჩვეულებრივი სპორტული ფეხსაცმლისგან?</p>
          <P>
            სალაშქრო ფეხსაცმელს აქვს მყარი, ღრმა პროტექტორის მქონე ძირი (მაგალითად: Vibram), რომელიც უზრუნველყოფს საიმედო მოჭიდებას ტალახზე, ქვაზე, სველ ბალახსა და სხვა რთულ ზედაპირებზე.
          </P>
          <p className="text-foreground/85 font-medium mb-2">კოჭის დაცვა</p>
          <P>
            მაღალყელიანი (საშუალო ან მაღალი) სალაშქრო ჩექმა უკეთ აფიქსირებს კოჭს და ამცირებს მისი გადაბრუნების რისკს, განსაკუთრებით მაშინ, როცა მძიმე ზურგჩანთა გიკეთიათ.
          </P>
          <Callout variant="info" icon={Lightbulb} title="სწორი ზომის შერჩევა">
            <p>*სალაშქრო ფეხსაცმელი სასურველია შეიძინოთ 0.5-1 ზომით დიდი, ვიდრე ყოველდღიურად ატარებთ.</p>
            <p>*დაღმართზე სიარულისას ფეხის თითები არ უნდა ეხებოდეს ფეხსაცმლის წვერს, რადგან ამან შეიძლება ფრჩხილების დაზიანება გამოიწვიოს.</p>
          </Callout>

          <H3 icon={Backpack}>🎒 ზურგჩანთის სწორად ჩალაგება</H3>
          <P>ზურგჩანთის წონის დაახლოებით 70-80% უნდა გადანაწილდეს მენჯზე (წელის ქამარზე) და არა მხრებზე.</P>

          <p className="text-foreground/85 font-medium mb-2">ქვედა ნაწილი:</p>
          <UL>
            <LI>საძილე ტომარა</LI>
            <LI>სათადარიგო ტანსაცმელი</LI>
            <LI>სხვა მსუბუქი და მოცულობითი ნივთები</LI>
          </UL>
          <p className="text-foreground/85 font-medium mb-2">შუა ნაწილი (ზურგთან ახლოს):</p>
          <UL>
            <LI>კარავი</LI>
            <LI>საკვები</LI>
            <LI>წყალი</LI>
            <LI>გაზის ქურა</LI>
            <LI>სხვა მძიმე აღჭურვილობა</LI>
          </UL>
          <p className="text-foreground/85 font-medium mb-2">ზედა ნაწილი და გარე ჯიბეები:</p>
          <UL>
            <LI>საწვიმარი</LI>
            <LI>აფთიაქი</LI>
            <LI>ფანარი</LI>
            <LI>სათვალე</LI>
            <LI>სასუსნავები</LI>
            <LI>სხვა ხშირად გამოსაყენებელი ნივთები</LI>
          </UL>

          <H3 icon={Tent}>⛺ საძილე ტომრის ტემპერატურული მაჩვენებლები</H3>
          <P>საძილე ტომარაზე, როგორც წესი, სამი ძირითადი ტემპერატურული მაჩვენებელია მითითებული.</P>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div className="border border-gold/25 bg-card rounded-sm p-5">
              <p className="eyebrow mb-2">Comfort</p>
              <p className="text-[14px] text-foreground/80 leading-relaxed">
                ტემპერატურა, რომელზეც&nbsp; ადამიანი კომფორტულად და თბილად იძინებს. არჩევისას სწორედ ამ მაჩვენებელს უნდა მიაქციოთ მთავარი ყურადღება.
              </p>
            </div>
            <div className="border border-gold/25 bg-card rounded-sm p-5">
              <p className="eyebrow mb-2">Limit</p>
              <p className="text-[14px] text-foreground/80 leading-relaxed">
                ტემპერატურა, რომელზეც მოკეცილ მდგომარეობაში შეგიძლიათ ღამის გათევა ძლიერი სიცივის გარეშე.
              </p>
            </div>
            <div className="border border-destructive/30 bg-destructive/5 rounded-sm p-5">
              <p className="eyebrow mb-2" style={{ color: "hsl(var(--destructive))" }}>Extreme</p>
              <p className="text-[14px] text-foreground/80 leading-relaxed">
                გადარჩენის ზღვარი. ეს არ ნიშნავს კომფორტულ ძილს - მხოლოდ იმას, რომ სიცოცხლისთვის კრიტიკულ საფრთხეს შედარებით ნაკლებად ემუქრებით.
              </p>
            </div>
          </div>
        </Reveal>
      </ArticleShell>
    );
  }
  return (
    <ArticleShell>
      <Reveal>
        <Eyebrow>Part 2</Eyebrow>
        <H2>🥾 How to choose hiking equipment</H2>
        <P>The right equipment is one of the main foundations of safety and comfort.</P>
        <H3 icon={Footprints}>👢 Trekking boots</H3>
        <P>Trekking boots have a stiff, deep-lugged sole (like Vibram) that grips mud, rock, wet grass and other tough surfaces reliably.</P>
        <P>Mid- or high-cut boots support the ankle and reduce the risk of rolling it, especially under a heavy pack.</P>
        <Callout variant="info" icon={Lightbulb} title="Choosing the right size">
          <p>Buy trekking boots 0.5-1 size larger than your everyday shoes.</p>
          <p>On descents, your toes should not touch the front of the boot - otherwise you'll damage your toenails.</p>
        </Callout>
        <H3 icon={Backpack}>🎒 How to pack a backpack</H3>
        <P>About 70-80% of the pack's weight should sit on your hips (waist belt), not your shoulders.</P>
        <p className="text-foreground/85 font-medium mb-2">Bottom:</p>
        <UL><LI>Sleeping bag</LI><LI>Spare clothing</LI><LI>Light, bulky items</LI></UL>
        <p className="text-foreground/85 font-medium mb-2">Middle (close to your back):</p>
        <UL><LI>Tent</LI><LI>Food</LI><LI>Water</LI><LI>Gas stove</LI><LI>Other heavy gear</LI></UL>
        <p className="text-foreground/85 font-medium mb-2">Top and outer pockets:</p>
        <UL><LI>Rain gear</LI><LI>First-aid kit</LI><LI>Headlamp</LI><LI>Sunglasses</LI><LI>Snacks</LI><LI>Frequently used items</LI></UL>
        <H3 icon={Tent}>⛺ Sleeping bag temperature ratings</H3>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div className="border border-gold/25 bg-card rounded-sm p-5">
            <p className="eyebrow mb-2">Comfort</p>
            <p className="text-[14px] text-foreground/80 leading-relaxed">Temperature at which an average person sleeps warm and comfortably. This is the rating to focus on.</p>
          </div>
          <div className="border border-gold/25 bg-card rounded-sm p-5">
            <p className="eyebrow mb-2">Limit</p>
            <p className="text-[14px] text-foreground/80 leading-relaxed">Temperature at which you can still spend the night curled up, without severe cold.</p>
          </div>
          <div className="border border-destructive/30 bg-destructive/5 rounded-sm p-5">
            <p className="eyebrow mb-2" style={{ color: "hsl(var(--destructive))" }}>Extreme</p>
            <p className="text-[14px] text-foreground/80 leading-relaxed">Survival threshold - not comfortable sleep, just less immediate risk to life.</p>
          </div>
        </div>
      </Reveal>
    </ArticleShell>
  );
};

/* -------------------- TAB 4: NATURE -------------------- */

const NatureTab = ({ lang }: { lang: "en" | "ka" }) => {
  if (lang === "ka") {
    return (
      <ArticleShell>
        <Reveal>
          <Eyebrow>ნაწილი 3</Eyebrow>
          <H2>🌲 ეთიკა და ქცევის წესები ბუნებაში</H2>
          <P>მთაში სტუმრები ვართ.</P>

          <Callout variant="info" icon={Leaf} title="დაიმახსოვრეთ მთავარი წესი">
            <p className="font-serif text-lg md:text-xl italic text-foreground">
              „დატოვე მხოლოდ ნაკვალევი, წამოიღე მხოლოდ მოგონებები და ფოტოები.“
            </p>
          </Callout>

          <H3 icon={Trash2}>🗑️ ნარჩენების მართვა</H3>
          <p className="text-foreground/85 font-medium mb-2">ყველა ნარჩენი უკან ჩამოიტანეთ:</p>
          <UL>
            <LI>პლასტმასი</LI>
            <LI>მინა</LI>
            <LI>ლითონის ქილები</LI>
            <LI>საკვების ნარჩენები</LI>
          </UL>
          <P>გაითვალისწინეთ, რომ ხილის ნარჩენებიც კი მაღალ მთაში შესაძლოა თვეების განმავლობაში არ დაიშალოს და ეკოსისტემა დააზიანოს.</P>

          <Callout variant="warning" icon={AlertTriangle} title="სიგარეტის ნამწვავები">
            <p>ფილტრი პლასტმასას შეიცავს და მის სრულ დაშლას 10-15 წელი სჭირდება. თან იქონიეთ პატარა კონტეინერი ან პარკი ნამწვავებისთვის.</p>
          </Callout>

          <H3 icon={Flame}>🔥 ცეცხლის დანთების უსაფრთხოება</H3>
          <UL>
            <LI>ცეცხლი დაანთეთ მხოლოდ უკვე არსებულ ნაცეცხლარზე.</LI>
            <LI>არ დაწვათ ახალი ბალახი და ნიადაგი.</LI>
            <LI>გამოიყენეთ მხოლოდ ხმელი, ჩამოცვენილი ტოტები.</LI>
            <LI>არ მოჭრათ და არ მოტეხოთ ცოცხალი ხეების ტოტები.</LI>
            <LI>ბანაკის დატოვებამდე დარწმუნდით, რომ ცეცხლი სრულიად ჩაქრა. დაასხით წყალი, შემდეგ დააყარეთ მიწა ან ქვიშა და ხელით შეამოწმეთ, რომ ნაცარი აღარ იყოს ცხელი.</LI>
          </UL>

          <H3 icon={Droplets}>💧 ჰიგიენა წყაროებთან</H3>
          <P>ნუ დაიბანთ სხეულს და ნუ გარეცხავთ ჭურჭელს უშუალოდ მდინარეში, ტბაში ან წყაროსთან.</P>
          <P>
            საპნის ან ჭურჭლის სარეცხი საშუალების გამოყენებისას (თუნდაც ბიოდეგრადირებადი იყოს), წყალი ჭურჭლით ამოიღეთ და ჰიგიენური პროცედურები წყაროდან მინიმუმ 50 მეტრის დაშორებით ჩაატარეთ, რათა გამოყენებული წყალი ბუნებრივად გაიფილტროს ნიადაგში და არ დააბინძუროს წყარო.
          </P>
        </Reveal>
      </ArticleShell>
    );
  }
  return (
    <ArticleShell>
      <Reveal>
        <Eyebrow>Part 3</Eyebrow>
        <H2>🌲 Ethics and behavior in nature (Leave No Trace)</H2>
        <P>We are guests in the mountains.</P>
        <Callout variant="info" icon={Leaf} title="Remember the main rule">
          <p className="font-serif text-lg md:text-xl italic text-foreground">
            "Leave only footprints, take only memories and photos."
          </p>
        </Callout>
        <H3 icon={Trash2}>🗑️ Waste management</H3>
        <p className="text-foreground/85 font-medium mb-2">Carry every kind of waste back down:</p>
        <UL><LI>Plastic</LI><LI>Glass</LI><LI>Metal cans</LI><LI>Food scraps</LI></UL>
        <P>Even fruit scraps may take months to decompose at altitude and can harm the ecosystem.</P>
        <Callout variant="warning" icon={AlertTriangle} title="Cigarette butts">
          <p>Filters contain plastic and take 10-15 years to fully break down. Carry a small container or bag for butts.</p>
        </Callout>
        <H3 icon={Flame}>🔥 Fire safety</H3>
        <UL>
          <LI>Only light fires in existing fire rings.</LI>
          <LI>Do not burn fresh grass or soil.</LI>
          <LI>Use only dry, fallen branches.</LI>
          <LI>Never cut or break branches from living trees.</LI>
          <LI>Before leaving camp, make sure the fire is fully out - pour water, add dirt or sand, and check with your hand that no ash is still hot.</LI>
        </UL>
        <H3 icon={Droplets}>💧 Hygiene near water sources</H3>
        <P>Don't bathe or wash dishes directly in a river, lake or spring.</P>
        <P>When using soap or dish detergent (even biodegradable), scoop water into a container and do your washing at least 50 meters away from the water source so used water filters through the soil naturally instead of polluting it.</P>
      </Reveal>
    </ArticleShell>
  );
};

export default Checklist;
