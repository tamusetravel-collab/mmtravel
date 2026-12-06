import type { Lang } from "@/i18n/translations";

export const formatTourCardPrice = (
  price: number | null,
  currency: string,
  lang: Lang,
  onRequestLabel: string,
) => {
  if (!price) return onRequestLabel;

  const amount = price.toLocaleString("en-US");
  if (lang === "ka") {
    if (currency === "GEL") return `${amount} ლარიდან`;
    if (currency === "USD") return `$${amount}-დან`;
    if (currency === "EUR") return `€${amount}-დან`;
    return `${amount} ${currency}-დან`;
  }
  if (currency === "USD") return `From $${amount}`;
  if (currency === "EUR") return `From €${amount}`;
  return `From ${currency} ${amount}`;
};
