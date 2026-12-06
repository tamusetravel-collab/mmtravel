export const rachaRaftingImages = [
  "/images/tours/racha-rafting/hero.webp",
  "/images/tours/racha-rafting/gallery-02.webp",
  "/images/tours/racha-rafting/gallery-03.webp",
] as const;

const previews = [
  "/images/tours/racha-rafting/hero-preview.webp",
  "/images/tours/racha-rafting/gallery-02-preview.webp",
  "/images/tours/racha-rafting/gallery-03-preview.webp",
] as const;

export const rachaRaftingPreviewMap: Record<string, string> = Object.fromEntries(
  rachaRaftingImages.map((image, index) => [image, previews[index]]),
);

/** Whitewater photo used as the Rafting category cover. */
export const raftingCategoryCover = "/images/tours/racha-rafting/category-cover.webp";
