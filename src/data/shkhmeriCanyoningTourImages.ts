export const shkhmeriCanyoningImages = [
  "/images/tours/shkhmeri-canyoning/hero.webp",
  "/images/tours/shkhmeri-canyoning/gallery-02.webp",
  "/images/tours/shkhmeri-canyoning/gallery-03.webp",
] as const;

const previews = [
  "/images/tours/shkhmeri-canyoning/hero-preview.webp",
  "/images/tours/shkhmeri-canyoning/gallery-02-preview.webp",
  "/images/tours/shkhmeri-canyoning/gallery-03-preview.webp",
] as const;

export const shkhmeriCanyoningPreviewMap: Record<string, string> = Object.fromEntries(
  shkhmeriCanyoningImages.map((image, index) => [image, previews[index]]),
);

/** Waterfall descent photo used as the Canyoning category cover. */
export const canyoningCategoryCover = shkhmeriCanyoningImages[0];
