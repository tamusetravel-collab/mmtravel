import { vashlovaniImages } from "@/data/vashlovaniTourImages";
import { tushetiImages } from "@/data/svanetiTourImages";
import { akhalchalaTsekuriImages } from "@/data/akhalchalaTsekuriImages";

const upperAdjaraForOverland = [
  "/images/tours/georgia-4x4/upper-adjara-lake.webp",
  "/images/tours/georgia-4x4/upper-adjara-cabins.webp",
  "/images/tours/georgia-4x4/upper-adjara-sunbeams.webp",
] as const;

const upperAdjaraForOverlandPreviews = [
  "/images/tours/georgia-4x4/upper-adjara-lake-preview.webp",
  "/images/tours/georgia-4x4/upper-adjara-cabins-preview.webp",
  "/images/tours/georgia-4x4/upper-adjara-sunbeams-preview.webp",
] as const;

export const georgiaFourByFourPreviewMap: Record<string, string> = Object.fromEntries(
  upperAdjaraForOverland.map((image, index) => [image, upperAdjaraForOverlandPreviews[index]]),
);

/** 9-Day Georgia 4x4 Off-Road Tour - multi-region overland gallery (Tusheti, Vashlovani, Upper Adjara, Lechkhumi, Svaneti) */
export const georgiaFourByFourImages: string[] = [
  tushetiImages[2],
  vashlovaniImages[0],
  upperAdjaraForOverland[0],
  akhalchalaTsekuriImages[1],
  vashlovaniImages[1],
  tushetiImages[3],
  upperAdjaraForOverland[1],
  akhalchalaTsekuriImages[2],
  vashlovaniImages[3],
  tushetiImages[5],
  vashlovaniImages[4],
  upperAdjaraForOverland[2],
  "/images/tours/georgia-cultural/svaneti-ushguli-morning.webp",
  tushetiImages[12],
];
