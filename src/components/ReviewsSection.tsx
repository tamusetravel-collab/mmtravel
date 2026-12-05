import { Star, ShieldCheck } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { getReviewSummary } from "@/data/reviews";


const Stars = ({ value, size = 14 }: { value: number; size?: number }) => (
  <span className="inline-flex items-center gap-0.5" aria-label={`${value} / 5`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={size}
        className={i <= Math.round(value) ? "text-gold fill-current" : "text-muted-foreground/40"}
      />
    ))}
  </span>
);

export const ReviewsSection = ({ slug }: { slug: string }) => {
  const { t, lang } = useLang();
  const summary = getReviewSummary(slug);
  

  return (
    <section>
      <p className="eyebrow mb-6">{t({ en: "Traveller reviews", ka: "მოგზაურების შეფასებები" })}</p>

      {/* Aggregate */}
      <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-md p-6 md:p-8 flex flex-col md:flex-row gap-8">
        <div className="text-center md:text-left md:w-48 shrink-0">
          <p className="font-serif text-5xl text-gold leading-none">{summary.average.toFixed(1)}</p>
          <div className="mt-3 flex justify-center md:justify-start">
            <Stars value={summary.average} size={16} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {t({ en: "based on", ka: "სულ" })} {summary.count}{" "}
            {t({ en: "reviews", ka: "შეფასება" })}
          </p>
        </div>
        <div className="flex-1 space-y-2">
          {summary.breakdown.map((b) => {
            const pct = summary.count ? (b.count / summary.count) * 100 : 0;
            return (
              <div key={b.stars} className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="w-8 shrink-0">{b.stars} ★</span>
                <span className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                  <span className="block h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
                </span>
                <span className="w-8 text-right">{b.count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review cards */}
      <div className="mt-6 grid md:grid-cols-2 gap-5">
        {summary.reviews.map((r) => (
          <article
            key={r.id}
            className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-gold/40 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-serif text-lg text-foreground">{r.author}</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground mt-1">
                  {r.country} · {r.date[lang]}
                </p>
              </div>
              {r.verified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-gold whitespace-nowrap">
                  <ShieldCheck size={11} />
                  {t({ en: "Verified", ka: "დადასტურებული" })}
                </span>
              )}
            </div>
            <div className="mt-3">
              <Stars value={r.rating} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{r.text[lang]}</p>
          </article>
        ))}
      </div>

    </section>
  );
};
