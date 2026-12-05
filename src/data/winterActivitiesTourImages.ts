import hq0 from "@/assets/winter-activities/winter-activities__hero-hq.webp.asset.json";
import preview0 from "@/assets/winter-activities/winter-activities__hero-preview.webp.asset.json";
import hq1 from "@/assets/winter-activities/winter-activities__gallery-02-hq.webp.asset.json";
import preview1 from "@/assets/winter-activities/winter-activities__gallery-02-preview.webp.asset.json";
import hq2 from "@/assets/winter-activities/winter-activities__gallery-03-hq.webp.asset.json";
import preview2 from "@/assets/winter-activities/winter-activities__gallery-03-preview.webp.asset.json";
import hq3 from "@/assets/winter-activities/winter-activities__gallery-04-hq.webp.asset.json";
import preview3 from "@/assets/winter-activities/winter-activities__gallery-04-preview.webp.asset.json";
import hq4 from "@/assets/winter-activities/winter-activities__gallery-05-hq.webp.asset.json";
import preview4 from "@/assets/winter-activities/winter-activities__gallery-05-preview.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const winterActivitiesImages = [hq0.url, hq1.url, hq2.url, hq3.url, hq4.url].map(assetUrl);
const previews = [preview0.url, preview1.url, preview2.url, preview3.url, preview4.url].map(assetUrl);

export const winterActivitiesPreviewMap: Record<string, string> = Object.fromEntries(
  winterActivitiesImages.map((image, index) => [image, previews[index]]),
);
