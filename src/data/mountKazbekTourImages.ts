/** Curated faceless Mount Kazbek (5,054 m) & Gergeti Glacier expedition gallery (10 frames) */
export const mountKazbekImages = [
  "/images/tours/mount-kazbek/gallery-07.webp",
  "/images/tours/mount-kazbek/gallery-03.webp",
  "/images/tours/mount-kazbek/gallery-05.webp",
  "/images/tours/mount-kazbek/gallery-08.webp",
  "/images/tours/mount-kazbek/gallery-10.webp",
  "/images/tours/mount-kazbek/gallery-09.webp",
  "/images/tours/mount-kazbek/gallery-11.webp",
  "/images/tours/mount-kazbek/gallery-04.webp",
  "/images/tours/mount-kazbek/gallery-06.webp",
  "/images/tours/mount-kazbek/hero.webp",
] as const;

const previews = [
  "/images/tours/mount-kazbek/gallery-07-preview.webp",
  "/images/tours/mount-kazbek/gallery-03-preview.webp",
  "/images/tours/mount-kazbek/gallery-05-preview.webp",
  "/images/tours/mount-kazbek/gallery-08-preview.webp",
  "/images/tours/mount-kazbek/gallery-10-preview.webp",
  "/images/tours/mount-kazbek/gallery-09-preview.webp",
  "/images/tours/mount-kazbek/gallery-11-preview.webp",
  "/images/tours/mount-kazbek/gallery-04-preview.webp",
  "/images/tours/mount-kazbek/gallery-06-preview.webp",
  "/images/tours/mount-kazbek/hero-preview.webp",
] as const;

export const mountKazbekPreviewMap: Record<string, string> = Object.fromEntries(
  mountKazbekImages.map((image, index) => [image, previews[index]]),
);

export const mountainExpeditionsCover = mountKazbekImages[0];
