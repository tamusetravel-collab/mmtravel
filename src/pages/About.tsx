import { ShieldCheck, Users, Mountain, Heart, Award, Map, Car, Quote } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { images } from "@/data/images";
import { siteConfig, tours } from "@/data/tours";
import { localizeDestination } from "@/data/toursKa";
import { TourImage } from "@/components/TourImage";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";

const About = () => {
  const { lang, t } = useLang();

  const whyBullets = T.aboutPage.whyTravel.bullets[lang];
  const whyBulletIcons = [Award, Users, Heart];

  const safetyItems = T.aboutPage.safety.items;
  const safetyIcons = [Map, ShieldCheck, Users, Car];

  const guideCerts = T.aboutPage.guides.certifications[lang];

  return (
    <div className="pt-28 pb-24">
      <Seo
        title={t({
          en: "About MM Travel Georgia | Local Mountain Guides",
          ka: "ჩვენ შესახებ | MM Travel Georgia",
        })}
        description={t({
          en: "Meet MM Travel Georgia - a local team of certified mountain guides running private trekking, overland and cultural tours across Georgia.",
          ka: "გაიცანი MM Travel Georgia - ადგილობრივი გიდების გუნდი, რომელიც ინდივიდუალურ ტრეკინგ, ოვერლენდ და კულტურულ ტურებს ატარებს საქართველოში.",
        })}
        path="/about"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      <div className="container-luxe">
        <Reveal>
          <p className="eyebrow mb-4">{t(T.nav.about)}</p>
          <h1 className="font-serif text-4xl md:text-6xl text-ivory leading-tight">{t(T.aboutPage.title)}</h1>
        </Reveal>

        {/* Who We Are */}
        <div className="mt-16 grid md:grid-cols-2 gap-14 items-start">
          <Reveal>
            <div className="aspect-[4/3] relative overflow-hidden rounded-sm">
              <TourImage
                src={images.aboutJoy}
                alt={siteConfig.name}
                className="w-full h-full object-cover"
                fetchPriority="high"
                loading="eager"
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow mb-3">{t(T.aboutPage.whoWeAre.heading)}</p>
            <p className="text-ivory/80 leading-relaxed text-[15px]">{t(T.aboutPage.whoWeAre.body)}</p>
          </Reveal>
        </div>

        {/* Why Travel With Us */}
        <Reveal>
          <div className="mt-24">
            <p className="eyebrow mb-4">{t(T.aboutPage.whyTravel.heading)}</p>
            <p className="text-ivory/80 leading-relaxed text-[15px] max-w-3xl mb-10">
              {t(T.aboutPage.whyTravel.body)}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {whyBullets.map((value, i) => {
                const Icon = whyBulletIcons[i] ?? Mountain;
                return (
                  <div key={i} className="bg-card border border-gold/15 rounded-sm p-6">
                    <Icon className="text-gold mb-4" size={24} strokeWidth={1.2} />
                    <p className="text-ivory/80 text-[15px]">{value}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-12 bg-card border border-gold/15 rounded-sm p-8 md:p-12">
              <Quote className="text-gold mb-6" size={32} strokeWidth={1.2} />
              <p className="font-serif text-2xl md:text-3xl text-ivory leading-snug italic">
                "{t(T.aboutPage.whyTravel.quote)}"
              </p>
              <p className="mt-6 text-gold text-xs uppercase tracking-[0.24em]">
                {t(T.aboutPage.whyTravel.quoteAuthor)}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Safety & Experience */}
        <Reveal>
          <div className="mt-24">
            <p className="eyebrow mb-4">{t(T.aboutPage.safety.heading)}</p>
            <p className="text-ivory/80 leading-relaxed text-[15px] max-w-3xl mb-10">
              {t(T.aboutPage.safety.intro)}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {safetyItems.map((item, i) => {
                const Icon = safetyIcons[i] ?? ShieldCheck;
                return (
                  <div key={i} className="bg-card border border-gold/15 rounded-sm p-6 h-full">
                    <Icon className="text-gold mb-4" size={24} strokeWidth={1.2} />
                    <h3 className="font-serif text-lg text-ivory mb-2">{item.heading[lang]}</h3>
                    <p className="text-ivory/70 text-[14px] leading-relaxed">{item.body[lang]}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Our Guides */}
        <Reveal>
          <div className="mt-24 grid md:grid-cols-2 gap-14 items-start">
            <div>
              <p className="eyebrow mb-4">{t(T.aboutPage.guides.heading)}</p>
              <p className="text-ivory/80 leading-relaxed text-[15px] mb-8">{t(T.aboutPage.guides.body)}</p>
              <p className="text-ivory/80 leading-relaxed text-[15px] mb-4">
                {t(T.aboutPage.guides.teamLabel)}
              </p>
              <div className="space-y-4">
                {guideCerts.map((cert, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <Award className="text-gold shrink-0 mt-1" size={20} strokeWidth={1.2} />
                    <p className="text-ivory/80 text-[15px]">{cert}</p>
                  </div>
                ))}
              </div>
              <div className="hairline w-16 my-8" />
              <p className="text-ivory/80 leading-relaxed text-[15px]">{t(T.aboutPage.guides.closing)}</p>
            </div>
            <div className="aspect-[4/3] relative overflow-hidden rounded-sm">
              <TourImage
                src={images.categoryExpeditions}
                alt={siteConfig.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>

        {/* Destinations */}
        <Reveal>
          <div className="mt-24">
            <p className="eyebrow mb-6">{t({ en: "Our Tours", ka: "ჩვენი ტურები" })}</p>
            <p className="text-muted-foreground mb-8">
              {tours.length} {t({ en: "private tours across Georgia", ka: "ინდივიდუალური ტური საქართველოში" })}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Svaneti",
                "Kazbegi",
                "Kakheti",
                "Adjara",
                "Imereti",
                "Racha",
                "Samegrelo",
                "Tbilisi",
              ].map((dest) => (
                <div key={dest} className="bg-card border border-gold/15 rounded-sm p-5 text-center">
                  <p className="font-serif text-xl text-ivory">{localizeDestination(dest, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default About;
