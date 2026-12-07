import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import type { Tour } from "@/data/tours";
import { localizeDestination, localizeTour } from "@/data/toursKa";
import { getTourPricingInput } from "@/data/pricing";
import {
  activityLabels,
  badgeLabels,
  difficultyLabels,
  durationLabels,
  filterRegions,
  getTourMeta,
  priceBounds,
  seasonLabels,
  tourTypeLabels,
  type CategorySlug,
  type DifficultyKey,
  type DurationKey,
  type SeasonKey,
  type TourTypeKey,
} from "@/data/tourMeta";

export const DEPARTURE_CITIES = [
  { key: "Kutaisi", label: { en: "Kutaisi", ka: "ქუთაისი" } },
  { key: "Tbilisi", label: { en: "Tbilisi", ka: "თბილისი" } },
  { key: "Batumi", label: { en: "Batumi", ka: "ბათუმი" } },
  { key: "Mestia", label: { en: "Mestia", ka: "მესტია" } },
] as const;

export type DepartureCityKey = (typeof DEPARTURE_CITIES)[number]["key"];

export interface FilterState {
  searchQuery: string;
  departureCity: string;
  duration: DurationKey[];
  difficulty: DifficultyKey[];
  seasons: SeasonKey[];
  regions: string[];
  activities: CategorySlug[];
  tourTypes: TourTypeKey[];
  familyFriendly: boolean;
  gmga: boolean;
  maxPrice: number;
}

export const emptyFilters: FilterState = {
  searchQuery: "",
  departureCity: "",
  duration: [],
  difficulty: [],
  seasons: [],
  regions: [],
  activities: [],
  tourTypes: [],
  familyFriendly: false,
  gmga: false,
  maxPrice: priceBounds.max,
};

const toggle = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

const tourMatchesDepartureCity = (tour: Tour, city: string): boolean => {
  const needle = city.toLowerCase();
  const meta = getTourMeta(tour.slug);
  if (meta.startEnd.toLowerCase().includes(needle)) return true;
  if (tour.title.toLowerCase().includes(needle)) return true;
  if (tour.slug.toLowerCase().includes(needle)) return true;
  const pricing = getTourPricingInput(tour.slug);
  if (
    pricing?.variants?.some(
      (v) =>
        v.label.en.toLowerCase().includes(needle) ||
        (v.description?.en.toLowerCase().includes(needle) ?? false),
    )
  ) {
    return true;
  }
  if (needle === "kutaisi" && meta.regions.includes("Imereti")) return true;
  if (needle === "batumi" && meta.regions.includes("Adjara")) return true;
  if (needle === "mestia" && meta.regions.includes("Svaneti")) return true;
  if (needle === "tbilisi" && meta.regions.includes("Tbilisi")) return true;
  return false;
};

export const applyFilters = (list: Tour[], f: FilterState): Tour[] => {
  const q = f.searchQuery.trim().toLowerCase();
  return list.filter((tour) => {
    const m = getTourMeta(tour.slug);
    if (q) {
      const ka = localizeTour(tour, "ka");
      const haystack = [
        tour.title,
        ka.title,
        tour.excerpt,
        ka.excerpt,
        m.startEnd,
        ...m.regions,
        ...m.regions.map((r) => localizeDestination(r, "ka")),
        ...m.categories.map((c) => `${activityLabels[c].en} ${activityLabels[c].ka}`),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (f.departureCity && !tourMatchesDepartureCity(tour, f.departureCity)) return false;
    if (f.duration.length && (m.durationKey === null || !f.duration.includes(m.durationKey))) return false;
    if (f.difficulty.length && (m.difficulty === null || !f.difficulty.includes(m.difficulty))) return false;
    if (f.seasons.length && !f.seasons.some((s) => m.seasons.includes(s))) return false;
    if (f.regions.length && !f.regions.some((r) => m.regions.includes(r))) return false;
    if (f.activities.length && !f.activities.some((a) => m.categories.includes(a))) return false;
    if (f.tourTypes.length && !f.tourTypes.some((tt) => m.tourType.includes(tt))) return false;
    if (f.familyFriendly && !m.familyFriendly) return false;
    if (f.gmga && !m.gmga) return false;
    if (priceBounds.hasPrices && m.price !== null && m.price > f.maxPrice) return false;
    return true;
  });
};

export const activeFilterCount = (f: FilterState) =>
  (f.searchQuery.trim() ? 1 : 0) +
  (f.departureCity ? 1 : 0) +
  f.duration.length +
  f.difficulty.length +
  f.seasons.length +
  f.regions.length +
  f.activities.length +
  f.tourTypes.length +
  (f.familyFriendly ? 1 : 0) +
  (f.gmga ? 1 : 0) +
  (priceBounds.hasPrices && f.maxPrice < priceBounds.max ? 1 : 0);

const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="py-4 border-b border-border/70 last:border-0">
    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold mb-2.5">{title}</p>
    <div className="flex flex-wrap gap-2">{children}</div>
  </div>
);

const Chip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`min-h-[38px] md:min-h-0 px-3 py-1.5 text-xs rounded-full border transition-colors duration-200 ${
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border text-muted-foreground hover:border-gold/50 hover:text-foreground"
    }`}
  >
    {children}
  </button>
);

interface PanelProps {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  hideActivity?: boolean;
}

const FilterPanel = ({ filters: f, onChange, hideActivity }: PanelProps) => {
  const { t, lang } = useLang();
  const set = (patch: Partial<FilterState>) => onChange({ ...f, ...patch });

  return (
    <div className="w-full min-w-0">
      <Group title={t({ en: "Departure city", ka: "გასვლის ქალაქი" })}>
        {DEPARTURE_CITIES.map((city) => (
          <Chip
            key={city.key}
            active={f.departureCity === city.key}
            onClick={() => set({ departureCity: f.departureCity === city.key ? "" : city.key })}
          >
            {t(city.label)}
          </Chip>
        ))}
      </Group>

      <Group title={t({ en: "Duration", ka: "ხანგრძლივობა" })}>
        {(Object.keys(durationLabels) as DurationKey[]).map((k) => (
          <Chip key={k} active={f.duration.includes(k)} onClick={() => set({ duration: toggle(f.duration, k) })}>
            {t(durationLabels[k])}
          </Chip>
        ))}
      </Group>

      <Group title={t({ en: "Difficulty", ka: "სირთულე" })}>
        {(Object.keys(difficultyLabels) as DifficultyKey[]).map((k) => (
          <Chip
            key={k}
            active={f.difficulty.includes(k)}
            onClick={() => set({ difficulty: toggle(f.difficulty, k) })}
          >
            {t(difficultyLabels[k])}
          </Chip>
        ))}
      </Group>

      <Group title={t({ en: "Price range", ka: "ფასის დიაპაზონი" })}>
        <div className="w-full px-0.5">
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={50}
            value={f.maxPrice}
            disabled={!priceBounds.hasPrices}
            onChange={(e) => set({ maxPrice: Number(e.target.value) })}
            className="w-full accent-[hsl(var(--gold))] disabled:opacity-40"
            aria-label={t({ en: "Maximum price", ka: "მაქსიმალური ფასი" })}
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
            <span>${priceBounds.min}</span>
            <span className="font-medium text-gold">
              {priceBounds.hasPrices
                ? `$${f.maxPrice}`
                : t({ en: "All prices on request", ka: "ფასი შეთანხმებით" })}
            </span>
          </div>
        </div>
      </Group>

      <Group title={t({ en: "Best season", ka: "საუკეთესო სეზონი" })}>
        {(Object.keys(seasonLabels) as SeasonKey[]).map((k) => (
          <Chip key={k} active={f.seasons.includes(k)} onClick={() => set({ seasons: toggle(f.seasons, k) })}>
            {t(seasonLabels[k])}
          </Chip>
        ))}
      </Group>

      <Group title={t({ en: "Region", ka: "რეგიონი" })}>
        {filterRegions.map((r) => (
          <Chip key={r} active={f.regions.includes(r)} onClick={() => set({ regions: toggle(f.regions, r) })}>
            {localizeDestination(r, lang)}
          </Chip>
        ))}
      </Group>

      {!hideActivity && (
        <Group title={t({ en: "Activity type", ka: "აქტივობის ტიპი" })}>
          {(Object.keys(activityLabels) as CategorySlug[]).map((k) => (
            <Chip
              key={k}
              active={f.activities.includes(k)}
              onClick={() => set({ activities: toggle(f.activities, k) })}
            >
              {t(activityLabels[k])}
            </Chip>
          ))}
        </Group>
      )}

      <Group title={t({ en: "Tour type", ka: "ტურის ტიპი" })}>
        {(Object.keys(tourTypeLabels) as TourTypeKey[]).map((k) => (
          <Chip key={k} active={f.tourTypes.includes(k)} onClick={() => set({ tourTypes: toggle(f.tourTypes, k) })}>
            {t(tourTypeLabels[k])}
          </Chip>
        ))}
      </Group>

      <Group title={t({ en: "Special badges", ka: "სპეციალური ნიშნები" })}>
        <label className="flex items-center gap-2.5 text-xs text-muted-foreground cursor-pointer w-full py-1">
          <input
            type="checkbox"
            checked={f.familyFriendly}
            onChange={() => set({ familyFriendly: !f.familyFriendly })}
            className="accent-[hsl(var(--gold))] h-4 w-4 shrink-0"
          />
          <span>{t(badgeLabels.familyFriendly)}</span>
        </label>
        <label className="flex items-center gap-2.5 text-xs text-muted-foreground cursor-pointer w-full py-1">
          <input
            type="checkbox"
            checked={f.gmga}
            onChange={() => set({ gmga: !f.gmga })}
            className="accent-[hsl(var(--gold))] h-4 w-4 shrink-0"
          />
          <span>{t(badgeLabels.gmga)}</span>
        </label>
      </Group>
    </div>
  );
};

interface TourFiltersProps extends PanelProps {
  resultCount: number;
}

/** Desktop sticky sidebar + mobile drawer modal. */
export const TourFilters = ({ filters, onChange, hideActivity, resultCount }: TourFiltersProps) => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const count = useMemo(() => activeFilterCount(filters), [filters]);

  const header = (
    <div className="flex items-center justify-between gap-3 flex-1 min-w-0">
      <p className="font-serif text-xl text-foreground flex items-center gap-2">
        <SlidersHorizontal size={16} className="text-gold shrink-0" />
        {t({ en: "Filters", ka: "ფილტრები" })}
      </p>
      {count > 0 && (
        <button
          type="button"
          onClick={() => onChange({ ...emptyFilters })}
          className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground hover:text-gold transition-colors shrink-0"
        >
          {t({ en: "Clear all", ka: "გასუფთავება" })}
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl border border-border bg-card/80 backdrop-blur-md shadow-sm p-6 max-h-[calc(100vh-8rem)] overflow-y-auto">
          {header}
          <p className="mt-1 text-[11px] text-muted-foreground">
            {resultCount} {t({ en: resultCount === 1 ? "tour found" : "tours found", ka: "ტური ნაპოვნია" })}
          </p>
          <FilterPanel filters={filters} onChange={onChange} hideActivity={hideActivity} />
        </div>
      </aside>

      {/* Mobile trigger */}
      <div className="lg:hidden flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-gold/50 bg-card px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-gold shadow-xs"
        >
          <SlidersHorizontal size={14} />
          {t({ en: "Filters", ka: "ფილტრები" })}
          {count > 0 && (
            <span className="ml-0.5 rounded-full bg-gold px-2 py-0.5 text-[10px] font-semibold text-white">
              {count}
            </span>
          )}
        </button>
        {count > 0 && (
          <button
            type="button"
            onClick={() => onChange({ ...emptyFilters })}
            className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-border bg-card px-3.5 py-2 text-[11px] text-muted-foreground hover:text-foreground"
          >
            <X size={13} /> {t({ en: "Reset", ka: "გასუფთავება" })}
          </button>
        )}
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-[60] flex">
          <div className="absolute inset-0 bg-foreground/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative ml-auto flex h-full w-[90vw] max-w-sm flex-col bg-card border-l border-border overflow-x-hidden animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 shrink-0">
              {header}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t({ en: "Close filters", ka: "ფილტრების დახურვა" })}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-5 py-2">
              <FilterPanel filters={filters} onChange={onChange} hideActivity={hideActivity} />
            </div>
            <div className="border-t border-border bg-card px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shrink-0">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-gold w-full text-center"
              >
                {t({
                  en: `Show ${resultCount} ${resultCount === 1 ? "tour" : "tours"}`,
                  ka: `ჩვენება (${resultCount} ტური)`,
                })}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
