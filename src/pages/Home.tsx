import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  Compass,
  Sparkles,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { images, destinationImages } from "@/data/images";
import { siteConfig, getFeaturedTours } from "@/data/tours";
import { adventureCategories, getTotalAdventureTourCount, getToursForCategory } from "@/data/adventures";
import { TourCard } from "@/components/TourCard";
import { TourImage } from "@/components/TourImage";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { AdventureMap } from "@/components/AdventureMap";
import { HomeReviews } from "@/components/HomeReviews";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/data/blogPosts";

const whyItems = [
  {
    icon: ShieldCheck,
    title: { en: "GMGA Certified Guides", ka: "GMGA-ს სერტიფიცირებული გიდები" },
    body: {
      en: "Expert local mountain safety and leadership on every departure.",
      ka: "ყველა ტურს პროფესიონალი მთის გიდი უძღვება და უსაფრთხოებაზე ზრუნავს.",
    },
  },
  {
    icon: Users,
    title: { en: "Private & Small-Group Tours", ka: "ინდივიდუალური და მცირე ჯგუფები" },
    body: {
      en: "Tailored to your pace with authentic local connection - never a crowded bus tour.",
      ka: "თქვენს ტემპზე მორგებული მოგზაურობა და ცოცხალი ურთიერთობა ადგილობრივებთან - გადატვირთული ავტობუსების გარეშე.",
    },
  },
  {
    icon: Compass,
    title: { en: "Off-the-Beaten-Path", ka: "ნაკლებად ცნობილი მარშრუტები" },
    body: {
      en: "Unique high-altitude and off-road itineraries built to order.",
      ka: "მაღალმთიანი და ოფროუდ მარშრუტები, რომლებსაც თქვენს სურვილს ვუსადაგებთ.",
    },
  },
  {
    icon: Sparkles,
    title: { en: "Seamless & Secure Booking", ka: "მარტივი და საიმედო ჯავშანი" },
    body: {
      en: "Direct booking with local guides - clear pricing and fast WhatsApp support.",
      ka: "პირდაპირი ჯავშანი ადგილობრივ გიდებთან - გამჭვირვალე ფასები და სწრაფი მხარდაჭერა WhatsApp-ზე.",
    },
  },
];

const Home = () => {
  const { lang, t } = useLang();
  const featured = getFeaturedTours(6);
  const totalTourCount = getTotalAdventureTourCount();
  const latestPosts = [...blogPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <>
      <Seo
        title={t({
          en: "MM Travel Georgia | Guided Trekking & Adventure Tours",
          ka: "MM Travel Georgia | ტრეკინგი და სათავგადასავლო ტურები",
        })}
        description={t({
          en: "Discover Georgia with MM Travel. Guided trekking, mountain expeditions, 4x4 overland journeys and cultural tours with experienced local guides.",
          ka: "აღმოაჩინე საქართველო MM Travel-თან: ტრეკინგი, სამთო ექსპედიციები, 4x4 ტურები და კულტურული მოგზაურობა გამოცდილ გიდებთან.",
        })}
        path="/"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      {/* HERO + QUICK SEARCH */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden md:min-h-[90vh]">
        <TourImage
          src={images.generalHero}
          alt={t({ en: "Georgian Caucasus mountains - MM Travel Georgia", ka: "კავკასიონის მთები - MM Travel Georgia" })}
          className="absolute inset-0 h-full w-full object-cover object-center"
          width={965}
          height={543}
          fetchPriority="high"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        <div className="container-luxe relative w-full pb-14 pt-32 md:pb-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white/85 md:text-xs">
              {t({
                en: "IFMGA, GMGA & IRF CERTIFIED GUIDES · CAUCASUS MOUNTAINS",
                ka: "IFMGA, GMGA და IRF სერტიფიცირებული გიდები · კავკასიონი",
              })}
            </p>
            <h1 className="break-words text-[32px] font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t({
                en: "Guided Mountain Adventures Across Georgia",
                ka: "სათავგადასავლო და სამთო ტურები საქართველოში",
              })}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              {t({
                en: "Trekking, 5,000m+ summits, ski touring, 4x4 overland routes, rafting, and canyoning - led by certified IFMGA, GMGA, and IRF local guides.",
                ka: "ტრეკინგი, 5,000მ+ მწვერვალები, სკიტური, 4x4 ავტოტურები, რაფტინგი და კანიონინგი - IFMGA, GMGA და IRF სერტიფიცირებულ ადგილობრივ გიდებთან ერთად.",
              })}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/tours"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-background px-7 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
              >
                {t({ en: "Explore Tours", ka: "ტურების ნახვა" })}
              </Link>
              <Link
                to="/book"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/60 px-7 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {t({ en: "Plan a Custom Tour", ka: "ინდივიდუალური ტური" })}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE BY CATEGORY */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-luxe">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">{t({ en: "Explore by category", ka: "აირჩიეთ კატეგორია" })}</p>
                <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                  {t({ en: "Seven ways to experience the Caucasus", ka: "კავკასია შვიდი მიმართულებით" })}
                </h2>
              </div>
              <Link
                to="/adventures"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold transition-all hover:gap-3"
              >
                {t(T.nav.adventures)} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {adventureCategories.map((cat, i) => {
              const count = getToursForCategory(cat.slug).length;
              return (
                <Reveal key={cat.slug} delay={i * 70}>
                  <Link
                    to={`/adventures/${cat.slug}`}
                    className="group relative block h-full overflow-hidden rounded-2xl border border-border transition-all duration-500 hover:border-gold/50"
                  >
                    <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]">
                      <TourImage
                        src={cat.image}
                        alt={t(cat.title)}
                        loading="lazy"
                        width={800}
                        height={1000}
                        className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/55 to-black/15" />
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                                                    {count} {t({ en: "tours", ka: "ტური" })}
                        </span>
                        <h3 className="mt-4 font-serif text-2xl leading-tight text-white">{t(cat.title)}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/80">{t(cat.description)}</p>
                        <span className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-gold transition-all group-hover:gap-3">
                          {t({ en: "View tours", ka: "ტურების ნახვა" })} <ArrowRight size={12} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED ADVENTURES */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container-luxe">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-4">{t(T.toursSection.eyebrow)}</p>
                <h2 className="max-w-2xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
                  {t(T.toursSection.title)}
                </h2>
              </div>
              <Link
                to="/tours"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold transition-all hover:gap-3"
              >
                {t(T.toursSection.cta)} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((tour, i) => (
              <Reveal key={tour.slug} delay={i * 70}>
                <TourCard tour={tour} className="rounded-2xl" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-luxe grid items-center gap-14 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <TourImage
                src={destinationImages.about}
                alt={t({ en: "Georgian mountains", ka: "საქართველოს მთები" })}
                className="h-full w-full object-cover"
                loading="lazy"
                width={800}
                height={1000}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow mb-5">{t(T.about.eyebrow)}</p>
            <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
              <span className="italic">{t(T.about.title)}</span>
            </h2>
            <div className="hairline my-8 w-16" />
            <p className="text-[15px] leading-relaxed text-foreground/75">{t(T.about.body)}</p>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-gold transition-all hover:gap-3"
            >
              {t(T.about.cta)} <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* WHY ADVENTURE WITH US */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container-luxe">
          <Reveal>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="eyebrow mb-4">{t(T.why.eyebrow)}</p>
              <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Why adventure with us", ka: "რატომ ჩვენთან ერთად" })}
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title.en} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-gold/40">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10">
                      <Icon className="text-gold" size={22} strokeWidth={1.4} />
                    </span>
                    <h3 className="mt-6 font-serif text-xl leading-tight text-foreground">{t(item.title)}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(item.body)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-luxe">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="eyebrow mb-4">{t(T.testimonials.eyebrow)}</p>
              <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                {t(T.testimonials.title)}
              </h2>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <HomeReviews />
          </Reveal>
        </div>
      </section>

      {/* EXPLORE GEORGIA MAP */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container-luxe">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="eyebrow mb-4">{t({ en: "Explore Georgia", ka: "საქართველოს რუკა" })}</p>
              <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                {t({ en: "Pick a pin, find your adventure", ka: "აირჩიეთ წერტილი რუკაზე" })}
              </h2>
              <p className="mt-5 leading-relaxed text-foreground/70">
                {t({
                  en: "Every pin is an adventure category in a real region - click it to see our tours.",
                  ka: "თითოეული წერტილი აღნიშნავს ტურების კატეგორიას კონკრეტულ რეგიონში. დააჭირე და ნახე ჩვენი ტურები.",

                })}
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <AdventureMap />
          </Reveal>
          <p className="mt-8 text-sm text-gold">
            {totalTourCount} {t({ en: "tours available", ka: "ტური" })}
          </p>
        </div>
      </section>

      {/* MERIDIAN BANNER (Georgian version only) */}
      {lang === "ka" && (
        <section className="py-16 md:py-24">
          <div className="container-luxe">
            <div className="grid items-center gap-6 rounded-3xl border border-meridian-forest/20 bg-meridian-forest/5 p-8 md:grid-cols-[1fr_auto] md:p-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-meridian-orange/15 px-3 py-1 text-xs font-medium text-meridian-orange">
                  <Compass size={14} /> ახალი სასკოლო პროგრამა
                </span>
                <h2 className="mt-3 font-serif text-3xl text-meridian-forest md:text-4xl">
                  მერიდიანი (8-15 წლის მოსწავლეებისთვის)
                </h2>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  4-საათიანი უსაფრთხო გარე თავგადასავალი, სადაც ბავშვები თამაშით ეცნობიან რუკას, კომპასს, ბუნებასა და უსაფრთხოებას.
                </p>
              </div>
              <Link to="/meridian" className="inline-flex items-center justify-center rounded-full bg-meridian-forest px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
                გაიცანით მერიდიანი
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* JOURNAL / TRAIL GUIDES PREVIEW */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-luxe">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">{t({ en: "MM Travel Journal", ka: "ბლოგი და გზამკვლევები" })}</p>
                <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                  {t({ en: "Trail guides & Caucasus travel tips", ka: "სალაშქრო გზამკვლევები და რჩევები" })}
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold transition-all hover:gap-3"
              >
                {t({ en: "Read all stories", ka: "ყველა სტატია" })} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {latestPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 70}>
                <BlogCard post={post} variant="standard" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DYNAMIC CTA */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0" style={{ background: "hsl(var(--foreground))" }} />
        <div className="container-luxe relative grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-white md:text-4xl">
              {t({
                en: "Have a custom group or special request?",
                ka: "გყავთ ჯგუფი ან განსაკუთრებული მოთხოვნა?",
              })}
            </h2>
            <p className="mt-3 text-white/90">
              {t({
                en: "We design private itineraries for families, friends and corporate teams.",
                ka: "ოჯახებს, მეგობრებსა და კომპანიებს ინდივიდუალურ მარშრუტებს ვუდგენთ.",
              })}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-background"
            >
              {t({ en: "Plan a custom trip", ka: "დაგეგმეთ ინდივიდუალური ტური" })}
            </Link>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/15"
            >
              <MessageCircle size={14} /> {t({ en: "Chat on WhatsApp", ka: "მოგვწერეთ WhatsApp-ზე" })}
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-16 md:py-24">
        <div className="container-luxe max-w-3xl">
          <Reveal>
            <div className="mb-14 text-center">
              <p className="eyebrow mb-4">{t(T.faq.eyebrow)}</p>
              <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">{t(T.faq.title)}</h2>
            </div>
          </Reveal>
          <div className="divide-y divide-gold/15 border-y border-gold/15">
            {T.faq.items.map((item, i) => (
              <details key={i} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <span className="pr-6 font-serif text-xl text-foreground">{t(item.q)}</span>
                  <span className="text-2xl font-light text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{t(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="container-luxe grid gap-8 text-center md:grid-cols-3 md:text-left">
          <Reveal>
            <p className="eyebrow mb-3">{t(T.nav.contact)}</p>
            <p className="font-serif text-2xl text-foreground">{t(T.contact.address)}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t(T.contact.hours)}</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow mb-3">{t({ en: "Direct", ka: "პირდაპირი" })}</p>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center justify-center gap-2 font-serif text-2xl text-foreground hover:text-gold md:justify-start"
            >
              <Phone size={18} /> {siteConfig.phone}
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm text-gold hover:underline"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </Reveal>
          <Reveal delay={200}>
            <p className="eyebrow mb-3">{t({ en: "Book", ka: "დაჯავშნა" })}</p>
            <Link to="/book" className="btn-gold !text-[10px]">
              {t({ en: T.nav.book.en, ka: "დაჯავშნეთ ტური" })}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Home;
