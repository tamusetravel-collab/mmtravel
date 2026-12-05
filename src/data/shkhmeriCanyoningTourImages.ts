import hq0 from "@/assets/shkhmeri-canyoning/shkhmeri-canyoning__hero-hq.webp.asset.json";
import preview0 from "@/assets/shkhmeri-canyoning/shkhmeri-canyoning__hero-preview.webp.asset.json";
import hq1 from "@/assets/shkhmeri-canyoning/shkhmeri-canyoning__gallery-02-hq.webp.asset.json";
import preview1 from "@/assets/shkhmeri-canyoning/shkhmeri-canyoning__gallery-02-preview.webp.asset.json";
import hq2 from "@/assets/shkhmeri-canyoning/shkhmeri-canyoning__gallery-03-hq.webp.asset.json";
import preview2 from "@/assets/shkhmeri-canyoning/shkhmeri-canyoning__gallery-03-preview.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const shkhmeriCanyoningImages = [hq0.url, hq1.url, hq2.url].map(assetUrl);
const previews = [preview0.url, preview1.url, preview2.url].map(assetUrl);

export const shkhmeriCanyoningPreviewMap: Record<string, string> = Object.fromEntries(
  shkhmeriCanyoningImages.map((image, index) => [image, previews[index]]),
);

/** Waterfall descent photo used as the Canyoning category cover. */
export const canyoningCategoryCover = shkhmeriCanyoningImages[0];
