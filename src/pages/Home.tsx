import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flower2,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Snowflake,
  Sun,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { images, destinationImages, getTourImage } from "@/data/images";
import { siteConfig, getFeaturedTours, getTourBySlug } from "@/data/tours";
import { localizeTour } from "@/data/toursKa";
import { adventureCategories, getTotalAdventureTourCount, getToursForCategory } from "@/data/adventures";
import { getTourMeta, difficultyLabels, type SeasonKey } from "@/data/tourMeta";
import { TourCard } from "@/components/TourCard";
import { TourImage } from "@/components/TourImage";
import { HeroSearch } from "@/components/HeroSearch";
import { DEPARTURE_CITIES } from "@/components/TourFilters";
import { Seo } from "@/components/Seo";
import { HomeReviews } from "@/components/HomeReviews";
import { GroupDeparturesBlock } from "@/components/GroupDeparturesBlock";
import { B2BPartnerBlock } from "@/components/B2BPartnerBlock";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/data/blogPosts";

const SEASON_GUIDE: Record<
  SeasonKey,
  {
    icon: typeof Sun;
    label: { en: string; ka: string };
    months: { en: string; ka: string };
    summary: { en: string; ka: string };
    slugs: string[];
  }
> = {
  summer: {
    icon: Sun,
    label: { en: "Summer", ka: "ზაფხული" },
    months: { en: "June - August", ka: "ივნისი - აგვისტო" },
    summary: {
      en: "High alpine passes open across Svaneti, Kazbegi, Tusheti, and Lagodekhi - peak season for 5,000m climbs, alpine lake treks, and canyoning.",
      ka: "იხსნება მაღალმთიანი უღელტეხილები სვანეთში, ყაზბეგში, თუშეთსა და ლაგოდეხში - საუკეთესო დროა მყინვარწვერისთვის, ტბების ლაშქრობებისა და კანიონინგისთვის.",
    },
    slugs: [
      "mount-kazbek-5054m-climb",
      "mestia-to-ushguli-4-day-classical-trek",
      "okrotskali-lakes-3-day-trek",
    ],
  },
  autumn: {
    icon: Leaf,
    label: { en: "Autumn", ka: "შემოდგომა" },
    months: { en: "September - November", ka: "სექტემბერი - ნოემბერი" },
    summary: {
      en: "Golden alpine valleys, crystal-clear skies, grape harvest in Kakheti, and crisp temperatures for 4x4 overland and shelter treks.",
      ka: "ოქროსფერი შემოდგომა მთებში, სუფთა ცა, რთველი კახეთში და იდეალური ტემპერატურა 4x4 ტურებისა და ლაშქრობებისთვის.",
    },
    slugs: [
      "black-rock-lake-3-day-trek",
      "tusheti-4-day-overland-adventure",
      "tbilisi-kakheti",
    ],
  },
  winter: {
    icon: Snowflake,
    label: { en: "Winter", ka: "ზამთარი" },
    months: { en: "December - March", ka: "დეკემბერი - მარტი" },
    summary: {
      en: "Deep Caucasus powder in Svaneti and Gudauri with IFMGA ski guides, plus serene snowshoeing routes in Bakhmaro and Kazbegi.",
      ka: "ღრმა გაუკვალავი თოვლი სვანეთსა და გუდაურში IFMGA სქი-გიდებთან, ასევე თოვლის ფეხსაცმელებით ლაშქრობა ბახმაროსა და ყაზბეგში.",
    },
    slugs: [
      "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure",
      "one-day-ski-tour-in-gudauri",
      "snowshoeing-bakhmaro-sunset-hill",
    ],
  },
  spring: {
    icon: Flower2,
    label: { en: "Spring", ka: "გაზაფხული" },
    months: { en: "April - May", ka: "აპრილი - მაისი" },
    summary: {
      en: "Lush subtropical forests in Mtirala, full-water rafting rivers in Imereti and Racha, Vashlovani semi-desert blooms, and cultural routes.",
      ka: "ამწვანებული მტირალას ტყე, წყალუხვი მდინარეები რაფტინგისთვის იმერეთსა და რაჭაში, ვაშლოვნის 4x4 ტურები და კულტურული მარშრუტები.",
    },
    slugs: [
      "mtirala-national-park-2-day-trek",
      "vashlovani-2-day-4x4-semi-desert-tour",
      "rafting-in-racha-lechkhumi",
    ],
  },
};

const BOOKING_STEPS = [
  {
    step: "01",
    title: { en: "Choose & Calculate Price", ka: "აირჩიე და დაითვალე ფასი" },
    body: {
      en: "Pick your route, group size, accommodation, and extras with our live GEL / USD / EUR calculator.",
      ka: "აირჩიე მარშრუტი, ჯგუფის ზომა, განთავსება და ოფციები ლაივ ₾ / $ / € კალკულატორში.",
    },
  },
  {
    step: "02",
    title: { en: "Free Date Check, No Card Charged", ka: "უფასო ჯავშნის მოთხოვნა" },
    body: {
      en: "Send your dates online or on WhatsApp. We confirm guide availability directly with zero online prepayment.",
      ka: "გაგზავნე თარიღები საიტიდან ან WhatsApp-ით - ადგილებისა და გიდის დადასტურება წინასწარი გადახდის გარეშე.",
    },
  },
  {
    step: "03",
    title: { en: "Travel With Certified Locals", ka: "იმოგზაურე სერტიფიცირებულ გუნდთან" },
    body: {
      en: "Direct local operator since 2009 with IFMGA, GMGA, and IRF certified guides and flexible weather backup.",
      ka: "ადგილობრივი ოპერატორი 2009 წლიდან - IFMGA, GMGA და IRF გიდები და მოქნილი მხარდაჭერა 24/7.",
    },
  },
];

const Home = () => {
  const { lang, t } = useLang();
  const [activeSeason, setActiveSeason] = useState<SeasonKey>("summer");
  const featured = getFeaturedTours(8);
  const featuredRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [activeFeaturedIdx, setActiveFeaturedIdx] = useState(0);

  const updateFeaturedScrollState = () => {
    const el = featuredRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard && firstCard.offsetWidth > 0) {
      const gap = 20;
      const idx = Math.round(el.scrollLeft / (firstCard.offsetWidth + gap));
      setActiveFeaturedIdx(Math.max(0, Math.min(featured.length - 1, idx)));
    }
  };

  useEffect(() => {
    updateFeaturedScrollState();
    window.addEventListener("resize", updateFeaturedScrollState);
    return () => window.removeEventListener("resize", updateFeaturedScrollState);
  }, []);

  const scrollFeatured = (direction: -1 | 1) => {
    const el = featuredRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollFeaturedToIndex = (index: number) => {
    const el = featuredRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  const totalTourCount = getTotalAdventureTourCount();
  const latestPosts = [...blogPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 2);

  const currentSeason = SEASON_GUIDE[activeSeason];
  const seasonTours = currentSeason.slugs
    .map((slug) => getTourBySlug(slug))
    .filter((tr): tr is NonNullable<typeof tr> => Boolean(tr));

  return (
    <>
      <Seo
        title={t({
          en: "MM Travel Georgia | Guided Trekking & Adventure Tours",
          ka: "MM Travel Georgia | ტრეკინგი და სათავგადასავლო ტურები",
        })}
        description={t({
          en: "Discover Georgia with MM Travel. Guided trekking, mountain expeditions, ski touring, 4x4 overland journeys, rafting, canyoning, and cultural tours with certified local guides.",
          ka: "აღმოაჩინე საქართველო MM Travel-თან: ტრეკინგი, სამთო ექსპედიციები, სკიტური, 4x4 ტურები, რაფტინგი, კანიონინგი და კულტურული მოგზაურობა.",
        })}
        path="/"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />

      {/* HERO + EMBEDDED SMART TRIP FINDER */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden md:min-h-[82vh]">
        <TourImage
          src={images.generalHero}
          alt={t({ en: "Ushguli Svan towers and Mount Shkhara in Upper Svaneti - MM Travel Georgia", ka: "უშგულის სვანური კოშკები და მწვერვალი შხარა - MM Travel Georgia" })}
          className="absolute inset-0 h-full w-full object-cover object-center"
          width={1344}
          height={756}
          fetchPriority="high"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

        <div className="container-luxe relative w-full pb-9 pt-24 md:pb-14 md:pt-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-amber-300 backdrop-blur-md sm:text-[11px]">
              <ShieldCheck size={13} className="shrink-0" />
              {t({
                en: "IFMGA, GMGA & IRF Certified Local Guides · Since 2009",
                ka: "IFMGA, GMGA და IRF სერტიფიცირებული გიდები · 2009 წლიდან",
              })}
            </span>

            <h1 className="mt-3.5 break-words font-serif text-[30px] font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              {t({
                en: "Guided Mountain Adventures Across Georgia",
                ka: "სათავგადასავლო და სამთო ტურები საქართველოში",
              })}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
              {t({
                en: "Trekking, 5,000m+ summits, ski touring, 4x4 overland routes, rafting, canyoning, and speleology - direct from local experts with live group pricing.",
                ka: "ტრეკინგი, 5,000მ+ მწვერვალები, სკიტური, 4x4 ავტოტურები, რაფტინგი, კანიონინგი და სპელეო ტურები - პირდაპირ ადგილობრივ გიდებთან.",
              })}
            </p>
          </div>

          <div className="mt-5 md:mt-7">
            <HeroSearch />
          </div>

          {/* Quick departure city pills */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/80 mr-1">
              {t({ en: "Start from:", ka: "გასვლა:" })}
            </span>
            {DEPARTURE_CITIES.map((city) => (
              <Link
                key={city.key}
                to={`/tours?city=${city.key}`}
                className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-amber-300 hover:bg-black/65 hover:text-amber-200"
              >
                <MapPin size={11} className="text-amber-300" />
                {t(city.label)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE BY CATEGORY - SYMMETRICAL 8-CARD GRID (2x4 mobile, 4x2 desktop) */}
      <section className="bg-background py-10 md:py-16">
        <div className="container-luxe">
          <div className="mb-6 md:mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2">{t({ en: "Explore by category", ka: "აირჩიეთ კატეგორია" })}</p>
              <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Eight ways to experience Georgia", ka: "საქართველო რვა მიმართულებით" })}
              </h2>
            </div>
            <Link
              to="/adventures"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-gold transition-all hover:gap-3"
            >
              {t({ en: "Map & Categories", ka: "რუკა და კატეგორიები" })} <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {adventureCategories.map((cat) => {
              const count = getToursForCategory(cat.slug).length;
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.slug}
                  to={`/adventures/${cat.slug}`}
                  className="group relative flex min-h-[210px] sm:min-h-[280px] lg:min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-border p-3 sm:p-4 lg:p-5 transition-all duration-300 hover:border-gold/60 hover:shadow-lg"
                >
                  <TourImage
                    src={cat.image}
                    alt={t(cat.title)}
                    loading="lazy"
                    width={800}
                    height={900}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/25" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-black/55 text-amber-300 backdrop-blur-md">
                      <Icon size={15} />
                    </span>
                    <span className="rounded-full border border-white/25 bg-black/60 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
                      {count > 0
                        ? `${count} ${t({ en: count === 1 ? "tour" : "tours", ka: "ტური" })}`
                        : t({ en: "Coming soon", ka: "მალე" })}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto pt-6">
                    <h3 className="font-serif text-[15px] sm:text-xl lg:text-2xl font-semibold leading-snug text-white">
                      {t(cat.title)}
                    </h3>
                    <p className="mt-1 hidden sm:line-clamp-2 text-xs leading-relaxed text-white/85">
                      {t(cat.description)}
                    </p>
                    <span className="mt-1.5 sm:mt-2 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-amber-300 transition-all group-hover:gap-2">
                      {count > 0
                        ? t({ en: "Explore", ka: "ნახვა" })
                        : t({ en: "Request", ka: "მოთხოვნა" })}{" "}
                      <ArrowRight size={11} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED ADVENTURES - COMPACT HORIZONTAL CAROUSEL */}
      <section className="bg-secondary py-10 md:py-16">
        <div className="container-luxe">
          <div className="mb-6 md:mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-2">{t(T.toursSection.eyebrow)}</p>
              <h2 className="max-w-2xl font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-5xl">
                {t(T.toursSection.title)}
              </h2>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollFeatured(-1)}
                  disabled={!canScrollPrev}
                  aria-label={t({ en: "Previous tours", ka: "წინა ტურები" })}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:text-gold disabled:opacity-35 disabled:pointer-events-none"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollFeatured(1)}
                  disabled={!canScrollNext}
                  aria-label={t({ en: "Next tours", ka: "შემდეგი ტურები" })}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:text-gold disabled:opacity-35 disabled:pointer-events-none"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <Link
                to="/tours"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-gold transition-all hover:gap-3"
              >
                {t({ en: `All ${totalTourCount} tours`, ka: `ყველა ${totalTourCount} ტური` })} <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div
            ref={featuredRef}
            onScroll={updateFeaturedScrollState}
            className="no-scrollbar relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scroll-smooth sm:mx-0 sm:gap-5 sm:px-0"
          >
            {featured.map((tour) => (
              <div
                key={tour.slug}
                className="w-[82vw] max-w-[330px] shrink-0 snap-start sm:w-[calc(50%-10px)] sm:max-w-none lg:w-[calc((100%-40px)/3)]"
              >
                <TourCard tour={tour} className="rounded-2xl" />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5">
            {featured.map((tour, idx) => (
              <button
                key={tour.slug}
                type="button"
                onClick={() => scrollFeaturedToIndex(idx)}
                aria-label={`${idx + 1} / ${featured.length}`}
                className={`h-1.5 rounded-full transition-all ${
                  activeFeaturedIdx === idx
                    ? "w-6 bg-gold"
                    : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* LIVE GROUP DEPARTURES CALENDAR (6 FLAGSHIP TOURS) */}
      <GroupDeparturesBlock />

      {/* INTERACTIVE 4-SEASON GUIDE + FLAGSHIP SEASONAL ROUTES */}
      <section className="bg-secondary py-10 md:py-16">
        <div className="container-luxe">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2">{t({ en: "When to visit Georgia", ka: "როდის დაგეგმო მოგზაურობა" })}</p>
              <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Pick your season, see top routes", ka: "აირჩიე სეზონი და ნახე საუკეთესო მარშრუტები" })}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {(Object.keys(SEASON_GUIDE) as SeasonKey[]).map((key) => {
                const item = SEASON_GUIDE[key];
                const SIcon = item.icon;
                const active = activeSeason === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveSeason(key)}
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "border-gold bg-gold text-white shadow-sm"
                        : "border-border bg-card text-foreground/80 hover:border-gold/50 hover:text-gold"
                    }`}
                  >
                    <SIcon size={14} />
                    {t(item.label)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-border/70 pb-4">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                  <Calendar size={14} />
                  {t(currentSeason.label)} · {t(currentSeason.months)}
                </p>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {t(currentSeason.summary)}
                </p>
              </div>
              <Link
                to={`/tours?season=${activeSeason}`}
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-gold hover:underline"
              >
                {t({ en: `All ${currentSeason.label.en} tours`, ka: `${currentSeason.label.ka}ს ყველა ტური` })}{" "}
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {seasonTours.map((tr) => {
                const loc = localizeTour(tr, lang);
                const meta = getTourMeta(tr.slug);
                return (
                  <Link
                    key={tr.slug}
                    to={`/tours/${tr.slug}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background/70 transition-all hover:border-gold/50 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                      <TourImage
                        src={getTourImage(tr.slug, tr.featuredImage)}
                        alt={loc.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="line-clamp-2 text-sm font-semibold leading-snug text-foreground group-hover:text-gold transition-colors">
                        {loc.title}
                      </p>
                      <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                        <span>{loc.duration}</span>
                        {meta.difficulty && (
                          <>
                            <span>·</span>
                            <span>{t(difficultyLabels[meta.difficulty])}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* HOW BOOKING WORKS + COMPACT ABOUT STORY */}
      <section className="bg-secondary py-10 md:py-16">
        <div className="container-luxe">
          <div className="mb-6 md:mb-8 max-w-2xl">
            <p className="eyebrow mb-2">{t({ en: "Simple & transparent", ka: "მარტივი და გამჭვირვალე" })}</p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-5xl">
              {t({ en: "How booking works", ka: "როგორ ხდება დაჯავშნა" })}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {BOOKING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs transition-colors hover:border-gold/40"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gold/15 font-serif text-sm font-semibold text-gold">
                  {item.step}
                </span>
                <h3 className="mt-3.5 font-serif text-lg sm:text-xl text-foreground">{t(item.title)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(item.body)}</p>
              </div>
            ))}
          </div>

          {/* Compact About card */}
          <div className="mt-8 grid items-center gap-6 rounded-3xl border border-border bg-card p-5 sm:p-7 md:grid-cols-[1fr_1.4fr] md:p-9">
            <div className="relative aspect-[16/10] md:aspect-[4/3] overflow-hidden rounded-2xl">
              <TourImage
                src={destinationImages.about}
                alt={t({ en: "Georgian mountains", ka: "საქართველოს მთები" })}
                className="h-full w-full object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
            </div>
            <div>
              <p className="eyebrow mb-2">{t(T.about.eyebrow)}</p>
              <h3 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground">
                {t(T.about.title)}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-foreground/80">
                {t(T.about.body)}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-gold transition-all hover:gap-3"
                >
                  {t(T.about.cta)} <ArrowRight size={14} />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 size={14} className="text-gold" />
                  {t({ en: "100% Direct Local Operator", ka: "100% ადგილობრივი ოპერატორი" })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-background py-10 md:py-16">
        <div className="container-luxe">
          <div className="mx-auto mb-7 max-w-2xl text-center">
            <p className="eyebrow mb-2">{t(T.testimonials.eyebrow)}</p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-5xl">
              {t(T.testimonials.title)}
            </h2>
          </div>
          <HomeReviews />
        </div>
      </section>

      {/* MERIDIAN BANNER (Georgian version only) */}
      {lang === "ka" && (
        <section className="bg-secondary py-8 md:py-12">
          <div className="container-luxe">
            <div className="grid items-center gap-5 rounded-3xl border border-meridian-forest/20 bg-meridian-forest/5 p-6 md:grid-cols-[1fr_auto] md:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-meridian-orange/15 px-3 py-1 text-xs font-medium text-meridian-orange">
                  <Compass size={14} /> ახალი სასკოლო პროგრამა
                </span>
                <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl text-meridian-forest">
                  მერიდიანი (8-15 წლის მოსწავლეებისთვის)
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                  4-საათიანი უსაფრთხო გარე თავგადასავალი, სადაც ბავშვები თამაშით ეცნობიან რუკას, კომპასს, ბუნებასა და უსაფრთხოებას.
                </p>
              </div>
              <Link
                to="/meridian"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-meridian-forest px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                გაიცანით მერიდიანი
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* JOURNAL / TRAIL GUIDES PREVIEW (2 compact cards) */}
      <section className="bg-background py-10 md:py-16">
        <div className="container-luxe">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2">{t({ en: "MM Travel Journal", ka: "ბლოგი და გზამკვლევები" })}</p>
              <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-4xl">
                {t({ en: "Trail guides & Caucasus travel tips", ka: "სალაშქრო გზამკვლევები და რჩევები" })}
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-gold transition-all hover:gap-3"
            >
              {t({ en: "Read all stories", ka: "ყველა სტატია" })} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} variant="standard" />
            ))}
          </div>
        </div>
      </section>

      {/* B2B / AGENCIES & GROUP LEADERS */}
      <B2BPartnerBlock />

      {/* FAQ */}
      <section className="bg-background py-10 md:py-16">
        <div className="container-luxe max-w-3xl">
          <div className="mb-7 text-center">
            <p className="eyebrow mb-2">{t(T.faq.eyebrow)}</p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-4xl">{t(T.faq.title)}</h2>
          </div>
          <div className="divide-y divide-gold/20 border-y border-gold/20">
            {T.faq.items.map((item, i) => (
              <details key={i} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="font-serif text-base sm:text-lg text-foreground">{t(item.q)}</span>
                  <span className="text-2xl font-light text-gold transition-transform group-open:rotate-45 shrink-0">+</span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{t(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CUSTOM TRIP CTA */}
      <section className="relative overflow-hidden py-10 md:py-14">
        <div className="absolute inset-0" style={{ background: "hsl(var(--foreground))" }} />
        <div className="container-luxe relative grid items-center gap-6 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-white md:text-4xl">
              {t({
                en: "Need a custom route or private group quote?",
                ka: "გინდათ ინდივიდუალური მარშრუტი ან ჯგუფის ფასი?",
              })}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/85">
              {t({
                en: "We tailor multi-day itineraries for solo travelers, families, friends, and teams across Georgia.",
                ka: "ვქმნით ინდივიდუალურ მარშრუტებს სოლო მოგზაურებისთვის, ოჯახებისთვის და მეგობრებისთვის.",
              })}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              to="/book"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-background"
            >
              {t({ en: "Plan a custom trip", ka: "ინდივიდუალური ტური" })}
            </Link>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/15"
            >
              <MessageCircle size={14} /> {t({ en: "Chat on WhatsApp", ka: "WhatsApp ჩატი" })}
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
