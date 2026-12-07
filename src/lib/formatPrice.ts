import type { Lang } from "@/i18n/translations";
import { convertAmount, type CurrencyCode } from "@/data/pricing";

const toCurrencyCode = (c: string): CurrencyCode =>
  c === "GEL" || c === "EUR" || c === "USD" ? c : "USD";

export const formatMoney = (amount: number, currency: CurrencyCode): string => {
  const formatted = amount.toLocaleString("en-US");
  if (currency === "GEL") return `${formatted} ₾`;
  if (currency === "EUR") return `€${formatted}`;
  return `$${formatted}`;
};

export const formatTourCardPrice = (
  price: number | null,
  currency: string,
  lang: Lang,
  onRequestLabel: string,
  displayCurrency?: CurrencyCode,
) => {
  if (!price) return onRequestLabel;

  const source = toCurrencyCode(currency);
  const target = displayCurrency ?? source;
  const converted = target === source ? price : convertAmount(price, source, target);
  const amount = converted.toLocaleString("en-US");

  if (lang === "ka") {
    if (target === "GEL") return `${amount} ₾-დან`;
    if (target === "USD") return `$${amount}-დან`;
    if (target === "EUR") return `€${amount}-დან`;
    return `${amount} ${target}-დან`;
  }
  if (target === "USD") return `From $${amount}`;
  if (target === "EUR") return `From €${amount}`;
  return `From ${amount} ₾`;
};
