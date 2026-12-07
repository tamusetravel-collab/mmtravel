import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { tours } from "@/data/tours";
import { getTourMeta, filterRegions, type CategorySlug } from "@/data/tourMeta";
import { TourCard } from "@/components/TourCard";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { TourFilters, applyFilters, emptyFilters, type FilterState } from "@/components/TourFilters";

type SortKey = "featured" | "price-asc" | "price-desc" | "duration";

const categorySlugs: CategorySlug[] = [
  "trekking",
  "ski-tour",
  "mountain-expeditions",
  "overland-tours",
  "rafting",
  "canyoning",
  "cultural-wine-tours",
];

const Tours = () => {
  const { t, lang } = useLang();
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(() => {
    const activity = searchParams.get("activity");
    const region = searchParams.get("region");
    return {
      ...emptyFilters,
      activities: activity && categorySlugs.includes(activity as CategorySlug) ? [activity as CategorySlug] : [],
      regions: region && filterRegions.includes(region) ? [region] : [],
    };
  });
  const [sort, setSort] = useState<SortKey>("featured");


  const filtered = useMemo(() => {
    const out = applyFilters(tours, filters);
    const sorted = [...out];
    if (sort === "price-asc") sorted.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "duration") sorted.sort((a, b) => getTourMeta(a.slug).days - getTourMeta(b.slug).days);
    return sorted;
  }, [filters, sort]);

  return (
    <div className="pt-28 pb-24">
      <Seo
        title={t({ en: "All Adventures & Tours in Georgia | MM Travel", ka: "ყველა ტური და თავგადასავალი საქართველოში | MM Travel" })}
        description={t({
          en: "Browse every MM Travel adventure: trekking, mountain expeditions, overland, rafting and wine tours across Georgia.",
          ka: "დაათვალიერე MM Travel-ის ყველა თავგადასავალი: ტრეკინგი, სამთო ექსპედიციები, ოვერლენდი, რაფტინგი და საღვინო ტურები.",
        })}
        path="/tours"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      <div className="container-luxe">
        <Reveal>
          <p className="eyebrow mb-4">{t(T.nav.tours)}</p>
          <h1 className="font-serif text-3xl md:text-6xl text-ivory leading-tight break-words hyphens-auto">{t(T.toursPage.title)}</h1>
          <p className="mt-4 text-muted-foreground max-w-xl">
            {tours.length} {t({ en: "private adventures across Georgia", ka: "ინდივიდუალური ტური საქართველოში" })}
          </p>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-[280px_1fr] gap-8">
          <TourFilters filters={filters} onChange={setFilters} resultCount={filtered.length} />

          <div>
            <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-md shadow-sm p-4 flex items-center justify-between gap-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {filtered.length} / {tours.length} {t({ en: "tours", ka: "ტური" })}
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-full border border-border bg-background px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground focus:outline-none focus:border-gold"
                aria-label={t({ en: "Sort", ka: "სორტირება" })}
              >
                <option value="featured">{t({ en: "Featured", ka: "რჩეული" })}</option>
                <option value="price-asc">{t({ en: "Price: low to high", ka: "ფასი: ზრდადობით" })}</option>
                <option value="price-desc">{t({ en: "Price: high to low", ka: "ფასი: კლებადობით" })}</option>
                <option value="duration">{t({ en: "Duration", ka: "ხანგრძლივობა" })}</option>
              </select>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.length === 0 ? (
                <p className="col-span-full text-muted-foreground text-center py-16">{t(T.toursPage.noResults)}</p>
              ) : (
                filtered.map((tour, i) => (
                  <Reveal key={tour.slug} delay={i * 50}>
                    <TourCard tour={tour} className="rounded-2xl" />
                  </Reveal>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tours;
