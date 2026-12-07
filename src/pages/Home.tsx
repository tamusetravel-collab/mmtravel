import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Flower2,
  Leaf,
  MapPin,
  MessageCircle,
  Mountain,
  ShieldCheck,
  Snowflake,
  Sun,
  Users,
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
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { AdventureMap } from "@/components/AdventureMap";
import { HomeReviews } from "@/components/HomeReviews";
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

const OPEN_GROUP_DEPARTURES = [
  {
    slug: "mount-kazbek-5054m-climb",
    window: { en: "Jul - Sep · Weekly", ka: "ივლ - სექტ · ყოველკვირეული" },
    ratio: { en: "IFMGA · Max 1:3", ka: "IFMGA · მაქს. 1:3" },
  },
  {
    slug: "mestia-to-ushguli-4-day-classical-trek",
    window: { en: "Jun - Oct · Bi-weekly", ka: "ივნ - ოქტ · რეგულარული" },
    ratio: { en: "GMGA · 2-12 guests", ka: "GMGA · 2-12 ადამიანი" },
  },
  {
    slug: "okrotskali-lakes-3-day-trek",
    window: { en: "Jul - Sep · Small groups", ka: "ივლ - სექტ · მცირე ჯგუფი" },
    ratio: { en: "GMGA · Hard Trek", ka: "GMGA · რთული ტური" },
  },
  {
    slug: "black-rock-lake-3-day-trek",
    window: { en: "Jun - Oct · Shelter nights", ka: "ივნ - ოქტ · თავშესაფრები" },
    ratio: { en: "GMGA · Border permit", ka: "GMGA · სასაზღვრო საშვი" },
  },
  {
    slug: "tusheti-4-day-overland-adventure",
    window: { en: "Jun - Oct · 4x4 Fleet", ka: "ივნ - ოქტ · 4x4 ჯიპები" },
    ratio: { en: "GMGA · 2-12 guests", ka: "GMGA · 2-12 ადამიანი" },
  },
];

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
  const featured = getFeaturedTours(6);
  const totalTourCount = getTotalAdventureTourCount();
  const latestPosts = [...blogPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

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
      <section className="relative flex min-h-[76vh] items-end overflow-hidden md:min-h-[84vh]">
        <TourImage
          src={images.generalHero}
          alt={t({ en: "Georgian Caucasus mountains - MM Travel Georgia", ka: "კავკასიონის მთები - MM Travel Georgia" })}
          className="absolute inset-0 h-full w-full object-cover object-center"
          width={965}
          height={543}
          fetchPriority="high"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

        <div className="container-luxe relative w-full pb-10 pt-28 md:pb-16 md:pt-36">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300 backdrop-blur-md sm:text-[11px]">
              <ShieldCheck size={13} className="shrink-0" />
              {t({
                en: "IFMGA, GMGA & IRF Certified Local Guides · Since 2009",
                ka: "IFMGA, GMGA და IRF სერტიფიცირებული გიდები · 2009 წლიდან",
              })}
            </span>

            <h1 className="mt-4 break-words font-serif text-[32px] font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              {t({
                en: "Guided Mountain Adventures Across Georgia",
                ka: "სათავგადასავლო და სამთო ტურები საქართველოში",
              })}
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
              {t({
                en: "Trekking, 5,000m+ summits, ski touring, 4x4 overland routes, rafting, canyoning, and speleology - direct from local experts with live group pricing.",
                ka: "ტრეკინგი, 5,000მ+ მწვერვალები, სკიტური, 4x4 ავტოტურები, რაფტინგი, კანიონინგი და სპელეო ტურები - პირდაპირ ადგილობრივ გიდებთან.",
              })}
            </p>
          </div>

          <div className="mt-6 md:mt-8">
            <HeroSearch />
          </div>

          {/* Quick departure city pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-white/75 mr-1">
              {t({ en: "Start from:", ka: "გასვლა ქალაქიდან:" })}
            </span>
            {DEPARTURE_CITIES.map((city) => (
              <Link
                key={city.key}
                to={`/tours?city=${city.key}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-amber-300 hover:bg-black/60 hover:text-amber-200"
              >
                <MapPin size={12} className="text-amber-300" />
                {t(city.label)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE BY CATEGORY - SYMMETRICAL 8-CARD GRID (2x4 mobile, 4x2 desktop) */}
      <section className="bg-background py-12 md:py-20">
        <div className="container-luxe">
          <div className="mb-7 md:mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2.5">{t({ en: "Explore by category", ka: "აირჩიეთ კატეგორია" })}</p>
              <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Eight ways to experience Georgia", ka: "საქართველო რვა მიმართულებით" })}
              </h2>
            </div>
            <Link
              to="/adventures"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-all hover:gap-3"
            >
              {t(T.nav.adventures)} <ArrowRight size={14} />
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
                  className="group relative block overflow-hidden rounded-2xl border border-border transition-all duration-300 hover:border-gold/60 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] sm:aspect-[4/4] lg:aspect-[4/5]">
                    <TourImage
                      src={cat.image}
                      alt={t(cat.title)}
                      loading="lazy"
                      width={800}
                      height={900}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15" />

                    <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-1.5">
                      <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-white/25 bg-black/50 text-amber-300 backdrop-blur-md">
                        <Icon size={14} />
                      </span>
                      <span className="rounded-full border border-white/25 bg-black/55 px-2.5 py-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
                        {count > 0
                          ? `${count} ${t({ en: count === 1 ? "tour" : "tours", ka: "ტური" })}`
                          : t({ en: "Coming soon", ka: "მალე" })}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-5">
                      <h3 className="font-serif text-base sm:text-xl lg:text-2xl leading-snug text-white">
                        {t(cat.title)}
                      </h3>
                      <p className="mt-1 hidden sm:line-clamp-2 text-xs leading-relaxed text-white/80">
                        {t(cat.description)}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300 transition-all group-hover:gap-2.5">
                        {count > 0
                          ? t({ en: "Explore", ka: "ნახვა" })
                          : t({ en: "Request", ka: "მოთხოვნა" })}{" "}
                        <ArrowRight size={11} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED ADVENTURES */}
      <section className="bg-secondary py-12 md:py-20">
        <div className="container-luxe">
          <div className="mb-7 md:mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-2.5">{t(T.toursSection.eyebrow)}</p>
              <h2 className="max-w-2xl font-serif text-3xl leading-tight text-foreground md:text-5xl">
                {t(T.toursSection.title)}
              </h2>
            </div>
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-all hover:gap-3"
            >
              {t({ en: `All ${totalTourCount} tours`, ka: `ყველა ${totalTourCount} ტური` })} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((tour) => (
              <TourCard key={tour.slug} tour={tour} className="rounded-2xl" />
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 4-SEASON GEORGIA GUIDE */}
      <section className="bg-background py-12 md:py-20">
        <div className="container-luxe">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2.5">{t({ en: "When to visit Georgia", ka: "როდის დაგეგმო მოგზაურობა" })}</p>
              <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Pick your season, see what is open", ka: "აირჩიე სეზონი და ნახე საუკეთესო მარშრუტები" })}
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
                    className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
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

          <div className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6 md:p-8 shadow-xs">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-border/70 pb-5">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  <Calendar size={14} />
                  {t(currentSeason.label)} · {t(currentSeason.months)}
                </p>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {t(currentSeason.summary)}
                </p>
              </div>
              <Link
                to={`/tours?season=${activeSeason}`}
                className="inline-flex shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-gold hover:underline"
              >
                {t({ en: `All ${currentSeason.label.en} tours`, ka: `${currentSeason.label.ka}ს ყველა ტური` })}{" "}
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {seasonTours.map((tr) => {
                const loc = localizeTour(tr, lang);
                const meta = getTourMeta(tr.slug);
                return (
                  <Link
                    key={tr.slug}
                    to={`/tours/${tr.slug}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-border bg-background/60 p-3 transition-all hover:border-gold/50 hover:bg-background"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg">
                      <TourImage
                        src={getTourImage(tr.slug, tr.featuredImage)}
                        alt={loc.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold leading-snug text-foreground group-hover:text-gold transition-colors">
                        {loc.title}
                      </p>
                      <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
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

      {/* OPEN GROUP DEPARTURES (JOIN A GROUP) */}
      <section className="bg-secondary py-12 md:py-20">
        <div className="container-luxe">
          <div className="mb-7 md:mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2.5">{t({ en: "Join a small group", ka: "შეუერთდი ჯგუფს" })}</p>
              <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Flagship Seasonal Departures", ka: "სეზონური ჯგუფური გასვლები" })}
              </h2>
              <p className="mt-2.5 text-sm text-muted-foreground">
                {t({
                  en: "Traveling solo or as a pair? Join an existing small group or book any date privately.",
                  ka: "მარტო ან ორნი მოგზაურობთ? შეგიძლიათ შეუერთდეთ მცირე ჯგუფს ან დაჯავშნოთ ნებისმიერი თარიღი ინდივიდუალურად.",
                })}
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-all hover:gap-3"
            >
              {t({ en: "Request a date", ka: "თარიღის მოთხოვნა" })} <ArrowRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
            {OPEN_GROUP_DEPARTURES.map((dep) => {
              const tr = getTourBySlug(dep.slug);
              if (!tr) return null;
              const loc = localizeTour(tr, lang);
              return (
                <div
                  key={dep.slug}
                  className="flex flex-col gap-3 p-4 sm:p-5 md:flex-row md:items-center md:justify-between md:gap-6 hover:bg-background/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/tours/${tr.slug}`}
                      className="font-serif text-lg sm:text-xl font-medium text-foreground hover:text-gold transition-colors line-clamp-1"
                    >
                      {loc.title}
                    </Link>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 text-foreground/80">
                        <Calendar size={13} className="text-gold" />
                        {t(dep.window)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Mountain size={13} className="text-gold" />
                        {loc.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={13} className="text-gold" />
                        {t(dep.ratio)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <Link
                      to={`/tours/${tr.slug}#price-calculator`}
                      className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
                    >
                      {t({ en: "Price & Details", ka: "ფასი და დეტალები" })}
                    </Link>
                    <Link
                      to={`/book?tour=${tr.slug}`}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-gold px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {t({ en: "Join / Book", ka: "დაჯავშნა" })} <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW BOOKING WORKS + COMPACT ABOUT STORY */}
      <section className="bg-background py-12 md:py-20">
        <div className="container-luxe">
          <div className="mb-8 md:mb-10 max-w-2xl">
            <p className="eyebrow mb-2.5">{t({ en: "Simple & transparent", ka: "მარტივი და გამჭვირვალე" })}</p>
            <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
              {t({ en: "How booking works", ka: "როგორ ხდება დაჯავშნა" })}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {BOOKING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-gold/40"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 font-serif text-sm font-semibold text-gold">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-xl text-foreground">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(item.body)}</p>
              </div>
            ))}
          </div>

          {/* Compact About card */}
          <div className="mt-10 grid items-center gap-8 rounded-3xl border border-border bg-secondary/70 p-6 sm:p-8 md:grid-cols-[1fr_1.3fr] md:p-10">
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
              <p className="eyebrow mb-2.5">{t(T.about.eyebrow)}</p>
              <h3 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground">
                {t(T.about.title)}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-foreground/80">
                {t(T.about.body)}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-all hover:gap-3"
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
      <section className="bg-secondary py-12 md:py-20">
        <div className="container-luxe">
          <div className="mx-auto mb-8 md:mb-10 max-w-2xl text-center">
            <p className="eyebrow mb-2.5">{t(T.testimonials.eyebrow)}</p>
            <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
              {t(T.testimonials.title)}
            </h2>
          </div>
          <HomeReviews />
        </div>
      </section>

      {/* EXPLORE GEORGIA MAP */}
      <section className="bg-background py-12 md:py-20">
        <div className="container-luxe">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow mb-2.5">{t({ en: "Explore Georgia", ka: "საქართველოს რუკა" })}</p>
            <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
              {t({ en: "Pick a pin, find your adventure", ka: "აირჩიეთ წერტილი რუკაზე" })}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-foreground/70">
              {t({
                en: "Every pin is an adventure category in a real region - click it to see our tours.",
                ka: "თითოეული წერტილი აღნიშნავს ტურების კატეგორიას კონკრეტულ რეგიონში. დააჭირე და ნახე ჩვენი ტურები.",
              })}
            </p>
          </div>
          <Reveal>
            <AdventureMap />
          </Reveal>
          <p className="mt-6 text-sm font-medium text-gold">
            {totalTourCount} {t({ en: "tours available across Georgia", ka: "ტური მთელ საქართველოში" })}
          </p>
        </div>
      </section>

      {/* MERIDIAN BANNER (Georgian version only) */}
      {lang === "ka" && (
        <section className="bg-secondary py-10 md:py-16">
          <div className="container-luxe">
            <div className="grid items-center gap-6 rounded-3xl border border-meridian-forest/20 bg-meridian-forest/5 p-6 md:grid-cols-[1fr_auto] md:p-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-meridian-orange/15 px-3 py-1 text-xs font-medium text-meridian-orange">
                  <Compass size={14} /> ახალი სასკოლო პროგრამა
                </span>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl text-meridian-forest md:text-4xl">
                  მერიდიანი (8-15 წლის მოსწავლეებისთვის)
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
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

      {/* JOURNAL / TRAIL GUIDES PREVIEW */}
      <section className="bg-background py-12 md:py-20">
        <div className="container-luxe">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow mb-2.5">{t({ en: "MM Travel Journal", ka: "ბლოგი და გზამკვლევები" })}</p>
              <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Trail guides & Caucasus travel tips", ka: "სალაშქრო გზამკვლევები და რჩევები" })}
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-all hover:gap-3"
            >
              {t({ en: "Read all stories", ka: "ყველა სტატია" })} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} variant="standard" />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary py-12 md:py-20">
        <div className="container-luxe max-w-3xl">
          <div className="mb-8 md:mb-10 text-center">
            <p className="eyebrow mb-2.5">{t(T.faq.eyebrow)}</p>
            <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl">{t(T.faq.title)}</h2>
          </div>
          <div className="divide-y divide-gold/20 border-y border-gold/20">
            {T.faq.items.map((item, i) => (
              <details key={i} className="group py-4 sm:py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="font-serif text-lg sm:text-xl text-foreground">{t(item.q)}</span>
                  <span className="text-2xl font-light text-gold transition-transform group-open:rotate-45 shrink-0">+</span>
                </summary>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-muted-foreground">{t(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CUSTOM TRIP CTA (SINGLE CLEAN CLOSING BLOCK) */}
      <section className="relative overflow-hidden py-12 md:py-16">
        <div className="absolute inset-0" style={{ background: "hsl(var(--foreground))" }} />
        <div className="container-luxe relative grid items-center gap-6 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-white md:text-4xl">
              {t({
                en: "Need a custom route or private group quote?",
                ka: "გინდათ ინდივიდუალური მარშრუტი ან ჯგუფის ფასი?",
              })}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-white/85">
              {t({
                en: "We tailor multi-day itineraries for solo travelers, families, friends, and corporate teams across Georgia.",
                ka: "ვქმნით ინდივიდუალურ მარშრუტებს სოლო მოგზაურებისთვის, ოჯახებისთვის, მეგობრებისა და კომპანიებისთვის.",
              })}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              to="/book"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-background"
            >
              {t({ en: "Plan a custom trip", ka: "ინდივიდუალური ტური" })}
            </Link>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/15"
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
