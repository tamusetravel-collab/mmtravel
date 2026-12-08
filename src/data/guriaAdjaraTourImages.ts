export const guriaAdjaraImages = [
  "/images/tours/guria-adjara/gallery-02.webp",
  "/images/tours/guria-adjara/hero.webp",
  "/images/tours/guria-adjara/gallery-03.webp",
  "/images/tours/guria-adjara/gallery-04.webp",
  "/images/tours/guria-adjara/gallery-05.webp",
  "/images/tours/guria-adjara/gallery-06.webp",
  "/images/tours/guria-adjara/gallery-07.webp",
  "/images/tours/guria-adjara/gallery-08.webp",
  "/images/tours/guria-adjara/gallery-09.webp",
  "/images/tours/guria-adjara/gallery-10.webp",
  "/images/tours/guria-adjara/gallery-11.webp",
  "/images/tours/guria-adjara/gallery-12.webp",
  "/images/tours/guria-adjara/gallery-13.webp",
  "/images/tours/guria-adjara/gallery-14.webp",
  "/images/tours/guria-adjara/gallery-15.webp",
  "/images/tours/guria-adjara/gallery-16.webp",
] as const;

const previews = [
  "/images/tours/guria-adjara/gallery-02-preview.webp",
  "/images/tours/guria-adjara/hero-preview.webp",
  "/images/tours/guria-adjara/gallery-03-preview.webp",
  "/images/tours/guria-adjara/gallery-04-preview.webp",
  "/images/tours/guria-adjara/gallery-05-preview.webp",
  "/images/tours/guria-adjara/gallery-06-preview.webp",
  "/images/tours/guria-adjara/gallery-07-preview.webp",
  "/images/tours/guria-adjara/gallery-08-preview.webp",
  "/images/tours/guria-adjara/gallery-09-preview.webp",
  "/images/tours/guria-adjara/gallery-10-preview.webp",
  "/images/tours/guria-adjara/gallery-11-preview.webp",
  "/images/tours/guria-adjara/gallery-12-preview.webp",
  "/images/tours/guria-adjara/gallery-13-preview.webp",
  "/images/tours/guria-adjara/gallery-14-preview.webp",
  "/images/tours/guria-adjara/gallery-15-preview.webp",
  "/images/tours/guria-adjara/gallery-16-preview.webp",
] as const;

export const guriaAdjaraPreviewMap: Record<string, string> = Object.fromEntries(
  guriaAdjaraImages.map((image, index) => [image, previews[index]]),
);
