import { trekkingEditorial, type TourEditorialContent, type TourSpecs } from "@/data/trekkingEditorial";
import { overlandExpeditionEditorial } from "@/data/overlandExpeditionEditorial";
import { waterEditorial } from "@/data/waterEditorial";
import { culturalEditorial } from "@/data/culturalEditorial";

export type { TourEditorialContent, TourSpecs };

export const allTourEditorials: Record<string, TourEditorialContent> = {
  ...trekkingEditorial,
  ...overlandExpeditionEditorial,
  ...waterEditorial,
  ...culturalEditorial,
};

export const getTourEditorial = (slug: string): TourEditorialContent | null =>
  allTourEditorials[slug] ?? null;
