import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Backpack,
  BookOpen,
  CheckCircle2,
  CloudLightning,
  Compass,
  Droplets,
  Flame,
  Footprints,
  Leaf,
  Lightbulb,
  ListChecks,
  MessageCircle,
  Mountain,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sun,
  Tent,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { destinationImages } from "@/data/images";
import { siteConfig } from "@/data/tours";
import { TourImage } from "@/components/TourImage";
import {
  activityChecklists,
  type ActivityChecklistId,
  type Bi,
} from "@/data/academyChecklists";

const page = {
  eyebrow: { en: "Adventure Academy", ka: "სათავგადასავლო აკადემია" },
  title: {
    en: "Adventure Academy",
    ka: "სათავგადასავლო აკადემია",
  },
  subtitle: {
    en: "Interactive packing checklists, weather safety, gear selection, and Leave No Trace ethics for every adventure in Georgia - from trekking and 5,000 m climbs to wild caves, canyoning, ski touring, and 4x4 overland routes.",
    ka: "ინტერაქტიული ჩალაგების სიები, ამინდის უსაფრთხოება, ეკიპირების შერჩევა და ბუნებაში ქცევის წესები საქართველოს ყველა მიმართულებისთვის - ტრეკინგიდან და 5,000მ მწვერვალებიდან სპელეო, კანიონინგის, სკიტურისა და 4x4 ტურებამდე.",
  },
  golden: {
    label: { en: "Guide's Golden Rule", ka: "გიდის ოქროს წესი" },
    text: {
      en: "Mountain weather is unpredictable. Even if the city is hot and sunny, always be ready for wind, rain, and sudden temperature drops - and pack smart layers instead of heavy cotton.",
      ka: "მთაში ამინდი წამებში იცვლება. ქალაქში სიცხე და მზეც რომ იყოს, მთაში ყოველთვის მზად უნდა იყო ქარის, წვიმისა და ტემპერატურის მკვეთრი ვარდნისთვის - ბამბის ნაცვლად ჩაიცვი ფენებად.",
    },
  },
  reset: { en: "Reset", ka: "განულება" },
  print: { en: "Print / PDF", ka: "ბეჭდვა / PDF" },
  progress: { en: "packed", ka: "ჩალაგებულია" },
  providedTitle: {
    en: "Provided by MM Travel on this activity",
    ka: "რას გახვედრებს MM Travel ამ მიმართულებაზე",
  },
  tabs: {
    gear: { en: "Packing Checklists", ka: "ჩალაგების სიები" },
    weather: { en: "Weather & Safety", ka: "ამინდი და უსაფრთხოება" },
    equipment: { en: "Choosing Gear", ka: "ეკიპირების შერჩევა" },
    nature: { en: "Leave No Trace", ka: "ბუნების მოვლა" },
  },
};

const STORAGE_KEY = "mmtravel-academy-checklist-v2";

type TabKey = "gear" | "weather" | "equipment" | "nature";

const Checklist = () => {
  const { t, lang } = useLang();
  const [tab, setTab] = useState<TabKey>("gear");
  const [activityId, setActivityId] = useState<ActivityChecklistId>("day-hike");

  const activeActivity = useMemo(
    () =>
      activityChecklists.find((a) => a.id === activityId) ??
      activityChecklists[0],
    [activityId],
  );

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

  const toggle = (key: string) =>
    persist({ ...checked, [key]: !checked[key] });

  const activeKeys = useMemo(() => {
    const keys: string[] = [];
    activeActivity.categories.forEach((cat, ci) =>
      cat.items.forEach((_, ii) => keys.push(`${activeActivity.id}-${ci}-${ii}`)),
    );
    return keys;
  }, [activeActivity]);

  const resetActiveActivity = () => {
    const next = { ...checked };
    activeKeys.forEach((k) => {
      delete next[k];
    });
    persist(next);
  };

  const packed = activeKeys.filter((k) => checked[k]).length;
  const total = activeKeys.length;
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
          en: "Adventure Academy - Packing & Safety Guide | MM Travel Georgia",
          ka: "სათავგადასავლო აკადემია - ჩალაგებისა და უსაფრთხოების გზამკვლევი | MM Travel Georgia",
        })}
        description={t({
          en: "Interactive packing checklists for trekking, Kazbek climbs, ski touring, rafting, canyoning, wild caves, and 4x4 overland tours in Georgia.",
          ka: "ინტერაქტიული ჩალაგების სიები და უსაფრთხოების რჩევები ტრეკინგის, მყინვარწვერის, სკიტურის, რაფტინგის, კანიონინგის, სპელეო და 4x4 ტურებისთვის.",
        })}
        path="/checklist"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-secondary pt-28 pb-10 md:pt-32 md:pb-14">
        <TourImage
          src={destinationImages.academy}
          alt={t(page.eyebrow)}
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_46%] opacity-20 md:w-[46%] md:opacity-50"
          width={960}
          height={1071}
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 opacity-75"
          style={{ background: "var(--gradient-hero)" }}
          aria-hidden
        />
        <div className="container-luxe relative">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-card/85 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
              <ShieldCheck size={13} />
              {t(page.eyebrow)}
            </span>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
              {t(page.title)}
            </h1>
            <div className="hairline my-5 w-16" />
            <p className="max-w-2xl text-[15px] leading-relaxed text-foreground/80 md:text-base">
              {t(page.subtitle)}
            </p>

            {/* Quick links to our deep-dive Academy Blog Guides */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                to="/blog/how-to-choose-your-tour-fitness-and-packing-guide-georgia"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <BookOpen size={14} className="text-gold shrink-0" />
                {t({
                  en: "Fitness & Layering Guide",
                  ka: "ფიზიკური მზაობისა და ჩაცმის გზამკვლევი",
                })}
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/blog/georgia-hiking-trail-markers-and-mountaineering-grades-guide"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <Compass size={14} className="text-gold shrink-0" />
                {t({
                  en: "Trail Colors & 1A-6B Alpine Grades",
                  ka: "ბილიკების მარკირება და 1A-6B კატეგორიები",
                })}
                <ArrowRight size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAIN TABS */}
      <section className="no-print sticky top-[64px] z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container-luxe">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-3">
            {tabs.map((tb) => {
              const Icon = tb.icon;
              const active = tab === tb.key;
              return (
                <button
                  key={tb.key}
                  type="button"
                  onClick={() => setTab(tb.key)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all md:px-5 ${
                    active
                      ? "border-gold bg-gold text-white shadow-sm"
                      : "border-border bg-card text-foreground/75 hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  <Icon size={14} strokeWidth={1.7} />
                  <span>{t(tb.label)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {tab === "gear" && (
        <section className="bg-background py-10 md:py-14">
          <div className="container-luxe">
            {/* Activity Selector Pills */}
            <div className="no-print mb-7">
              <p className="eyebrow mb-3">
                {t({
                  en: "1. Pick your adventure type",
                  ka: "1. აირჩიე ტურის ტიპი",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                {activityChecklists.map((act) => {
                  const Icon = act.icon;
                  const active = act.id === activeActivity.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setActivityId(act.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all sm:text-[13px] ${
                        active
                          ? "border-gold bg-gold/12 text-foreground shadow-xs ring-1 ring-gold/40"
                          : "border-border bg-card text-muted-foreground hover:border-gold/45 hover:text-foreground"
                      }`}
                    >
                      <Icon
                        size={15}
                        className={active ? "text-gold" : "text-muted-foreground"}
                      />
                      <span>{t(act.shortLabel)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Golden Rule + Active Checklist Progress Card */}
            <div className="mb-8 grid gap-5 md:grid-cols-12">
              <div className="flex gap-4 rounded-2xl border border-gold/30 bg-card p-5 sm:p-6 md:col-span-7">
                <Lightbulb
                  className="mt-0.5 shrink-0 text-gold"
                  size={24}
                  strokeWidth={1.5}
                />
                <div>
                  <p className="eyebrow mb-1.5">{t(page.golden.label)}</p>
                  <p className="font-serif text-lg leading-snug text-foreground sm:text-xl">
                    {t(page.golden.text)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-6 md:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                      {t(activeActivity.shortLabel)}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      {packed} / {total} {t(page.progress)} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gold/15">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/60">
                  <button
                    type="button"
                    onClick={resetActiveActivity}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-gold transition-colors"
                  >
                    <RotateCcw size={13} />
                    {t(page.reset)}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-gold hover:bg-gold hover:text-white transition-colors"
                  >
                    <Printer size={13} />
                    {t(page.print)}
                  </button>
                </div>
              </div>
            </div>

            {/* Active Activity Heading + What MM Travel Provides */}
            <div className="mb-7">
              <h2 className="font-serif text-2xl leading-tight text-foreground sm:text-3xl md:text-4xl">
                {t(activeActivity.label)}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {t(activeActivity.intro)}
              </p>

              {activeActivity.providedByUs &&
                activeActivity.providedByUs.length > 0 && (
                  <div className="mt-5 rounded-2xl border border-emerald-600/25 bg-emerald-600/[0.06] p-4 sm:p-5">
                    <p className="mb-2.5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 size={15} />
                      {t(page.providedTitle)}
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {activeActivity.providedByUs.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85 sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            {/* Interactive Checklist Cards */}
            <div className="grid gap-5 md:grid-cols-2">
              {activeActivity.categories.map((cat, ci) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={`${activeActivity.id}-${ci}`}
                    className="h-full rounded-2xl border border-border bg-card p-6 shadow-xs"
                  >
                    <div className="mb-5 flex items-center gap-3 border-b border-border/60 pb-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/12 text-gold">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        {t(cat.title)}
                      </h3>
                    </div>

                    <ul className="space-y-3.5">
                      {cat.items.map((item, ii) => {
                        const key = `${activeActivity.id}-${ci}-${ii}`;
                        const isChecked = !!checked[key];
                        return (
                          <li key={key}>
                            <label className="group flex cursor-pointer items-start gap-3">
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all ${
                                  isChecked
                                    ? "border-gold bg-gold"
                                    : "border-gold/40 bg-background group-hover:border-gold"
                                }`}
                                aria-hidden
                              >
                                {isChecked && (
                                  <svg
                                    viewBox="0 0 12 12"
                                    className="h-3 w-3 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                  >
                                    <path
                                      d="M2 6.5L5 9.5L10 3"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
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
                                className={`text-sm leading-relaxed transition-colors ${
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
                );
              })}
            </div>
          </div>
        </section>
      )}

      {tab === "weather" && <WeatherTab lang={lang} />}
      {tab === "equipment" && <EquipmentTab lang={lang} />}
      {tab === "nature" && <NatureTab lang={lang} />}

      {/* BOTTOM CTA STRIP */}
      <section className="no-print border-t border-border bg-secondary py-10 md:py-12">
        <div className="container-luxe flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="eyebrow mb-1.5">
              {t({ en: "Need gear advice?", ka: "გაქვს კითხვა ეკიპირებაზე?" })}
            </p>
            <h2 className="font-serif text-2xl text-foreground md:text-3xl">
              {t({
                en: "Ask our local guides before you pack",
                ka: "ჰკითხე ჩვენს გიდებს ჩალაგებამდე",
              })}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-gold/90"
            >
              <MessageCircle size={15} />
              {t({ en: "Ask on WhatsApp", ka: "მოგვწერე WhatsApp-ზე" })}
            </a>
            <Link
              to="/adventures"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              {t({ en: "Browse All Adventures", ka: "ყველა მიმართულება" })}
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

/* -------------------- SHARED ARTICLE COMPONENTS -------------------- */

const ArticleShell = ({ children }: { children: ReactNode }) => (
  <section className="bg-background py-12 md:py-16">
    <div className="container-luxe max-w-4xl">{children}</div>
  </section>
);

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-2 mb-4 font-serif text-2xl leading-tight text-foreground md:text-4xl">
    {children}
  </h2>
);

const H3 = ({
  icon: Icon,
  children,
}: {
  icon?: LucideIcon;
  children: ReactNode;
}) => (
  <h3 className="mt-9 mb-4 flex items-center gap-3 font-serif text-xl leading-snug text-foreground md:text-2xl">
    {Icon && (
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/12 text-gold">
        <Icon size={17} strokeWidth={1.6} />
      </span>
    )}
    <span>{children}</span>
  </h3>
);

const P = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 text-[15px] leading-relaxed text-foreground/80 md:text-base">
    {children}
  </p>
);

const UL = ({ children }: { children: ReactNode }) => (
  <ul className="mb-4 space-y-2.5 pl-1">{children}</ul>
);

const LI = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-3 text-[15px] leading-relaxed text-foreground/80">
    <span
      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
      aria-hidden
    />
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
    <div className={`my-6 flex gap-4 rounded-xl border-l-4 ${styles} p-5 md:p-6`}>
      <Icon className="mt-0.5 shrink-0 text-gold" size={20} strokeWidth={1.6} />
      <div>
        <p className="eyebrow mb-2">{title}</p>
        <div className="space-y-2 text-[15px] leading-relaxed text-foreground/85">
          {children}
        </div>
      </div>
    </div>
  );
};

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="eyebrow mb-3">{children}</p>
);

/* -------------------- TAB 2: WEATHER & SAFETY -------------------- */

const WeatherTab = ({ lang }: { lang: "en" | "ka" }) => {
  if (lang === "ka") {
    return (
      <ArticleShell>
        <Reveal>
          <Eyebrow>უსაფრთხოება მთაში, მღვიმეში და მდინარეზე</Eyebrow>
          <H2>როგორ მოვემზადოთ ამინდისთვის და ვიმოძრაოთ უსაფრთხოდ</H2>
          <P>
            მთაში ამინდი წამებში იცვლება. ქალაქის პროგნოზი ხშირად არ ემთხვევა მთის პირობებს, რადგან სიმაღლის მატებასთან ერთად ტემპერატურა საშუალოდ ყოველ 100 მეტრზე 0.6 C-ით იკლებს, ხოლო ქარი სიცივის შეგრძნებას კიდევ უფრო აძლიერებს.
          </P>

          <H3 icon={CloudLightning}>ჭექა-ქუხილი და ელვა მთაში</H3>
          <UL>
            <LI>
              <strong>არ დარჩეთ ყველაზე მაღალ წერტილზე.</strong> თუ ქედზე, უღელტეხილზე ან ღია ფერდობზე ხართ, სწრაფად დაეშვით შედარებით დაბალ და დაცულ ადგილზე.
            </LI>
            <LI>
              <strong>მოერიდეთ განცალკევებით მდგომ ხეებს.</strong> ტყეში დარჩით დაბალი, მჭიდროდ მდგომი ხეების ქვეშ.
            </LI>
            <LI>
              <strong>მოიშორეთ ლითონის ნივთები.</strong> სალაშქრო ჯოხები და ლითონის კარკასიანი ჩანთა დადეთ თქვენგან 10-15 მეტრის მოშორებით.
            </LI>
          </UL>

          <Callout variant="danger" icon={AlertTriangle} title="ელვის უსაფრთხო პოზა">
            <p>
              ჩაიმუხლეთ, ფეხები ერთად მიიტანეთ, თავი მუხლებში ჩარგეთ და ყურები დაიფარეთ. <strong>არასოდეს დაწვეთ მიწაზე სრულად.</strong>
            </p>
          </Callout>

          <H3 icon={Sun}>მზის დარტყმა და წყლის ბალანსი</H3>
          <P>
            მაღალ მთაში ულტრაიისფერი გამოსხივება ბევრად ძლიერია, განსაკუთრებით მყინვარებსა და თოვლზე. გამოიყენეთ SPF 50+ კრემი (ყოველ 2 საათში), UV400 სათვალე და ქუდი. დალიეთ წყალი მცირე ყლუპებით ყოველ 15-20 წუთში, წყურვილის მოცდის გარეშე.
          </P>

          <H3 icon={Droplets}>ცივი წყალი და მღვიმეების სიგრილე</H3>
          <P>
            კანიონინგის, რაფტინგის და სპელეო ტურების დროს ჰიპოთერმიის (გადაციების) თავიდან ასაცილებლად ყოველთვის დაიცავით გიდის მითითებები: ჩაიცვით საჭირო სინთეტიკური ან მერინოს შიდა ფენა და ტურის დასრულებისთანავე გამოიცვალეთ სველი ტანსაცმელი.
          </P>

          <Callout variant="warning" icon={AlertTriangle} title="რატომ არ შეიძლება ჯინსი და ბამბა?">
            <p>
              ჯინსი და ბამბა სწრაფად იწოვს ოფლსა და წყალს, მძიმდება, საათობით არ შრება და ქარში მკვეთრად ზრდის გადაციების რისკს. გამოიყენეთ მხოლოდ სინთეტიკური ან მერინოს ტანსაცმელი.
            </p>
          </Callout>
        </Reveal>
      </ArticleShell>
    );
  }

  return (
    <ArticleShell>
      <Reveal>
        <Eyebrow>Mountain, Cave & River Safety</Eyebrow>
        <H2>How to prepare for changing weather and move safely</H2>
        <P>
          Mountain weather can change in minutes. City forecasts rarely match alpine conditions - temperature drops about 0.6 C per 100 m of altitude, and wind lowers the perceived temperature even further.
        </P>

        <H3 icon={CloudLightning}>Thunder and lightning in the mountains</H3>
        <UL>
          <LI>
            <strong>Leave high ground immediately.</strong> If you are on a ridge, pass, or open slope, descend to sheltered terrain right away.
          </LI>
          <LI>
            <strong>Avoid isolated trees.</strong> Lightning strikes tall standalone trees first. In a forest, stay among shorter, dense trees.
          </LI>
          <LI>
            <strong>Set metal gear aside.</strong> Place trekking poles and framed packs at least 10-15 meters away.
          </LI>
        </UL>

        <Callout variant="danger" icon={AlertTriangle} title="The lightning safety position">
          <p>
            Crouch down with feet close together, tuck your head toward your knees, and cover your ears. <strong>Never lie flat on the ground.</strong>
          </p>
        </Callout>

        <H3 icon={Sun}>UV protection and hydration</H3>
        <P>
          UV radiation intensifies dramatically at altitude, especially on snow and glaciers. Apply SPF 50+ sunscreen every 2 hours, wear UV400 sunglasses and a sun hat, and sip water every 15-20 minutes before feeling thirsty.
        </P>

        <H3 icon={Droplets}>Cold water and wild caves</H3>
        <P>
          Canyons, mountain rivers, and wild caves (8-12 C year-round) pull heat from the body fast. Always wear synthetic or merino layers under provided wetsuits or caving suits, and change into warm dry clothes immediately after exiting.
        </P>

        <Callout variant="warning" icon={AlertTriangle} title="Why cotton and jeans do not belong in the mountains">
          <p>
            Cotton and denim absorb sweat and rain, become heavy, stay wet for hours, and sharply increase hypothermia risk in wind. Stick to synthetic or merino wool layers.
          </p>
        </Callout>
      </Reveal>
    </ArticleShell>
  );
};

/* -------------------- TAB 3: CHOOSING GEAR -------------------- */

const EquipmentTab = ({ lang }: { lang: "en" | "ka" }) => {
  if (lang === "ka") {
    return (
      <ArticleShell>
        <Reveal>
          <Eyebrow>ეკიპირების გზამკვლევი</Eyebrow>
          <H2>როგორ შევარჩიოთ ფეხსაცმელი, ზურგჩანთა და საძილე ტომარა</H2>
          <P>
            სწორად შერჩეული ეკიპირება უსაფრთხოებისა და კომფორტის მთავარი საფუძველია.
          </P>

          <H3 icon={Footprints}>სალაშქრო ფეხსაცმელი</H3>
          <P>
            სალაშქრო ფეხსაცმელს აქვს მყარი, ღრმა პროტექტორის მქონე ძირი (მაგ. Vibram), რომელიც საიმედოდ ეჭიდება ტალახს, სველ ბალახს და ქვას. მრავალდღიან ტურებზე მაღალყელიანი ბათინკი იცავს კოჭს გადაბრუნებისგან.
          </P>
          <Callout variant="info" icon={Lightbulb} title="სწორი ზომის შერჩევა">
            <p>
              შეიძინეთ სალაშქრო ფეხსაცმელი 0.5-1 ზომით დიდი, ვიდრე ყოველდღიურად ატარებთ - დაღმართზე სიარულისას თითები არ უნდა ეხებოდეს წვერს. ტურამდე აუცილებლად გაიარეთ მასში მინიმუმ 20 კმ.
            </p>
          </Callout>

          <H3 icon={Backpack}>ზურგჩანთის სწორად ჩალაგება</H3>
          <P>
            წონის 70-80% უნდა განაწილდეს წელის ქამარზე (მენჯზე) და არა მხრებზე:
          </P>
          <div className="my-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="eyebrow mb-2">ქვედა ნაწილი</p>
              <p className="text-sm leading-relaxed text-foreground/80">
                საძილე ტომარა, სათადარიგო ტანსაცმელი და სხვა მსუბუქი, მოცულობითი ნივთები.
              </p>
            </div>
            <div className="rounded-xl border border-gold/30 bg-card p-5">
              <p className="eyebrow mb-2">შუა ნაწილი (ზურგთან)</p>
              <p className="text-sm leading-relaxed text-foreground/80">
                ყველაზე მძიმე ნივთები: კარავი, წყალი, საკვები, გაზის ქურა - წონასწორობისთვის.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="eyebrow mb-2">ზედა და გარე ჯიბეები</p>
              <p className="text-sm leading-relaxed text-foreground/80">
                საწვიმარი, აფთიაქი, ფანარი, სათვალე, წასახემსებელი - სწრაფი წვდომისთვის.
              </p>
            </div>
          </div>

          <H3 icon={Tent}>საძილე ტომრის ტემპერატურული ნიშნულები</H3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gold/25 bg-card p-5">
              <p className="eyebrow mb-2">Comfort</p>
              <p className="text-sm leading-relaxed text-foreground/80">
                ტემპერატურა, რომელზეც თბილად და კომფორტულად იძინებთ. არჩევისას სწორედ ამ ციფრს დაეყრდენით.
              </p>
            </div>
            <div className="rounded-xl border border-gold/25 bg-card p-5">
              <p className="eyebrow mb-2">Limit</p>
              <p className="text-sm leading-relaxed text-foreground/80">
                ტემპერატურა, რომელზეც მოკეცილ მდგომარეობაში შეგიძლიათ ღამის გათევა ძლიერი სიცივის გარეშე.
              </p>
            </div>
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5">
              <p
                className="eyebrow mb-2"
                style={{ color: "hsl(var(--destructive))" }}
              >
                Extreme
              </p>
              <p className="text-sm leading-relaxed text-foreground/80">
                მხოლოდ გადარჩენის ზღვარი - არ ნიშნავს კომფორტულ ძილს. ამ მაჩვენებლით საძილეს ნუ აარჩევთ.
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
        <Eyebrow>Gear Selection Guide</Eyebrow>
        <H2>How to choose boots, packs, and sleeping bags</H2>
        <P>
          Well-chosen gear is the foundation of safety and comfort on every mountain route.
        </P>

        <H3 icon={Footprints}>Trekking boots</H3>
        <P>
          Quality hiking boots use a stiff, deep-lugged sole (such as Vibram) that grips mud, rock, and wet grass reliably. Mid- or high-cut boots protect your ankle on uneven trails and under a heavier pack.
        </P>
        <Callout variant="info" icon={Lightbulb} title="Choosing the right size">
          <p>
            Buy trekking boots 0.5-1 size larger than everyday shoes so your toes never hit the front on steep descents. Always break them in for at least 20 km before a multi-day trek.
          </p>
        </Callout>

        <H3 icon={Backpack}>How to load a backpack</H3>
        <P>
          About 70-80% of the weight should rest on your hips (waist belt), not your shoulders:
        </P>
        <div className="my-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="eyebrow mb-2">Bottom</p>
            <p className="text-sm leading-relaxed text-foreground/80">
              Sleeping bag, spare clothing, and light bulky items.
            </p>
          </div>
          <div className="rounded-xl border border-gold/30 bg-card p-5">
            <p className="eyebrow mb-2">Middle (close to back)</p>
            <p className="text-sm leading-relaxed text-foreground/80">
              Heaviest gear: tent, water, food, and stove for steady balance.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="eyebrow mb-2">Top & outer pockets</p>
            <p className="text-sm leading-relaxed text-foreground/80">
              Rain jacket, first-aid kit, headlamp, sunglasses, and snacks for instant access.
            </p>
          </div>
        </div>

        <H3 icon={Tent}>Sleeping bag temperature ratings</H3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gold/25 bg-card p-5">
            <p className="eyebrow mb-2">Comfort</p>
            <p className="text-sm leading-relaxed text-foreground/80">
              Temperature for warm, comfortable sleep. Always choose your sleeping bag by this number.
            </p>
          </div>
          <div className="rounded-xl border border-gold/25 bg-card p-5">
            <p className="eyebrow mb-2">Limit</p>
            <p className="text-sm leading-relaxed text-foreground/80">
              Lowest temperature where you can still sleep curled up without severe cold.
            </p>
          </div>
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5">
            <p
              className="eyebrow mb-2"
              style={{ color: "hsl(var(--destructive))" }}
            >
              Extreme
            </p>
            <p className="text-sm leading-relaxed text-foreground/80">
              Survival threshold only - not comfortable sleep. Never buy a bag based on Extreme rating.
            </p>
          </div>
        </div>
      </Reveal>
    </ArticleShell>
  );
};

/* -------------------- TAB 4: LEAVE NO TRACE -------------------- */

const NatureTab = ({ lang }: { lang: "en" | "ka" }) => {
  if (lang === "ka") {
    return (
      <ArticleShell>
        <Reveal>
          <Eyebrow>ბუნებაში ქცევის ეთიკა</Eyebrow>
          <H2>დატოვე მხოლოდ ნაკვალევი (Leave No Trace)</H2>
          <P>
            საქართველოს მთებში, ტყეებში, კანიონებსა და ველურ მღვიმეებში სტუმრები ვართ.
          </P>

          <Callout variant="info" icon={Leaf} title="მთავარი პრინციპი">
            <p className="font-serif text-lg italic text-foreground md:text-xl">
              „დატოვე მხოლოდ ნაკვალევი, წამოიღე მხოლოდ მოგონებები და ფოტოები.“
            </p>
          </Callout>

          <H3 icon={Trash2}>ნარჩენების მართვა</H3>
          <P>
            უკან ჩამოიტანეთ აბსოლუტურად ყველა ნარჩენი - პლასტმასი, მინა, ქილები და საკვების ნარჩენები. მაღალ მთაში ხილის ქერქიც კი თვეების განმავლობაში არ იშლება. სიგარეტის ფილტრის დაშლას 10-15 წელი სჭირდება - თან იქონიეთ პატარა პარკი ნამწვავებისთვის.
          </P>

          <H3 icon={Flame}>ცეცხლის უსაფრთხოება</H3>
          <UL>
            <LI>ცეცხლი დაანთეთ მხოლოდ უკვე არსებულ ნაცეცხლარზე და მხოლოდ ხმელი, ჩამოცვენილი ტოტებით.</LI>
            <LI>არ მოტეხოთ ცოცხალი ხეების ტოტები და არ დაწვათ მწვანე ბალახი.</LI>
            <LI>წასვლამდე დაასხით წყალი, დააყარეთ მიწა და ხელით დარწმუნდით, რომ ნაცარი სრულად გაცივდა.</LI>
          </UL>

          <H3 icon={Droplets}>წყაროებისა და მღვიმეების დაცვა</H3>
          <UL>
            <LI>
              <strong>წყაროები და მდინარეები:</strong> საპნით ან ჭურჭლის სარეცხით (თუნდაც ბიოდეგრადირებადი იყოს) წყალი აიღეთ ჭურჭლით და პროცედურა ჩაატარეთ წყაროდან მინიმუმ 50 მეტრის დაშორებით.
            </LI>
            <LI>
              <strong>ველური მღვიმეები:</strong> არასდროს შეეხოთ სტალაქტიტებსა და სტალაგმიტებს შიშველი ხელით - ადამიანის კანის ცხიმი აჩერებს კალციტის ზრდას, რომელიც ათასობით წელი მიმდინარეობს.
            </LI>
          </UL>
        </Reveal>
      </ArticleShell>
    );
  }

  return (
    <ArticleShell>
      <Reveal>
        <Eyebrow>Outdoor Ethics</Eyebrow>
        <H2>Leave No Trace in Georgia's mountains, canyons, and caves</H2>
        <P>
          We are guests in Georgia's alpine valleys, rivers, and underground caves.
        </P>

        <Callout variant="info" icon={Leaf} title="The core rule">
          <p className="font-serif text-lg italic text-foreground md:text-xl">
            "Leave only footprints, take only memories and photos."
          </p>
        </Callout>

        <H3 icon={Trash2}>Pack out all waste</H3>
        <P>
          Carry every item back down - plastic, glass, cans, and food scraps. Even fruit peels take months to decompose in cold alpine zones, and cigarette filters take 10-15 years.
        </P>

        <H3 icon={Flame}>Campfire safety</H3>
        <UL>
          <LI>Use only existing fire rings and dry fallen wood - never cut live branches.</LI>
          <LI>Before leaving camp, douse with water, cover with dirt, and verify with your hand that ashes are cold.</LI>
        </UL>

        <H3 icon={Droplets}>Water sources and wild caves</H3>
        <UL>
          <LI>
            <strong>Rivers & springs:</strong> Never wash directly in a stream or lake. Carry water at least 50 meters away before using any soap (even biodegradable).
          </LI>
          <LI>
            <strong>Wild caves:</strong> Never touch stalactites or stalagmites with bare hands - natural skin oils permanently halt mineral formations that took thousands of years to grow.
          </LI>
        </UL>
      </Reveal>
    </ArticleShell>
  );
};

export default Checklist;
