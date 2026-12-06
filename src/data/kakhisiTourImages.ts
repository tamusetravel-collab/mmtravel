export const kakhisiImages = [
  "/images/tours/kakhisi/hero.webp",
  "/images/tours/kakhisi/gallery-02.webp",
  "/images/tours/kakhisi/gallery-03.webp",
  "/images/tours/kakhisi/gallery-04.webp",
  "/images/tours/kakhisi/gallery-05.webp",
  "/images/tours/kakhisi/gallery-06.webp",
  "/images/tours/kakhisi/gallery-07.webp",
  "/images/tours/kakhisi/gallery-08.webp",
  "/images/tours/kakhisi/gallery-09.webp",
  "/images/tours/kakhisi/gallery-10.webp",
  "/images/tours/kakhisi/gallery-11.webp",
  "/images/tours/kakhisi/gallery-12.webp",
  "/images/tours/kakhisi/gallery-13.webp",
  "/images/tours/kakhisi/gallery-14.webp",
] as const;

const previews = [
  "/images/tours/kakhisi/hero-preview.webp",
  "/images/tours/kakhisi/gallery-02-preview.webp",
  "/images/tours/kakhisi/gallery-03-preview.webp",
  "/images/tours/kakhisi/gallery-04-preview.webp",
  "/images/tours/kakhisi/gallery-05-preview.webp",
  "/images/tours/kakhisi/gallery-06-preview.webp",
  "/images/tours/kakhisi/gallery-07-preview.webp",
  "/images/tours/kakhisi/gallery-08-preview.webp",
  "/images/tours/kakhisi/gallery-09-preview.webp",
  "/images/tours/kakhisi/gallery-10-preview.webp",
  "/images/tours/kakhisi/gallery-11-preview.webp",
  "/images/tours/kakhisi/gallery-12-preview.webp",
  "/images/tours/kakhisi/gallery-13-preview.webp",
  "/images/tours/kakhisi/gallery-14-preview.webp",
] as const;

export const kakhisiPreviewMap: Record<string, string> = Object.fromEntries(
  kakhisiImages.map((image, index) => [image, previews[index]]),
);
