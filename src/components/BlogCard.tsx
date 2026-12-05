import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { TourImage } from "@/components/TourImage";
import { images } from "@/data/images";
import {
  formatBlogDate,
  formatReadingTime,
  getCategoryLabel,
  type BlogPost,
} from "@/data/blogPosts";

interface BlogCardProps {
  post: BlogPost;
  className?: string;
}

export const BlogCard = ({ post, className = "" }: BlogCardProps) => {
  const { lang, t } = useLang();
  const content = post[lang];
  const categoryLabel = getCategoryLabel(post.category, lang);

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group flex flex-col bg-card rounded-lg overflow-hidden border border-border hover:border-foreground/25 transition-colors h-full ${className}`}
    >
      <div className="aspect-[16/10] relative overflow-hidden">
        <TourImage
          src={post.coverImage}
          fallback={images.hero}
          alt={post.coverImageAlt[lang]}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          width={640}
          height={400}
        />
        <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-background/90 backdrop-blur-sm border border-border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
          {categoryLabel}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={13} className="text-gold shrink-0" />
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt, lang)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} className="text-gold shrink-0" />
            <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
          </span>
        </div>

        <h2 className="mt-3 font-serif text-xl font-semibold leading-snug tracking-tight text-foreground group-hover:text-gold transition-colors">
          {content.title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3 flex-1">
          {content.excerpt}
        </p>

        <div className="mt-5 pt-4 border-t border-border/70 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-gold text-[11px] uppercase tracking-[0.24em] font-medium group-hover:gap-3 transition-all">
            {t({ en: "Read More", ka: "წაიკითხე მეტი" })} <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
};
