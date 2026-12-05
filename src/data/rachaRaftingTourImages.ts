import hq0 from "@/assets/racha-rafting/racha-rafting__hero-hq.webp.asset.json";
import preview0 from "@/assets/racha-rafting/racha-rafting__hero-preview.webp.asset.json";
import hq1 from "@/assets/racha-rafting/racha-rafting__gallery-02-hq.webp.asset.json";
import preview1 from "@/assets/racha-rafting/racha-rafting__gallery-02-preview.webp.asset.json";
import hq2 from "@/assets/racha-rafting/racha-rafting__gallery-03-hq.webp.asset.json";
import preview2 from "@/assets/racha-rafting/racha-rafting__gallery-03-preview.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const rachaRaftingImages = [hq0.url, hq1.url, hq2.url].map(assetUrl);
const previews = [preview0.url, preview1.url, preview2.url].map(assetUrl);

export const rachaRaftingPreviewMap: Record<string, string> = Object.fromEntries(
  rachaRaftingImages.map((image, index) => [image, previews[index]]),
);

/** Whitewater photo used as the Rafting category cover. */
import categoryCover from "@/assets/racha-rafting/rafting-category-cover.webp.asset.json";
export const raftingCategoryCover = assetUrl(categoryCover.url);
