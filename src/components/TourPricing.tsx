import { Users } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { getPricingTable } from "@/data/pricing";
import type { Tour } from "@/data/tours";
import { openRegistration } from "@/components/RegistrationModal";

const HIGHLIGHT = 6;

export const TourPricing = ({ tour }: { tour: Tour }) => {
  const { t } = useLang();

  if (tour.groupPriceLines) {
    const lines = t({ en: tour.groupPriceLines.en.join("\n"), ka: tour.groupPriceLines.ka.join("\n") }).split("\n");
    return (
      <section>
        <p className="eyebrow mb-6">{t({ en: "Group pricing", ka: "ფასები ჯგუფის მიხედვით" })}</p>
        <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
          <ul className="divide-y divide-border">
            {lines.map((line) => {
              const [size, ...rest] = line.split(" - ");
              return (
                <li key={line} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0 text-sm">
                  <span className="text-muted-foreground">{size}</span>
                  <span className="text-right font-medium text-foreground">{rest.join(" - ")}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  if (tour.pricingTiers?.length) {
    return (
      <section>
        <p className="eyebrow mb-6">{t({ en: "Group pricing", ka: "ფასები ჯგუფის მიხედვით" })}</p>
        <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
          <ul className="divide-y divide-border">
            {tour.pricingTiers.map((tier) => {
              const groupSize = tier.minParticipants === tier.maxParticipants
                ? `${tier.minParticipants}`
                : `${tier.minParticipants}-${tier.maxParticipants}`;
              return (
                <li key={groupSize} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0 text-sm">
                  <span className="text-muted-foreground">
                    {groupSize} {t({ en: "people", ka: "ადამიანი" })}
                  </span>
                  <span className="text-right font-medium text-foreground whitespace-nowrap">
                    {tier.perPersonUsd.toLocaleString("en-US")} USD / {t({ en: "person", ka: "ადამიანი" })}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  const rows = getPricingTable(tour.slug);
  if (!rows) return null;
  const from = Math.min(...rows.map((r) => r.perPersonUsd));
  const guidesLabel = (g: number) => t({ en: g === 1 ? "1 guide" : `${g} guides`, ka: `${g} გიდი` });

  return (
    <section>
      <p className="eyebrow mb-6">{t({ en: "Group pricing", ka: "ფასები ჯგუფის მიხედვით" })}</p>
      <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{t({ en: "From", ka: "დან" })}</p>
            <p className="font-serif text-5xl text-gold leading-tight">
              ${from}
              <span className="text-base text-muted-foreground font-sans"> / {t({ en: "person", ka: "ერთ ადამიანზე" })}</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground max-w-md">
              {t({
                en: "The final price per person depends on your group size.",
                ka: "საბოლოო ფასი ერთ ადამიანზე დამოკიდებულია ჯგუფის ზომაზე.",
              })}
            </p>
          </div>
          <button type="button" onClick={() => openRegistration()} className="btn-gold shrink-0">
            {t({ en: "Enquire / book", ka: "დაჯავშნა" })}
          </button>
        </div>

        {/* Desktop table */}
        <table className="hidden sm:table w-full text-sm">
          <thead>
            <tr className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground border-b border-border">
              <th className="text-left font-medium py-3">{t({ en: "Participants", ka: "მონაწილე" })}</th>
              <th className="text-left font-medium py-3">{t({ en: "Guides", ka: "გიდები" })}</th>
              <th className="text-right font-medium py-3">{t({ en: "Per person", ka: "ერთ ადამიანზე" })}</th>
              <th className="text-right font-medium py-3">{t({ en: "Group total", ka: "ჯგუფის ჯამი" })}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const hl = r.participants === HIGHLIGHT;
              return (
                <tr key={r.participants} className={`border-b border-border/50 last:border-0 ${hl ? "bg-gold/10" : ""}`}>
                  <td className="py-3 pl-2 text-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Users size={14} className="text-gold" /> {r.participants}
                      {hl && <span className="text-[10px] uppercase tracking-wider text-gold">{t({ en: "Popular", ka: "პოპულარული" })}</span>}
                    </span>
                  </td>
                  <td className="py-3 text-muted-foreground">{guidesLabel(r.guides)}</td>
                  <td className="py-3 text-right font-serif text-lg text-gold">${r.perPersonUsd}</td>
                  <td className="py-3 pr-2 text-right text-muted-foreground">${r.totalUsd.toLocaleString("en-US")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Mobile cards */}
        <div className="sm:hidden grid grid-cols-2 gap-3">
          {rows.map((r) => (
            <div key={r.participants} className={`rounded-xl border p-4 ${r.participants === HIGHLIGHT ? "border-gold/50 bg-gold/10" : "border-border"}`}>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Users size={12} className="text-gold" /> {r.participants} · {guidesLabel(r.guides)}
              </p>
              <p className="font-serif text-2xl text-gold mt-1">${r.perPersonUsd}</p>
              <p className="text-[11px] text-muted-foreground">
                {t({ en: "Total", ka: "ჯამი" })} ${r.totalUsd.toLocaleString("en-US")}
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-6 space-y-1.5 text-xs text-muted-foreground">
          <li>- {t({ en: "Prices are per person in USD and are calculated for the selected group size.", ka: "ფასები მითითებულია ერთ ადამიანზე, აშშ დოლარში, არჩეული ჯგუფის ზომის მიხედვით." })}</li>
          <li>- {t({ en: "Horse riding and horse transport are available on request and quoted separately.", ka: "ცხენით გასეირნება და ბარგის ცხენით გადატანა - მოთხოვნისამებრ, ცალკე ფასით." })}</li>
        </ul>
      </div>
    </section>
  );
};
