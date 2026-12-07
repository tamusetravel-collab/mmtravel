import { CalendarRange, Compass, Mountain, Route, Tent, TrendingUp } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import type { TrekkingSpecs } from "@/data/trekkingEditorial";

const FITNESS_LABELS: Record<1 | 2 | 3 | 4, { en: string; ka: string }> = {
  1: { en: "Easy · Beginner & Family Friendly", ka: "მარტივი · დამწყებთათვის და ოჯახებისთვის" },
  2: { en: "Moderate · Active Hikers", ka: "საშუალო · აქტიური მოლაშქრეებისთვის" },
  3: { en: "Challenging · Good Fitness Needed", ka: "მომთხოვნი · კარგი ფიზიკური ფორმა" },
  4: { en: "Hard · Alpine Expedition Level", ka: "რთული · ალპური ექსპედიცია" },
};

export const TrekkingSpecsCard = ({ specs }: { specs: TrekkingSpecs }) => {
  const { t } = useLang();

  const items = [
    { icon: Route, label: t({ en: "Total distance", ka: "მანძილი" }), value: t(specs.distance) },
    { icon: Mountain, label: t({ en: "Max altitude", ka: "მაქს. სიმაღლე" }), value: t(specs.maxAltitude) },
    { icon: TrendingUp, label: t({ en: "Elevation gain", ka: "სიმაღლის აკრეფა" }), value: t(specs.elevationGain) },
    { icon: CalendarRange, label: t({ en: "Best season", ka: "საუკეთესო პერიოდი" }), value: t(specs.bestWindow) },
    { icon: Tent, label: t({ en: "Overnight style", ka: "განთავსება" }), value: t(specs.stayStyle) },
  ];

  return (
    <section>
      <p className="eyebrow mb-4">{t({ en: "Trail specifications", ka: "მარშრუტის ტექნიკური მონაცემები" })}</p>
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
                {t({ en: "Fitness & terrain level:", ka: "ფიზიკური სირთულე:" })}{" "}
                <span className="text-gold">{t(FITNESS_LABELS[specs.fitnessLevel])}</span>
              </p>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {t(specs.whoIsItFor)}
            </p>
          </div>

          <div
            className="flex items-center gap-1.5 shrink-0"
            aria-label={`${specs.fitnessLevel} / 4`}
          >
            {[1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={`h-2.5 w-7 rounded-full transition-colors ${
                  level <= specs.fitnessLevel ? "bg-gold" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
