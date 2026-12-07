import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Plus, Truck, Users } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { useCurrency } from "@/i18n/CurrencyProvider";
import { CurrencySwitcher } from "@/components/CurrencySwitcher";
import {
  convertAmount,
  getPricingTable,
  getRowAmount,
  getTourPriceForPax,
  getTourPricingInput,
  type PriceSelection,
} from "@/data/pricing";
import { formatMoney } from "@/lib/formatPrice";
import type { Tour } from "@/data/tours";

const HIGHLIGHT = 6;

export const TourPricing = ({ tour }: { tour: Tour }) => {
  const { t, lang } = useLang();
  const { currency } = useCurrency();

  const input = getTourPricingInput(tour.slug);
  const minPax = input?.minGroup ?? 2;
  const maxPax = input?.maxGroup ?? 18;

  const [selectedPax, setSelectedPax] = useState<number>(minPax);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    input?.variants?.[0]?.id,
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [withoutGuide, setWithoutGuide] = useState<boolean>(false);
  const [withHorse, setWithHorse] = useState<boolean>(Boolean(input?.includedHorseDays));

  const activeVariant = input?.variants?.find((v) => v.id === selectedVariantId) ?? input?.variants?.[0];

  const handleSelectVariant = (variantId: string) => {
    setSelectedVariantId(variantId);
    const v = input?.variants?.find((x) => x.id === variantId);
    if (v?.usesHorse) {
      setWithHorse(true);
    } else if (input?.variants?.some((x) => x.usesHorse)) {
      setWithHorse(false);
    }
  };

  const selection: PriceSelection = useMemo(
    () => ({
      variantId: selectedVariantId,
      addonIds: selectedAddonIds,
      withoutGuide,
      withHorse,
    }),
    [selectedVariantId, selectedAddonIds, withoutGuide, withHorse],
  );

  const rows = useMemo(
    () => getPricingTable(tour.slug, selection),
    [tour.slug, selection],
  );

  const activeRow = useMemo(
    () => getTourPriceForPax(tour.slug, selectedPax, selection),
    [tour.slug, selectedPax, selection],
  );

  // Preserve Canyoning / static groupPriceLines untouched
  if (tour.groupPriceLines) {
    const lines = t({
      en: tour.groupPriceLines.en.join("\n"),
      ka: tour.groupPriceLines.ka.join("\n"),
    }).split("\n");
    return (
      <section>
        <p className="eyebrow mb-6">{t({ en: "Group pricing", ka: "ფასები ჯგუფის მიხედვით" })}</p>
        <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
          <p className="text-xs text-muted-foreground mb-5">
            {t({
              en: "Private group rates - total price for your group (per-person cost decreases as group size grows).",
              ka: "ინდივიდუალური ჯგუფის ფასები - მითითებულია სრული ჯგუფის ღირებულება (მეტი მონაწილე = ნაკლები ფასი ერთ ადამიანზე).",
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

  // Static tier list for non-trekking tours (e.g. Racha Ghebi, 10-Day Grand Georgia)
  if (tour.pricingTiers?.length) {
    return (
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <p className="eyebrow">{t({ en: "Group pricing", ka: "ფასები ჯგუფის მიხედვით" })}</p>
          <CurrencySwitcher variant="inline" />
        </div>
        <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
          <ul className="divide-y divide-border">
            {tour.pricingTiers.map((tier) => {
              const groupSize =
                tier.minParticipants === tier.maxParticipants
                  ? `${tier.minParticipants}`
                  : `${tier.minParticipants}-${tier.maxParticipants}`;
              const converted = convertAmount(tier.perPersonUsd, "USD", currency);
              return (
                <li key={groupSize} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0 text-sm">
                  <span className="text-muted-foreground">
                    {groupSize} {t({ en: "people", ka: "ადამიანი" })}
                  </span>
                  <span className="text-right font-medium text-foreground whitespace-nowrap">
                    {formatMoney(converted, currency)} / {t({ en: "person", ka: "ადამიანი" })}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  if (!input || !rows || !activeRow) return null;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const activeMoney = getRowAmount(activeRow, currency);
  const lowestInSelection = Math.min(...rows.map((r) => getRowAmount(r, currency).perPerson));
  const guidesLabel = (g: number) =>
    g === 0
      ? t({ en: "No guide (Self-Guided)", ka: "გიდის გარეშე" })
      : t({ en: g === 1 ? "1 guide" : `${g} guides`, ka: `${g} გიდი` });

  // Check if "Without guide" actually changes price for current selection (e.g. Koruldi hike-only keeps guide)
  const rowWithGuide = getTourPriceForPax(tour.slug, selectedPax, { ...selection, withoutGuide: false });
  const rowWithoutGuide = getTourPriceForPax(tour.slug, selectedPax, { ...selection, withoutGuide: true });
  const canToggleGuide = Boolean(input.allowWithoutGuide && rowWithoutGuide?.withoutGuide);
  const guideSavings =
    rowWithGuide && rowWithoutGuide
      ? getRowAmount(rowWithGuide, currency).perPerson - getRowAmount(rowWithoutGuide, currency).perPerson
      : 0;

  // Horse toggle availability (for all horse-capable tours except variant-only Koruldi where variant already selects horse)
  const showHorseToggle = Boolean(input.allowsHorse && (input.includedHorseDays || input.optionalHorseDays));
  const rowWithHorse = showHorseToggle
    ? getTourPriceForPax(tour.slug, selectedPax, { ...selection, withHorse: true })
    : null;
  const rowWithoutHorse = showHorseToggle
    ? getTourPriceForPax(tour.slug, selectedPax, { ...selection, withHorse: false })
    : null;
  const horseDelta =
    rowWithHorse && rowWithoutHorse
      ? getRowAmount(rowWithHorse, currency).perPerson - getRowAmount(rowWithoutHorse, currency).perPerson
      : 0;

  const activeAddonLabels = (input.addons ?? [])
    .filter((a) => selectedAddonIds.includes(a.id))
    .map((a) => a.label[lang]);

  const bookingSummaryParts = [
    activeVariant ? `${input.variantLabel?.[lang] ?? (lang === "ka" ? "ვარიანტი" : "Option")}: ${activeVariant.label[lang]}` : "",
    activeRow.withoutGuide
      ? lang === "ka"
        ? "გიდის გარეშე (Self-Guided)"
        : "Without guide (Self-Guided)"
      : lang === "ka"
        ? `GMGA გიდით (${activeRow.guides})`
        : `With GMGA guide (${activeRow.guides})`,
    showHorseToggle
      ? activeRow.withHorse
        ? lang === "ka"
          ? "ცხენით"
          : "With horse support"
        : lang === "ka"
          ? "ცხენის გარეშე"
          : "Without horse"
      : "",
    activeAddonLabels.length
      ? `${lang === "ka" ? "დამატებითი სერვისები" : "Add-ons"}: ${activeAddonLabels.join(", ")}`
      : "",
    `${lang === "ka" ? "გამოთვლილი ფასი" : "Estimated price"}: ${formatMoney(activeMoney.perPerson, currency)}/${lang === "ka" ? "ადამ." : "pp"} (${lang === "ka" ? "ჯამი" : "Total"}: ${formatMoney(activeMoney.total, currency)})`,
  ].filter(Boolean);

  const bookUrl = `/book?tour=${tour.slug}&guests=${activeRow.participants}&summary=${encodeURIComponent(
    bookingSummaryParts.join(" | "),
  )}`;

  const getAddonDelta = (addonId: string): number => {
    const without = getTourPriceForPax(tour.slug, selectedPax, {
      ...selection,
      addonIds: selectedAddonIds.filter((x) => x !== addonId),
    });
    const withAddon = getTourPriceForPax(tour.slug, selectedPax, {
      ...selection,
      addonIds: Array.from(new Set([...selectedAddonIds, addonId])),
    });
    if (!without || !withAddon) return 0;
    return getRowAmount(withAddon, currency).perPerson - getRowAmount(without, currency).perPerson;
  };

  return (
    <section id="price-calculator">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="eyebrow">{t({ en: "Interactive price calculator", ka: "ფასის კალკულატორი" })}</p>
        <CurrencySwitcher variant="inline" />
      </div>

      <div className="rounded-2xl border border-gold/20 bg-card/70 backdrop-blur-md p-6 md:p-8">
        {/* Interactive controls card */}
        <div className="rounded-xl border border-gold/25 bg-background/80 p-5 md:p-6 mb-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-2">
                {t({ en: "Select your group size", ka: "აირჩიეთ მონაწილეთა რაოდენობა" })}
              </p>
              <div className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPax((p) => Math.max(minPax, p - 1))}
                  disabled={selectedPax <= minPax}
                  aria-label={t({ en: "Decrease guests", ka: "რაოდენობის შემცირება" })}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-gold disabled:opacity-35 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-[120px] text-center font-serif text-2xl text-foreground">
                  {activeRow.participants}{" "}
                  {t({ en: activeRow.participants === 1 ? "guest" : "guests", ka: "ადამიანი" })}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPax((p) => Math.min(maxPax, p + 1))}
                  disabled={selectedPax >= maxPax}
                  aria-label={t({ en: "Increase guests", ka: "რაოდენობის გაზრდა" })}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-gold disabled:opacity-35 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>{guidesLabel(activeRow.guides)}</span>
                <span>·</span>
                <span>
                  {t({
                    en: `From ${formatMoney(lowestInSelection, currency)}/person (${maxPax} guests)`,
                    ka: `${formatMoney(lowestInSelection, currency)}-დან/ადამ. (${maxPax} ადამიანი)`,
                  })}
                </span>
              </div>

              {activeRow.transportMode && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] text-gold">
                  <Truck size={12} />
                  {t({ en: "Mountain transport:", ka: "სამთო ტრანსპორტი:" })} {t(activeRow.transportMode)}
                </p>
              )}
            </div>

            <div className="sm:text-right">
              <p className="font-serif text-4xl md:text-5xl text-gold leading-none">
                {formatMoney(activeMoney.perPerson, currency)}
                <span className="text-sm text-muted-foreground font-sans">
                  {" "}
                  / {t({ en: "person", ka: "ადამიანი" })}
                </span>
              </p>
              <p className="mt-1.5 text-sm text-foreground/80">
                {t({ en: "Group total:", ka: "ჯგუფის ჯამი:" })}{" "}
                <strong className="font-semibold">
                  {formatMoney(activeMoney.total, currency)}
                </strong>
              </p>
              <Link
                to={bookUrl}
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

          {/* Tour mode / difficulty / departure variant selector */}
          {input.variants && input.variants.length > 0 && (
            <div className="pt-5 border-t border-border/70">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                {t(input.variantLabel ?? { en: "Tour option", ka: "ტურის სპეციფიკა" })}
              </p>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {input.variants.map((variant) => {
                  const isActive = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => handleSelectVariant(variant.id)}
                      className={`text-left rounded-xl border p-3.5 transition-all ${
                        isActive
                          ? "border-gold bg-gold/15 text-foreground shadow-sm"
                          : "border-border bg-card/60 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                      }`}
                    >
                      <p className={`text-xs font-semibold leading-snug ${isActive ? "text-gold" : "text-foreground"}`}>
                        {t(variant.label)}
                      </p>
                      {variant.description && (
                        <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                          {t(variant.description)}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Package toggles: Without guide & Without/With horse */}
          {(canToggleGuide || showHorseToggle) && (
            <div className="pt-5 border-t border-border/70">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                {t({ en: "Customize package", ka: "პაკეტის მორგება" })}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {canToggleGuide && (
                  <button
                    type="button"
                    onClick={() => setWithoutGuide((v) => !v)}
                    aria-pressed={withoutGuide}
                    className={`flex items-start justify-between gap-3 text-left rounded-xl border p-3.5 transition-all ${
                      withoutGuide
                        ? "border-gold bg-gold/15 text-foreground"
                        : "border-border bg-card/50 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          withoutGuide
                            ? "border-gold bg-gold text-black"
                            : "border-muted-foreground/40 bg-transparent"
                        }`}
                      >
                        {withoutGuide && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-foreground leading-snug">
                          {t({ en: "Without guide (Self-Guided)", ka: "გიდის გარეშე (Self-Guided)" })}
                        </span>
                        <span className="block mt-0.5 text-[11px] text-muted-foreground">
                          {t({
                            en: "Removes GMGA guide fee & guide accommodation",
                            ka: "აკლდება GMGA გიდის მომსახურება და ხარჯი",
                          })}
                        </span>
                      </span>
                    </span>
                    {guideSavings > 0 && (
                      <span className="shrink-0 text-xs font-semibold text-emerald-500 whitespace-nowrap">
                        -{formatMoney(guideSavings, currency)}/{t({ en: "pp", ka: "ადამ." })}
                      </span>
                    )}
                  </button>
                )}

                {showHorseToggle && (
                  <button
                    type="button"
                    onClick={() => setWithHorse((v) => !v)}
                    aria-pressed={!withHorse}
                    className={`flex items-start justify-between gap-3 text-left rounded-xl border p-3.5 transition-all ${
                      !withHorse
                        ? "border-gold bg-gold/15 text-foreground"
                        : "border-border bg-card/50 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          !withHorse
                            ? "border-gold bg-gold text-black"
                            : "border-muted-foreground/40 bg-transparent"
                        }`}
                      >
                        {!withHorse && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-foreground leading-snug">
                          {t({ en: "Without horse support", ka: "ცხენის გარეშე" })}
                        </span>
                        <span className="block mt-0.5 text-[11px] text-muted-foreground">
                          {withHorse
                            ? t({
                                en: "Horse included - click to remove horse cost",
                                ka: "ცხენი ჩართულია - მონიშნეთ ცხენის ამოსაღებად",
                              })
                            : t({
                                en: "Uncheck to add luggage / riding horse",
                                ka: "მოხსენით პტიჩკა ცხენის დასამატებლად",
                              })}
                        </span>
                      </span>
                    </span>
                    {horseDelta > 0 && (
                      <span
                        className={`shrink-0 text-xs font-semibold whitespace-nowrap ${
                          withHorse ? "text-emerald-500" : "text-gold"
                        }`}
                      >
                        {withHorse ? "-" : "+"}
                        {formatMoney(horseDelta, currency)}/{t({ en: "pp", ka: "ადამ." })}
                      </span>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Optional add-ons (gear rental, meals) */}
          {input.addons && input.addons.length > 0 && (
            <div className="pt-5 border-t border-border/70">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                {t({ en: "Optional extras", ka: "დამატებითი სერვისები" })}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {input.addons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  const delta = getAddonDelta(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`flex items-start justify-between gap-3 text-left rounded-xl border p-3.5 transition-all ${
                        checked
                          ? "border-gold bg-gold/12 text-foreground"
                          : "border-border bg-card/50 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                      }`}
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            checked
                              ? "border-gold bg-gold text-black"
                              : "border-muted-foreground/40 bg-transparent"
                          }`}
                        >
                          {checked && <Check size={11} strokeWidth={3} />}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-medium text-foreground leading-snug">
                            {t(addon.label)}
                          </span>
                          {addon.description && (
                            <span className="block mt-0.5 text-[11px] text-muted-foreground">
                              {t(addon.description)}
                            </span>
                          )}
                        </span>
                      </span>
                      {delta > 0 && (
                        <span className="shrink-0 text-xs font-semibold text-gold whitespace-nowrap">
                          +{formatMoney(delta, currency)}/{t({ en: "pp", ka: "ადამ." })}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Desktop quick-select tier table */}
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
              const m = getRowAmount(r, currency);
              return (
                <tr
                  key={r.participants}
                  onClick={() => setSelectedPax(r.participants)}
                  className={`cursor-pointer border-b border-border/50 last:border-0 transition-colors ${
                    hl ? "bg-gold/15" : "hover:bg-gold/5"
                  }`}
                >
                  <td className="py-3 pl-2 text-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Users size={14} className="text-gold" /> {r.participants}
                      {popular && (
                        <span className="text-[10px] uppercase tracking-wider text-gold">
                          {t({ en: "Popular", ka: "პოპულარული" })}
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="py-3 text-muted-foreground">
                    {guidesLabel(r.guides)}
                    {r.transportMode && (
                      <span className="ml-2 text-[11px] text-gold/80">· {t(r.transportMode)}</span>
                    )}
                  </td>
                  <td className="py-3 text-right font-serif text-lg text-gold">
                    {formatMoney(m.perPerson, currency)}
                  </td>
                  <td className="py-3 pr-2 text-right text-muted-foreground">
                    {formatMoney(m.total, currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Mobile tier cards */}
        <div className="sm:hidden grid grid-cols-2 gap-3">
          {rows.map((r) => {
            const hl = r.participants === activeRow.participants;
            const m = getRowAmount(r, currency);
            return (
              <button
                type="button"
                key={r.participants}
                onClick={() => setSelectedPax(r.participants)}
                className={`text-left rounded-xl border p-4 transition-colors ${
                  hl ? "border-gold bg-gold/15" : "border-border"
                }`}
              >
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Users size={12} className="text-gold" /> {r.participants} · {guidesLabel(r.guides)}
                </p>
                <p className="font-serif text-2xl text-gold mt-1">
                  {formatMoney(m.perPerson, currency)}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {t({ en: "Total", ka: "ჯამი" })} {formatMoney(m.total, currency)}
                </p>
              </button>
            );
          })}
        </div>

        <ul className="mt-6 space-y-1.5 text-xs text-muted-foreground">
          <li>
            -{" "}
            {t({
              en: "Prices are per person and automatically adjust by group size, guide/horse options, extras, and currency (GEL / USD / EUR).",
              ka: "ფასები მოცემულია ერთ ადამიანზე და ავტომატურად ითვლება ჯგუფის ზომის, გიდის/ცხენის არჩევის, დამატებითი სერვისებისა და ვალუტის (₾ / $ / €) მიხედვით.",
            })}
          </li>
          {tour.slug === "trek-to-kelitsadi-lake" && (
            <li>
              -{" "}
              {t({
                en: "No horse support is available on the Kelitsadi route - participants carry their own backpacks.",
                ka: "ყელიწადის მარშრუტზე ცხენით გადაადგილება არ ხორციელდება - მონაწილეები საკუთარ ბარგს თავად ატარებენ.",
              })}
            </li>
          )}
        </ul>
      </div>
    </section>
  );
};
