export const vashlovaniImages = [
  "/images/tours/vashlovani/hero.webp",
  "/images/tours/vashlovani/gallery-02.webp",
  "/images/tours/vashlovani/gallery-03.webp",
  "/images/tours/vashlovani/gallery-04.webp",
  "/images/tours/vashlovani/gallery-05.webp",
  "/images/tours/vashlovani/gallery-06.webp",
  "/images/tours/vashlovani/gallery-07.webp",
  "/images/tours/vashlovani/gallery-08.webp",
  "/images/tours/vashlovani/gallery-09.webp",
  "/images/tours/vashlovani/gallery-10.webp",
  "/images/tours/vashlovani/gallery-11.webp",
  "/images/tours/vashlovani/gallery-12.webp",
  "/images/tours/vashlovani/gallery-13.webp",
  "/images/tours/vashlovani/gallery-14.webp",
  "/images/tours/vashlovani/gallery-15.webp",
] as const;

const previews = [
  "/images/tours/vashlovani/hero-preview.webp",
  "/images/tours/vashlovani/gallery-02-preview.webp",
  "/images/tours/vashlovani/gallery-03-preview.webp",
  "/images/tours/vashlovani/gallery-04-preview.webp",
  "/images/tours/vashlovani/gallery-05-preview.webp",
  "/images/tours/vashlovani/gallery-06-preview.webp",
  "/images/tours/vashlovani/gallery-07-preview.webp",
  "/images/tours/vashlovani/gallery-08-preview.webp",
  "/images/tours/vashlovani/gallery-09-preview.webp",
  "/images/tours/vashlovani/gallery-10-preview.webp",
  "/images/tours/vashlovani/gallery-11-preview.webp",
  "/images/tours/vashlovani/gallery-12-preview.webp",
  "/images/tours/vashlovani/gallery-13-preview.webp",
  "/images/tours/vashlovani/gallery-14-preview.webp",
  "/images/tours/vashlovani/gallery-15-preview.webp",
] as const;

export const vashlovaniPreviewMap: Record<string, string> = Object.fromEntries(
  vashlovaniImages.map((image, index) => [image, previews[index]]),
);
