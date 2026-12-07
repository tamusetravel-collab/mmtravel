import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, MessageCircle, Minus, Plus, Truck, Users } from "lucide-react";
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
import { buildWhatsAppUrl } from "@/lib/booking";
import { localizeTour } from "@/data/toursKa";
import { siteConfig, type Tour } from "@/data/tours";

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
  const [selectedAccomId, setSelectedAccomId] = useState<string | undefined>(
    input?.accommodationOptions?.[0]?.id,
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [withoutGuide, setWithoutGuide] = useState<boolean>(false);
  const [withExtraGuide, setWithExtraGuide] = useState<boolean>(false);
  const [withHorse, setWithHorse] = useState<boolean>(Boolean(input?.includedHorseDays));

  const activeVariant = input?.variants?.find((v) => v.id === selectedVariantId) ?? input?.variants?.[0];
  const activeAccom =
    input?.accommodationOptions?.find((a) => a.id === selectedAccomId) ??
    input?.accommodationOptions?.[0];

  const handleSelectVariant = (variantId: string) => {
    setSelectedVariantId(variantId);
    const v = input?.variants?.find((x) => x.id === variantId);
    if (v?.usesHorse) {
      setWithHorse(true);
    } else if (input?.variants?.some((x) => x.usesHorse)) {
      setWithHorse(false);
    }
  };

  const handleToggleWithoutGuide = () => {
    setWithoutGuide((prev) => {
      const next = !prev;
      if (next) setWithExtraGuide(false);
      return next;
    });
  };

  const handleToggleExtraGuide = () => {
    setWithExtraGuide((prev) => {
      const next = !prev;
      if (next) setWithoutGuide(false);
      return next;
    });
  };

  const selection: PriceSelection = useMemo(
    () => ({
      variantId: selectedVariantId,
      accommodationId: selectedAccomId,
      addonIds: selectedAddonIds,
      withoutGuide,
      withExtraGuide,
      withHorse,
    }),
    [selectedVariantId, selectedAccomId, selectedAddonIds, withoutGuide, withExtraGuide, withHorse],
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
      <section id="price-calculator" className="scroll-mt-32">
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

  // Static tier list for non-trekking/non-overland tours (e.g. Racha Ghebi, 10-Day Grand Georgia)
  if (tour.pricingTiers?.length) {
    return (
      <section id="price-calculator" className="scroll-mt-32">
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

  const isOverland = input.category === "overland";
  const isCultural = input.category === "cultural";
  const isExpedition = input.category === "expedition";

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const activeMoney = getRowAmount(activeRow, currency);
  const lowestRow = rows.reduce((best, r) =>
    getRowAmount(r, currency).perPerson < getRowAmount(best, currency).perPerson ? r : best,
  );
  const lowestInSelection = getRowAmount(lowestRow, currency).perPerson;

  const staffLabel = (r: typeof activeRow) => {
    if (isExpedition) {
      if (input.guideMaxPax === 3) {
        return t({
          en: r.guides === 1 ? "1 IFMGA alpine guide (max 1:3)" : `${r.guides} IFMGA alpine guides (1:3 ratio)`,
          ka: `${r.guides} IFMGA სამთო გიდი (1:3 თოკის წესი)`,
        });
      }
      return t({
        en: r.guides === 1 ? "1 IFMGA ski guide (max 1:4)" : `${r.guides} IFMGA ski guides (1:4 ratio)`,
        ka: `${r.guides} IFMGA სქი-გიდი (1:4 უსაფრთხოების წესი)`,
      });
    }
    if (isCultural) {
      if (r.withoutGuide) {
        return t({ en: "Private car + Driver only", ka: "მხოლოდ ტრანსპორტი + მძღოლი" });
      }
      return r.participants <= 4
        ? t({ en: "Licensed driver-guide", ka: "ლიცენზირებული მძღოლი-გიდი" })
        : t({ en: "Driver + Licensed guide", ka: "მძღოლი + ლიცენზირებული გიდი" });
    }
    if (isOverland) {
      if (r.withoutGuide) {
        return t({ en: "4x4 + Driver only", ka: "მხოლოდ 4x4 + მძღოლი" });
      }
      if (r.withExtraGuide) {
        return t({
          en: `${r.vehicles ?? 1} GMGA driver-guide + extra guide`,
          ka: `${r.vehicles ?? 1} მძღოლი-გიდი + დამატ. GMGA გიდი`,
        });
      }
      return t({
        en: (r.vehicles ?? 1) === 1 ? "1 GMGA driver-guide" : `${r.vehicles} GMGA driver-guides`,
        ka: `${r.vehicles ?? 1} GMGA მძღოლი-გიდი`,
      });
    }
    if (r.guides === 0) return t({ en: "No guide (Self-Guided)", ka: "გიდის გარეშე" });
    return t({ en: r.guides === 1 ? "1 guide" : `${r.guides} guides`, ka: `${r.guides} გიდი` });
  };

  const rowWithGuide = getTourPriceForPax(tour.slug, selectedPax, {
    ...selection,
    withoutGuide: false,
    withExtraGuide: false,
  });
  const rowWithoutGuide = getTourPriceForPax(tour.slug, selectedPax, {
    ...selection,
    withoutGuide: true,
    withExtraGuide: false,
  });
  const canToggleGuide = Boolean(input.allowWithoutGuide && rowWithoutGuide?.withoutGuide);
  const guideSavings =
    rowWithGuide && rowWithoutGuide
      ? getRowAmount(rowWithGuide, currency).perPerson - getRowAmount(rowWithoutGuide, currency).perPerson
      : 0;

  const rowWithExtraGuide = input.allowExtraGuide
    ? getTourPriceForPax(tour.slug, selectedPax, {
        ...selection,
        withoutGuide: false,
        withExtraGuide: true,
      })
    : null;
  const extraGuideDelta =
    rowWithGuide && rowWithExtraGuide
      ? getRowAmount(rowWithExtraGuide, currency).perPerson - getRowAmount(rowWithGuide, currency).perPerson
      : 0;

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
    activeAccom ? `${lang === "ka" ? "განთავსება" : "Stay"}: ${activeAccom.label[lang]}` : "",
    staffLabel(activeRow),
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

  const localizedTitle = localizeTour(tour, lang).title;
  const bookUrl = `/book?tour=${tour.slug}&guests=${activeRow.participants}&summary=${encodeURIComponent(
    bookingSummaryParts.join(" | "),
  )}`;
  const whatsappMessage = [
    lang === "ka"
      ? `გამარჯობა MM Travel! მსურს ტურის დაჯავშნა:`
      : `Hello MM Travel! I would like to book this tour:`,
    `${lang === "ka" ? "ტური" : "Tour"}: ${localizedTitle}`,
    `${lang === "ka" ? "მონაწილეები" : "Guests"}: ${activeRow.participants}`,
    ...bookingSummaryParts,
  ].join("\n");
  const whatsappBookUrl = buildWhatsAppUrl(siteConfig.whatsapp, whatsappMessage);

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

  const getAccomDelta = (accomId: string): number => {
    const baseAccomId = input.accommodationOptions?.[0]?.id;
    const baseRow = getTourPriceForPax(tour.slug, selectedPax, { ...selection, accommodationId: baseAccomId });
    const targetRow = getTourPriceForPax(tour.slug, selectedPax, { ...selection, accommodationId: accomId });
    if (!baseRow || !targetRow) return 0;
    return getRowAmount(targetRow, currency).perPerson - getRowAmount(baseRow, currency).perPerson;
  };

  return (
    <section id="price-calculator" className="scroll-mt-40">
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
                <span>{staffLabel(activeRow)}</span>
                <span>·</span>
                <span>
                  {t({
                    en: `Best rate: ${formatMoney(lowestInSelection, currency)}/person (${lowestRow.participants} guests)`,
                    ka: `საუკეთესო ფასი: ${formatMoney(lowestInSelection, currency)}/ადამ. (${lowestRow.participants} ადამიანი)`,
                  })}
                </span>
              </div>

              {activeRow.transportMode && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] text-gold">
                  <Truck size={12} />
                  {t({ en: "Transport:", ka: "ტრანსპორტი:" })} {t(activeRow.transportMode)}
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
              <div className="mt-4 flex flex-wrap gap-2 sm:justify-end">
                <Link
                  to={bookUrl}
                  className="btn-gold inline-flex items-center gap-2 !py-2.5 !px-5"
                >
                  {t({
                    en: `Book (${activeRow.participants})`,
                    ka: `დაჯავშნა (${activeRow.participants})`,
                  })}{" "}
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={whatsappBookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 bg-foreground px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-90"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </div>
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

          {/* Accommodation selector (Tent vs Shelter / Cottage / Guesthouse / Boutique) */}
          {input.accommodationOptions && input.accommodationOptions.length > 0 && (
            <div className="pt-5 border-t border-border/70">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                {t({ en: "Accommodation type", ka: "განთავსების ტიპი" })}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {input.accommodationOptions.map((opt) => {
                  const isActive = opt.id === activeAccom?.id;
                  const delta = getAccomDelta(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedAccomId(opt.id)}
                      className={`flex items-start justify-between gap-3 text-left rounded-xl border p-3.5 transition-all ${
                        isActive
                          ? "border-gold bg-gold/15 text-foreground shadow-sm"
                          : "border-border bg-card/60 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className={`block text-xs font-semibold leading-snug ${isActive ? "text-gold" : "text-foreground"}`}>
                          {t(opt.label)}
                        </span>
                        {opt.description && (
                          <span className="block mt-1 text-[11px] leading-snug text-muted-foreground">
                            {t(opt.description)}
                          </span>
                        )}
                      </span>
                      {delta !== 0 && (
                        <span
                          className={`shrink-0 text-xs font-semibold whitespace-nowrap ${
                            delta < 0 ? "text-emerald-500" : "text-gold"
                          }`}
                        >
                          {delta > 0 ? "+" : "-"}
                          {formatMoney(Math.abs(delta), currency)}/{t({ en: "pp", ka: "ადამ." })}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Package toggles: Without guide, Extra GMGA guide (overland), Without/With horse */}
          {(canToggleGuide || input.allowExtraGuide || showHorseToggle) && (
            <div className="pt-5 border-t border-border/70">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                {t({ en: "Customize package", ka: "პაკეტის მორგება" })}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {canToggleGuide && (
                  <button
                    type="button"
                    onClick={handleToggleWithoutGuide}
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
                          {isCultural
                            ? t({ en: "Without guide (Transport + Driver only)", ka: "გიდის გარეშე (მხოლოდ ტრანსპორტი + მძღოლი)" })
                            : isOverland
                              ? t({ en: "Without guide (4x4 + Driver only)", ka: "გიდის გარეშე (მხოლოდ 4x4 + მძღოლი)" })
                              : t({ en: "Without guide (Self-Guided)", ka: "გიდის გარეშე (Self-Guided)" })}
                        </span>
                        <span className="block mt-0.5 text-[11px] text-muted-foreground">
                          {isCultural
                            ? t({
                                en: "Comfortable A/C vehicle with driver only (no guided commentary)",
                                ka: "კომფორტული ტრანსპორტი მხოლოდ მძღოლით, გიდის გარეშე",
                              })
                            : isOverland
                              ? t({
                                  en: "Standard mountain driver instead of GMGA driver-guide",
                                  ka: "GMGA მძღოლი-გიდის ნაცვლად მხოლოდ მძღოლი",
                                })
                              : t({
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

                {input.allowExtraGuide && (
                  <button
                    type="button"
                    onClick={handleToggleExtraGuide}
                    aria-pressed={withExtraGuide}
                    className={`flex items-start justify-between gap-3 text-left rounded-xl border p-3.5 transition-all ${
                      withExtraGuide
                        ? "border-gold bg-gold/15 text-foreground"
                        : "border-border bg-card/50 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          withExtraGuide
                            ? "border-gold bg-gold text-black"
                            : "border-muted-foreground/40 bg-transparent"
                        }`}
                      >
                        {withExtraGuide && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-foreground leading-snug">
                          {t({ en: "Add separate GMGA guide", ka: "დამატებითი ცალკე GMGA გიდი" })}
                        </span>
                        <span className="block mt-0.5 text-[11px] text-muted-foreground">
                          {t({
                            en: "Dedicated guide in addition to GMGA driver-guide",
                            ka: "ცალკე გიდი GMGA მძღოლი-გიდთან ერთად",
                          })}
                        </span>
                      </span>
                    </span>
                    {extraGuideDelta > 0 && (
                      <span className="shrink-0 text-xs font-semibold text-gold whitespace-nowrap">
                        +{formatMoney(extraGuideDelta, currency)}/{t({ en: "pp", ka: "ადამ." })}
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
              <th className="text-left font-medium py-3">
                {isOverland || isCultural
                  ? t({ en: "Vehicles & team", ka: "ტრანსპორტი და გუნდი" })
                  : t({ en: "Guides", ka: "გიდები" })}
              </th>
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
                    {staffLabel(r)}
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
          {rows.map((r, idx) => {
            const hl = r.participants === activeRow.participants;
            const m = getRowAmount(r, currency);
            const isLastOdd = rows.length % 2 === 1 && idx === rows.length - 1;
            return (
              <button
                type="button"
                key={r.participants}
                onClick={() => setSelectedPax(r.participants)}
                className={`text-left rounded-xl border p-3.5 transition-colors ${
                  hl ? "border-gold bg-gold/15" : "border-border"
                } ${isLastOdd ? "col-span-2" : ""}`}
              >
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Users size={12} className="text-gold" /> {r.participants} · {staffLabel(r)}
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
              en: "Prices are per person and automatically adjust by group size, guide/horse options, accommodation, extras, and currency (GEL / USD / EUR).",
              ka: "ფასები მოცემულია ერთ ადამიანზე და ავტომატურად ითვლება ჯგუფის ზომის, გიდის/ცხენის, განთავსების, დამატებითი სერვისებისა და ვალუტის (₾ / $ / €) მიხედვით.",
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
          {isExpedition && (
            <li>
              -{" "}
              {input.guideMaxPax === 3
                ? t({
                    en: "High-altitude glacier expeditions always require certified IFMGA mountain guide(s) at a maximum 1:3 guide-to-climber rope safety ratio.",
                    ka: "მაღალმთიანი მყინვარული ექსპედიციები ყოველთვის მოითხოვს IFMGA სერტიფიცირებულ სამთო გიდს (უსაფრთხოების სტანდარტი: მაქს. 3 მონაწილე 1 გიდზე).",
                  })
                : t({
                    en: "Backcountry ski touring always requires certified IFMGA ski guide(s) at a maximum 1:4 guide-to-skier safety ratio.",
                    ka: "სკიტური ზვავსაშიშ ზონაში ყოველთვის მოითხოვს IFMGA სერტიფიცირებულ სქი-გიდს (უსაფრთხოების სტანდარტი: მაქს. 4 მოთხილამურე 1 გიდზე).",
                  })}
            </li>
          )}
        </ul>
      </div>
    </section>
  );
};
