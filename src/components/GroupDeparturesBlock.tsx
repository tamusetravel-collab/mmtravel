import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { useCurrency } from "@/i18n/CurrencyProvider";
import {
  DEPARTURE_MONTHS,
  groupDepartures,
  type DepartureMonth,
} from "@/data/groupDepartures";
import { getTourBySlug, siteConfig } from "@/data/tours";
import { localizeTour } from "@/data/toursKa";
import { getTourImage } from "@/data/images";
import { getRowAmount, getTourPriceForPax } from "@/data/pricing";
import { formatMoney } from "@/lib/formatPrice";
import { buildWhatsAppUrl } from "@/lib/booking";
import { TourImage } from "@/components/TourImage";

export const GroupDeparturesBlock = () => {
  const { lang, t } = useLang();
  const { currency } = useCurrency();
  const [selectedMonth, setSelectedMonth] = useState<DepartureMonth | "all">("all");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    selectedMonth === "all"
      ? showAll
        ? groupDepartures
        : groupDepartures.filter((d) => d.featuredOnHome)
      : groupDepartures.filter((d) => d.month === selectedMonth);

  return (
    <section id="group-departures" className="bg-background py-10 md:py-16 scroll-mt-24">
      <div className="container-luxe">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">
              {t({
                en: "Fixed Group Departures · Live Seat Status",
                ka: "ჯგუფური გასვლების კალენდარი · ლაივ ადგილები",
              })}
            </p>
            <h2 className="font-serif text-2xl leading-tight text-foreground sm:text-3xl md:text-5xl">
              {t({
                en: "Join an open group & split the cost",
                ka: "შეუერთდი ღია ჯგუფს და გაინაწილე ფასი",
              })}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t({
                en: "Traveling solo or as a couple? Reserve a spot on our scheduled summer departures - zero prepayment until the minimum group is confirmed.",
                ka: "მარტო ან წყვილად მოგზაურობ? ჩაეწერე დაგეგმილ ჯგუფურ გასვლებში - გადახდა არ გჭირდება, სანამ ჯგუფი არ დადასტურდება.",
              })}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DEPARTURE_MONTHS.map((m) => {
              const active = selectedMonth === m.key;
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setSelectedMonth(m.key)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-gold bg-gold text-white shadow-xs"
                      : "border-border bg-card text-foreground/80 hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  {t(m.label)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dep) => {
            const tour = getTourBySlug(dep.tourSlug);
            if (!tour) return null;
            const loc = localizeTour(tour, lang);
            const row = getTourPriceForPax(dep.tourSlug, dep.groupPricePax);
            const amount = row ? getRowAmount(row, currency).perPerson : null;
            const spotsLeft = Math.max(0, dep.maxSpots - dep.bookedSpots);
            const isFull = spotsLeft === 0;
            const isGuaranteed = dep.bookedSpots >= dep.minGroup;
            const neededToConfirm = Math.max(0, dep.minGroup - dep.bookedSpots);
            const fillPct = Math.min(100, Math.round((dep.bookedSpots / dep.maxSpots) * 100));

            const waHref = buildWhatsAppUrl(
              siteConfig.whatsapp,
              lang === "ka"
                ? `გამარჯობა MM Travel! მინდა შევუერთდე ჯგუფურ გასვლას: ${loc.title} (${dep.dateLabel.ka}).`
                : `Hello MM Travel! I would like to join the group departure: ${loc.title} (${dep.dateLabel.en}).`,
            );

            return (
              <div
                key={dep.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:border-gold/45 hover:shadow-md"
              >
                <div className="relative flex items-center gap-3.5 border-b border-border/70 p-4">
                  <Link
                    to={`/tours/${tour.slug}`}
                    className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-muted"
                  >
                    <TourImage
                      src={getTourImage(tour.slug, tour.featuredImage)}
                      alt={loc.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold/12 px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                        <Calendar size={11} />
                        {t(dep.dateLabel)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isFull
                            ? "bg-muted text-muted-foreground"
                            : isGuaranteed
                              ? "bg-emerald-600/12 text-emerald-700 dark:text-emerald-400"
                              : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                        }`}
                      >
                        {isFull
                          ? t({ en: "Full", ka: "შევსებულია" })
                          : isGuaranteed
                            ? t({ en: "Guaranteed", ka: "გარანტირებულია" })
                            : t({ en: "Open to Join", ka: "ჩაწერა ღიაა" })}
                      </span>
                    </div>
                    <Link
                      to={`/tours/${tour.slug}`}
                      className="mt-1.5 line-clamp-2 block font-serif text-base font-semibold leading-snug text-foreground hover:text-gold transition-colors"
                    >
                      {loc.title}
                    </Link>
                  </div>
                </div>

                {/* Live Seat Progress Bar */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <Users size={13} className="text-gold" />
                        {dep.bookedSpots} / {dep.maxSpots}{" "}
                        {t({ en: "registered", ka: "ჩაწერილია" })}
                      </span>
                      <span className="font-medium text-muted-foreground">
                        {spotsLeft}{" "}
                        {t({ en: "open", ka: "თავისუფალია" })}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isGuaranteed ? "bg-emerald-600" : "bg-gold"
                        }`}
                        style={{ width: `${fillPct}%` }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      {isGuaranteed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 size={12} />
                          {t({
                            en: "Minimum reached - departure confirmed!",
                            ka: "მინიმუმი შევსებულია - გასვლა გარანტირებულია!",
                          })}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} className="text-gold" />
                          {dep.bookedSpots === 0
                            ? t({
                                en: `Confirmed at min ${dep.minGroup} guests - no prepayment`,
                                ka: `დასტურდება მინ. ${dep.minGroup} კაცზე - წინასწარი გადახდის გარეშე`,
                              })
                            : t({
                                en: `${neededToConfirm} more guest${neededToConfirm === 1 ? "" : "s"} needed to guarantee`,
                                ka: `გარანტიისთვის საჭიროა კიდევ ${neededToConfirm} მონაწილე`,
                              })}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/70 pt-3.5">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        {t({ en: "Group rate", ka: "ჯგუფური ფასი" })}
                      </p>
                      <p className="text-base font-semibold text-foreground">
                        {amount !== null
                          ? `${formatMoney(amount, currency)} / ${t({ en: "pp", ka: "კაცი" })}`
                          : t({ en: "On request", ka: "მოთხოვნით" })}
                      </p>
                    </div>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-gold/90"
                    >
                      <MessageCircle size={13} />
                      {t({ en: "Join Group", ka: "ჩაწერა" })}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle all dates + honesty policy bar */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-border/80 bg-secondary/70 p-4 sm:flex-row sm:items-center">
          <p className="inline-flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold" />
            <span>
              {t({
                en: "Zero prepayment while a group is forming. Once confirmed (min 4 guests), secure your spot with a 20-30% deposit. If minimum isn't met 14 days before departure: free date switch, private upgrade, or 100% refund.",
                ka: "სანამ ჯგუფი გროვდება, წინასწარი გადახდა არ გჭირდება. დადასტურების შემდეგ (მინ. 4 კაცი) იხდით 20-30% ავანსს. თუ მინიმუმი არ შეგროვდა 14 დღით ადრე: უფასო გადატანა სხვა თარიღზე ან 100% უფასო გაუქმება.",
              })}
            </span>
          </p>
          {selectedMonth === "all" && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold hover:underline"
            >
              {showAll
                ? t({ en: "Show top 6 dates", ka: "მხოლოდ 6 თარიღი" })
                : t({
                    en: `All ${groupDepartures.length} dates`,
                    ka: `ყველა ${groupDepartures.length} თარიღი`,
                  })}
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
