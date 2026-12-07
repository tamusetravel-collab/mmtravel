import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Search, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { tours } from "@/data/tours";
import { getTourMeta, filterRegions, type CategorySlug, type SeasonKey } from "@/data/tourMeta";
import { TourCard } from "@/components/TourCard";
import { Seo } from "@/components/Seo";
import {
  DEPARTURE_CITIES,
  TourFilters,
  applyFilters,
  emptyFilters,
  type FilterState,
} from "@/components/TourFilters";

type SortKey = "featured" | "price-asc" | "price-desc" | "duration";

const categorySlugs: CategorySlug[] = [
  "trekking",
  "ski-tour",
  "mountain-expeditions",
  "overland-tours",
  "rafting",
  "canyoning",
  "speleology",
  "cultural-wine-tours",
];

const seasonKeys: SeasonKey[] = ["spring", "summer", "autumn", "winter"];

const Tours = () => {
  const { t, lang } = useLang();
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(() => {
    const activity = searchParams.get("activity");
    const region = searchParams.get("region");
    const season = searchParams.get("season");
    const city = searchParams.get("city");
    const q = searchParams.get("q");
    return {
      ...emptyFilters,
      searchQuery: q ?? "",
      departureCity:
        city && DEPARTURE_CITIES.some((c) => c.key.toLowerCase() === city.toLowerCase())
          ? DEPARTURE_CITIES.find((c) => c.key.toLowerCase() === city.toLowerCase())!.key
          : "",
      activities: activity && categorySlugs.includes(activity as CategorySlug) ? [activity as CategorySlug] : [],
      regions: region && filterRegions.includes(region) ? [region] : [],
      seasons: season && seasonKeys.includes(season as SeasonKey) ? [season as SeasonKey] : [],
    };
  });
  const [sort, setSort] = useState<SortKey>("featured");
  const [visibleCount, setVisibleCount] = useState<number>(12);

  useEffect(() => {
    setVisibleCount(12);
  }, [filters, sort]);

  const filtered = useMemo(() => {
    const out = applyFilters(tours, filters);
    const sorted = [...out];
    if (sort === "price-asc") sorted.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "duration") sorted.sort((a, b) => (getTourMeta(a.slug).days ?? 0) - (getTourMeta(b.slug).days ?? 0));
    return sorted;
  }, [filters, sort]);

  const visibleTours = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - visibleTours.length);

  return (
    <div className="pt-24 md:pt-28 pb-14">
      <Seo
        title={t({ en: "All Adventures & Tours in Georgia | MM Travel", ka: "ყველა ტური და თავგადასავალი საქართველოში | MM Travel" })}
        description={t({
          en: "Browse every MM Travel adventure: trekking, mountain expeditions, ski touring, overland 4x4, rafting, canyoning, and wine tours across Georgia.",
          ka: "დაათვალიერე MM Travel-ის ყველა თავგადასავალი: ტრეკინგი, სამთო ექსპედიციები, სკიტური, ოვერლენდი, რაფტინგი, კანიონინგი და საღვინო ტურები.",
        })}
        path="/tours"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      <div className="container-luxe">
        <p className="eyebrow mb-2.5">{t(T.nav.tours)}</p>
        <h1 className="font-serif text-3xl md:text-5xl text-foreground leading-tight break-words">
          {t(T.toursPage.title)}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-muted-foreground max-w-xl">
          {tours.length} {t({ en: "guided private & small-group adventures across Georgia", ka: "ინდივიდუალური და მცირე ჯგუფის ტური საქართველოში" })}
        </p>

        {/* Live keyword search + 1-tap departure city bar */}
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              placeholder={t({
                en: "Search Kazbek, Svaneti, lake, 4x4, rafting...",
                ka: "მოძებნე ყაზბეგი, სვანეთი, ტბა, 4x4, რაფტინგი...",
              })}
              className="w-full min-h-[44px] rounded-full border border-border bg-card pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none shadow-xs"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters({ ...filters, searchQuery: "" })}
                aria-label={t({ en: "Clear search", ka: "ძებნის გასუფთავება" })}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFilters({ ...filters, departureCity: "" })}
              className={`min-h-[38px] rounded-full border px-3.5 text-xs font-medium transition-colors ${
                !filters.departureCity
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:border-gold/50 hover:text-foreground"
              }`}
            >
              {t({ en: "All cities", ka: "ყველა ქალაქი" })}
            </button>
            {DEPARTURE_CITIES.map((city) => {
              const active = filters.departureCity === city.key;
              return (
                <button
                  key={city.key}
                  type="button"
                  onClick={() =>
                    setFilters({ ...filters, departureCity: active ? "" : city.key })
                  }
                  className={`inline-flex min-h-[38px] items-center gap-1 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-gold bg-gold text-white"
                      : "border-border bg-card text-muted-foreground hover:border-gold/50 hover:text-foreground"
                  }`}
                >
                  <MapPin size={12} />
                  {t(city.label)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-8">
          <TourFilters filters={filters} onChange={setFilters} resultCount={filtered.length} />

          <div>
            <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-md shadow-xs p-3.5 sm:p-4 flex items-center justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {filtered.length} / {tours.length} {t({ en: filtered.length === 1 ? "tour" : "tours", ka: "ტური" })}
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-full border border-border bg-background px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-foreground focus:outline-none focus:border-gold"
                aria-label={t({ en: "Sort", ka: "სორტირება" })}
              >
                <option value="featured">{t({ en: "Featured", ka: "რჩეული" })}</option>
                <option value="price-asc">{t({ en: "Price: low to high", ka: "ფასი: ზრდადობით" })}</option>
                <option value="price-desc">{t({ en: "Price: high to low", ka: "ფასი: კლებადობით" })}</option>
                <option value="duration">{t({ en: "Duration", ka: "ხანგრძლივობა" })}</option>
              </select>
            </div>

            <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.length === 0 ? (
                <div className="col-span-full rounded-2xl border border-dashed border-border bg-card/60 py-14 px-6 text-center">
                  <p className="font-serif text-xl text-foreground">{t(T.toursPage.noResults)}</p>
                  <button
                    type="button"
                    onClick={() => setFilters({ ...emptyFilters })}
                    className="btn-gold mt-5 !py-2.5 !px-5 !text-[10px]"
                  >
                    {t({ en: "Reset all filters", ka: "ფილტრების გასუფთავება" })}
                  </button>
                </div>
              ) : (
                visibleTours.map((tour) => (
                  <TourCard key={tour.slug} tour={tour} className="rounded-2xl" />
                ))
              )}
            </div>

            {remaining > 0 && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + 12)}
                  className="btn-ghost-gold !px-8"
                >
                  {t({
                    en: `Show more tours (${remaining} remaining)`,
                    ka: `მეტის ჩვენება (დარჩა ${remaining} ტური)`,
                  })}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tours;
