import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Camera, Clock, Compass } from "lucide-react";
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

export type BlogCardVariant = "standard" | "overlay" | "wide";

interface BlogCardProps {
  post: BlogPost;
  variant?: BlogCardVariant;
  issueNumber?: string;
  className?: string;
}

function countPostPhotos(post: BlogPost): number {
  const seen = new Set<string>([post.coverImage]);
  for (const block of post.en.blocks) {
    if (block.type === "image") seen.add(block.src);
    else if (block.type === "photo-grid") {
      for (const photo of block.images) seen.add(photo.src);
    }
  }
  for (const item of post.gallery ?? []) seen.add(item.src);
  return seen.size;
}

export const FeaturedBlogCard = ({ post }: { post: BlogPost }) => {
  const { lang, t } = useLang();
  const content = post[lang];
  const categoryLabel = getCategoryLabel(post.category, lang);
  const photoCount = countPostPhotos(post);
  const isKa = lang === "ka";
  const highlights = content.quickFacts?.slice(0, 2) ?? [];

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group relative grid lg:grid-cols-12 bg-white rounded-2xl overflow-hidden border border-[#E4DFD7] hover:border-[#1F4B38]/45 shadow-[0_20px_56px_-32px_rgba(28,25,23,0.22)] hover:shadow-[0_30px_76px_-32px_rgba(22,56,41,0.3)] hover:-translate-y-1 transition-all duration-500"
    >
      {/* Visual side */}
      <div className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[470px] overflow-hidden bg-[#161412]">
        <TourImage
          src={getTourPreview(post.coverImage)}
          fallback={post.coverImageFallback ?? images.hero}
          alt={post.coverImageAlt[lang]}
          fetchPriority="high"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          width={1120}
          height={720}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/70 via-[#141210]/10 to-[#141210]/20 pointer-events-none"
          aria-hidden
        />

        <div className="absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#1F4B38] border border-[#2F6A50] px-3.5 py-1.5 text-[11px] font-semibold text-[#FAF9F6] shadow-sm ${
              isKa ? "tracking-[0.04em]" : "uppercase tracking-[0.2em]"
            }`}
          >
            <Compass size={12} className="text-[#D6C7B2]" />
            {t({ en: "Featured Story", ka: "მთავარი სტატია" })}
          </span>

          {post.priceHighlight && (
            <span className="inline-flex items-center rounded-full bg-[#141210]/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#FAF9F6]">
              {post.priceHighlight[lang]}
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141210]/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] text-[#FAF9F6]">
            <Camera size={12} className="text-[#D6C7B2]" />
            <span>
              {photoCount}{" "}
              {t({
                en: photoCount === 1 ? "photo" : "photos",
                ka: "ფოტო",
              })}
            </span>
          </span>
        </div>
      </div>

      {/* Editorial copy side */}
      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 xl:p-11 flex flex-col justify-between bg-white">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-semibold tabular-nums text-[#A8A29E] tracking-[0.18em]">
              01
            </span>
            <span className="h-3 w-[1px] bg-[#E4DFD7]" aria-hidden />
            <span
              className={`inline-flex items-center rounded-full bg-[#EDF3F0] border border-[#D4E2DB] px-3 py-1 text-[11px] font-semibold text-[#1F4B38] ${
                isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.16em]"
              }`}
            >
              {categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#57534E]">
              <Clock size={13} className="text-[#1F4B38] shrink-0" />
              <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
            </span>
          </div>

          <h2
            style={{ fontFamily: EDITORIAL_SERIF }}
            className={`mt-5 text-[28px] sm:text-[34px] lg:text-[36px] font-semibold text-[#1C1917] group-hover:text-[#1F4B38] transition-colors ${
              isKa
                ? "leading-[1.26] tracking-normal"
                : "leading-[1.1] tracking-[-0.015em]"
            }`}
          >
            {content.title}
          </h2>

          <p
            className={`mt-4 text-[15px] text-[#57534E] ${
              isKa ? "leading-[1.82]" : "leading-[1.74]"
            }`}
          >
            {content.excerpt}
          </p>

          {highlights.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3 pt-5 border-t border-[#EFECE6]">
              {highlights.map((fact, idx) => (
                <div key={idx} className="min-w-0">
                  <p
                    className={`text-[10px] font-semibold text-[#78716C] ${
                      isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.16em]"
                    }`}
                  >
                    {fact.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#1C1917] leading-snug line-clamp-2">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-7 pt-5 border-t border-[#E4DFD7] flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#78716C]">
            <Calendar size={13} className="text-[#1F4B38] shrink-0" />
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt, lang)}
            </time>
          </span>
          <span
            className={`inline-flex items-center gap-2.5 text-[#1F4B38] text-xs font-semibold ${
              isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.18em]"
            }`}
          >
            <span>{t({ en: "Read Story", ka: "წაიკითხე სტატია" })}</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1F4B38]/30 bg-[#FAF9F6] text-[#1F4B38] group-hover:bg-[#1F4B38] group-hover:border-[#1F4B38] group-hover:text-[#FAF9F6] transition-all duration-300">
              <ArrowUpRight size={15} />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export const BlogCard = ({
  post,
  variant = "standard",
  issueNumber,
  className = "",
}: BlogCardProps) => {
  const { lang, t } = useLang();
  const content = post[lang];
  const categoryLabel = getCategoryLabel(post.category, lang);
  const photoCount = countPostPhotos(post);
  const isKa = lang === "ka";

  if (variant === "overlay") {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#292524]/15 bg-[#161412] min-h-[390px] sm:min-h-[440px] lg:min-h-[490px] shadow-[0_18px_50px_-28px_rgba(20,18,16,0.4)] hover:shadow-[0_28px_70px_-28px_rgba(20,18,16,0.52)] hover:-translate-y-1 transition-all duration-500 h-full ${className}`}
      >
        <TourImage
          src={getTourPreview(post.coverImage)}
          fallback={post.coverImageFallback ?? images.hero}
          alt={post.coverImageAlt[lang]}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          width={960}
          height={680}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#12100E]/95 via-[#12100E]/55 to-[#12100E]/20 transition-opacity duration-500 group-hover:via-[#12100E]/60"
          aria-hidden
        />

        {/* Top badges */}
        <div className="relative z-10 p-5 sm:p-7 flex flex-wrap items-center justify-between gap-2.5">
          <span
            className={`inline-flex items-center rounded-full bg-[#FAF9F6]/95 backdrop-blur-sm px-3.5 py-1 text-[11px] font-semibold text-[#1F4B38] shadow-sm ${
              isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.16em]"
            }`}
          >
            {categoryLabel}
          </span>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#141210]/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] text-[#FAF9F6]">
              <Clock size={11} className="text-[#D6C7B2]" />
              <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#141210]/70 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[11px] text-[#FAF9F6]">
              <Camera size={11} className="text-[#D6C7B2]" />
              <span>{photoCount}</span>
            </span>
          </div>
        </div>

        {/* Bottom editorial content */}
        <div className="relative z-10 p-6 sm:p-8 lg:p-9 mt-auto">
          <div className="flex items-center gap-2.5 text-xs text-[#E7DED0]">
            {issueNumber && (
              <>
                <span className="font-semibold tabular-nums tracking-[0.16em] text-[#D6C7B2]">
                  {issueNumber}
                </span>
                <span className="h-3 w-[1px] bg-white/30" aria-hidden />
              </>
            )}
            <Calendar size={12} className="text-[#D6C7B2] shrink-0" />
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt, lang)}
            </time>
          </div>

          <h3
            style={{ fontFamily: EDITORIAL_SERIF }}
            className={`mt-3 text-2xl sm:text-[30px] lg:text-[34px] font-semibold text-[#FAF9F6] group-hover:text-[#F3ECE1] transition-colors ${
              isKa
                ? "leading-[1.28] tracking-normal"
                : "leading-[1.12] tracking-[-0.015em]"
            }`}
          >
            {content.title}
          </h3>

          <p
            className={`mt-3 text-sm sm:text-[15px] text-[#E7E5E4]/90 line-clamp-2 max-w-2xl ${
              isKa ? "leading-[1.8]" : "leading-[1.7]"
            }`}
          >
            {content.excerpt}
          </p>

          <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
            <span
              className={`inline-flex items-center gap-2 text-[#FAF9F6] text-xs font-semibold ${
                isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.18em]"
              }`}
            >
              <span>{t({ en: "Read Story", ka: "წაიკითხე სტატია" })}</span>
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-[#FAF9F6] group-hover:bg-[#1F4B38] group-hover:border-[#1F4B38] transition-all duration-300">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "wide") {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className={`group grid md:grid-cols-12 bg-white rounded-2xl overflow-hidden border border-[#E4DFD7] hover:border-[#1F4B38]/45 shadow-[0_14px_40px_-28px_rgba(28,25,23,0.2)] hover:shadow-[0_24px_60px_-28px_rgba(22,56,41,0.26)] hover:-translate-y-1 transition-all duration-500 ${className}`}
      >
        <div className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:min-h-[340px] overflow-hidden bg-[#E7E5E4]">
          <TourImage
            src={getTourPreview(post.coverImage)}
            fallback={post.coverImageFallback ?? images.hero}
            alt={post.coverImageAlt[lang]}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            width={800}
            height={520}
          />
          <span
            className={`absolute top-4 left-4 inline-flex items-center rounded-full bg-[#FAF9F6]/95 backdrop-blur-sm border border-[#E7E5E4] px-3.5 py-1 text-[11px] font-semibold text-[#1F4B38] ${
              isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.16em]"
            }`}
          >
            {categoryLabel}
          </span>
          <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#1C1917]/75 backdrop-blur-sm px-3 py-1 text-[11px] text-[#FAF9F6]">
            <Clock size={11} className="text-[#D6C7B2]" />
            <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
          </span>
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-[#78716C]">
              {issueNumber && (
                <>
                  <span className="font-semibold tabular-nums tracking-[0.16em] text-[#A8A29E]">
                    {issueNumber}
                  </span>
                  <span className="h-3 w-[1px] bg-[#E4DFD7]" aria-hidden />
                </>
              )}
              <Calendar size={12} className="text-[#1F4B38] shrink-0" />
              <time dateTime={post.publishedAt}>
                {formatBlogDate(post.publishedAt, lang)}
              </time>
            </div>

            <h3
              style={{ fontFamily: EDITORIAL_SERIF }}
              className={`mt-3.5 text-2xl sm:text-[28px] font-semibold text-[#1C1917] group-hover:text-[#1F4B38] transition-colors ${
                isKa
                  ? "leading-[1.28] tracking-normal"
                  : "leading-[1.15] tracking-[-0.01em]"
              }`}
            >
              {content.title}
            </h3>

            <p
              className={`mt-3.5 text-sm sm:text-[15px] text-[#57534E] line-clamp-3 ${
                isKa ? "leading-[1.82]" : "leading-[1.72]"
              }`}
            >
              {content.excerpt}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E4DFD7] flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#78716C]">
              <Camera size={13} className="text-[#1F4B38]" />
              <span>
                {photoCount}{" "}
                {t({ en: photoCount === 1 ? "photo" : "photos", ka: "ფოტო" })}
              </span>
            </span>
            <span
              className={`inline-flex items-center gap-2 text-[#1F4B38] text-xs font-semibold ${
                isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.18em]"
              }`}
            >
              <span>{t({ en: "Read Story", ka: "წაიკითხე სტატია" })}</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1F4B38]/30 bg-[#FAF9F6] text-[#1F4B38] group-hover:bg-[#1F4B38] group-hover:border-[#1F4B38] group-hover:text-[#FAF9F6] transition-all duration-300">
                <ArrowUpRight size={14} />
              </span>
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E4DFD7] hover:border-[#1F4B38]/45 shadow-[0_14px_40px_-28px_rgba(28,25,23,0.18)] hover:shadow-[0_24px_60px_-28px_rgba(22,56,41,0.25)] hover:-translate-y-1 transition-all duration-500 h-full ${className}`}
    >
      <div className="aspect-[16/10] relative overflow-hidden bg-[#E7E5E4]">
        <TourImage
          src={getTourPreview(post.coverImage)}
          fallback={post.coverImageFallback ?? images.hero}
          alt={post.coverImageAlt[lang]}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          width={640}
          height={400}
        />
        <span
          className={`absolute top-4 left-4 inline-flex items-center rounded-full bg-[#FAF9F6]/95 backdrop-blur-sm border border-[#E7E5E4] px-3 py-1 text-[10.5px] font-semibold text-[#1F4B38] shadow-sm ${
            isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.16em]"
          }`}
        >
          {categoryLabel}
        </span>
        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#1C1917]/75 backdrop-blur-sm px-2.5 py-1 text-[11px] text-[#FAF9F6]">
          <Clock size={11} className="text-[#D6C7B2]" />
          <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
        </span>
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-[#78716C]">
          <span className="inline-flex items-center gap-1.5">
            {issueNumber && (
              <>
                <span className="font-semibold tabular-nums tracking-[0.14em] text-[#A8A29E]">
                  {issueNumber}
                </span>
                <span className="h-3 w-[1px] bg-[#E4DFD7]" aria-hidden />
              </>
            )}
            <Calendar size={12} className="text-[#1F4B38] shrink-0" />
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt, lang)}
            </time>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-[#78716C]">
            <Camera size={11} className="text-[#1F4B38]" />
            <span>{photoCount}</span>
          </span>
        </div>

        <h3
          style={{ fontFamily: EDITORIAL_SERIF }}
          className={`mt-3.5 text-[22px] sm:text-2xl font-semibold text-[#1C1917] group-hover:text-[#1F4B38] transition-colors ${
            isKa
              ? "leading-[1.3] tracking-normal"
              : "leading-[1.18] tracking-[-0.01em]"
          }`}
        >
          {content.title}
        </h3>

        <p
          className={`mt-3 text-sm text-[#57534E] line-clamp-3 flex-1 ${
            isKa ? "leading-[1.82]" : "leading-[1.72]"
          }`}
        >
          {content.excerpt}
        </p>

        <div className="mt-6 pt-4 border-t border-[#E4DFD7] flex items-center justify-between gap-3">
          <span
            className={`text-[#1F4B38] text-[11.5px] font-semibold ${
              isKa ? "tracking-[0.03em]" : "uppercase tracking-[0.18em]"
            }`}
          >
            {t({ en: "Read Story", ka: "წაიკითხე სტატია" })}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1F4B38]/30 bg-[#FAF9F6] text-[#1F4B38] group-hover:bg-[#1F4B38] group-hover:border-[#1F4B38] group-hover:text-[#FAF9F6] transition-all duration-300">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
};
