import hq0 from "@/assets/kakhisi/kakhisi__hero-hq.webp.asset.json";
import preview0 from "@/assets/kakhisi/kakhisi__hero-preview.webp.asset.json";
import hq1 from "@/assets/kakhisi/kakhisi__gallery-02-hq.webp.asset.json";
import preview1 from "@/assets/kakhisi/kakhisi__gallery-02-preview.webp.asset.json";
import hq2 from "@/assets/kakhisi/kakhisi__gallery-03-hq.webp.asset.json";
import preview2 from "@/assets/kakhisi/kakhisi__gallery-03-preview.webp.asset.json";
import hq3 from "@/assets/kakhisi/kakhisi__gallery-04-hq.webp.asset.json";
import preview3 from "@/assets/kakhisi/kakhisi__gallery-04-preview.webp.asset.json";
import hq4 from "@/assets/kakhisi/kakhisi__gallery-05-hq.webp.asset.json";
import preview4 from "@/assets/kakhisi/kakhisi__gallery-05-preview.webp.asset.json";
import hq5 from "@/assets/kakhisi/kakhisi__gallery-06-hq.webp.asset.json";
import preview5 from "@/assets/kakhisi/kakhisi__gallery-06-preview.webp.asset.json";
import hq6 from "@/assets/kakhisi/kakhisi__gallery-07-hq.webp.asset.json";
import preview6 from "@/assets/kakhisi/kakhisi__gallery-07-preview.webp.asset.json";
import hq7 from "@/assets/kakhisi/kakhisi__gallery-08-hq.webp.asset.json";
import preview7 from "@/assets/kakhisi/kakhisi__gallery-08-preview.webp.asset.json";
import hq8 from "@/assets/kakhisi/kakhisi__gallery-09-hq.webp.asset.json";
import preview8 from "@/assets/kakhisi/kakhisi__gallery-09-preview.webp.asset.json";
import hq9 from "@/assets/kakhisi/kakhisi__gallery-10-hq.webp.asset.json";
import preview9 from "@/assets/kakhisi/kakhisi__gallery-10-preview.webp.asset.json";
import hq10 from "@/assets/kakhisi/kakhisi__gallery-11-hq.webp.asset.json";
import preview10 from "@/assets/kakhisi/kakhisi__gallery-11-preview.webp.asset.json";
import hq11 from "@/assets/kakhisi/kakhisi__gallery-12-hq.webp.asset.json";
import preview11 from "@/assets/kakhisi/kakhisi__gallery-12-preview.webp.asset.json";
import hq12 from "@/assets/kakhisi/kakhisi__gallery-13-hq.webp.asset.json";
import preview12 from "@/assets/kakhisi/kakhisi__gallery-13-preview.webp.asset.json";
import hq13 from "@/assets/kakhisi/kakhisi__gallery-14-hq.webp.asset.json";
import preview13 from "@/assets/kakhisi/kakhisi__gallery-14-preview.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const kakhisiImages = [hq0.url, hq1.url, hq2.url, hq3.url, hq4.url, hq5.url, hq6.url, hq7.url, hq8.url, hq9.url, hq10.url, hq11.url, hq12.url, hq13.url].map(assetUrl);
const previews = [preview0.url, preview1.url, preview2.url, preview3.url, preview4.url, preview5.url, preview6.url, preview7.url, preview8.url, preview9.url, preview10.url, preview11.url, preview12.url, preview13.url].map(assetUrl);

export const kakhisiPreviewMap: Record<string, string> = Object.fromEntries(
  kakhisiImages.map((image, index) => [image, previews[index]]),
);
