import gudauri_hero from "@/assets/winter/gudauri/hero.webp.asset.json";
import gudauri_gallery_02 from "@/assets/winter/gudauri/gallery-02.webp.asset.json";
import gudauri_gallery_03 from "@/assets/winter/gudauri/gallery-03.webp.asset.json";
import gudauri_gallery_04 from "@/assets/winter/gudauri/gallery-04.webp.asset.json";
import gudauri_gallery_05 from "@/assets/winter/gudauri/gallery-05.webp.asset.json";
import gudauri_gallery_06 from "@/assets/winter/gudauri/gallery-06.webp.asset.json";
import gudauri_gallery_07 from "@/assets/winter/gudauri/gallery-07.webp.asset.json";
import gudauri_gallery_08 from "@/assets/winter/gudauri/gallery-08.webp.asset.json";
import gudauri_gallery_09 from "@/assets/winter/gudauri/gallery-09.webp.asset.json";
import gudauri_gallery_10 from "@/assets/winter/gudauri/gallery-10.webp.asset.json";
import kazbegi_hero from "@/assets/winter/kazbegi/hero-new.webp.asset.json";
import kazbegi_hero_old from "@/assets/winter/kazbegi/hero.webp.asset.json";
import kazbegi_gallery_02 from "@/assets/winter/kazbegi/gallery-02.webp.asset.json";
import kazbegi_gallery_03 from "@/assets/winter/kazbegi/gallery-03.webp.asset.json";
import kazbegi_gallery_04 from "@/assets/winter/kazbegi/gallery-04.webp.asset.json";
import kazbegi_gallery_05 from "@/assets/winter/kazbegi/gallery-05.webp.asset.json";
import kazbegi_gallery_06 from "@/assets/winter/kazbegi/gallery-06.webp.asset.json";
import kazbegi_gallery_07 from "@/assets/winter/kazbegi/gallery-07.webp.asset.json";
import kazbegi_gallery_08 from "@/assets/winter/kazbegi/gallery-08.webp.asset.json";
import kazbegi_gallery_09 from "@/assets/winter/kazbegi/gallery-09.webp.asset.json";
import kazbegi_gallery_10 from "@/assets/winter/kazbegi/gallery-10.webp.asset.json";

const assetUrl = (path: string) => `https://mmtravelgeorgia.com${path}`;

export const gudauriSkiImages = [
  assetUrl(gudauri_hero.url),
  assetUrl(gudauri_gallery_02.url),
  assetUrl(gudauri_gallery_03.url),
  assetUrl(gudauri_gallery_04.url),
  assetUrl(gudauri_gallery_05.url),
  assetUrl(gudauri_gallery_06.url),
  assetUrl(gudauri_gallery_07.url),
  assetUrl(gudauri_gallery_08.url),
  assetUrl(gudauri_gallery_09.url),
  assetUrl(gudauri_gallery_10.url),
] as const;

export const kazbegiSnowshoeImages = [
  assetUrl(kazbegi_hero.url),
  assetUrl(kazbegi_gallery_02.url),
  assetUrl(kazbegi_gallery_03.url),
  assetUrl(kazbegi_gallery_04.url),
  assetUrl(kazbegi_gallery_05.url),
  assetUrl(kazbegi_gallery_06.url),
  assetUrl(kazbegi_gallery_07.url),
  assetUrl(kazbegi_gallery_08.url),
  assetUrl(kazbegi_gallery_09.url),
  assetUrl(kazbegi_gallery_10.url),
  assetUrl(kazbegi_hero_old.url),
] as const;
