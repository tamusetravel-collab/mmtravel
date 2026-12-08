export const okrotskaliImages = [
  "/images/tours/okrotskali/hero.webp",
  "/images/tours/okrotskali/gallery-02.webp",
  "/images/tours/okrotskali/gallery-03.webp",
  "/images/tours/okrotskali/gallery-04.webp",
  "/images/tours/okrotskali/gallery-05.webp",
  "/images/tours/okrotskali/gallery-06.webp",
  "/images/tours/okrotskali/gallery-07.webp",
  "/images/tours/okrotskali/gallery-08.webp",
  "/images/tours/okrotskali/gallery-09.webp",
  "/images/tours/okrotskali/gallery-10.webp",
  "/images/tours/okrotskali/gallery-11.webp",
  "/images/tours/okrotskali/gallery-12.webp",
  "/images/tours/okrotskali/gallery-13.webp",
  "/images/tours/okrotskali/gallery-14.webp",
  "/images/tours/okrotskali/gallery-15.webp",
] as const;

const previews = [
  "/images/tours/okrotskali/hero-preview.webp",
  "/images/tours/okrotskali/gallery-02-preview.webp",
  "/images/tours/okrotskali/gallery-03-preview.webp",
  "/images/tours/okrotskali/gallery-04-preview.webp",
  "/images/tours/okrotskali/gallery-05-preview.webp",
  "/images/tours/okrotskali/gallery-06-preview.webp",
  "/images/tours/okrotskali/gallery-07-preview.webp",
  "/images/tours/okrotskali/gallery-08-preview.webp",
  "/images/tours/okrotskali/gallery-09-preview.webp",
  "/images/tours/okrotskali/gallery-10-preview.webp",
  "/images/tours/okrotskali/gallery-11-preview.webp",
  "/images/tours/okrotskali/gallery-12-preview.webp",
  "/images/tours/okrotskali/gallery-13-preview.webp",
  "/images/tours/okrotskali/gallery-14-preview.webp",
  "/images/tours/okrotskali/gallery-15-preview.webp",
] as const;

export const okrotskaliPreviewMap: Record<string, string> = Object.fromEntries(
  okrotskaliImages.map((image, index) => [image, previews[index]]),
);
