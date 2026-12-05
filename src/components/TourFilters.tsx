import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import type { Tour } from "@/data/tours";
import { localizeDestination } from "@/data/toursKa";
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

export interface FilterState {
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

export const applyFilters = (list: Tour[], f: FilterState): Tour[] =>
  list.filter((tour) => {
    const m = getTourMeta(tour.slug);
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

export const activeFilterCount = (f: FilterState) =>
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
  <div className="py-5 border-b border-border/70 last:border-0">
    <p className="text-[10px] uppercase tracking-[0.24em] text-gold mb-3">{title}</p>
    <div className="-mx-1 flex gap-2 overflow-x-auto whitespace-nowrap px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:flex-wrap md:overflow-visible md:whitespace-normal md:px-0 md:pb-0">{children}</div>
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
    className={`shrink-0 min-h-[44px] md:min-h-0 px-3 py-1.5 text-xs rounded-full border transition-colors duration-200 ${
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
    <div>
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
        <div className="w-full">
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
            <span>USD {priceBounds.min}</span>
            <span className="text-gold">
              {priceBounds.hasPrices
                ? `USD ${f.maxPrice}`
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
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer w-full">
          <input
            type="checkbox"
            checked={f.familyFriendly}
            onChange={() => set({ familyFriendly: !f.familyFriendly })}
            className="accent-[hsl(var(--gold))] h-4 w-4"
          />
          {t(badgeLabels.familyFriendly)}
        </label>
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer w-full mt-2">
          <input
            type="checkbox"
            checked={f.gmga}
            onChange={() => set({ gmga: !f.gmga })}
            className="accent-[hsl(var(--gold))] h-4 w-4"
          />
          {t(badgeLabels.gmga)}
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
    <div className="flex items-center justify-between gap-3">
      <p className="font-serif text-xl text-foreground flex items-center gap-2">
        <SlidersHorizontal size={16} className="text-gold" />
        {t({ en: "Filters", ka: "ფილტრები" })}
      </p>
      {count > 0 && (
        <button
          type="button"
          onClick={() => onChange({ ...emptyFilters })}
          className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-gold transition-colors"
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
        <div className="sticky top-28 rounded-2xl border border-border bg-card/70 backdrop-blur-md shadow-sm p-6">
          {header}
          <p className="mt-1 text-[11px] text-muted-foreground">
            {resultCount} {t({ en: "tours found", ka: "ტური ნაპოვნია" })}
          </p>
          <FilterPanel filters={filters} onChange={onChange} hideActivity={hideActivity} />
        </div>
      </aside>

      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="lg:hidden inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card/70 backdrop-blur-md px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold"
      >
        <SlidersHorizontal size={14} />
        {t({ en: "Filters", ka: "ფილტრები" })}
        {count > 0 && <span className="ml-1 rounded-full bg-gold/20 px-2 py-0.5 text-[10px]">{count}</span>}
      </button>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-[60] flex">
          <div className="absolute inset-0 bg-foreground/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative ml-auto h-full w-[88%] max-w-sm bg-card border-l border-border overflow-y-auto p-6 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-2">
              {header}
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="text-muted-foreground">
                <X size={20} />
              </button>
            </div>
            <FilterPanel filters={filters} onChange={onChange} hideActivity={hideActivity} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn-gold w-full mt-6 text-center"
            >
              {t({ en: "Show", ka: "ჩვენება" })} {resultCount}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
