import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Compass, MapPin, Search } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { activityLabels, type CategorySlug } from "@/data/tourMeta";

const activities: CategorySlug[] = [
  "trekking",
  "ski-tour",
  "mountain-expeditions",
  "overland-tours",
  "rafting",
  "canyoning",
  "cultural-wine-tours",
];

const regions = ["Kazbegi", "Svaneti", "Tusheti", "Racha", "Kakheti"] as const;

const regionLabels: Record<string, { en: string; ka: string }> = {
  Kazbegi: { en: "Kazbegi", ka: "ყაზბეგი" },
  Svaneti: { en: "Svaneti", ka: "სვანეთი" },
  Tusheti: { en: "Tusheti", ka: "თუშეთი" },
  Racha: { en: "Racha", ka: "რაჭა" },
  Kakheti: { en: "Kakheti", ka: "კახეთი" },
};

export const HeroSearch = () => {
  const { t } = useLang();
  const navigate = useNavigate();
  const [activity, setActivity] = useState("");
  const [region, setRegion] = useState("");

  const submit = () => {
    const params = new URLSearchParams();
    if (activity) params.set("activity", activity);
    if (region) params.set("region", region);
    const qs = params.toString();
    navigate(qs ? `/tours?${qs}` : "/tours");
  };

  const selectClass =
    "w-full appearance-none bg-transparent text-sm md:text-[15px] text-white placeholder:text-white/60 focus:outline-none [&>option]:text-foreground";

  return (
    <div className="w-full max-w-3xl rounded-2xl border border-white/25 bg-white/10 p-3 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.55)] backdrop-blur-xl md:p-4">
      <div className="grid gap-2 md:grid-cols-[1fr_1fr_auto] md:gap-3">
        <label className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-4 py-3 transition-colors focus-within:border-gold/70">
          <Compass size={16} className="shrink-0 text-gold" />
          <span className="sr-only">{t({ en: "Activity", ka: "აქტივობა" })}</span>
          <select value={activity} onChange={(e) => setActivity(e.target.value)} className={selectClass}>
            <option value="">{t({ en: "All activities", ka: "ყველა აქტივობა" })}</option>
            {activities.map((a) => (
              <option key={a} value={a}>
                {t(activityLabels[a])}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-4 py-3 transition-colors focus-within:border-gold/70">
          <MapPin size={16} className="shrink-0 text-gold" />
          <span className="sr-only">{t({ en: "Region", ka: "რეგიონი" })}</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)} className={selectClass}>
            <option value="">{t({ en: "All regions", ka: "ყველა რეგიონი" })}</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {t(regionLabels[r])}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={submit}
          className="group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-all hover:brightness-110"
          style={{ background: "var(--gradient-gold)" }}
        >
          <Search size={14} />
          {t({ en: "Find Adventures", ka: "მოძებნე ტური" })}
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
