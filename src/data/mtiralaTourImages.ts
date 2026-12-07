export const mtiralaImages = [
  "/images/tours/mtirala/hero.webp",
  "/images/tours/mtirala/gallery-02.webp",
  "/images/tours/mtirala/gallery-03.webp",
  "/images/tours/mtirala/gallery-04.webp",
  "/images/tours/mtirala/gallery-05.webp",
  "/images/tours/mtirala/gallery-06.webp",
  "/images/tours/mtirala/gallery-07.webp",
  "/images/tours/mtirala/gallery-08.webp",
  "/images/tours/mtirala/gallery-09.webp",
  "/images/tours/mtirala/gallery-10.webp",
  "/images/tours/mtirala/gallery-11.webp",
] as const;

const previews = [
  "/images/tours/mtirala/hero-preview.webp",
  "/images/tours/mtirala/gallery-02-preview.webp",
  "/images/tours/mtirala/gallery-03-preview.webp",
  "/images/tours/mtirala/gallery-04-preview.webp",
  "/images/tours/mtirala/gallery-05-preview.webp",
  "/images/tours/mtirala/gallery-06-preview.webp",
  "/images/tours/mtirala/gallery-07-preview.webp",
  "/images/tours/mtirala/gallery-08-preview.webp",
  "/images/tours/mtirala/gallery-09-preview.webp",
  "/images/tours/mtirala/gallery-10-preview.webp",
  "/images/tours/mtirala/gallery-11-preview.webp",
] as const;

export const mtiralaPreviewMap: Record<string, string> = Object.fromEntries(
  mtiralaImages.map((image, index) => [image, previews[index]]),
);
