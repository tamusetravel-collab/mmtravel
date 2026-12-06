export const tobavarchkhiliImages = [
  "/images/tours/tobavarchkhili/hero.webp",
  "/images/tours/tobavarchkhili/gallery-02.webp",
  "/images/tours/tobavarchkhili/gallery-03.webp",
  "/images/tours/tobavarchkhili/gallery-04.webp",
  "/images/tours/tobavarchkhili/gallery-05.webp",
  "/images/tours/tobavarchkhili/gallery-06.webp",
  "/images/tours/tobavarchkhili/gallery-07.webp",
  "/images/tours/tobavarchkhili/gallery-08.webp",
  "/images/tours/tobavarchkhili/gallery-09.webp",
  "/images/tours/tobavarchkhili/gallery-10.webp",
  "/images/tours/tobavarchkhili/gallery-11.webp",
  "/images/tours/tobavarchkhili/gallery-12.webp",
  "/images/tours/tobavarchkhili/gallery-13.webp",
  "/images/tours/tobavarchkhili/gallery-14.webp",
  "/images/tours/tobavarchkhili/gallery-15.webp",
] as const;

const previews = [
  "/images/tours/tobavarchkhili/hero-preview.webp",
  "/images/tours/tobavarchkhili/gallery-02-preview.webp",
  "/images/tours/tobavarchkhili/gallery-03-preview.webp",
  "/images/tours/tobavarchkhili/gallery-04-preview.webp",
  "/images/tours/tobavarchkhili/gallery-05-preview.webp",
  "/images/tours/tobavarchkhili/gallery-06-preview.webp",
  "/images/tours/tobavarchkhili/gallery-07-preview.webp",
  "/images/tours/tobavarchkhili/gallery-08-preview.webp",
  "/images/tours/tobavarchkhili/gallery-09-preview.webp",
  "/images/tours/tobavarchkhili/gallery-10-preview.webp",
  "/images/tours/tobavarchkhili/gallery-11-preview.webp",
  "/images/tours/tobavarchkhili/gallery-12-preview.webp",
  "/images/tours/tobavarchkhili/gallery-13-preview.webp",
  "/images/tours/tobavarchkhili/gallery-14-preview.webp",
  "/images/tours/tobavarchkhili/gallery-15-preview.webp",
] as const;

export const tobavarchkhiliPreviewMap: Record<string, string> = Object.fromEntries(
  tobavarchkhiliImages.map((image, index) => [image, previews[index]]),
);
