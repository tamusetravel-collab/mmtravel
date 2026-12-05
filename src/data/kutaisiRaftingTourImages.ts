import hq0 from "@/assets/kutaisi-rafting/kutaisi-rafting__hero-hq.webp.asset.json";
import preview0 from "@/assets/kutaisi-rafting/kutaisi-rafting__hero-preview.webp.asset.json";
import hq1 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-02-hq.webp.asset.json";
import preview1 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-02-preview.webp.asset.json";
import hq2 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-03-hq.webp.asset.json";
import preview2 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-03-preview.webp.asset.json";
import hq3 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-04-hq.webp.asset.json";
import preview3 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-04-preview.webp.asset.json";
import hq4 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-05-hq.webp.asset.json";
import preview4 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-05-preview.webp.asset.json";

import hq5 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-06-hq.webp.asset.json";
import preview5 from "@/assets/kutaisi-rafting/kutaisi-rafting__gallery-06-preview.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const kutaisiRaftingImages = [hq0.url, hq1.url, hq2.url, hq3.url, hq4.url, hq5.url].map(assetUrl);
const previews = [preview0.url, preview1.url, preview2.url, preview3.url, preview4.url, preview5.url].map(assetUrl);

export const kutaisiRaftingPreviewMap: Record<string, string> = Object.fromEntries(
  kutaisiRaftingImages.map((image, index) => [image, previews[index]]),
);
