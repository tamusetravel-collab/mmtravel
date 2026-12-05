const COUNT = 18;

const pad = (n: number) => String(n).padStart(2, "0");

export const authenticRachaGhebiImages: string[] = Array.from(
  { length: COUNT },
  (_, index) => `/images/tours/authentic-racha-ghebi/ghebi-${pad(index + 1)}.webp`,
);

const previews: string[] = Array.from(
  { length: COUNT },
  (_, index) => `/images/tours/authentic-racha-ghebi/ghebi-${pad(index + 1)}-preview.webp`,
);

export const authenticRachaGhebiPreviewMap: Record<string, string> = Object.fromEntries(
  authenticRachaGhebiImages.map((image, index) => [image, previews[index]]),
);
