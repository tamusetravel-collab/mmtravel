import { describe, expect, it } from "vitest";
import {
  REVIEWS_SOCIAL_HANDLE,
  REVIEWS_SOCIAL_URL,
  TRAVELER_REVIEWS,
} from "@/components/HomeReviews";

const fields = ["quote", "author", "tour"] as const;

const EXPECTED = [
  {
    kaQuote:
      "ტობავარჩხილის ტბებზე ლაშქრობა ჩემთვის იყო გამოწვევა, გამოცდილება, ადრენალინი და საუკეთესო თავგადასავალი საუკეთესო ადამიანებთან ერთად.",
    enQuote:
      "Hiking to Tobavarchkhili Lakes was a real challenge, an unforgettable experience, pure adrenaline, and the best adventure with the best people.",
    kaLine: "ანა ს. - ტობავარჩხილის ტბები",
    enLine: "Ana S. - Tobavarchkhili Lakes",
  },
  {
    kaQuote:
      "ჩემი აღმოჩენა ხართ - ასეთი ორგანიზებული, ტურისტებზე ორიენტირებული, ბუნებაზე და საქმეზე შეყვარებული ადამიანები იშვიათი ფუფუნებაა ტურზე.",
    enQuote:
      "What a discovery - finding a team this organized, traveler-focused, and genuinely in love with nature and their work is a rare luxury on a tour.",
    kaLine: "გიგა კ. - ქორულდის ტბები",
    enLine: "Giga K. - Koruldi Lakes",
  },
  {
    kaQuote:
      "სვანეთი ხომ ისედაც შეუდარებელია, მაგრამ ამ გუნდთან ერთად დამატებითი ხიბლი ჰქონდა - მხიარულები და ორგანიზებულები არიან, მადლობა კიდევ ერთხელ.",
    enQuote:
      "Svaneti is already incomparable, but traveling with this team gave it an extra charm - they are fun and well-organized. Thank you once again.",
    kaLine: "მირიან შ. - სვანეთი",
    enLine: "Mirian Sh. - Svaneti",
  },
];

const authorLine = (review: (typeof TRAVELER_REVIEWS)[number], lang: "ka" | "en") =>
  `${review.author[lang]} - ${review.tour[lang]}`;

describe("homepage traveler reviews", () => {
  it("keeps exactly the three supplied reviews", () => {
    expect(TRAVELER_REVIEWS.length).toBe(3);
  });

  it("gives every review a quote, author and tour in both languages", () => {
    TRAVELER_REVIEWS.forEach((review) => {
      fields.forEach((field) => {
        expect(typeof review[field].ka).toBe("string");
        expect(typeof review[field].en).toBe("string");
        expect(review[field].ka.trim().length).toBeGreaterThan(0);
        expect(review[field].en.trim().length).toBeGreaterThan(0);
      });
      expect(review).not.toHaveProperty("year");
    });
  });

  it("shows the exact supplied quotes in both languages", () => {
    EXPECTED.forEach((expected, index) => {
      const review = TRAVELER_REVIEWS[index];
      expect(review.quote.ka).toBe(expected.kaQuote);
      expect(review.quote.en).toBe(expected.enQuote);
    });
  });

  it("renders each author line as Author - Tour", () => {
    EXPECTED.forEach((expected, index) => {
      const review = TRAVELER_REVIEWS[index];
      expect(authorLine(review, "ka")).toBe(expected.kaLine);
      expect(authorLine(review, "en")).toBe(expected.enLine);
    });
  });

  it("uses short hyphens only, never long dashes", () => {
    const text = JSON.stringify(TRAVELER_REVIEWS);
    expect(text).not.toMatch(/[–—]/);
  });

  it("points the trust link at a real Instagram profile", () => {
    expect(REVIEWS_SOCIAL_URL.startsWith("https://www.instagram.com/")).toBe(true);
    expect(REVIEWS_SOCIAL_URL.replace(/\/$/, "")).toBe(
      `https://www.instagram.com/${REVIEWS_SOCIAL_HANDLE.replace("@", "")}`,
    );
  });
});
