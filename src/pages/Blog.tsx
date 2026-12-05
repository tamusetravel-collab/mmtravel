import { useMemo, useState } from "react";
import { BookOpen, Compass } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { TourImage } from "@/components/TourImage";
import {
  BlogCard,
  EDITORIAL_SERIF,
  FeaturedBlogCard,
  type BlogCardVariant,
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

function getBentoSlot(
  index: number,
  total: number,
): { colSpan: string; variant: BlogCardVariant } {
  if (total === 1) {
    return { colSpan: "lg:col-span-12", variant: "wide" };
  }

  const isTrailingSingle = total % 2 === 1 && index === total - 1;
  if (isTrailingSingle) {
    return { colSpan: "lg:col-span-12", variant: "wide" };
  }

  const pairIndex = Math.floor(index / 2);
  const isFirstInPair = index % 2 === 0;
  const flipRow = pairIndex % 2 === 1;
  const isWideOverlay = flipRow ? !isFirstInPair : isFirstInPair;

  return isWideOverlay
    ? { colSpan: "lg:col-span-7", variant: "overlay" }
    : { colSpan: "lg:col-span-5", variant: "standard" };
}

const Blog = () => {
  const { lang, t } = useLang();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const isKa = lang === "ka";

  const filterTabs: { id: FilterValue; label: { en: string; ka: string } }[] =
    useMemo(
      () => [
        { id: "all", label: { en: "All", ka: "ყველა" } },
        ...blogCategories,
      ],
      [],
    );

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterValue, number> = {
      all: blogPosts.length,
      winter: 0,
      trekking: 0,
      "canyoning-rafting": 0,
      "travel-tips": 0,
    };
    for (const post of blogPosts) {
      counts[post.category] = (counts[post.category] ?? 0) + 1;
    }
    return counts;
  }, []);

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
    <div className="bg-[#FAF9F6] text-[#1C1917] pb-20">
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

      {/* Editorial Journal Masthead */}
      <section className="relative min-h-[48vh] md:min-h-[54vh] flex items-end overflow-hidden bg-[#161412]">
        <TourImage
          src="/images/blog/journal-hero.webp"
          fallback={images.svanetiPanorama}
          alt={t(journalHero.title)}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[50%_42%] opacity-90"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/94 via-[#141210]/58 to-[#141210]/45"
          aria-hidden
        />
        <div className="container-luxe relative z-10 pb-12 md:pb-16 pt-36 md:pt-44">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#D6C7B2]" aria-hidden />
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#E7DED0] font-medium">
                  {journalHero.kicker}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[11px] text-[#E7DED0] ${
                  isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.18em]"
                }`}
              >
                <Compass size={12} className="text-[#D6C7B2]" />
                {blogPosts.length}{" "}
                {t({
                  en: blogPosts.length === 1 ? "Field Guide" : "Field Guides",
                  ka: "სალაშქრო გზამკვლევი",
                })}
              </span>
            </div>

            <h1
              style={{ fontFamily: EDITORIAL_SERIF }}
              className={`text-3xl sm:text-5xl md:text-6xl lg:text-[62px] font-semibold text-[#FAF9F6] max-w-4xl ${
                isKa
                  ? "leading-[1.2] tracking-normal"
                  : "leading-[1.06] tracking-[-0.015em]"
              }`}
            >
              {t(journalHero.title)}
            </h1>
            <p
              className={`mt-5 max-w-2xl text-[#E7E5E4] text-base md:text-lg font-normal ${
                isKa ? "leading-[1.78]" : "leading-relaxed"
              }`}
            >
              {t(journalHero.subtitle)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial Category Filter Rail */}
      <section className="sticky top-[60px] lg:top-[68px] z-30 border-b border-[#E4DFD7] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="container-luxe py-4">
          <div
            className="flex items-center gap-2.5 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label={t({
              en: "Journal categories",
              ka: "ჟურნალის კატეგორიები",
            })}
          >
            {filterTabs.map((tab) => {
              const active = activeCategory === tab.id;
              const count = categoryCounts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[11.5px] md:text-[12px] font-semibold transition-all border ${
                    isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.15em]"
                  } ${
                    active
                      ? "bg-[#1F4B38] text-[#FAF9F6] border-[#1F4B38] shadow-[0_8px_20px_-10px_rgba(31,75,56,0.6)]"
                      : "bg-white text-[#44403C] border-[#E4DFD7] hover:border-[#1F4B38]/45 hover:text-[#1F4B38]"
                  }`}
                >
                  <span>{t(tab.label)}</span>
                  {count > 0 && (
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-semibold tabular-nums ${
                        active
                          ? "bg-white/20 text-[#FAF9F6]"
                          : "bg-[#F3EFE9] text-[#57534E]"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Story Hero + Dynamic Asymmetric Bento Magazine Grid */}
      <section className="container-luxe pt-10 md:pt-14">
        {featuredPost ? (
          <>
            <Reveal>
              <FeaturedBlogCard post={featuredPost} />
            </Reveal>

            {secondaryPosts.length > 0 && (
              <div className="mt-14 md:mt-20">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pb-4 border-b border-[#E4DFD7]">
                  <div>
                    <p
                      className={`text-[11px] font-semibold text-[#1F4B38] mb-1.5 ${
                        isKa
                          ? "tracking-[0.05em]"
                          : "uppercase tracking-[0.26em]"
                      }`}
                    >
                      {t({
                        en: "Field Dispatches",
                        ka: "სალაშქრო ჩანაწერები",
                      })}
                    </p>
                    <h2
                      style={{ fontFamily: EDITORIAL_SERIF }}
                      className={`text-2xl sm:text-3xl font-semibold text-[#1C1917] ${
                        isKa ? "leading-[1.28]" : "leading-tight"
                      }`}
                    >
                      {t({
                        en: "More Stories & Field Guides",
                        ka: "მეტი სტატია და სალაშქრო გზამკვლევი",
                      })}
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[#78716C]">
                    {secondaryPosts.length}{" "}
                    {t({
                      en:
                        secondaryPosts.length === 1
                          ? "more story"
                          : "more stories",
                      ka: "სტატია",
                    })}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
                  {secondaryPosts.map((post, idx) => {
                    const { colSpan, variant } = getBentoSlot(
                      idx,
                      secondaryPosts.length,
                    );
                    const issueNumber = String(idx + 2).padStart(2, "0");
                    return (
                      <Reveal
                        key={post.slug}
                        delay={idx * 70}
                        className={`${colSpan} h-full`}
                      >
                        <BlogCard
                          post={post}
                          variant={variant}
                          issueNumber={issueNumber}
                        />
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-[#E4DFD7] bg-white p-10 md:p-16 text-center max-w-xl mx-auto shadow-[0_14px_40px_-28px_rgba(28,25,23,0.16)]">
            <BookOpen
              size={30}
              strokeWidth={1.3}
              className="mx-auto text-[#1F4B38] mb-4"
            />
            <h2
              style={{ fontFamily: EDITORIAL_SERIF }}
              className={`text-3xl font-semibold text-[#1C1917] ${
                isKa ? "leading-[1.28]" : "leading-tight"
              }`}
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
              className={`mt-6 inline-flex items-center justify-center rounded-full border border-[#1F4B38] px-6 py-2.5 text-xs font-semibold text-[#1F4B38] hover:bg-[#1F4B38] hover:text-[#FAF9F6] transition-colors ${
                isKa ? "tracking-[0.04em]" : "uppercase tracking-[0.18em]"
              }`}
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
