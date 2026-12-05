import type { Lang } from "@/i18n/translations";

export const formatTourCardPrice = (
  price: number | null,
  currency: string,
  lang: Lang,
  onRequestLabel: string,
) => {
  if (!price) return onRequestLabel;

  const amount = price.toLocaleString();
  if (lang === "ka") {
    return currency === "GEL" ? `${amount} ლარიდან` : `${amount} ${currency}-დან`;
  }
  return `From ${currency} ${amount}`;
};
