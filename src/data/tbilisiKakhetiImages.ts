const COUNT = 5;

const pad = (n: number) => String(n).padStart(2, "0");

export const tbilisiKakhetiImages: string[] = Array.from(
  { length: COUNT },
  (_, index) => `/images/tours/tbilisi-kakheti/tbilisi-kakheti-${pad(index + 1)}.webp`,
);

const previews: string[] = Array.from(
  { length: COUNT },
  (_, index) => `/images/tours/tbilisi-kakheti/tbilisi-kakheti-${pad(index + 1)}-preview.webp`,
);

export const tbilisiKakhetiPreviewMap: Record<string, string> = Object.fromEntries(
  tbilisiKakhetiImages.map((image, index) => [image, previews[index]]),
);
