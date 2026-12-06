import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus, Users } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { getPricingTable } from "@/data/pricing";
import type { Tour } from "@/data/tours";

const HIGHLIGHT = 6;

export const TourPricing = ({ tour }: { tour: Tour }) => {
  const { t } = useLang();
  const rows = getPricingTable(tour.slug);
  const defaultParticipants = rows ? (rows.find((r) => r.participants === 2)?.participants ?? rows[0].participants) : 2;
  const [selectedPax, setSelectedPax] = useState<number>(defaultParticipants);

  if (tour.groupPriceLines) {
    const lines = t({ en: tour.groupPriceLines.en.join("\n"), ka: tour.groupPriceLines.ka.join("\n") }).split("\n");
    return (
      <section>
        <p className="eyebrow mb-6">{t({ en: "Group pricing", ka: "ფასები ჯგუფის მიხედვით" })}</p>
        <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
          <p className="text-xs text-muted-foreground mb-5">
            {t({
              en: "Private group rates — total price for your group (per-person cost decreases as group size grows).",
              ka: "ინდივიდუალური ჯგუფის ფასები — მითითებულია სრული ჯგუფის ღირებულება (მეტი მონაწილე = ნაკლები ფასი ერთ ადამიანზე).",
            })}
          </p>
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
          <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              {t({
                en: "Solo traveler or larger group? Message us for a tailored quote.",
                ka: "სოლო მოგზაური ხართ ან უფრო დიდი ჯგუფი? მოგვწერეთ ინდივიდუალური შეთავაზებისთვის.",
              })}
            </p>
            <Link to={`/book?tour=${tour.slug}`} className="btn-gold !py-2.5 !px-5 inline-flex items-center gap-2 shrink-0">
              {t({ en: "Request dates", ka: "თარიღის მოთხოვნა" })} <ArrowRight size={14} />
            </Link>
          </div>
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
                    ${tier.perPersonUsd.toLocaleString("en-US")} / {t({ en: "person", ka: "ადამიანი" })}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  if (!rows) return null;
  const minPax = rows[0].participants;
  const maxPax = rows[rows.length - 1].participants;
  const activeRow = rows.find((r) => r.participants === selectedPax) ?? rows[0];
  const from = Math.min(...rows.map((r) => r.perPersonUsd));
  const guidesLabel = (g: number) => t({ en: g === 1 ? "1 guide" : `${g} guides`, ka: `${g} გიდი` });

  const stepPax = (delta: number) => {
    const idx = rows.findIndex((r) => r.participants === activeRow.participants);
    const next = rows[Math.min(rows.length - 1, Math.max(0, idx + delta))];
    if (next) setSelectedPax(next.participants);
  };

  return (
    <section>
      <p className="eyebrow mb-6">{t({ en: "Interactive price calculator", ka: "ფასის კალკულატორი" })}</p>
      <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
        {/* Interactive group size calculator */}
        <div className="rounded-xl border border-gold/25 bg-background/80 p-5 md:p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-2">
                {t({ en: "Select your group size", ka: "აირჩიეთ ჯგუფის ზომა" })}
              </p>
              <div className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => stepPax(-1)}
                  disabled={activeRow.participants <= minPax}
                  aria-label={t({ en: "Decrease guests", ka: "რაოდენობის შემცირება" })}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-gold disabled:opacity-35 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-[110px] text-center font-serif text-2xl text-foreground">
                  {activeRow.participants} {t({ en: activeRow.participants === 1 ? "guest" : "guests", ka: "ადამიანი" })}
                </span>
                <button
                  type="button"
                  onClick={() => stepPax(1)}
                  disabled={activeRow.participants >= maxPax}
                  aria-label={t({ en: "Increase guests", ka: "რაოდენობის გაზრდა" })}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-gold disabled:opacity-35 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {guidesLabel(activeRow.guides)} · {t({ en: `Lowest rate: $${from}/person (${maxPax} guests)`, ka: `ყველაზე დაბალი ფასი: $${from}/ადამიანზე (${maxPax} ადამიანი)` })}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="font-serif text-4xl md:text-5xl text-gold leading-none">
                ${activeRow.perPersonUsd.toLocaleString("en-US")}
                <span className="text-sm text-muted-foreground font-sans"> / {t({ en: "person", ka: "ადამიანი" })}</span>
              </p>
              <p className="mt-1.5 text-sm text-foreground/80">
                {t({ en: "Group total:", ka: "ჯგუფის ჯამი:" })}{" "}
                <strong className="font-semibold">${activeRow.totalUsd.toLocaleString("en-US")} USD</strong>
              </p>
              <Link
                to={`/book?tour=${tour.slug}&guests=${activeRow.participants}`}
                className="btn-gold mt-4 inline-flex items-center gap-2 !py-2.5 !px-5"
              >
                {t({
                  en: `Book for ${activeRow.participants} ${activeRow.participants === 1 ? "guest" : "guests"}`,
                  ka: `დაჯავშნა (${activeRow.participants} ადამიანი)`,
                })}{" "}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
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
              const hl = r.participants === activeRow.participants;
              const popular = r.participants === HIGHLIGHT;
              return (
                <tr
                  key={r.participants}
                  onClick={() => setSelectedPax(r.participants)}
                  className={`cursor-pointer border-b border-border/50 last:border-0 transition-colors ${hl ? "bg-gold/15" : "hover:bg-gold/5"}`}
                >
                  <td className="py-3 pl-2 text-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Users size={14} className="text-gold" /> {r.participants}
                      {popular && <span className="text-[10px] uppercase tracking-wider text-gold">{t({ en: "Popular", ka: "პოპულარული" })}</span>}
                    </span>
                  </td>
                  <td className="py-3 text-muted-foreground">{guidesLabel(r.guides)}</td>
                  <td className="py-3 text-right font-serif text-lg text-gold">${r.perPersonUsd.toLocaleString("en-US")}</td>
                  <td className="py-3 pr-2 text-right text-muted-foreground">${r.totalUsd.toLocaleString("en-US")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Mobile cards */}
        <div className="sm:hidden grid grid-cols-2 gap-3">
          {rows.map((r) => {
            const hl = r.participants === activeRow.participants;
            return (
              <button
                type="button"
                key={r.participants}
                onClick={() => setSelectedPax(r.participants)}
                className={`text-left rounded-xl border p-4 transition-colors ${hl ? "border-gold bg-gold/15" : "border-border"}`}
              >
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Users size={12} className="text-gold" /> {r.participants} · {guidesLabel(r.guides)}
                </p>
                <p className="font-serif text-2xl text-gold mt-1">${r.perPersonUsd.toLocaleString("en-US")}</p>
                <p className="text-[11px] text-muted-foreground">
                  {t({ en: "Total", ka: "ჯამი" })} ${r.totalUsd.toLocaleString("en-US")}
                </p>
              </button>
            );
          })}
        </div>

        <ul className="mt-6 space-y-1.5 text-xs text-muted-foreground">
          <li>- {t({ en: "Prices are per person in USD and depend on your private group size (click any row to select).", ka: "ფასები მითითებულია ერთ ადამიანზე, აშშ დოლარში, არჩეული ჯგუფის ზომის მიხედვით." })}</li>
          <li>- {t({ en: "Horse riding and horse transport are available on request and quoted separately.", ka: "ცხენით გასეირნება და ბარგის ცხენით გადატანა - მოთხოვნისამებრ, ცალკე ფასით." })}</li>
        </ul>
      </div>
    </section>
  );
};
