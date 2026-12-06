export const kutaisiRaftingImages = [
  "/images/tours/kutaisi-rafting/hero.webp",
  "/images/tours/kutaisi-rafting/gallery-02.webp",
  "/images/tours/kutaisi-rafting/gallery-03.webp",
  "/images/tours/kutaisi-rafting/gallery-04.webp",
  "/images/tours/kutaisi-rafting/gallery-05.webp",
  "/images/tours/kutaisi-rafting/gallery-06.webp",
] as const;

const previews = [
  "/images/tours/kutaisi-rafting/hero-preview.webp",
  "/images/tours/kutaisi-rafting/gallery-02-preview.webp",
  "/images/tours/kutaisi-rafting/gallery-03-preview.webp",
  "/images/tours/kutaisi-rafting/gallery-04-preview.webp",
  "/images/tours/kutaisi-rafting/gallery-05-preview.webp",
  "/images/tours/kutaisi-rafting/gallery-06-preview.webp",
] as const;

export const kutaisiRaftingPreviewMap: Record<string, string> = Object.fromEntries(
  kutaisiRaftingImages.map((image, index) => [image, previews[index]]),
);
