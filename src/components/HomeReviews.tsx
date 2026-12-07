import { Award, CheckCircle2, Instagram, Facebook, ShieldCheck, Star } from "lucide-react";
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

/* Real social pages where visitors can check the expeditions themselves. */
export const REVIEWS_SOCIAL_URL = "https://www.instagram.com/mmtravelgeorgia/";
export const REVIEWS_FACEBOOK_URL = "https://www.facebook.com/mtanimaghalni";
export const REVIEWS_SOCIAL_HANDLE = "@mmtravelgeorgia";

const trustHighlights = [
  {
    icon: ShieldCheck,
    text: {
      en: "GMGA & IFMGA Certified Local Guides",
      ka: "GMGA და IFMGA სერტიფიცირებული გიდები",
    },
  },
  {
    icon: Award,
    text: {
      en: "Operating in Georgia's Mountains Since 2009",
      ka: "მთის ტურების გამოცდილება 2009 წლიდან",
    },
  },
  {
    icon: CheckCircle2,
    text: {
      en: "100% Direct Local Operator - No Middlemen",
      ka: "100% ადგილობრივი ოპერატორი - შუამავლების გარეშე",
    },
  },
];

export const HomeReviews = () => {
  const { t } = useLang();

  return (
    <div>
      {/* Trust bar */}
      <div className="mb-10 grid gap-3 sm:grid-cols-3">
        {trustHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.text.en}
              className="flex items-center gap-3 rounded-xl border border-gold/20 bg-secondary/60 px-4 py-3.5 text-sm text-foreground"
            >
              <Icon size={18} className="shrink-0 text-gold" strokeWidth={1.6} />
              <span className="font-medium leading-snug">{t(item.text)}</span>
            </div>
          );
        })}
      </div>

      {/* Real traveler testimonials */}
      <div className="grid gap-5 md:grid-cols-3">
        {TRAVELER_REVIEWS.map((review) => (
          <figure
            key={`${review.author.en}-${review.tour.en}`}
            className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-7 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} size={14} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {t({ en: "Verified traveler", ka: "დადასტურებული" })}
              </span>
            </div>
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/85">
              "{t(review.quote)}"
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4 text-sm">
              <span className="font-medium text-foreground">{t(review.author)}</span>
              <span className="text-muted-foreground"> - {t(review.tour)}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start">
        <a
          href={REVIEWS_SOCIAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm text-foreground transition-colors hover:border-gold hover:text-gold"
        >
          <Instagram size={16} />
          {t({
            en: `See expedition stories on Instagram (${REVIEWS_SOCIAL_HANDLE})`,
            ka: `ნახეთ ექსპედიციების ფოტოები Instagram-ზე (${REVIEWS_SOCIAL_HANDLE})`,
          })}
        </a>
        <a
          href={REVIEWS_FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm text-foreground transition-colors hover:border-gold hover:text-gold"
        >
          <Facebook size={16} />
          {t({
            en: "Follow Mtani Maghalni on Facebook",
            ka: "გამოგვყევით Facebook-ზე (მთანი მაღალნი)",
          })}
        </a>
      </div>
    </div>
  );
};
