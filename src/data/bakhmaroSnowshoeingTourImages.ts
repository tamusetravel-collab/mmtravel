import hq0 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__hero.jpg.asset.json";
import preview0 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__hero-preview.webp.asset.json";
import hq1 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__gallery-02.jpg.asset.json";
import preview1 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__gallery-02-preview.webp.asset.json";
import hq2 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__gallery-03.jpg.asset.json";
import preview2 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__gallery-03-preview.webp.asset.json";
import hq3 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__gallery-04.jpg.asset.json";
import preview3 from "@/assets/bakhmaro-snowshoeing/bakhmaro-snowshoeing__gallery-04-preview.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const bakhmaroSnowshoeingImages = [hq0.url, hq1.url, hq2.url, hq3.url].map(assetUrl);
const previews = [preview0.url, preview1.url, preview2.url, preview3.url].map(assetUrl);

export const bakhmaroSnowshoeingPreviewMap: Record<string, string> = Object.fromEntries(
  bakhmaroSnowshoeingImages.map((image, index) => [image, previews[index]]),
);
