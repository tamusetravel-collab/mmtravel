import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { adventureCategories, getToursForCategory } from "@/data/adventures";
import { TourImage } from "@/components/TourImage";
import { Seo } from "@/components/Seo";
import { images } from "@/data/images";

const Adventures = () => {
  const { t, lang } = useLang();

  return (
    <div className="pb-20">
      <Seo
        title={t({
          en: "Adventures in Georgia | MM Travel Georgia",
          ka: "თავგადასავლები საქართველოში | MM Travel Georgia",
        })}
        description={t({
          en: "From alpine trails and 5,000m summits to whitewater canyons, karst caves, and ancient wine cellars - choose the journey that calls you.",
          ka: "ალპური ბილიკები, 5,000მ მწვერვალები, კანიონები, მღვიმეები თუ ძველი მარნები - აირჩიე, რა გაინტერესებს.",
        })}
        path="/adventures"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />

      {/* Hero */}
      <section className="relative min-h-[42vh] md:min-h-[54vh] flex items-end overflow-hidden">
        <TourImage
          src={images.svanetiPanorama}
          alt="Svaneti mountain panorama - Georgia"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/35" />
        <div className="container-luxe relative z-10 pb-12 pt-28 md:pb-16 md:pt-36">
          <span className="inline-flex rounded-full border border-white/25 bg-black/50 backdrop-blur-md px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.26em] text-amber-300 mb-3">
            {t({ en: "8 Adventure Categories", ka: "8 მიმართულება" })}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.08] max-w-3xl">
            {t({ en: "Explore Our Adventures", ka: "ჩვენი თავგადასავლები" })}
          </h1>
          <p className="mt-3.5 max-w-xl text-white/85 text-sm sm:text-base md:text-lg">
            {t({
              en: "From alpine trails and 5,000m summits to whitewater canyons, karst caves, and ancient wine cellars - choose the journey that calls you.",
              ka: "ალპური ბილიკები, 5,000მ მწვერვალები, კანიონები, მღვიმეები თუ ძველი მარნები - აირჩიე შენი მიმართულება.",
            })}
          </p>
        </div>
      </section>

      {/* Category grid: symmetrical 2x4 mobile, 4x2 desktop */}
      <section className="container-luxe -mt-8 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {adventureCategories.map((cat) => {
            const Icon = cat.icon;
            const count = getToursForCategory(cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/adventures/${cat.slug}`}
                className="group relative block h-full min-h-[250px] sm:min-h-[340px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-border hover:border-gold/60 shadow-sm hover:shadow-[var(--shadow-luxe)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <TourImage
                  src={cat.image}
                  alt={t(cat.title)}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-black/50 backdrop-blur-md border border-white/25 text-amber-300">
                  <Icon size={18} />
                </span>
                <span className="absolute top-3.5 right-3 sm:top-4 sm:right-4 rounded-full border border-white/25 bg-black/55 backdrop-blur-md px-2.5 py-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-white">
                  {count > 0
                    ? `${count} ${t({ en: count === 1 ? "tour" : "tours", ka: "ტური" })}`
                    : t({ en: "Coming soon", ka: "მალე" })}
                </span>
                <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3.5 sm:bottom-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 p-3.5 sm:p-5">
                  <h2 className="font-serif text-lg sm:text-2xl text-white leading-tight">{t(cat.title)}</h2>
                  <p className="mt-1.5 hidden sm:line-clamp-2 text-xs text-white/85 leading-relaxed">{t(cat.description)}</p>
                  <span className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 text-amber-300 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] group-hover:gap-3 transition-all">
                    {count > 0
                      ? t({ en: "View tours", ka: "ტურების ნახვა" })
                      : t({ en: "Learn more", ka: "დეტალები" })}{" "}
                    <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Adventures;
