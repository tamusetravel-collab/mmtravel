export const blackRockLakeImages = [
  "/images/tours/black-rock-lake/hero.webp",
  "/images/tours/black-rock-lake/gallery-02.webp",
  "/images/tours/black-rock-lake/gallery-03.webp",
  "/images/tours/black-rock-lake/gallery-04.webp",
  "/images/tours/black-rock-lake/gallery-05.webp",
  "/images/tours/black-rock-lake/gallery-06.webp",
  "/images/tours/black-rock-lake/gallery-07.webp",
  "/images/tours/black-rock-lake/gallery-08.webp",
  "/images/tours/black-rock-lake/gallery-09.webp",
  "/images/tours/black-rock-lake/gallery-10.webp",
  "/images/tours/black-rock-lake/gallery-11.webp",
  "/images/tours/black-rock-lake/gallery-12.webp",
  "/images/tours/black-rock-lake/gallery-13.webp",
  "/images/tours/black-rock-lake/gallery-14.webp",
] as const;

const previews = [
  "/images/tours/black-rock-lake/hero-preview.webp",
  "/images/tours/black-rock-lake/gallery-02-preview.webp",
  "/images/tours/black-rock-lake/gallery-03-preview.webp",
  "/images/tours/black-rock-lake/gallery-04-preview.webp",
  "/images/tours/black-rock-lake/gallery-05-preview.webp",
  "/images/tours/black-rock-lake/gallery-06-preview.webp",
  "/images/tours/black-rock-lake/gallery-07-preview.webp",
  "/images/tours/black-rock-lake/gallery-08-preview.webp",
  "/images/tours/black-rock-lake/gallery-09-preview.webp",
  "/images/tours/black-rock-lake/gallery-10-preview.webp",
  "/images/tours/black-rock-lake/gallery-11-preview.webp",
  "/images/tours/black-rock-lake/gallery-12-preview.webp",
  "/images/tours/black-rock-lake/gallery-13-preview.webp",
  "/images/tours/black-rock-lake/gallery-14-preview.webp",
] as const;

export const blackRockLakePreviewMap: Record<string, string> = Object.fromEntries(
  blackRockLakeImages.map((image, index) => [image, previews[index]]),
);
