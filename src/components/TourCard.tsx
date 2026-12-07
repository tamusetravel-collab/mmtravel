import { Link } from "react-router-dom";
import { ArrowRight, Mountain } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { useCurrency } from "@/i18n/CurrencyProvider";
import { getFromPrice } from "@/data/pricing";
import { getTrekkingEditorial } from "@/data/trekkingEditorial";
import { translations as T } from "@/i18n/translations";
import type { Tour } from "@/data/tours";
import { getTourImage, images } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";
import { localizeTour, localizeDestination } from "@/data/toursKa";
import { TourImage } from "@/components/TourImage";
import { formatTourCardPrice } from "@/lib/formatPrice";

interface TourCardProps {
  tour: Tour;
  className?: string;
}

export const TourCard = ({ tour, className = "" }: TourCardProps) => {
  const { t, lang } = useLang();
  const { currency } = useCurrency();
  const L = localizeTour(tour, lang);
  const editorial = getTrekkingEditorial(tour.slug);

  const displayTitle = editorial ? editorial.title[lang] : L.title;
  const displayExcerpt = editorial ? editorial.excerpt[lang] : (L.excerpt || L.overview.slice(0, 160));
  const displayDuration = editorial ? editorial.duration[lang] : L.duration;
  const displayDifficulty = editorial ? editorial.difficultyLabel[lang] : L.difficulty;

  const dynamicFrom = getFromPrice(tour.slug, currency);
  const priceLabel =
    dynamicFrom !== null
      ? formatTourCardPrice(dynamicFrom, currency, lang, t(T.toursSection.onRequest), currency)
      : tour.price !== null
        ? currency === (tour.currency || "USD") && tour.priceLabel?.[lang]
          ? tour.priceLabel[lang]
          : formatTourCardPrice(tour.price, tour.currency, lang, t(T.toursSection.onRequest), currency)
        : (tour.priceLabel?.[lang] ?? t(T.toursSection.onRequest));


  const details = [displayDuration, displayDifficulty, tour.destinations[0] && localizeDestination(tour.destinations[0], lang)]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      to={`/tours/${tour.slug}`}
      className={`group flex flex-col bg-card rounded-lg overflow-hidden border border-border hover:border-gold/45 hover:shadow-md transition-all duration-300 h-full ${className}`}
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <TourImage
          src={getTourPreview(getTourImage(tour.slug, tour.featuredImage))}
          fallback={images.logo}
          alt={displayTitle}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          width={600}
          height={450}
        />
        {tour.badge && (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full border border-gold/40 bg-foreground/75 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-background">
            {t(tour.badge)}
          </span>
        )}
        {editorial && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/65 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white">
            <Mountain size={12} className="text-gold shrink-0" />
            {t(editorial.specs.cardChip)}
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold leading-tight tracking-tight text-foreground group-hover:text-gold transition-colors">
          {displayTitle}
        </h3>
        {details && <p className="mt-2 text-xs text-muted-foreground">{details}</p>}
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3 flex-1">{displayExcerpt}</p>
        <div className="mt-5 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="text-base font-semibold text-foreground">{priceLabel}</span>
          <span className="inline-flex items-center gap-2 text-gold text-[11px] uppercase tracking-[0.24em] group-hover:gap-3 transition-all">
            {t(T.toursSection.learnMore)} <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
};
