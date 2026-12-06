export const akhalchalaTsekuriImages = [
  "/images/tours/akhalchala-tsekuri/hero.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-02.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-03.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-04.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-05.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-06.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-07.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-08.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-09.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-10.jpg",
] as const;

const previews = [
  "/images/tours/akhalchala-tsekuri/hero-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-02-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-03-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-04-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-05-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-06-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-07-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-08-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-09-preview.jpg",
  "/images/tours/akhalchala-tsekuri/gallery-10-preview.jpg",
] as const;

export const akhalchalaTsekuriPreviewMap: Record<string, string> = Object.fromEntries(
  akhalchalaTsekuriImages.map((image, index) => [image, previews[index]]),
);
