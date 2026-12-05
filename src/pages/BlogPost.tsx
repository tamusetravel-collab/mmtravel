import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Expand,
  List,
  MessageCircle,
  Mountain,
  ShieldAlert,
  User,
  X,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/Reveal";
import { TourImage } from "@/components/TourImage";
import { BlogCard, EDITORIAL_SERIF } from "@/components/BlogCard";
import { getTourImage, images } from "@/data/images";
import { getTourPreview } from "@/data/tourImagePreviews";
import { getTourBySlug, siteConfig, type Tour } from "@/data/tours";
import { localizeDestination, localizeTour } from "@/data/toursKa";
import { buildWhatsAppUrl } from "@/lib/booking";
import { formatTourCardPrice } from "@/lib/formatPrice";
import {
  formatBlogDate,
  formatReadingTime,
  getBlogPostBySlug,
  getCategoryLabel,
  getRelatedBlogPosts,
  slugifyHeading,
  type BlogBlock,
} from "@/data/blogPosts";

interface TocItem {
  id: string;
  text: string;
}

interface LightboxPhoto {
  src: string;
  alt: string;
  caption?: string;
}

const BlogPost = () => {
  const { slug = "" } = useParams();
  const { lang, t } = useLang();
  const post = getBlogPostBySlug(slug);

  const [progress, setProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const content = post?.[lang];

  const blocksWithIds = useMemo(() => {
    if (!content) return [];
    let h2Count = 0;
    return content.blocks.map((block) => {
      if (block.type === "h2") {
        h2Count += 1;
        return { block, id: slugifyHeading(block.text, h2Count) };
      }
      return { block, id: undefined };
    });
  }, [content]);

  const tocItems: TocItem[] = useMemo(
    () =>
      blocksWithIds
        .filter(
          (entry): entry is { block: Extract<BlogBlock, { type: "h2" }>; id: string } =>
            entry.block.type === "h2" && Boolean(entry.id),
        )
        .map((entry) => ({ id: entry.id, text: entry.block.text })),
    [blocksWithIds],
  );

  // Collect every unique photo in the article (inline + gallery) for seamless lightbox browsing
  const allLightboxPhotos: LightboxPhoto[] = useMemo(() => {
    if (!post || !content) return [];
    const list: LightboxPhoto[] = [];
    const seen = new Set<string>();
    const add = (photo: LightboxPhoto) => {
      if (seen.has(photo.src)) return;
      seen.add(photo.src);
      list.push(photo);
    };

    add({
      src: post.coverImage,
      alt: post.coverImageAlt[lang],
      caption: post.coverImageAlt[lang],
    });

    for (const block of content.blocks) {
      if (block.type === "image") {
        add({ src: block.src, alt: block.alt, caption: block.caption ?? block.alt });
      } else if (block.type === "photo-grid") {
        for (const item of block.images) {
          add({
            src: item.src,
            alt: item.alt,
            caption: item.caption ?? block.caption ?? item.alt,
          });
        }
      }
    }

    for (const item of post.gallery ?? []) {
      add({
        src: item.src,
        alt: item.alt[lang],
        caption: item.caption[lang],
      });
    }

    return list;
  }, [post, content, lang]);

  const openLightboxBySrc = useCallback(
    (src: string) => {
      const idx = allLightboxPhotos.findIndex((item) => item.src === src);
      setLightboxIndex(idx >= 0 ? idx : 0);
    },
    [allLightboxPhotos],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((current) => {
        if (current === null || allLightboxPhotos.length === 0) return null;
        return (current + delta + allLightboxPhotos.length) % allLightboxPhotos.length;
      });
    },
    [allLightboxPhotos.length],
  );

  // Preload adjacent lightbox photos for instant next/prev navigation
  useEffect(() => {
    if (lightboxIndex === null || allLightboxPhotos.length < 2) return;
    const nextPhoto = allLightboxPhotos[(lightboxIndex + 1) % allLightboxPhotos.length];
    const prevPhoto =
      allLightboxPhotos[(lightboxIndex - 1 + allLightboxPhotos.length) % allLightboxPhotos.length];
    for (const item of [nextPhoto, prevPhoto]) {
      const pre = new window.Image();
      pre.src = item.src;
    }
  }, [lightboxIndex, allLightboxPhotos]);

  // Keyboard controls for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      else if (event.key === "ArrowRight") stepLightbox(1);
      else if (event.key === "ArrowLeft") stepLightbox(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  // Reading progress bar + active TOC section tracking
  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      if (tocItems.length > 0) {
        let current = tocItems[0].id;
        for (const item of tocItems) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= 150) {
            current = item.id;
          }
        }
        setActiveHeading(current);
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [tocItems]);

  if (!post || !content) {
    return (
      <div className="bg-[#FAF9F6] text-[#1C1917] pb-20">
        <Seo
          title={t({
            en: "Article Not Found | MM Travel Georgia",
            ka: "სტატია ვერ მოიძებნა | MM Travel Georgia",
          })}
          description={t({
            en: "The journal article you requested could not be found.",
            ka: "მოთხოვნილი ჟურნალის სტატია ვერ მოიძებნა.",
          })}
          path={`/blog/${slug}`}
          locale={lang === "ka" ? "ka_GE" : "en_US"}
          noindex
        />
        <div className="bg-[#161412] h-24" aria-hidden />
        <div className="container-luxe max-w-xl text-center py-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#1F4B38] font-semibold mb-3">
            404
          </p>
          <h1
            style={{ fontFamily: EDITORIAL_SERIF }}
            className="text-4xl md:text-5xl font-semibold text-[#1C1917]"
          >
            {t({ en: "Story not found", ka: "სტატია ვერ მოიძებნა" })}
          </h1>
          <p className="mt-4 text-[#57534E]">
            {t({
              en: "This article may have been moved or does not exist yet.",
              ka: "შესაძლოა ეს სტატია გადატანილია ან ჯერ არ არსებობს.",
            })}
          </p>
          <Link
            to="/blog"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1F4B38] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F6] hover:bg-[#173A2B] transition-colors"
          >
            <ArrowLeft size={14} />
            {t({ en: "Back to Journal", ka: "ჟურნალზე დაბრუნება" })}
          </Link>
        </div>
      </div>
    );
  }

  const categoryLabel = getCategoryLabel(post.category, lang);

  const relatedTours: Tour[] = post.relatedTourSlugs
    .map((tourSlug) => getTourBySlug(tourSlug))
    .filter((tour): tour is Tour => Boolean(tour));

  const primaryTour = relatedTours[0];
  const primaryTourLocalized = primaryTour ? localizeTour(primaryTour, lang) : undefined;
  const primaryTourPrice =
    post.priceHighlight?.[lang] ??
    (primaryTour
      ? primaryTour.priceLabel?.[lang] ??
        formatTourCardPrice(
          primaryTour.price,
          primaryTour.currency,
          lang,
          t(T.toursSection.onRequest),
        )
      : undefined);

  const relatedPosts = getRelatedBlogPosts(post.slug, 3);
  const galleryLandscape = (post.gallery ?? []).filter(
    (item) => item.orientation === "landscape",
  );
  const galleryPortrait = (post.gallery ?? []).filter(
    (item) => item.orientation === "portrait",
  );

  const whatsappMessage =
    lang === "ka"
      ? `გამარჯობა MM Travel Georgia! წავიკითხე თქვენი სტატია "${content.title}" და მაინტერესებს ტურის დაჯავშნა.`
      : `Hello MM Travel Georgia! I just read "${content.title}" in your journal and would like to ask about booking this route.`;

  const whatsappHref = buildWhatsAppUrl(siteConfig.phone, whatsappMessage);

  const firstParagraphIndex = blocksWithIds.findIndex(
    (entry) => entry.block.type === "p",
  );

  const renderBlock = (entry: { block: BlogBlock; id?: string }, index: number) => {
    const { block, id } = entry;
    const isLead = index === firstParagraphIndex;

    switch (block.type) {
      case "h2":
        return (
          <h2
            key={index}
            id={id}
            style={{ fontFamily: EDITORIAL_SERIF }}
            className="scroll-mt-28 text-3xl sm:text-[34px] font-semibold text-[#1C1917] leading-[1.16] tracking-[-0.01em] mt-12 mb-4 pt-6 border-t border-[#E7E5E4]"
          >
            {block.text}
          </h2>
        );
      case "h3":
        return (
          <h3
            key={index}
            style={{ fontFamily: EDITORIAL_SERIF }}
            className="text-2xl font-semibold text-[#1C1917] leading-snug mt-8 mb-3"
          >
            {block.text}
          </h3>
        );
      case "p":
        return (
          <p
            key={index}
            className={
              isLead
                ? "text-[#1C1917] text-[18px] sm:text-[19px] leading-[1.82] mb-7 font-normal"
                : "text-[#292524] text-[16.5px] leading-[1.85] mb-5"
            }
          >
            {block.text}
          </p>
        );
      case "ul":
        return (
          <ul key={index} className="space-y-3 my-5 pl-1">
            {block.items.map((item, itemIdx) => (
              <li
                key={itemIdx}
                className="flex gap-3.5 text-[#292524] text-[16px] leading-[1.8]"
              >
                <span
                  className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#1F4B38] shrink-0"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol key={index} className="space-y-3.5 my-6 pl-0">
            {block.items.map((item, itemIdx) => (
              <li
                key={itemIdx}
                className="flex gap-3.5 text-[#292524] text-[16px] leading-[1.8]"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDF3F0] border border-[#D4E2DB] text-xs font-semibold text-[#1F4B38]">
                  {itemIdx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        );
      case "image":
        return (
          <figure key={index} className="my-8 md:my-10">
            <button
              type="button"
              onClick={() => openLightboxBySrc(block.src)}
              className="group relative block w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#E7E5E4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4B38]"
              aria-label={t({
                en: `Open photo: ${block.alt}`,
                ka: `ფოტოს გახსნა: ${block.alt}`,
              })}
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <TourImage
                  src={block.src}
                  fallback={post.coverImageFallback ?? images.hero}
                  alt={block.alt}
                  loading={index <= 5 ? "eager" : "lazy"}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  width={1400}
                  height={788}
                />
              </div>
              <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#141210]/65 text-[#FAF9F6] backdrop-blur-sm opacity-85 group-hover:opacity-100 group-hover:bg-[#1F4B38] transition-all">
                <Expand size={15} />
              </span>
            </button>
            {block.caption && (
              <figcaption className="mt-3 text-[13px] leading-relaxed text-[#57534E] italic">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      case "photo-grid": {
        const isLandscapeGrid = block.aspect === "landscape";
        return (
          <figure key={index} className="my-8 md:my-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {block.images.map((photo, pIdx) => (
                <button
                  key={pIdx}
                  type="button"
                  onClick={() => openLightboxBySrc(photo.src)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#E7E5E4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4B38]"
                  aria-label={t({
                    en: `Open photo: ${photo.alt}`,
                    ka: `ფოტოს გახსნა: ${photo.alt}`,
                  })}
                >
                  <div
                    className={`${isLandscapeGrid ? "aspect-[16/10]" : "aspect-[3/4]"} w-full overflow-hidden`}
                  >
                    <TourImage
                      src={photo.src}
                      fallback={post.coverImageFallback ?? images.hero}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      width={isLandscapeGrid ? 1024 : 787}
                      height={isLandscapeGrid ? 640 : 1050}
                    />
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#141210]/65 text-[#FAF9F6] backdrop-blur-sm opacity-80 group-hover:opacity-100 group-hover:bg-[#1F4B38] transition-all">
                    <Expand size={14} />
                  </span>
                </button>
              ))}
            </div>
            {block.caption && (
              <figcaption className="mt-3 text-[13px] leading-relaxed text-[#57534E] italic">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      }
      case "callout":
        return (
          <aside
            key={index}
            className="border-l-4 border-[#1F4B38] bg-[#EDF3F0] rounded-r-lg p-6 md:p-7 my-9 flex gap-4"
          >
            <ShieldAlert
              className="text-[#1F4B38] shrink-0 mt-0.5"
              size={22}
              strokeWidth={1.6}
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1F4B38] mb-2">
                {block.title}
              </p>
              <p className="text-[#1C1917] text-[15.5px] leading-[1.75]">
                {block.text}
              </p>
            </div>
          </aside>
        );
      default:
        return null;
    }
  };

  const activeLightboxPhoto =
    lightboxIndex !== null ? allLightboxPhotos[lightboxIndex] : null;

  return (
    <div className="bg-[#FAF9F6] text-[#1C1917] pb-16">
      <Seo
        title={content.seoTitle ?? `${content.title} | MM Travel Georgia`}
        description={content.seoDescription ?? content.excerpt}
        image={post.coverImage}
        path={`/blog/${post.slug}`}
        locale={lang === "ka" ? "ka_GE" : "en_US"}
        ogType="article"
      />

      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 inset-x-0 z-[60] h-[3px] bg-transparent pointer-events-none"
        role="progressbar"
        aria-label={t({ en: "Reading progress", ka: "კითხვის პროგრესი" })}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="h-full bg-[#1F4B38] transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Full-bleed Editorial Hero Header */}
      <header className="relative min-h-[60vh] md:min-h-[68vh] flex items-end overflow-hidden bg-[#161412]">
        <TourImage
          src={post.coverImage}
          fallback={post.coverImageFallback ?? images.hero}
          alt={post.coverImageAlt[lang]}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/94 via-[#141210]/62 to-[#141210]/45"
          aria-hidden
        />
        <div className="container-luxe relative z-10 pb-12 md:pb-16 pt-36 md:pt-44">
          <div className="max-w-4xl">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#E7DED0] hover:text-white transition-colors mb-6"
            >
              <ArrowLeft size={14} />
              {t({ en: "Back to Journal", ka: "ჟურნალზე დაბრუნება" })}
            </Link>

            <Reveal>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center rounded-full bg-[#1F4B38] border border-[#2F6A50] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6]">
                  {categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#E7E5E4]">
                  <Calendar size={13} className="text-[#D6C7B2] shrink-0" />
                  <time dateTime={post.publishedAt}>
                    {formatBlogDate(post.publishedAt, lang)}
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#E7E5E4]">
                  <Clock size={13} className="text-[#D6C7B2] shrink-0" />
                  <span>{formatReadingTime(post.readingTimeMinutes, lang)}</span>
                </span>
              </div>

              <h1
                style={{ fontFamily: EDITORIAL_SERIF }}
                className={`text-3xl sm:text-5xl md:text-[54px] font-semibold text-[#FAF9F6] ${
                  lang === "ka"
                    ? "leading-[1.22] tracking-normal"
                    : "leading-[1.08] tracking-[-0.015em]"
                }`}
              >
                {content.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base md:text-lg text-[#E7E5E4]/90 leading-relaxed">
                {content.excerpt}
              </p>

              <div className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-xs text-[#FAF9F6]">
                <User size={14} className="text-[#D6C7B2] shrink-0" />
                <span className="font-medium">{post.author[lang]}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* 2-Column Editorial Layout on Desktop (Single Column on Mobile) */}
      <div className="container-luxe pt-12 md:pt-16">
        <div className="grid lg:grid-cols-[minmax(0,720px)_minmax(280px,340px)] lg:justify-between gap-12 xl:gap-16">
          {/* Main Reading Column (max-w-[720px]) */}
          <article className="max-w-[720px] min-w-0">
            {blocksWithIds.map((entry, index) => (
              <div key={index}>
                {renderBlock(entry, index)}
                {/* Quick Trail Facts Box directly after the intro paragraph */}
                {index === firstParagraphIndex &&
                  content.quickFacts &&
                  content.quickFacts.length > 0 && (
                    <section
                      aria-label={t({
                        en: "Quick Trail Facts",
                        ka: "მარშრუტის ძირითადი მონაცემები",
                      })}
                      className="my-9 rounded-xl border border-[#D4E2DB] border-l-4 border-l-[#1F4B38] bg-[#F2F6F4] p-6 sm:p-7"
                    >
                      <div className="flex items-center gap-2.5 mb-5">
                        <Mountain size={18} className="text-[#1F4B38] shrink-0" />
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1F4B38]">
                          {t({
                            en: "Quick Trail Facts",
                            ka: "მარშრუტის ძირითადი მონაცემები",
                          })}
                        </p>
                      </div>
                      <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                        {content.quickFacts.map((fact, fIdx) => (
                          <div
                            key={fIdx}
                            className="border-b border-[#D4E2DB]/80 pb-3 last:border-b-0 sm:last:border-b"
                          >
                            <dt className="text-[11px] uppercase tracking-[0.16em] text-[#57534E] font-medium">
                              {fact.label}
                            </dt>
                            <dd className="mt-1 text-[15px] font-medium text-[#1C1917] leading-snug">
                              {fact.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}
              </div>
            ))}
          </article>

          {/* Sticky Sidebar on Desktop */}
          <aside className="lg:sticky lg:top-28 self-start space-y-7">
            {/* Auto-generated Table of Contents: In This Guide */}
            {tocItems.length > 0 && (
              <nav
                aria-label={t({ en: "In This Guide", ka: "ამ გიდში" })}
                className="rounded-xl border border-[#E7E5E4] bg-white p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <List size={15} className="text-[#1F4B38]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1F4B38]">
                    {t({ en: "In This Guide", ka: "ამ გიდში" })}
                  </p>
                </div>
                <ul className="space-y-1.5 border-l border-[#E7E5E4]">
                  {tocItems.map((item) => {
                    const isActive = activeHeading === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`block -ml-px border-l-2 pl-4 py-1.5 text-[13.5px] leading-snug transition-colors ${
                            isActive
                              ? "border-[#1F4B38] text-[#1F4B38] font-semibold"
                              : "border-transparent text-[#57534E] hover:text-[#1C1917] hover:border-[#A8A29E]"
                          }`}
                        >
                          {item.text}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            {/* Compact "Experience This Route" Tour Card + WhatsApp Button */}
            {primaryTour && primaryTourLocalized && (
              <div className="rounded-xl border border-[#E7E5E4] bg-white overflow-hidden shadow-[0_14px_38px_-24px_rgba(28,25,23,0.18)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E7E5E4]">
                  {(() => {
                    const tourImg = getTourPreview(
                      getTourImage(primaryTour.slug, primaryTour.featuredImage),
                    );
                    const safeTourImg = tourImg.includes("/__l5e/")
                      ? post.coverImage
                      : tourImg;
                    return (
                      <TourImage
                        src={safeTourImg}
                        fallback={post.coverImage}
                        alt={primaryTourLocalized.title}
                        className="w-full h-full object-cover"
                        width={400}
                        height={250}
                      />
                    );
                  })()}
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1F4B38] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6]">
                    <Compass size={11} />
                    {t({
                      en: "Experience This Route",
                      ka: "გაიარე ეს მარშრუტი",
                    })}
                  </span>
                </div>
                <div className="p-6">
                  <h3
                    style={{ fontFamily: EDITORIAL_SERIF }}
                    className="text-xl font-semibold text-[#1C1917] leading-snug break-words"
                  >
                    {primaryTourLocalized.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#78716C]">
                    {[
                      primaryTourLocalized.duration,
                      primaryTour.destinations[0] &&
                        localizeDestination(primaryTour.destinations[0], lang),
                    ]
                      .filter(Boolean)
                      .join(" - ")}
                  </p>
                  {primaryTourPrice && (
                    <p className="mt-3 text-sm font-semibold text-[#1C1917]">
                      {primaryTourPrice}
                    </p>
                  )}

                  <div className="mt-5 flex flex-col gap-2.5">
                    <Link
                      to={`/tours/${primaryTour.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F4B38] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF9F6] hover:bg-[#173A2B] transition-colors"
                    >
                      {t({ en: "View Tour Details", ka: "ტურის ნახვა" })}{" "}
                      <ArrowRight size={13} />
                    </Link>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1F4B38]/35 bg-[#FAF9F6] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1F4B38] hover:bg-[#EDF3F0] transition-colors"
                    >
                      <MessageCircle size={14} />
                      <span>
                        {t({ en: "WhatsApp", ka: "WhatsApp" })} - {siteConfig.phone}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* Editorial Photo Essay Gallery (for posts with gallery photos) */}
      {(galleryLandscape.length > 0 || galleryPortrait.length > 0) && (
        <section
          aria-label={t({
            en: "Photo Gallery from the Trail",
            ka: "ფოტოგალერეა ბილიკიდან",
          })}
          className="container-luxe mt-16 md:mt-20 pt-14 border-t border-[#E7E5E4]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F4B38] mb-3">
                <Camera size={14} />
                {t({ en: "Field Photography", ka: "ფოტორეპორტაჟი" })}
              </p>
              <h2
                style={{ fontFamily: EDITORIAL_SERIF }}
                className="text-3xl sm:text-4xl font-semibold text-[#1C1917]"
              >
                {post.galleryTitle
                  ? t(post.galleryTitle)
                  : t({
                      en: "More Moments from the Trail",
                      ka: "ფოტოგალერეა მარშრუტიდან",
                    })}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="inline-flex items-center gap-2 rounded-full border border-[#1F4B38]/35 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F4B38] hover:bg-[#1F4B38] hover:text-[#FAF9F6] transition-colors"
            >
              <Expand size={13} />
              {t({
                en: `View All ${allLightboxPhotos.length} Photos`,
                ka: `ყველა ${allLightboxPhotos.length} ფოტოს ნახვა`,
              })}
            </button>
          </div>

          {galleryLandscape.length > 0 && (
            <div
              className={`grid grid-cols-1 ${
                galleryLandscape.length % 3 === 0
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "sm:grid-cols-2"
              } gap-4 mb-4`}
            >
              {galleryLandscape.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => openLightboxBySrc(item.src)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#E7E5E4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4B38]"
                  aria-label={item.alt[lang]}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <TourImage
                      src={item.src}
                      fallback={post.coverImageFallback ?? images.hero}
                      alt={item.alt[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      width={960}
                      height={600}
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141210]/80 via-[#141210]/30 to-transparent p-4 pt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-xs text-[#FAF9F6] leading-snug">
                      {item.caption[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {galleryPortrait.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryPortrait.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => openLightboxBySrc(item.src)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#E7E5E4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4B38]"
                  aria-label={item.alt[lang]}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <TourImage
                      src={item.src}
                      fallback={post.coverImageFallback ?? images.hero}
                      alt={item.alt[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      width={600}
                      height={800}
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141210]/80 via-[#141210]/30 to-transparent p-3.5 pt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-xs text-[#FAF9F6] leading-snug line-clamp-2">
                      {item.caption[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Bottom Full-Width "Ready for the Trail?" CTA Banner */}
      <section className="container-luxe mt-16 md:mt-20">
        <div className="rounded-2xl bg-[#163829] text-[#FAF9F6] p-8 sm:p-10 md:p-12 relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5D8CE] font-medium mb-3">
                {t({
                  en: "MM Travel Georgia - GMGA Certified Guides",
                  ka: "MM Travel Georgia - GMGA სერტიფიცირებული გიდები",
                })}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  style={{ fontFamily: EDITORIAL_SERIF }}
                  className="text-3xl sm:text-4xl md:text-[42px] font-semibold leading-[1.12] text-[#FAF9F6]"
                >
                  {t({
                    en: "Ready for the Trail?",
                    ka: "მზად ხარ ბილიკისთვის?",
                  })}
                </h2>
                {post.priceHighlight && (
                  <span className="inline-flex items-center rounded-full bg-[#FAF9F6]/15 border border-[#FAF9F6]/30 px-4 py-1 text-sm font-semibold text-[#FAF9F6]">
                    {post.priceHighlight[lang]}
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm sm:text-base text-[#E2ECE7] leading-relaxed">
                {primaryTourLocalized
                  ? t({
                      en: `Join our local GMGA guides on "${primaryTourLocalized.title}" - transport, route safety, and authentic hospitality handled from start to finish.`,
                      ka: `გამოგვყევი ტურზე "${primaryTourLocalized.title}" GMGA გიდებთან ერთად - ტრანსპორტი, მარშრუტის უსაფრთხოება და სრული ორგანიზება ჩვენზეა.`,
                    })
                  : t({
                      en: "Message our Kutaisi guiding team directly on WhatsApp to plan your dates and route safely.",
                      ka: "მოგვწერე პირდაპირ WhatsApp-ზე ჩვენს ქუთაისის გუნდს თარიღებისა და მარშრუტის დასაგეგმად.",
                    })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              {primaryTour && (
                <Link
                  to={`/tours/${primaryTour.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#163829] hover:bg-white transition-colors"
                >
                  {t({ en: "Explore This Tour", ka: "ნახე ეს ტური" })}{" "}
                  <ArrowRight size={14} />
                </Link>
              )}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF9F6]/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F6] hover:bg-white/10 transition-colors"
              >
                <MessageCircle size={15} />
                {t({ en: "Ask on WhatsApp", ka: "მოგვწერე WhatsApp-ზე" })}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Stories + Bottom Back to Journal Link */}
      <section className="container-luxe mt-16 md:mt-20">
        {relatedPosts.length > 0 && (
          <div className="mb-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#1F4B38] font-semibold mb-3">
              {t({ en: "Keep Reading", ka: "განაგრძე კითხვა" })}
            </p>
            <h2
              style={{ fontFamily: EDITORIAL_SERIF }}
              className="text-3xl md:text-4xl font-semibold text-[#1C1917] mb-8"
            >
              {t({ en: "More From the Journal", ka: "მეტი ჟურნალიდან" })}
            </h2>
            <div
              className={`grid gap-7 ${
                relatedPosts.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-[#E7E5E4] pt-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1F4B38] hover:underline"
          >
            <ArrowLeft size={14} />
            {t({ en: "Back to Journal", ka: "ჟურნალზე დაბრუნება" })}
          </Link>
          <Link
            to="/adventures"
            className="text-xs uppercase tracking-[0.22em] text-[#57534E] hover:text-[#1F4B38] transition-colors"
          >
            {t({ en: "Explore All Adventures", ka: "ყველა თავგადასავლის ნახვა" })}
          </Link>
        </div>
      </section>

      {/* Full-Screen Editorial Photo Lightbox */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t({ en: "Photo lightbox", ka: "ფოტოგალერეა" })}
          onClick={closeLightbox}
          className="fixed inset-0 z-[70] bg-[#141210]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div
            className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-8 flex items-center justify-between text-[#FAF9F6]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs uppercase tracking-[0.22em] text-[#D6C7B2]">
              {lightboxIndex + 1} / {allLightboxPhotos.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t({ en: "Close photo viewer", ka: "დახურვა" })}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-[#FAF9F6] transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(-1);
            }}
            aria-label={t({ en: "Previous photo", ka: "წინა ფოტო" })}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-[#FAF9F6] transition-colors"
          >
            <ChevronLeft size={22} />
          </button>

          <figure
            className="max-w-5xl max-h-[82vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxPhoto.src}
              alt={activeLightboxPhoto.alt}
              className="max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-lg shadow-2xl"
            />
            {activeLightboxPhoto.caption && (
              <figcaption className="mt-4 text-center text-sm text-[#E7E5E4] max-w-2xl leading-relaxed">
                {activeLightboxPhoto.caption}
              </figcaption>
            )}
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(1);
            }}
            aria-label={t({ en: "Next photo", ka: "შემდეგი ფოტო" })}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-[#FAF9F6] transition-colors"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogPost;
