import { useLang } from "@/i18n/LanguageProvider";

/* ==========================================================================
   REAL CLIENT REVIEWS - paste your own quotes here (max 3 items).
   Fields per review: quote, author, tour (both ka and en).
   Author line renders as "Author - Tour".
   Use short hyphens (-) only, never long dashes.
   ========================================================================== */
export const TRAVELER_REVIEWS = [
  {
    quote: {
      ka: "ტობავარჩხილის ტბებზე ლაშქრობა ჩემთვის იყო გამოწვევა, გამოცდილება, ადრენალინი და საუკეთესო თავგადასავალი საუკეთესო ადამიანებთან ერთად.",
      en: "Hiking to Tobavarchkhili Lakes was a real challenge, an unforgettable experience, pure adrenaline, and the best adventure with the best people.",
    },
    author: { ka: "ანა ს.", en: "Ana S." },
    tour: { ka: "ტობავარჩხილის ტბები", en: "Tobavarchkhili Lakes" },
  },
  {
    quote: {
      ka: "ჩემი აღმოჩენა ხართ - ასეთი ორგანიზებული, ტურისტებზე ორიენტირებული, ბუნებაზე და საქმეზე შეყვარებული ადამიანები იშვიათი ფუფუნებაა ტურზე.",
      en: "What a discovery - finding a team this organized, traveler-focused, and genuinely in love with nature and their work is a rare luxury on a tour.",
    },
    author: { ka: "გიგა კ.", en: "Giga K." },
    tour: { ka: "ქორულდის ტბები", en: "Koruldi Lakes" },
  },
  {
    quote: {
      ka: "სვანეთი ხომ ისედაც შეუდარებელია, მაგრამ ამ გუნდთან ერთად დამატებითი ხიბლი ჰქონდა - მხიარულები და ორგანიზებულები არიან, მადლობა კიდევ ერთხელ.",
      en: "Svaneti is already incomparable, but traveling with this team gave it an extra charm - they are fun and well-organized. Thank you once again.",
    },
    author: { ka: "მირიან შ.", en: "Mirian Sh." },
    tour: { ka: "სვანეთი", en: "Svaneti" },
  },
];

/* Real social page where visitors can check the expeditions themselves. */
export const REVIEWS_SOCIAL_URL = "https://www.instagram.com/mmtravelgeorgia/";
export const REVIEWS_SOCIAL_HANDLE = "@mmtravelgeorgia";

export const HomeReviews = () => {
  const { t } = useLang();

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {TRAVELER_REVIEWS.map((review) => (
          <figure
            key={`${review.author.en}-${review.tour.en}`}
            className="flex h-full flex-col rounded-lg border border-border bg-card p-8"
          >
            <blockquote className="flex-1 text-[15px] leading-relaxed text-foreground/85">
              {t(review.quote)}
            </blockquote>
            <figcaption className="mt-7 border-t border-border pt-5 text-sm text-muted-foreground">
              {t(review.author)} - {t(review.tour)}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 flex justify-center md:justify-start">
        <a
          href={REVIEWS_SOCIAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-border px-5 text-sm text-foreground transition-colors hover:border-foreground"
        >
          {t({
            en: `See more stories on Instagram (${REVIEWS_SOCIAL_HANDLE})`,
            ka: `ნახეთ მეტი შთაბეჭდილება Instagram-ზე (${REVIEWS_SOCIAL_HANDLE})`,
          })}
        </a>
      </div>
    </div>
  );
};
