export const bakhmaroSnowshoeingImages = [
  "/images/tours/bakhmaro-snowshoeing/hero.jpg",
  "/images/tours/bakhmaro-snowshoeing/gallery-02.jpg",
  "/images/tours/bakhmaro-snowshoeing/gallery-03.jpg",
  "/images/tours/bakhmaro-snowshoeing/gallery-04.jpg",
] as const;

const previews = [
  "/images/tours/bakhmaro-snowshoeing/hero-preview.webp",
  "/images/tours/bakhmaro-snowshoeing/gallery-02-preview.webp",
  "/images/tours/bakhmaro-snowshoeing/gallery-03-preview.webp",
  "/images/tours/bakhmaro-snowshoeing/gallery-04-preview.webp",
] as const;

export const bakhmaroSnowshoeingPreviewMap: Record<string, string> = Object.fromEntries(
  bakhmaroSnowshoeingImages.map((image, index) => [image, previews[index]]),
);
