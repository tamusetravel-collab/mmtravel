import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Calendar, Compass, MapPin, Search } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { activityLabels, seasonLabels, type CategorySlug, type SeasonKey } from "@/data/tourMeta";
import { DEPARTURE_CITIES } from "@/components/TourFilters";

const activities: CategorySlug[] = [
  "trekking",
  "ski-tour",
  "mountain-expeditions",
  "overland-tours",
  "rafting",
  "canyoning",
  "speleology",
  "cultural-wine-tours",
];

const seasons: SeasonKey[] = ["spring", "summer", "autumn", "winter"];

export const HeroSearch = () => {
  const { t } = useLang();
  const navigate = useNavigate();
  const [activity, setActivity] = useState("");
  const [city, setCity] = useState("");
  const [season, setSeason] = useState("");

  const submit = () => {
    if (activity === "speleology" && !city && !season) {
      navigate("/adventures/speleology");
      return;
    }
    const params = new URLSearchParams();
    if (activity) params.set("activity", activity);
    if (city) params.set("city", city);
    if (season) params.set("season", season);
    const qs = params.toString();
    navigate(qs ? `/tours?${qs}` : "/tours");
  };

  const selectClass =
    "w-full min-w-0 appearance-none bg-transparent text-sm text-white focus:outline-none [&>option]:bg-card [&>option]:text-foreground cursor-pointer";

  return (
    <div className="w-full max-w-4xl rounded-2xl border border-white/25 bg-black/55 p-2.5 sm:p-3 shadow-[0_24px_64px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto]">
        <label className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 transition-colors focus-within:border-amber-300">
          <Compass size={16} className="shrink-0 text-amber-300" />
          <span className="sr-only">{t({ en: "Activity", ka: "აქტივობა" })}</span>
          <select value={activity} onChange={(e) => setActivity(e.target.value)} className={selectClass}>
            <option value="">{t({ en: "All 8 activities", ka: "ყველა აქტივობა" })}</option>
            {activities.map((a) => (
              <option key={a} value={a}>
                {t(activityLabels[a])}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 transition-colors focus-within:border-amber-300">
          <MapPin size={16} className="shrink-0 text-amber-300" />
          <span className="sr-only">{t({ en: "Departure city", ka: "გასვლის ქალაქი" })}</span>
          <select value={city} onChange={(e) => setCity(e.target.value)} className={selectClass}>
            <option value="">{t({ en: "Any departure city", ka: "ნებისმიერი ქალაქიდან" })}</option>
            {DEPARTURE_CITIES.map((c) => (
              <option key={c.key} value={c.key}>
                {t({ en: `From ${c.label.en}`, ka: `${c.label.ka}დან` })}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 transition-colors focus-within:border-amber-300">
          <Calendar size={16} className="shrink-0 text-amber-300" />
          <span className="sr-only">{t({ en: "Season", ka: "სეზონი" })}</span>
          <select value={season} onChange={(e) => setSeason(e.target.value)} className={selectClass}>
            <option value="">{t({ en: "Any season", ka: "ნებისმიერი სეზონი" })}</option>
            {seasons.map((s) => (
              <option key={s} value={s}>
                {t(seasonLabels[s])}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={submit}
          className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:brightness-110 active:scale-[0.99] sm:col-span-2 lg:col-span-1"
          style={{ background: "var(--gradient-gold)" }}
        >
          <Search size={14} />
          {t({ en: "Find Tours", ka: "ძებნა" })}
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};
