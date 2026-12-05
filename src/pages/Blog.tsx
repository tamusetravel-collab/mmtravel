import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { TourImage } from "@/components/TourImage";
import { BlogCard } from "@/components/BlogCard";
import { images } from "@/data/images";
import {
  blogCategories,
  blogPosts,
  type BlogCategory,
} from "@/data/blogPosts";

type FilterValue = "all" | BlogCategory;

const blogHero = {
  eyebrow: {
    en: "MM Travel Journal",
    ka: "MM Travel ჟურნალი",
  },
  title: {
    en: "Georgia Adventure & Trekking Blog",
    ka: "ბლოგი - ლაშქრობა და თავგადასავლები საქართველოში",
  },
  subtitle: {
    en: "Practical guides, trail tips, and seasonal advice from GMGA-certified local mountain guides in Kutaisi.",
    ka: "პრაქტიკული რჩევები, მარშრუტების გიდები და სეზონური რეკომენდაციები GMGA გიდებისგან.",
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

  return (
    <div className="pb-4">
      <Seo
        title={t({
          en: "Georgia Adventure & Trekking Blog | MM Travel Georgia",
          ka: "ბლოგი - ლაშქრობა და თავგადასავლები საქართველოში | MM Travel Georgia",
        })}
        description={t(blogHero.subtitle)}
        image={images.categoryTrekking}
        path="/blog"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />

      {/* Hero */}
      <section className="relative min-h-[38vh] md:min-h-[42vh] flex items-end overflow-hidden">
        <TourImage
          src={images.categoryTrekking}
          alt={t(blogHero.title)}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/55 to-foreground/30"
          aria-hidden
        />
        <div className="container-luxe relative z-10 pb-10 pt-32 md:pt-36">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">
              {t(blogHero.eyebrow)}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-background leading-[1.08] max-w-4xl">
              {t(blogHero.title)}
            </h1>
            <p className="mt-5 max-w-2xl text-background/85 text-base md:text-lg leading-relaxed">
              {t(blogHero.subtitle)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container-luxe py-4">
          <div
            className="flex gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label={t({ en: "Blog categories", ka: "ბლოგის კატეგორიები" })}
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
                  className={`shrink-0 inline-flex items-center px-4 md:px-5 py-2.5 rounded-full text-[11px] md:text-[12px] uppercase tracking-[0.18em] transition-all border ${
                    active
                      ? "bg-gold text-white border-gold shadow-[0_4px_16px_-6px_hsl(var(--gold)/0.5)]"
                      : "bg-card text-foreground/75 border-border hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="container-luxe pt-12 md:pt-16">
        {filteredPosts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 70}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card p-10 md:p-14 text-center max-w-xl mx-auto">
            <BookOpen
              size={30}
              strokeWidth={1.3}
              className="mx-auto text-gold mb-4"
            />
            <h2 className="font-serif text-2xl text-foreground">
              {t({
                en: "New articles coming soon",
                ka: "ამ კატეგორიაში სტატიები მალე დაემატება",
              })}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {t({
                en: "Our guides are preparing fresh stories and trail advice for this topic. Browse all published guides in the meantime.",
                ka: "ჩვენი გიდები ამ თემაზე ახალ გზამკვლევებს ამზადებენ. მანამდე შეგიძლიათ გაეცნოთ ყველა გამოქვეყნებულ სტატიას.",
              })}
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="btn-ghost-gold mt-6"
            >
              {t({ en: "Show All Articles", ka: "ყველა სტატიის ნახვა" })}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Blog;
