export const winterActivitiesImages = [
  "/images/tours/winter-activities/hero.webp",
  "/images/tours/winter-activities/gallery-02.webp",
  "/images/tours/winter-activities/gallery-03.webp",
  "/images/tours/winter-activities/gallery-04.webp",
  "/images/tours/winter-activities/gallery-05.webp",
] as const;

const previews = [
  "/images/tours/winter-activities/hero-preview.webp",
  "/images/tours/winter-activities/gallery-02-preview.webp",
  "/images/tours/winter-activities/gallery-03-preview.webp",
  "/images/tours/winter-activities/gallery-04-preview.webp",
  "/images/tours/winter-activities/gallery-05-preview.webp",
] as const;

export const winterActivitiesPreviewMap: Record<string, string> = Object.fromEntries(
  winterActivitiesImages.map((image, index) => [image, previews[index]]),
);
