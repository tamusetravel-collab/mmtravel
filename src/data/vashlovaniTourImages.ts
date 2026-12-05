import vashlovani_hero from "@/assets/vashlovani/vashlovani__hero.webp.asset.json";
import vashlovani_gallery_02 from "@/assets/vashlovani/vashlovani__gallery-02.webp.asset.json";
import vashlovani_gallery_03 from "@/assets/vashlovani/vashlovani__gallery-03.webp.asset.json";
import vashlovani_gallery_04 from "@/assets/vashlovani/vashlovani__gallery-04.webp.asset.json";
import vashlovani_gallery_05 from "@/assets/vashlovani/vashlovani__gallery-05.webp.asset.json";
import vashlovani_gallery_06 from "@/assets/vashlovani/vashlovani__gallery-06.webp.asset.json";
import vashlovani_gallery_07 from "@/assets/vashlovani/vashlovani__gallery-07.webp.asset.json";
import vashlovani_gallery_08 from "@/assets/vashlovani/vashlovani__gallery-08.webp.asset.json";
import vashlovani_gallery_09 from "@/assets/vashlovani/vashlovani__gallery-09.webp.asset.json";
import vashlovani_gallery_10 from "@/assets/vashlovani/vashlovani__gallery-10.webp.asset.json";
import vashlovani_gallery_11 from "@/assets/vashlovani/vashlovani__gallery-11.webp.asset.json";
import vashlovani_gallery_12 from "@/assets/vashlovani/vashlovani__gallery-12.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const vashlovaniImages = [
  assetUrl(vashlovani_hero.url),
  assetUrl(vashlovani_gallery_02.url),
  assetUrl(vashlovani_gallery_03.url),
  assetUrl(vashlovani_gallery_04.url),
  assetUrl(vashlovani_gallery_05.url),
  assetUrl(vashlovani_gallery_06.url),
  assetUrl(vashlovani_gallery_07.url),
  assetUrl(vashlovani_gallery_08.url),
  assetUrl(vashlovani_gallery_09.url),
  assetUrl(vashlovani_gallery_10.url),
  assetUrl(vashlovani_gallery_11.url),
  assetUrl(vashlovani_gallery_12.url),
] as const;
