import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { TourImage } from "@/components/TourImage";
import { images } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";
import {
  formatBlogDate,
  formatReadingTime,
  getCategoryLabel,
  type BlogPost,
} from "@/data/blogPosts";

export const EDITORIAL_SERIF =
  "'Cormorant Garamond', 'Noto Serif Georgian', Georgia, serif";

interface BlogCardProps {
  post: BlogPost;
  className?: string;
}

export const FeaturedBlogCard = ({ post }: { post: BlogPost }) => {
  const { lang, t } = useLang();
  const content = post[lang];
  const categoryLabel = getCategoryLabel(post.category, lang);

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group grid lg:grid-cols-[3fr_2fr] bg-white rounded-xl overflow-hidden border border-[#E7E5E4] hover:border-[#1F4B38]/40 shadow-[0_18px_50px_-30px_rgba(28,25,23,0.18)] transition-all duration-500"
    >
      <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#E7E5E4]">
        <TourImage
          src={getTourPreview(post.coverImage)}
          fallback={post.coverImageFallback ?? images.hero}
          alt={post.coverImageAlt[lang]}
          fetchPriority="high"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          width={960}
          height={640}
        />
        <span className="absolute top-5 left-5 inline-flex items-center rounded-full bg-[#1F4B38] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF9F6]">
          {t({ en: "Featured Story", ka: "გამორჩეული სტატია" })}
        </span>
      </div>

      <div className="p-7 sm:p-9 lg:p-11 flex flex-col justify-between bg-white">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-[#EDF3F0] border border-[#D4E2DB] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1F4B38]">
              {categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#57534E]">
              <Clock size={13} className="text-[#1F4B38] shrink-0" />
              <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
            </span>
          </div>

          <h2
            style={{ fontFamily: EDITORIAL_SERIF }}
            className="mt-5 text-3xl sm:text-[34px] lg:text-[38px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1C1917] group-hover:text-[#1F4B38] transition-colors"
          >
            {content.title}
          </h2>

          <p className="mt-4 text-[15px] leading-[1.75] text-[#57534E]">
            {content.excerpt}
          </p>
        </div>

        <div className="mt-8 pt-5 border-t border-[#E7E5E4] flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#78716C]">
            <Calendar size={13} className="text-[#1F4B38] shrink-0" />
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt, lang)}
            </time>
          </span>
          <span className="inline-flex items-center gap-2 text-[#1F4B38] text-xs font-semibold uppercase tracking-[0.2em] group-hover:gap-3 transition-all">
            {t({ en: "Read Story", ka: "წაიკითხე სტატია" })}{" "}
            <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
};

export const BlogCard = ({ post, className = "" }: BlogCardProps) => {
  const { lang, t } = useLang();
  const content = post[lang];
  const categoryLabel = getCategoryLabel(post.category, lang);

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group flex flex-col bg-white rounded-xl overflow-hidden border border-[#E7E5E4] hover:border-[#1F4B38]/40 shadow-[0_12px_36px_-26px_rgba(28,25,23,0.16)] transition-all duration-500 h-full ${className}`}
    >
      <div className="aspect-[16/10] relative overflow-hidden bg-[#E7E5E4]">
        <TourImage
          src={getTourPreview(post.coverImage)}
          fallback={post.coverImageFallback ?? images.hero}
          alt={post.coverImageAlt[lang]}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          width={640}
          height={400}
        />
        <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-[#FAF9F6]/95 backdrop-blur-sm border border-[#E7E5E4] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1F4B38]">
          {categoryLabel}
        </span>
        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#1C1917]/75 backdrop-blur-sm px-2.5 py-1 text-[11px] text-[#FAF9F6]">
          <Clock size={11} />
          <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
        </span>
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#78716C]">
          <Calendar size={12} className="text-[#1F4B38] shrink-0" />
          <time dateTime={post.publishedAt}>
            {formatBlogDate(post.publishedAt, lang)}
          </time>
        </div>

        <h3
          style={{ fontFamily: EDITORIAL_SERIF }}
          className="mt-3 text-2xl font-semibold leading-[1.18] tracking-[-0.01em] text-[#1C1917] group-hover:text-[#1F4B38] transition-colors"
        >
          {content.title}
        </h3>

        <p className="mt-3 text-sm leading-[1.7] text-[#57534E] line-clamp-3 flex-1">
          {content.excerpt}
        </p>

        <div className="mt-6 pt-4 border-t border-[#E7E5E4] flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[#1F4B38] text-[11px] uppercase tracking-[0.2em] font-semibold group-hover:gap-3 transition-all">
            {t({ en: "Read Story", ka: "წაიკითხე სტატია" })}{" "}
            <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
};
