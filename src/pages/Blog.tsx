import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import {
  BlogCard,
  EDITORIAL_SERIF,
  FeaturedBlogCard,
  type BlogCardVariant,
} from "@/components/BlogCard";
import {
  blogCategories,
  blogPosts,
  type BlogCategory,
} from "@/data/blogPosts";

type FilterValue = "all" | BlogCategory;

const blogHeaderCopy = {
  title: {
    en: "MM Travel Journal",
    ka: "ბლოგი",
  },
  subtitle: {
    en: "Trail guides, seasonal routes, and field notes from our GMGA mountain guides.",
    ka: "სალაშქრო გზამკვლევები, სეზონური მარშრუტები და რჩევები GMGA გიდებისგან.",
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
          en: "Blog - MM Travel Journal | MM Travel Georgia",
          ka: "ბლოგი - MM Travel Georgia",
        })}
        description={t(blogHeaderCopy.subtitle)}
        image="/images/blog/journal-hero.webp"
        path="/blog"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />

      {/* Compact, Low-Height Light Editorial Header + Inline Filter Pills */}
      <section className="pt-20 md:pt-24 pb-4 md:pb-5 border-b border-[#E4DFD7] bg-[#FAF9F6]">
        <div className="container-luxe">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3.5 lg:gap-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1
                  style={{ fontFamily: EDITORIAL_SERIF }}
                  className={`text-2xl sm:text-3xl font-semibold text-[#1C1917] ${
                    isKa
                      ? "leading-[1.2] tracking-normal"
                      : "leading-[1.1] tracking-[-0.015em]"
                  }`}
                >
                  {t(blogHeaderCopy.title)}
                </h1>
                <span className="hidden sm:inline text-[#D6C7B2]" aria-hidden>
                  -
                </span>
                <p className="text-xs sm:text-sm text-[#57534E] leading-snug">
                  {t(blogHeaderCopy.subtitle)}
                </p>
              </div>
            </div>

            <div
              className="flex items-center gap-2 overflow-x-auto pb-0.5 shrink-0"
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
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all border ${
                      isKa ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                    } ${
                      active
                        ? "bg-[#1F4B38] text-[#FAF9F6] border-[#1F4B38] shadow-[0_6px_16px_-8px_rgba(31,75,56,0.55)]"
                        : "bg-white text-[#44403C] border-[#E4DFD7] hover:border-[#1F4B38]/45 hover:text-[#1F4B38]"
                    }`}
                  >
                    <span>{t(tab.label)}</span>
                    {count > 0 && (
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums ${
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
        </div>
      </section>

      {/* Posts Immediately Visible Above the Fold */}
      <section className="container-luxe pt-6 md:pt-8">
        {featuredPost ? (
          <>
            <FeaturedBlogCard post={featuredPost} />

            {secondaryPosts.length > 0 && (
              <div className="mt-10 md:mt-12">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b border-[#E4DFD7]">
                  <h2
                    style={{ fontFamily: EDITORIAL_SERIF }}
                    className={`text-xl sm:text-2xl font-semibold text-[#1C1917] ${
                      isKa ? "leading-[1.26]" : "leading-tight"
                    }`}
                  >
                    {t({
                      en: "More Stories & Field Guides",
                      ka: "მეტი სტატია და სალაშქრო გზამკვლევი",
                    })}
                  </h2>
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

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
                  {secondaryPosts.map((post, idx) => {
                    const { colSpan, variant } = getBentoSlot(
                      idx,
                      secondaryPosts.length,
                    );
                    const issueNumber = String(idx + 2).padStart(2, "0");
                    return (
                      <Reveal
                        key={post.slug}
                        delay={idx * 60}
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
          <div className="rounded-2xl border border-[#E4DFD7] bg-white p-10 md:p-14 text-center max-w-xl mx-auto shadow-[0_14px_40px_-28px_rgba(28,25,23,0.16)]">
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
