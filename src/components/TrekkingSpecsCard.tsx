import { CalendarRange, Compass, Mountain, Route, Tent, TrendingUp } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import type { TourSpecs } from "@/data/tourEditorial";

const FITNESS_LABELS: Record<1 | 2 | 3 | 4, { en: string; ka: string }> = {
  1: { en: "Easy · Beginner & Family Friendly", ka: "მარტივი · დამწყებთათვის და ოჯახებისთვის" },
  2: { en: "Moderate · Active Travelers", ka: "საშუალო · აქტიური მოგზაურებისთვის" },
  3: { en: "Challenging · Good Fitness Needed", ka: "მომთხოვნი · კარგი ფიზიკური ფორმა" },
  4: { en: "Hard · Expedition / Technical Level", ka: "რთული · ექსპედიციური / ტექნიკური" },
};

const DEFAULT_LABELS = [
  { en: "Total distance", ka: "მანძილი" },
  { en: "Max altitude", ka: "მაქს. სიმაღლე" },
  { en: "Elevation gain", ka: "სიმაღლის აკრეფა" },
  { en: "Best season", ka: "საუკეთესო პერიოდი" },
  { en: "Overnight style", ka: "განთავსება" },
] as const;

export const TrekkingSpecsCard = ({ specs }: { specs: TourSpecs }) => {
  const { t } = useLang();
  const labels = specs.labels ?? DEFAULT_LABELS;

  const items = [
    { icon: Route, label: t(labels[0]), value: t(specs.distance) },
    { icon: Mountain, label: t(labels[1]), value: t(specs.maxAltitude) },
    { icon: TrendingUp, label: t(labels[2]), value: t(specs.elevationGain) },
    { icon: CalendarRange, label: t(labels[3]), value: t(specs.bestWindow) },
    { icon: Tent, label: t(labels[4]), value: t(specs.stayStyle) },
  ];

  const clampedFitness = Math.min(4, Math.max(1, specs.fitnessLevel || 1)) as 1 | 2 | 3 | 4;

  return (
    <section>
      <p className="eyebrow mb-4">
        {t(specs.sectionHeading ?? { en: "Trail specifications", ka: "მარშრუტის ტექნიკური მონაცემები" })}
      </p>
      <div className="rounded-2xl border border-gold/25 bg-card/80 backdrop-blur-md p-6 md:p-7 shadow-sm space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border/80 bg-background/70 p-4 flex flex-col justify-between"
            >
              <item.icon size={16} className="text-gold" />
              <div className="mt-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-5 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Compass size={15} className="text-gold shrink-0" />
              <p className="text-xs font-semibold text-foreground">
                {t({ en: "Intensity & terrain level:", ka: "სირთულის დონე:" })}{" "}
                <span className="text-gold">{t(FITNESS_LABELS[clampedFitness])}</span>
              </p>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {t(specs.whoIsItFor)}
            </p>
          </div>

          <div
            className="flex items-center gap-1.5 shrink-0"
            aria-label={`${clampedFitness} / 4`}
          >
            {[1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={`h-2.5 w-7 rounded-full transition-colors ${
                  level <= clampedFitness ? "bg-gold" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
