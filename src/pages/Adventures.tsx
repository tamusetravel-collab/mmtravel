import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { adventureCategories, getToursForCategory } from "@/data/adventures";
import { TourImage } from "@/components/TourImage";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { images } from "@/data/images";

const Adventures = () => {
  const { t, lang } = useLang();

  return (
    <div className="pb-24">
      <Seo
        title={t({
          en: "Adventures in Georgia | MM Travel Georgia",
          ka: "თავგადასავლები საქართველოში | MM Travel Georgia",
        })}
        description={t({
          en: "From alpine trails to whitewater canyons and ancient wine cellars - choose the journey that calls you.",
          ka: "ალპური ბილიკები, მდინარის კანიონები თუ ძველი მარნები - აირჩიე, რა გაინტერესებს.",
        })}
        path="/adventures"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      {/* Hero */}
      <section className="relative min-h-[62vh] flex items-end overflow-hidden">
        <TourImage
          src={images.svanetiPanorama}
          alt="Svaneti mountain panorama - Georgia"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/55 to-foreground/25" />
        <div className="container-luxe relative z-10 pb-16 pt-40">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">
              {t({ en: "Adventures", ka: "თავგადასავლები" })}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-background leading-[1.05] max-w-3xl">
              {t({ en: "Explore Our Adventures", ka: "ჩვენი თავგადასავლები" })}
            </h1>
            <p className="mt-5 max-w-xl text-background/80 text-base md:text-lg">
              {t({
                en: "From alpine trails to whitewater canyons and ancient wine cellars - choose the journey that calls you.",
                ka: "ალპური ბილიკები, მდინარის კანიონები თუ ძველი მარნები - აირჩიე, რა გაინტერესებს.",
              })}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Category grid */}
      <section className="container-luxe -mt-10 relative z-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {adventureCategories.map((cat, i) => {
            const Icon = cat.icon;
            const count = getToursForCategory(cat.slug).length;
            return (
              <Reveal key={cat.slug} delay={i * 70}>
                <Link
                  to={`/adventures/${cat.slug}`}
                  className="group relative block h-full min-h-[380px] rounded-2xl overflow-hidden border border-border hover:border-gold/50 shadow-sm hover:shadow-[var(--shadow-luxe)] transition-all duration-500 hover:-translate-y-1"
                >
                  <TourImage
                    src={cat.image}
                    alt={t(cat.title)}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/60 to-foreground/25" />
                  <span className="absolute top-5 left-5 inline-flex items-center justify-center h-11 w-11 rounded-xl bg-background/20 backdrop-blur-md border border-background/30 text-background">
                    <Icon size={20} />
                  </span>
                  {count > 0 && (
                    <span className="absolute top-6 right-5 text-[10px] uppercase tracking-[0.2em] text-background/80">
                      {count} {t({ en: "tours", ka: "ტური" })}
                    </span>
                  )}
                   <div
                     className={`absolute inset-x-4 rounded-xl bg-foreground/35 backdrop-blur-md border border-background/20 p-6 ${
                       cat.slug === "trekking" ? "top-20" : "bottom-4"
                     }`}
                   >
                    <h2 className="font-serif text-2xl md:text-[27px] text-background leading-tight">{t(cat.title)}</h2>
                    <p className="mt-2 text-sm text-background/85 leading-relaxed">{t(cat.description)}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-gold text-[11px] uppercase tracking-[0.24em] group-hover:gap-3.5 transition-all">
                      {t({ en: "Explore Tours", ka: "ნახე ტურები" })} <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Adventures;
