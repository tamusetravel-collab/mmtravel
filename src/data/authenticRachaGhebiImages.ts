const ORDER = [5, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] as const;

const pad = (n: number) => String(n).padStart(2, "0");

export const authenticRachaGhebiImages: string[] = ORDER.map(
  (num) => `/images/tours/authentic-racha-ghebi/ghebi-${pad(num)}.webp`,
);

const previews: string[] = ORDER.map(
  (num) => `/images/tours/authentic-racha-ghebi/ghebi-${pad(num)}-preview.webp`,
);

export const authenticRachaGhebiPreviewMap: Record<string, string> = Object.fromEntries(
  authenticRachaGhebiImages.map((image, index) => [image, previews[index]]),
);
