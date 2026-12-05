import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Compass,
  Lightbulb,
  MessageCircle,
  User,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/Reveal";
import { TourImage } from "@/components/TourImage";
import { TourCard } from "@/components/TourCard";
import { BlogCard } from "@/components/BlogCard";
import { images } from "@/data/images";
import { getTourBySlug, siteConfig, type Tour } from "@/data/tours";
import { buildWhatsAppUrl } from "@/lib/booking";
import {
  formatBlogDate,
  formatReadingTime,
  getBlogPostBySlug,
  getCategoryLabel,
  getRelatedBlogPosts,
  type BlogBlock,
} from "@/data/blogPosts";

const renderBlock = (block: BlogBlock, index: number) => {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={index}
          className="font-serif text-2xl md:text-3xl text-foreground leading-tight mt-11 mb-4"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={index}
          className="font-serif text-xl md:text-2xl text-foreground leading-snug mt-8 mb-3"
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p
          key={index}
          className="text-foreground/85 text-[16px] leading-[1.8] mb-5"
        >
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul key={index} className="space-y-2.5 my-5 pl-1">
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="flex gap-3 text-foreground/85 text-[15.5px] leading-[1.75]"
            >
              <span
                className="mt-2.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside
          key={index}
          className="border-l-4 border-gold/50 bg-gold/[0.06] rounded-sm p-5 md:p-6 my-8 flex gap-4"
        >
          <Lightbulb
            className="text-gold shrink-0 mt-0.5"
            size={22}
            strokeWidth={1.5}
          />
          <div>
            <p className="eyebrow mb-2">{block.title}</p>
            <p className="text-foreground/85 text-[15px] leading-relaxed">
              {block.text}
            </p>
          </div>
        </aside>
      );
    default:
      return null;
  }
};

const BlogPost = () => {
  const { slug = "" } = useParams();
  const { lang, t } = useLang();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="pt-32 pb-24">
        <Seo
          title={t({
            en: "Article Not Found | MM Travel Georgia",
            ka: "სტატია ვერ მოიძებნა | MM Travel Georgia",
          })}
          description={t({
            en: "The blog article you requested could not be found.",
            ka: "მოთხოვნილი ბლოგის სტატია ვერ მოიძებნა.",
          })}
          path={`/blog/${slug}`}
          locale={lang === "ka" ? "ka_GE" : "en_US"}
          noindex
        />
        <div className="container-luxe max-w-xl text-center py-12">
          <p className="eyebrow mb-3">404</p>
          <h1 className="font-serif text-3xl md:text-4xl text-foreground">
            {t({ en: "Article not found", ka: "სტატია ვერ მოიძებნა" })}
          </h1>
          <p className="mt-4 text-muted-foreground">
            {t({
              en: "This article may have been moved or does not exist yet.",
              ka: "შესაძლოა ეს სტატია გადატანილია ან ჯერ არ არსებობს.",
            })}
          </p>
          <Link to="/blog" className="btn-gold mt-8">
            <ArrowLeft size={14} />
            {t({ en: "Back to Blog", ka: "ბლოგზე დაბრუნება" })}
          </Link>
        </div>
      </div>
    );
  }

  const content = post[lang];
  const categoryLabel = getCategoryLabel(post.category, lang);

  const relatedTours: Tour[] = post.relatedTourSlugs
    .map((tourSlug) => getTourBySlug(tourSlug))
    .filter((tour): tour is Tour => Boolean(tour));

  const relatedPosts = getRelatedBlogPosts(post.slug, 3);

  const whatsappMessage =
    lang === "ka"
      ? `გამარჯობა MM Travel Georgia! წავიკითხე თქვენი სტატია "${content.title}" და მსურს ტურის დაგეგმვა საქართველოში.`
      : `Hello MM Travel Georgia! I just read "${content.title}" on your blog and would like advice on planning a tour in Georgia.`;

  const whatsappHref = buildWhatsAppUrl(siteConfig.phone, whatsappMessage);

  return (
    <div className="pt-28 md:pt-32 pb-4">
      <Seo
        title={content.seoTitle ?? `${content.title} | MM Travel Georgia`}
        description={content.seoDescription ?? content.excerpt}
        image={post.coverImage}
        path={`/blog/${post.slug}`}
        locale={lang === "ka" ? "ka_GE" : "en_US"}
        ogType="article"
      />

      <article className="container-luxe">
        {/* Top back link + Article header */}
        <div className="max-w-[800px] mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold hover:underline mb-8"
          >
            <ArrowLeft size={14} />
            {t({ en: "Back to Blog", ka: "ბლოგზე დაბრუნება" })}
          </Link>

          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center rounded-full bg-gold/10 border border-gold/30 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                {categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar size={13} className="text-gold shrink-0" />
                <time dateTime={post.publishedAt}>
                  {formatBlogDate(post.publishedAt, lang)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock size={13} className="text-gold shrink-0" />
                <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-foreground leading-[1.15]">
              {content.title}
            </h1>

            <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">
              {content.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-border flex items-center gap-2.5 text-sm text-foreground/80">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary border border-border text-gold">
                <User size={15} />
              </span>
              <span className="font-medium">{post.author[lang]}</span>
            </div>
          </Reveal>
        </div>

        {/* Cover Image */}
        <div className="max-w-[920px] mx-auto mt-8 md:mt-10">
          <div className="aspect-[16/9] overflow-hidden rounded-lg border border-border bg-secondary">
            <TourImage
              src={post.coverImage}
              fallback={images.hero}
              alt={post.coverImageAlt[lang]}
              fetchPriority="high"
              className="w-full h-full object-cover"
              width={920}
              height={518}
            />
          </div>
        </div>

        {/* Article Body (max-width 800px) */}
        <div className="max-w-[800px] mx-auto mt-10 md:mt-12">
          {content.blocks.map((block, index) => renderBlock(block, index))}
        </div>
      </article>

      {/* Related Tours + WhatsApp CTA Box */}
      <section className="container-luxe mt-16 md:mt-20">
        <div className="rounded-xl border border-gold/25 bg-secondary/70 p-6 sm:p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3 flex items-center gap-2">
                <Compass size={14} />
                {t({
                  en: "Related Tours & Local Advice",
                  ka: "დაკავშირებული ტურები და კონსულტაცია",
                })}
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-foreground leading-tight">
                {t({
                  en: "Experience These Routes With GMGA-Certified Guides",
                  ka: "გაიარე ეს მარშრუტები GMGA-ს სერტიფიცირებულ გიდებთან ერთად",
                })}
              </h2>
              <p className="mt-3 text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                {t({
                  en: "Have questions about trail conditions, dates, or group size? Message our Kutaisi guiding team directly on WhatsApp for honest local advice.",
                  ka: "გაქვს კითხვები ბილიკის მდგომარეობაზე, თარიღებზე ან ჯგუფის ზომაზე? მოგვწერე პირდაპირ WhatsApp-ზე ჩვენს ქუთაისის გუნდს.",
                })}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <MessageCircle size={15} />
                {t({ en: "Ask on WhatsApp", ka: "მოგვწერე WhatsApp-ზე" })}
              </a>
              <Link to="/book" className="btn-ghost-gold">
                {t({ en: "Plan Custom Trip", ka: "ტურის დაგეგმვა" })}
              </Link>
            </div>
          </div>

          {relatedTours.length > 0 && (
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTours.map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Posts + Bottom Back to Blog */}
      <section className="container-luxe mt-16 md:mt-20">
        {relatedPosts.length > 0 && (
          <div className="mb-12">
            <p className="eyebrow mb-3">
              {t({ en: "Keep Reading", ka: "განაგრძე კითხვა" })}
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
              {t({ en: "Related Articles", ka: "მსგავსი სტატიები" })}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-border pt-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold hover:underline"
          >
            <ArrowLeft size={14} />
            {t({ en: "Back to Blog", ka: "ბლოგზე დაბრუნება" })}
          </Link>
          <Link
            to="/adventures"
            className="text-xs uppercase tracking-[0.22em] text-muted-foreground hover:text-gold transition-colors"
          >
            {t({ en: "Explore All Adventures", ka: "ყველა თავგადასავლის ნახვა" })}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
