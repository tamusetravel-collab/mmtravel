import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  Backpack,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  CloudRain,
  Compass,
  Download,
  Link as LinkIcon,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  RefreshCw,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { useCurrency } from "@/i18n/CurrencyProvider";
import { CurrencySwitcher } from "@/components/CurrencySwitcher";
import { translations as T } from "@/i18n/translations";
import { getTourBySlug, legacyTourSlugs, siteConfig } from "@/data/tours";
import { getTourGallery, getTourImage } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";
import { localizeDestination, localizeTripType } from "@/data/toursKa";
import {
  activityLabels,
  badgeLabels,
  getTourMeta,
  parseTourContent,
  seasonLabels,
  tourTypeLabels,
} from "@/data/tourMeta";
import { TourImage } from "@/components/TourImage";
import { TourGallery } from "@/components/TourGallery";
import { Reveal } from "@/components/Reveal";
import { Seo, SITE_URL } from "@/components/Seo";
import { RelatedTours } from "@/components/RelatedTours";
import { TourPricing } from "@/components/TourPricing";
import { TrekkingSpecsCard } from "@/components/TrekkingSpecsCard";
import { RouteProfileCard } from "@/components/RouteProfileCard";
import { getRouteProfile } from "@/data/routeProfiles";
import { buildWhatsAppUrl } from "@/lib/booking";
import { getFromPrice, getPricingTable, getTourPricingInput, isHorseItem } from "@/data/pricing";
import { getTourEditorial } from "@/data/tourEditorial";
import { formatTourCardPrice } from "@/lib/formatPrice";

const placeKa: Record<string, string> = { Tbilisi: "თბილისი", Kutaisi: "ქუთაისი", Mestia: "მესტია", Batumi: "ბათუმი", Kazbegi: "ყაზბეგი", Stepantsminda: "სტეფანწმინდა", Omalo: "ომალო", Ushguli: "უშგული", Borjomi: "ბორჯომი", Chobiskhevi: "ჭობისხევი", Svaneti: "სვანეთი", Kakheti: "კახეთი", Imereti: "იმერეთი", Tusheti: "თუშეთი", Gudauri: "გუდაური", Zugdidi: "ზუგდიდი", Etseri: "ეცერი", Ghebi: "ღები" };
import NotFound from "./NotFound";

const TourDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang } = useLang();
  const { currency } = useCurrency();
  const [copied, setCopied] = useState(false);
  const [expandAllDays, setExpandAllDays] = useState(false);
  const tour = slug ? getTourBySlug(slug) : undefined;

  if (!tour && slug && legacyTourSlugs[slug]) return <Navigate to={`/tours/${legacyTourSlugs[slug]}`} replace />;
  if (!tour) return <NotFound />;

  const parsed = parseTourContent(tour, lang);
  const editorial = getTourEditorial(tour.slug);
  const pricingInput = getTourPricingInput(tour.slug);
  const hasTrekkingPricing = getPricingTable(tour.slug) !== null;
  const priced = hasTrekkingPricing || Boolean(tour.pricingTiers?.length) || Boolean(tour.groupPriceLines);
  const C =
    !editorial && hasTrekkingPricing && !pricingInput?.includedHorseDays
      ? { ...parsed, includes: parsed.includes.filter((i) => !isHorseItem(i)) }
      : parsed;
  const meta = getTourMeta(tour.slug);

  const dynamicFrom = getFromPrice(tour.slug, currency);
  const priceLabel =
    dynamicFrom !== null
      ? formatTourCardPrice(dynamicFrom, currency, lang, t(T.toursSection.onRequest), currency)
      : tour.price !== null
        ? currency === (tour.currency || "USD") && tour.priceLabel?.[lang]
          ? tour.priceLabel[lang]
          : formatTourCardPrice(tour.price, tour.currency || "USD", lang, t(T.toursSection.onRequest), currency)
        : (tour.priceLabel?.[lang] ?? t(T.toursSection.onRequest));

  const gallery = getTourGallery(tour.slug, tour.featuredImage);
  const heroImage = getTourImage(tour.slug, tour.featuredImage);
  const hasExpandedGallery = gallery.length > 8;
  const routeProfile = getRouteProfile(tour.slug);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = typeof window !== "undefined" && window.innerWidth >= 1024 ? 140 : 124;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const handleDownloadPdf = () => {
    setExpandAllDays(true);
    setTimeout(() => {
      window.print();
    }, 120);
  };

  const sidebarWhatsAppHref = buildWhatsAppUrl(
    siteConfig.whatsapp,
    lang === "ka"
      ? `გამარჯობა MM Travel! მაინტერესებს ტური: ${C.title}`
      : `Hello MM Travel! I am interested in this tour: ${C.title}`,
  );

  const shareUrl = `${window.location.origin}/tours/${tour.slug}?register=true`;

  const copyTourLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const primaryCategory = meta.categories[0];

  const metrics = [
    { icon: Clock, label: t({ en: "Duration", ka: "ხანგრძლივობა" }), value: C.duration },
    { icon: Mountain, label: t({ en: "Difficulty", ka: "სირთულე" }), value: C.difficultyLabel },
    { icon: Users, label: t({ en: "Group size", ka: "ჯგუფის ზომა" }), value: meta.groupSize },
    {
      icon: Calendar,
      label: t({ en: "Best season", ka: "საუკეთესო სეზონი" }),
      value: meta.seasons.map((s) => t(seasonLabels[s])).join(", "),
    },
    { icon: Compass, label: t({ en: "Start / End", ka: "დასაწყისი / დასასრული" }), value: lang === "ka" ? meta.startEnd.split(" - ").map((x) => placeKa[x.trim()] ?? x).join(" - ") : meta.startEnd },
    {
      icon: Sparkles,
      label: t({ en: "Type", ka: "ტიპი" }),
      value: meta.tourType.map((tt) => t(tourTypeLabels[tt])).join(" / "),
    },
  ].filter((m) => Boolean(m.value && m.value.trim()));

  const metricsColsClass =
    metrics.length <= 2
      ? "grid-cols-2"
      : metrics.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : metrics.length === 4
          ? "grid-cols-2 lg:grid-cols-4"
          : metrics.length === 5
            ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
            : "grid-cols-2 md:grid-cols-3 lg:grid-cols-6";

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: C.title,
      description: (C.subtitle || C.overview).slice(0, 300),
      image: heroImage.startsWith("http") ? heroImage : `${SITE_URL}${heroImage}`,
      url: `${SITE_URL}/tours/${tour.slug}`,
      touristType: meta.familyFriendly ? "Family" : "Adventure",
      itinerary: {
        "@type": "ItemList",
        itemListElement: C.itinerary.map((step, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: step.title,
        })),
      },
      provider: { "@type": "TravelAgency", name: "MM Travel Georgia", url: SITE_URL },
      ...(tour.price
        ? {
            offers: {
              "@type": "Offer",
              price: tour.price,
              priceCurrency: tour.currency || "USD",
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/book?tour=${tour.slug}`,
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Adventures", item: `${SITE_URL}/adventures` },
        ...(primaryCategory
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: activityLabels[primaryCategory].en,
                item: `${SITE_URL}/adventures/${primaryCategory}`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: primaryCategory ? 4 : 3,
          name: tour.title,
          item: `${SITE_URL}/tours/${tour.slug}`,
        },
      ],
    },
  ];

  if (C.faqs.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: C.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <div className="pt-0 pb-14">
      <Seo
        title={`${C.title} | MM Travel Georgia`}
        description={(C.subtitle || C.overview).replace(/\s+/g, " ").slice(0, 155)}
        image={heroImage}
        path={`/tours/${tour.slug}`}
        locale={lang === "ka" ? "ka_GE" : "en_US"}
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="relative min-h-[48vh] md:min-h-[60vh] flex items-end overflow-hidden">
        <TourImage
          src={getTourPreview(heroImage)}
          alt={C.title}
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/68 to-black/45" />
        <div className="relative container-luxe pb-12 pt-28 md:pt-32 w-full">
          <nav className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-white/90 mb-4 flex-wrap">
            <Link to="/adventures" className="hover:text-amber-300 transition-colors">
              {t({ en: "Adventures", ka: "თავგადასავლები" })}
            </Link>
            {primaryCategory && (
              <>
                <ChevronRight size={12} />
                <Link to={`/adventures/${primaryCategory}`} className="hover:text-amber-300 transition-colors">
                  {t(activityLabels[primaryCategory])}
                </Link>
              </>
            )}
          </nav>

          <div className="flex flex-wrap gap-2 mb-4">
            {tour.badge && (
              <span className="rounded-full border border-amber-300/60 bg-black/65 backdrop-blur-md px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300 whitespace-nowrap">
                {t(tour.badge)}
              </span>
            )}
            {meta.categories.map((c) => (
              <Link
                key={c}
                to={`/adventures/${c}`}
                className="rounded-full border border-white/25 bg-black/55 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white hover:border-amber-300 hover:text-amber-300 transition-all"
              >
                {t(activityLabels[c])}
              </Link>
            ))}
            {meta.familyFriendly && (
              <span className="rounded-full border border-white/25 bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-amber-300 whitespace-nowrap">
                {t(badgeLabels.familyFriendly)}
              </span>
            )}
            {meta.ifmga && (
              <span className="rounded-full border border-amber-300/45 bg-black/65 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-amber-300 whitespace-nowrap">
                {t(badgeLabels.ifmga)}
              </span>
            )}
            {meta.irf && (
              <span className="rounded-full border border-amber-300/45 bg-black/65 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-amber-300 whitespace-nowrap">
                {t(badgeLabels.irf)}
              </span>
            )}
            {meta.gmga && (
              <span className="rounded-full border border-amber-300/45 bg-black/65 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-amber-300 whitespace-nowrap">
                {t(badgeLabels.gmga)}
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-4xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            {C.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-white/90">
            {C.duration && <span className="flex items-center gap-2">
              <Clock size={15} className="text-amber-300" />
              {C.duration}
            </span>}
            {C.difficultyLabel && <span className="flex items-center gap-2">
              <Mountain size={15} className="text-amber-300" />
              {C.difficultyLabel}
            </span>}
            {meta.regions.length > 0 && (
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-amber-300" />
                {meta.regions.slice(0, 3).map((d) => localizeDestination(d, lang)).join(" · ")}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Key metrics bar */}
      {metrics.length > 0 && (
        <section className="container-luxe -mt-6 relative z-10">
          <div className={`rounded-2xl border border-border bg-card/95 backdrop-blur-xl shadow-md grid ${metricsColsClass} divide-x divide-y lg:divide-y-0 divide-border/70 overflow-hidden`}>
            {metrics.map((m) => (
              <div key={m.label} className="p-3.5 sm:p-4 lg:p-5">
                <m.icon size={15} className="text-gold" />
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{m.label}</p>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-foreground leading-snug">{m.value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sticky Quick-Jump Section Bar */}
      <nav
        aria-label={t({ en: "Tour sections", ka: "ტურის სექციები" })}
        className="no-print sticky top-[56px] lg:top-[64px] z-30 mt-6 border-y border-border/80 bg-background/95 backdrop-blur-md"
      >
        <div className="container-luxe flex items-center gap-2 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => scrollToSection("overview")}
            className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:border-gold hover:text-gold transition-colors"
          >
            {t({ en: "Overview", ka: "მიმოხილვა" })}
          </button>
          {gallery.length > 1 && (
            <button
              type="button"
              onClick={() => scrollToSection("gallery")}
              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:border-gold hover:text-gold transition-colors"
            >
              {t({ en: `Photos (${gallery.length})`, ka: `ფოტოები (${gallery.length})` })}
            </button>
          )}
          {C.itinerary.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToSection("itinerary")}
              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:border-gold hover:text-gold transition-colors"
            >
              {t({ en: "Itinerary", ka: "მარშრუტი" })}
            </button>
          )}
          {priced && (
            <button
              type="button"
              onClick={() => scrollToSection("price-calculator")}
              className="shrink-0 rounded-full border border-gold/50 bg-gold/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold hover:bg-gold hover:text-white transition-colors"
            >
              {t({ en: "Price", ka: "ფასი" })}
            </button>
          )}
          {(C.includes.length > 0 || C.excludes.length > 0) && (
            <button
              type="button"
              onClick={() => scrollToSection("includes")}
              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:border-gold hover:text-gold transition-colors"
            >
              {t({ en: "Included", ka: "რა შედის" })}
            </button>
          )}
          {C.gear.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToSection("gear")}
              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:border-gold hover:text-gold transition-colors"
            >
              {t({ en: "Gear", ka: "აღჭურვილობა" })}
            </button>
          )}
          {C.faqs.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToSection("faq")}
              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:border-gold hover:text-gold transition-colors"
            >
              {t({ en: "FAQ", ka: "კითხვები" })}
            </button>
          )}
        </div>
      </nav>

      <div className="container-luxe mt-10 md:mt-12 grid lg:grid-cols-3 gap-10 lg:gap-12">
        <div className="lg:col-span-2 space-y-12 md:space-y-14">
          {/* Trail telemetry & fitness card for trekking tours */}
          {editorial && (
            <Reveal>
              <TrekkingSpecsCard specs={editorial.specs} />
            </Reveal>
          )}

          {/* Overview */}
          <Reveal>
            <section id="overview" className="scroll-mt-32">
              <p className="eyebrow mb-4">{t(T.tourDetail.overview)}</p>
              {C.subtitle && C.subtitle !== C.overview && <p className="font-serif text-2xl text-ivory italic mb-5">{C.subtitle}</p>}
              <div className="text-ivory/80 leading-relaxed whitespace-pre-line text-[15px]">{C.overview}</div>
            </section>
          </Reveal>

          {/* Highlights */}
          {C.highlights.length > 0 && (
            <Reveal>
              <section>
                <p className="eyebrow mb-5">{t({ en: "Highlights", ka: "მთავარი მომენტები" })}</p>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {C.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-border bg-card/70 backdrop-blur-md p-4 sm:p-5 flex gap-3 transition-all duration-300 hover:border-gold/40 hover:shadow-md"
                    >
                      <Sparkles size={16} className="text-gold shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground leading-relaxed">{h}</p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {/* Route Map & Elevation Profile for Trekking & Mountain Expeditions */}
          {routeProfile && (
            <RouteProfileCard profile={routeProfile} onDownloadPdf={handleDownloadPdf} />
          )}

          {/* Gallery moved prominently right below Highlights so route photos are immediately visible */}
          {gallery.length > 1 && (
            <Reveal>
              <section id="gallery" className="scroll-mt-32">
                <p className="eyebrow mb-5">{t(T.tourDetail.gallery)}</p>
                {hasExpandedGallery ? (
                  <TourGallery images={gallery} title={C.title} expanded />
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {gallery.slice(1, 7).map((img, i) => (
                      <div key={img} className="group aspect-[4/3] overflow-hidden rounded-2xl">
                        <TourImage
                          src={getTourPreview(img)}
                          alt={`${C.title} - ${t({ en: "photo", ka: "ფოტო" })} ${i + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </Reveal>
          )}

          {/* Collapsible Itinerary timeline */}
          {C.itinerary.length > 0 && (
            <section id="itinerary" className="scroll-mt-40">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <p className="eyebrow">{t(T.tourDetail.itinerary)}</p>
                {C.itinerary.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setExpandAllDays((v) => !v)}
                    className="no-print text-xs font-medium text-gold hover:underline"
                  >
                    {expandAllDays
                      ? t({ en: "Collapse days", ka: "დღეების ჩაკეცვა" })
                      : t({ en: `Expand all ${C.itinerary.length} days`, ka: `ყველა ${C.itinerary.length} დღის გაშლა` })}
                  </button>
                )}
              </div>
              <div className="relative pl-7 space-y-3 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-gold/30">
                {C.itinerary.map((step, i) => (
                  <details
                    key={`${i}-${expandAllDays}`}
                    open={expandAllDays || i < 2}
                    className="group relative rounded-2xl border border-border bg-card/80 transition-colors hover:border-gold/35"
                  >
                    <span className="absolute -left-7 top-5 h-[15px] w-[15px] rounded-full border-2 border-gold bg-background" />
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 sm:p-5">
                      <div className="min-w-0">
                        <span className="inline-block rounded-full border border-gold/35 bg-gold/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-gold">
                          {step.label}
                        </span>
                        <h3 className="mt-1.5 font-serif text-lg sm:text-xl text-ivory leading-snug">{step.title}</h3>
                      </div>
                      <ChevronDown size={18} className="shrink-0 text-gold transition-transform group-open:rotate-180" />
                    </summary>
                    {step.body && (
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-ivory/80 leading-relaxed whitespace-pre-line text-sm sm:text-[15px] border-t border-border/50 mt-1 pt-3">
                        {step.body}
                      </div>
                    )}
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Price calculator */}
          {priced && <TourPricing tour={tour} />}

          {(C.includes.length > 0 || C.excludes.length > 0) && (
            <section id="includes" className="scroll-mt-40">
              <details open className="group rounded-2xl border border-border bg-card/60 p-4 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <p className="eyebrow">
                    {t({ en: "What is included & excluded", ka: "რა შედის და რა არ შედის ფასში" })}
                  </p>
                  <ChevronDown size={18} className="shrink-0 text-gold transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-gold/25 bg-card p-4 sm:p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold mb-3">
                      {t(T.tourDetail.includes)}
                    </p>
                    <ul className="space-y-2 text-sm text-ivory/85">
                      {C.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 size={15} className="text-gold shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-4 sm:p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
                      {t(T.tourDetail.excludes)}
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {C.excludes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <XCircle size={15} className="shrink-0 mt-0.5 opacity-60" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </section>
          )}

          {/* Collapsible Gear checklist */}
          {C.gear.length > 0 && (
            <section id="gear" className="scroll-mt-40">
              <details className="group rounded-2xl border border-border bg-card/70 p-4 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Backpack size={16} className="text-gold shrink-0" />
                    <p className="eyebrow">
                      {t({ en: `Gear checklist (${C.gear.length} items)`, ka: `აღჭურვილობის სია (${C.gear.length} პუნქტი)` })}
                    </p>
                  </div>
                  <ChevronDown size={18} className="shrink-0 text-gold transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-4 pt-4 border-t border-border/60 grid sm:grid-cols-2 gap-3">
                  {C.gear.map((g, i) => (
                    <p key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Backpack size={15} className="text-gold shrink-0 mt-0.5" />
                      {g}
                    </p>
                  ))}
                </div>
                <Link
                  to="/checklist"
                  className="no-print mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-gold hover:gap-3 transition-all"
                >
                  {t({ en: "Full packing guide", ka: "სრული სალაშქრო სია" })} <ArrowRight size={12} />
                </Link>
              </details>
            </section>
          )}

          {/* Booking, Safety & Cancellation Policy */}
          <Reveal>
            <section>
              <p className="eyebrow mb-5">{t({ en: "Booking, safety & cancellation", ka: "ჯავშანი, უსაფრთხოება და გაუქმება" })}</p>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-border bg-card/70 p-5">
                  <RefreshCw size={18} className="text-gold mb-3" strokeWidth={1.6} />
                  <h3 className="font-serif text-lg text-foreground mb-1.5">
                    {t({ en: "Flexible Booking", ka: "მოქნილი ჯავშანი" })}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {t({
                      en: "No online prepayment required to inquire. Confirm dates directly with your local guide with flexible rescheduling if plans change.",
                      ka: "მოთხოვნის გაგზავნისას წინასწარი გადახდა არ გჭირდებათ. თარიღებსა და პირობებს პირდაპირ გიდთან ათანხმებთ.",
                    })}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card/70 p-5">
                  <CloudRain size={18} className="text-gold mb-3" strokeWidth={1.6} />
                  <h3 className="font-serif text-lg text-foreground mb-1.5">
                    {t({ en: "Weather & Safety First", ka: "ამინდი და უსაფრთხოება" })}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {t({
                      en: "Led by certified mountain, rafting, or canyoning guides. If mountain or river conditions turn unsafe, we adapt the route or reschedule safely.",
                      ka: "ყველა ტურს სერტიფიცირებული გიდი უძღვება. ცუდი ამინდის ან წყლის მაღალი დონის შემთხვევაში მარშრუტი უსაფრთხოდ იცვლება ან გადაიდება.",
                    })}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card/70 p-5">
                  <ShieldCheck size={18} className="text-gold mb-3" strokeWidth={1.6} />
                  <h3 className="font-serif text-lg text-foreground mb-1.5">
                    {t({ en: "Insurance & Gear", ka: "დაზღვევა და ეკიპირება" })}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {meta.categories.includes("canyoning")
                      ? t({
                          en: "Full 5 mm wetsuit, helmet, harness, and safety briefing are provided. Basic comfort in water and sturdy closed-toe shoes are recommended; travel insurance is personal.",
                          ka: "5 მმ ნეოპრენის კოსტიუმი, ჩაფხუტი, ქამარი და სრული ინსტრუქტაჟი შედის ფასში. სასურველია წყალში თავისუფლად ყოფნა და დახურული ფეხსაცმელი; დაზღვევა ინდივიდუალურია.",
                        })
                      : t({
                          en: "Personal outdoor travel insurance covering mountain trekking or adventure sports is strongly recommended before departure.",
                          ka: "მთის ლაშქრობებსა და სათავგადასავლო ტურებზე რეკომენდებულია ინდივიდუალური სამოგზაურო დაზღვევა.",
                        })}
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          {/* FAQs */}
          {C.faqs.length > 0 && (
            <Reveal>
              <section id="faq" className="scroll-mt-32">
                <p className="eyebrow mb-5">{t(T.tourDetail.faq)}</p>
                <div className="divide-y divide-gold/15 border-y border-gold/15">
                  {C.faqs.map((faq, i) => (
                    <details key={i} className="group py-5">
                      <summary className="flex items-center justify-between cursor-pointer list-none">
                        <span className="font-serif text-lg text-ivory pr-6">{faq.q}</span>
                        <span className="text-gold text-2xl font-light transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-muted-foreground text-[15px] leading-relaxed">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </Reveal>
          )}
        </div>

        {/* Sticky Sidebar (direct child of grid column so position:sticky works all the way down!) */}
        <div className="no-print lg:col-span-1">
          <div className="sticky top-32 bg-card border border-gold/20 rounded-2xl p-6 sm:p-7 space-y-5 shadow-lg">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="eyebrow text-[10px]">{t({ en: "Price", ka: "ფასი" })}</p>
                  {tour.price !== null && <CurrencySwitcher variant="header" />}
                </div>
                <p className="font-serif text-3xl text-gold">{priceLabel}</p>
                {hasTrekkingPricing && (
                  <button
                    type="button"
                    onClick={() => scrollToSection("price-calculator")}
                    className="mt-1.5 inline-block text-xs text-gold/90 underline underline-offset-4 hover:text-gold"
                  >
                    {t({ en: "Calculate exact price →", ka: "გამოთვალე ზუსტი ფასი →" })}
                  </button>
                )}
                {tour.priceNote && (
                  <ul className="mt-3 space-y-1.5 text-sm text-foreground/85 border-t border-gold/15 pt-3">
                    {tour.priceNote[lang].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
                {priced && !tour.priceNote && (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {t({
                      en: "Per person at largest group size - use the calculator on this page for your exact group price.",
                      ka: "ფასი დამოკიდებულია ჯგუფის ზომაზე - ზუსტი ფასი ნახეთ კალკულატორში.",
                    })}
                  </p>
                )}
              </div>

              {tour.tripTypes.length > 0 && (
                <div>
                  <p className="eyebrow text-[10px] mb-2">{t({ en: "Type", ka: "ტიპი" })}</p>
                  <div className="flex flex-wrap gap-2">
                    {tour.tripTypes.map((tt) => (
                      <span key={tt} className="text-xs px-3 py-1 border border-gold/20 rounded-full text-ivory/80">
                        {localizeTripType(tt, lang)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Link
                to={`/book?tour=${tour.slug}`}
                className="btn-gold w-full text-center flex items-center justify-center gap-2"
              >
                {t(T.tourDetail.bookThis)} <ArrowRight size={14} />
              </Link>
              <a
                href={sidebarWhatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost-gold w-full text-center flex items-center justify-center gap-2"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="w-full text-center flex items-center justify-center gap-2 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground/85 hover:text-gold border border-border rounded-full transition-colors"
              >
                <Download size={14} /> {t({ en: "Download PDF Program", ka: "PDF პროგრამის ჩამოტვირთვა" })}
              </button>
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Tour Inquiry: ${C.title}`)}`}
                className="w-full text-center flex items-center justify-center gap-2 py-2.5 text-[11px] uppercase tracking-[0.15em] text-foreground/80 hover:text-gold border border-border rounded-sm transition-colors"
              >
                <Mail size={14} /> {t({ en: "Ask by Email", ka: "მოგვწერეთ ელფოსტაზე" })}
              </a>
              <button
                type="button"
                onClick={copyTourLink}
                className="w-full text-center flex items-center justify-center gap-2 py-2 text-[11px] uppercase tracking-[0.15em] text-muted-foreground hover:text-gold border border-gold/20 rounded-sm transition-colors"
              >
                {copied ? (
                  <>
                    <LinkIcon size={14} /> {t({ en: "Link copied", ka: "ბმული დაკოპირდა" })}
                  </>
                ) : (
                  <>
                    <Share2 size={14} /> {t({ en: "Share this tour", ka: "გააზიარე ეს ტური" })}
                  </>
                )}
              </button>
            </div>
        </div>
      </div>

      {/* Related */}
      <div className="container-luxe mt-20">
        <Reveal>
          <RelatedTours slug={tour.slug} />
        </Reveal>
      </div>
    </div>
  );
};

export default TourDetail;
