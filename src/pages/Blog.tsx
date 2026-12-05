import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { TourImage } from "@/components/TourImage";
import {
  BlogCard,
  EDITORIAL_SERIF,
  FeaturedBlogCard,
} from "@/components/BlogCard";
import { images } from "@/data/images";
import {
  blogCategories,
  blogPosts,
  type BlogCategory,
} from "@/data/blogPosts";

type FilterValue = "all" | BlogCategory;

const journalHero = {
  kicker: "MM TRAVEL JOURNAL",
  title: {
    en: "Stories & Trail Guides from the Caucasus",
    ka: "თავგადასავლები, მარშრუტები და სალაშქრო გზამკვლევები კავკასიონიდან",
  },
  subtitle: {
    en: "Seasonal itineraries, packing advice, and hidden routes from GMGA-certified local mountain guides.",
    ka: "სეზონური მარშრუტები, პრაქტიკული რჩევები და დაფარული ბილიკები GMGA გიდებისგან.",
  },
};

const Blog = () => {
  const { lang, t } = useLang();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const filterTabs: { id: FilterValue; label: { en: string; ka: string } }[] = useMemo(
    () => [
      { id: "all", label: { en: "All", ka: "ყველა" } },
      ...blogCategories,
    ],
    [],
  );

  const filteredPosts = useMemo(() => {
    const sorted = [...blogPosts].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt),
    );
    if (activeCategory === "all") return sorted;
    return sorted.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  const featuredPost = filteredPosts[0];
  const secondaryPosts = filteredPosts.slice(1);

  return (
    <div className="bg-[#FAF9F6] text-[#1C1917] pb-16">
      <Seo
        title={t({
          en: "Stories & Trail Guides from the Caucasus | MM Travel Georgia",
          ka: "თავგადასავლები, მარშრუტები და სალაშქრო გზამკვლევები კავკასიონიდან | MM Travel Georgia",
        })}
        description={t(journalHero.subtitle)}
        image="/images/blog/journal-hero.webp"
        path="/blog"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />

      {/* Editorial Hero */}
      <section className="relative min-h-[48vh] md:min-h-[54vh] flex items-end overflow-hidden bg-[#161412]">
        <TourImage
          src="/images/blog/journal-hero.webp"
          fallback={images.svanetiPanorama}
          alt={t(journalHero.title)}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[50%_42%] opacity-90"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/92 via-[#141210]/55 to-[#141210]/45"
          aria-hidden
        />
        <div className="container-luxe relative z-10 pb-12 md:pb-16 pt-36 md:pt-44">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#D6C7B2]" aria-hidden />
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#E7DED0] font-medium">
                {journalHero.kicker}
              </p>
            </div>
            <h1
              style={{ fontFamily: EDITORIAL_SERIF }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-semibold text-[#FAF9F6] leading-[1.06] tracking-[-0.015em] max-w-4xl"
            >
              {t(journalHero.title)}
            </h1>
            <p className="mt-5 max-w-2xl text-[#E7E5E4] text-base md:text-lg leading-relaxed font-normal">
              {t(journalHero.subtitle)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Pill-style Category Filter Bar */}
      <section className="border-b border-[#E7E5E4] bg-[#FAF9F6]">
        <div className="container-luxe py-5">
          <div
            className="flex items-center gap-2.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label={t({ en: "Journal categories", ka: "ჟურნალის კატეგორიები" })}
          >
            {filterTabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`shrink-0 inline-flex items-center px-5 py-2.5 rounded-full text-[11px] md:text-[12px] font-medium uppercase tracking-[0.16em] transition-all border ${
                    active
                      ? "bg-[#1F4B38] text-[#FAF9F6] border-[#1F4B38] shadow-[0_6px_18px_-8px_rgba(31,75,56,0.55)]"
                      : "bg-white text-[#44403C] border-[#E7E5E4] hover:border-[#1F4B38]/40 hover:text-[#1F4B38]"
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Story + Magazine Grid */}
      <section className="container-luxe pt-12 md:pt-16">
        {featuredPost ? (
          <>
            <Reveal>
              <FeaturedBlogCard post={featuredPost} />
            </Reveal>

            {secondaryPosts.length > 0 && (
              <div className="mt-16 md:mt-20">
                <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E7E5E4]">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#1F4B38] font-semibold">
                    {t({
                      en: "More Stories & Field Guides",
                      ka: "მეტი სტატია და სალაშქრო გიდი",
                    })}
                  </p>
                  <span className="text-xs text-[#78716C]">
                    {secondaryPosts.length}{" "}
                    {t({
                      en: secondaryPosts.length === 1 ? "more story" : "more stories",
                      ka: "სტატია",
                    })}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {secondaryPosts.map((post, idx) => (
                    <Reveal key={post.slug} delay={idx * 70}>
                      <BlogCard post={post} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-xl border border-[#E7E5E4] bg-white p-10 md:p-16 text-center max-w-xl mx-auto">
            <BookOpen
              size={30}
              strokeWidth={1.3}
              className="mx-auto text-[#1F4B38] mb-4"
            />
            <h2
              style={{ fontFamily: EDITORIAL_SERIF }}
              className="text-3xl font-semibold text-[#1C1917]"
            >
              {t({
                en: "New stories coming soon",
                ka: "ამ კატეგორიაში სტატიები მალე დაემატება",
              })}
            </h2>
            <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
              {t({
                en: "Our GMGA guides are preparing field notes and seasonal guides for this topic. Browse all published stories in the meantime.",
                ka: "ჩვენი GMGA გიდები ამ თემაზე ახალ ჩანაწერებს ამზადებენ. მანამდე შეგიძლიათ გაეცნოთ ყველა გამოქვეყნებულ სტატიას.",
              })}
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="mt-6 inline-flex items-center justify-center rounded-full border border-[#1F4B38] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1F4B38] hover:bg-[#1F4B38] hover:text-[#FAF9F6] transition-colors"
            >
              {t({ en: "Show All Stories", ka: "ყველა სტატიის ნახვა" })}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Blog;
