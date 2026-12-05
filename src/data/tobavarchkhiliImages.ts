import hero from "@/assets/tobavarchkhili/hero-hq.webp.asset.json";
import gallery02 from "@/assets/tobavarchkhili/gallery-02-hq.webp.asset.json";
import gallery03 from "@/assets/tobavarchkhili/gallery-03-hq.webp.asset.json";
import gallery04 from "@/assets/tobavarchkhili/gallery-04-hq.webp.asset.json";
import gallery05 from "@/assets/tobavarchkhili/gallery-05-hq.webp.asset.json";
import gallery06 from "@/assets/tobavarchkhili/gallery-06-hq.webp.asset.json";
import gallery07 from "@/assets/tobavarchkhili/gallery-07-hq.webp.asset.json";
import gallery08 from "@/assets/tobavarchkhili/gallery-08-hq.webp.asset.json";
import gallery09 from "@/assets/tobavarchkhili/gallery-09-hq.webp.asset.json";
import gallery10 from "@/assets/tobavarchkhili/gallery-10-hq.webp.asset.json";
import gallery11 from "@/assets/tobavarchkhili/gallery-11-hq.webp.asset.json";
import gallery12 from "@/assets/tobavarchkhili/gallery-12-hq.webp.asset.json";
import gallery13 from "@/assets/tobavarchkhili/gallery-13-hq.webp.asset.json";
import gallery14 from "@/assets/tobavarchkhili/gallery-14-hq.webp.asset.json";
import gallery15 from "@/assets/tobavarchkhili/gallery-15-hq.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const tobavarchkhiliImages = [
  assetUrl(hero.url),
  assetUrl(gallery02.url),
  assetUrl(gallery03.url),
  assetUrl(gallery04.url),
  assetUrl(gallery05.url),
  assetUrl(gallery06.url),
  assetUrl(gallery07.url),
  assetUrl(gallery08.url),
  assetUrl(gallery09.url),
  assetUrl(gallery10.url),
  assetUrl(gallery11.url),
  assetUrl(gallery12.url),
  assetUrl(gallery13.url),
  assetUrl(gallery14.url),
  assetUrl(gallery15.url),
] as const;
