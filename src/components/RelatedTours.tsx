import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { getRelatedTours, getTourMeta } from "@/data/tourMeta";
import { getTourImage } from "@/data/images";
import { localizeTour, localizeDestination } from "@/data/toursKa";
import { TourImage } from "@/components/TourImage";

export const RelatedTours = ({ slug }: { slug: string }) => {
  const { t, lang } = useLang();
  const related = getRelatedTours(slug, 4);
  if (!related.length) return null;

  return (
    <section>
      <p className="eyebrow mb-6">{t({ en: "Nearby adventures", ka: "მსგავსი ტურები" })}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {related.map((tour) => {
          const L = localizeTour(tour, lang);
          const m = getTourMeta(tour.slug);
          return (
            <Link
              key={tour.slug}
              to={`/tours/${tour.slug}`}
              className="group rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 hover:border-gold/50 hover:shadow-lg hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <TourImage
                  src={getTourImage(tour.slug, tour.featuredImage)}
                  alt={L.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                {m.regions[0] && (
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    <MapPin size={11} className="text-gold" />
                    {localizeDestination(m.regions[0], lang)}
                  </p>
                )}
                <h3 className="mt-2 font-serif text-lg leading-snug text-foreground line-clamp-2">{L.title}</h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-gold">{L.duration}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
