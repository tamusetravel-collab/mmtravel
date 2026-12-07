import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { adventureCategories, getTotalAdventureTourCount, getToursForCategory } from "@/data/adventures";
import { TourImage } from "@/components/TourImage";
import { AdventureMap } from "@/components/AdventureMap";
import { Seo } from "@/components/Seo";
import { images } from "@/data/images";

const Adventures = () => {
  const { t, lang } = useLang();
  const totalTourCount = getTotalAdventureTourCount();

  return (
    <div className="pb-14">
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
      <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-end overflow-hidden">
        <TourImage
          src={images.svanetiPanorama}
          alt="Svaneti mountain panorama - Georgia"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/60 to-black/40" />
        <div className="container-luxe relative z-10 pb-12 pt-28 md:pb-14 md:pt-34">
          <span className="inline-flex rounded-full border border-white/25 bg-black/55 backdrop-blur-md px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-amber-300 mb-3">
            {t({ en: "8 Adventure Categories", ka: "8 მიმართულება" })}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.08] max-w-3xl">
            {t({ en: "Explore Our Adventures", ka: "ჩვენი თავგადასავლები" })}
          </h1>
          <p className="mt-3 max-w-xl text-white/85 text-sm sm:text-base md:text-lg">
            {t({
              en: "From alpine trails and 5,000m summits to whitewater canyons, karst caves, and ancient wine cellars - choose the journey that calls you.",
              ka: "ალპური ბილიკები, 5,000მ მწვერვალები, კანიონები, მღვიმეები თუ ძველი მარნები - აირჩიე შენი მიმართულება.",
            })}
          </p>
        </div>
      </section>

      {/* Category grid: symmetrical 2x4 mobile, 4x2 desktop (flex-col justify-between prevents overlap) */}
      <section className="container-luxe -mt-8 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {adventureCategories.map((cat) => {
            const Icon = cat.icon;
            const count = getToursForCategory(cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/adventures/${cat.slug}`}
                className="group relative flex min-h-[220px] sm:min-h-[320px] lg:min-h-[360px] flex-col justify-between rounded-2xl overflow-hidden border border-border p-3 sm:p-4 hover:border-gold/60 shadow-sm hover:shadow-[var(--shadow-luxe)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <TourImage
                  src={cat.image}
                  alt={t(cat.title)}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/25" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="hidden sm:inline-flex items-center justify-center h-9 w-9 shrink-0 rounded-xl bg-black/55 backdrop-blur-md border border-white/25 text-amber-300">
                    <Icon size={17} />
                  </span>
                  <span className="rounded-full border border-white/25 bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-medium text-white">
                    {count > 0
                      ? `${count} ${t({ en: count === 1 ? "tour" : "tours", ka: "ტური" })}`
                      : t({ en: "Coming soon", ka: "მალე" })}
                  </span>
                </div>

                <div className="relative z-10 mt-auto pt-4">
                  <div className="rounded-xl bg-black/60 backdrop-blur-md border border-white/20 p-3 sm:p-4">
                    <h2 className="font-serif text-[15px] sm:text-xl text-white leading-snug">{t(cat.title)}</h2>
                    <p className="mt-1 hidden sm:line-clamp-2 text-xs text-white/85 leading-relaxed">{t(cat.description)}</p>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-amber-300 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] group-hover:gap-2.5 transition-all">
                      {count > 0
                        ? t({ en: "View tours", ka: "ტურების ნახვა" })
                        : t({ en: "Learn more", ka: "დეტალები" })}{" "}
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Interactive Georgia Map */}
      <section className="container-luxe mt-14 md:mt-20">
        <div className="mb-7 max-w-2xl">
          <p className="eyebrow mb-2">{t({ en: "Interactive Georgia Map", ka: "საქართველოს ინტერაქტიული რუკა" })}</p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-foreground md:text-4xl">
            {t({ en: "Pick a pin, find your adventure", ka: "აირჩიეთ წერტილი რუკაზე" })}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
            {t({
              en: "Every pin marks an adventure category in a real region - click it to see our matching routes.",
              ka: "თითოეული წერტილი აღნიშნავს ტურების კატეგორიას კონკრეტულ რეგიონში. დააჭირე და ნახე ჩვენი ტურები.",
            })}
          </p>
        </div>
        <AdventureMap />
        <p className="mt-5 text-sm font-medium text-gold">
          {totalTourCount} {t({ en: "tours available across Georgia", ka: "ტური მთელ საქართველოში" })}
        </p>
      </section>
    </div>
  );
};

export default Adventures;
