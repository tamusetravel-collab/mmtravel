import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getTourBySlug } from "@/data/tours";
import { getBlogPostBySlug } from "@/data/blogPosts";
import { activityLabels, getTourMeta, parseTourContent } from "@/data/tourMeta";
import { localizeDestination } from "@/data/toursKa";
import type { Lang } from "@/i18n/translations";

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  path: string;
  locale: "en_US" | "ka_GE";
  ogType?: "website" | "article";
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
}

const SITE = "https://mmtravelgeorgia.com";
const MARK = "data-dynamic-seo";

const cleanText = (text: string) => text.replace(/[\u2013\u2014]/g, "-").replace(/\s+/g, " ").trim();
const toAbsoluteUrl = (pathOrUrl: string) =>
  pathOrUrl.startsWith("http") ? pathOrUrl : `${SITE}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;

export const homepageSEO = {
  en: {
    title: "MM Travel Georgia - Guided Trekking, Canyoning & Adventure Tours",
    description: "Kutaisi-based adventure tour operator led by GMGA-certified mountain guides. Guided trekking in Svaneti, Kazbegi, and Racha, plus rafting, canyoning, and winter tours in Georgia.",
  },
  ka: {
    title: "MM Travel Georgia - ტრეკინგი, ლაშქრობა და სათავგადასავლო ტურები საქართველოში",
    description: "ქუთაისში დაფუძნებული ტუროპერატორი GMGA-ს სერტიფიცირებული გიდებით - ტრეკინგი სვანეთში, ყაზბეგში და რაჭაში, რაფტინგი, კანიონინგი და ზამთრის ტურები.",
  },
};

const trekkingSEO = {
  en: {
    title: "Trekking in Georgia - Guided Mountain Hikes with GMGA Guides | MM Travel",
    description: "Explore the Caucasus Mountains with certified local guides. Multi-day trekking in Svaneti, Kazbegi, Chaukhi, Tobavarchkhili Lake, and Black Rocks Lake. Small groups & private hikes.",
  },
  ka: {
    title: "ტრეკინგი და ლაშქრობა საქართველოში - სვანეთი, ყაზბეგი, ტობავარჩხილი | MM Travel",
    description: "მაღალმთიანი საფეხმავლო ტურები და ტრეკინგი GMGA გიდებთან ერთად - სვანეთი, ყაზბეგი, ჭაუხი, ტობავარჩხილი და შავი კლდეების ტბა.",
  },
};

export const blogSEO = {
  en: {
    title: "Stories & Trail Guides from the Caucasus | MM Travel Georgia",
    description: "Seasonal itineraries, packing advice, and hidden routes from GMGA-certified local mountain guides.",
  },
  ka: {
    title: "თავგადასავლები, მარშრუტები და სალაშქრო გზამკვლევები კავკასიონიდან | MM Travel Georgia",
    description: "სეზონური მარშრუტები, პრაქტიკული რჩევები და დაფარული ბილიკები GMGA გიდებისგან.",
  },
};

const agency = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "MM Travel Georgia",
  url: SITE,
  telephone: "+995593435383",
  areaServed: "Georgia",
  address: { "@type": "PostalAddress", addressLocality: "Kutaisi", addressCountry: "GE" },
};

/** Derive metadata only; catalogue facts and visible page content stay unchanged. */
export const resolvePageSEO = (props: SeoProps, pathname: string): SeoProps => {
  const lang: Lang = props.locale === "ka_GE" ? "ka" : "en";
  const base = { ...props, path: pathname };
  const route = pathname.replace(/\/+$/, "") || "/";
  if (props.noindex || route === "/meridian") return base;

  if (route === "/") {
    return {
      ...base,
      ...homepageSEO[lang],
      jsonLd: [agency, {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "MM Travel Georgia",
        url: SITE,
        inLanguage: ["ka", "en"],
      }],
    };
  }
  if (route === "/adventures/trekking") return { ...base, ...trekkingSEO[lang] };

  if (route === "/blog") {
    return {
      ...base,
      ...blogSEO[lang],
      ogType: "website",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Blog",
          name: blogSEO[lang].title,
          description: blogSEO[lang].description,
          url: `${SITE}/blog`,
          inLanguage: lang,
          publisher: {
            "@type": "Organization",
            name: "MM Travel Georgia",
            url: SITE,
          },
        },
        ...(props.jsonLd ?? []).filter((data) => data["@type"] !== "Blog"),
      ],
    };
  }

  const blogSlug = /^\/blog\/([^/]+)$/.exec(route)?.[1];
  if (blogSlug) {
    const post = getBlogPostBySlug(blogSlug);
    if (!post) {
      return { ...base, title: cleanText(props.title), description: cleanText(props.description) };
    }
    const localized = post[lang];
    const headline = cleanText(localized.title);
    const title = cleanText(localized.seoTitle ?? `${headline} | MM Travel Georgia`);
    const description = cleanText(localized.seoDescription ?? localized.excerpt);
    const canonicalUrl = `${SITE}/blog/${post.slug}`;
    const imageUrl = toAbsoluteUrl(post.coverImage);

    const blogPosting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline,
      description,
      image: imageUrl,
      datePublished: post.publishedAt,
      url: canonicalUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      inLanguage: lang,
      author: {
        "@type": "Organization",
        name: "MM Travel Georgia",
        url: SITE,
      },
      publisher: {
        "@type": "Organization",
        name: "MM Travel Georgia",
        url: SITE,
        logo: {
          "@type": "ImageObject",
          url: `${SITE}/images/logo-mark.png`,
        },
      },
    };

    return {
      ...base,
      path: `/blog/${post.slug}`,
      title,
      description,
      image: post.coverImage,
      ogType: "article",
      jsonLd: [
        blogPosting,
        ...(props.jsonLd ?? []).filter((data) => data["@type"] !== "BlogPosting"),
      ],
    };
  }

  const slug = /^\/tours\/([^/]+)$/.exec(route)?.[1];
  const tour = slug ? getTourBySlug(slug) : undefined;
  if (!tour) return { ...base, title: cleanText(props.title), description: cleanText(props.description) };

  const content = parseTourContent(tour, lang);
  const meta = getTourMeta(tour.slug);
  const name = cleanText(content.title);
  const trekking = meta.categories.includes("trekking");
  const category = meta.categories[0];
  const label = category ? activityLabels[category][lang] : lang === "ka" ? "სათავგადასავლო ტურები" : "Adventure Tours";
  const facts = [
    meta.days === null ? "" : cleanText(content.duration),
    meta.regions.map((region) => localizeDestination(region, lang)).join(", "),
  ].filter(Boolean).join(", ");
  const details = facts ? ` (${facts})` : "";
  const summary = cleanText(content.subtitle || content.overview).slice(0, 110);
  const title = tour.seo?.[lang].title ?? (trekking
    ? lang === "ka" ? `${name} - ლაშქრობა და ტრეკინგი | MM Travel Georgia` : `${name} - Guided Trekking in Georgia | MM Travel`
    : lang === "ka" ? `${name} | ${label} - MM Travel Georgia` : `${name} | ${label} in Georgia - MM Travel`);
  const description = tour.seo?.[lang].description ?? (trekking
    ? lang === "ka" ? `დაჯავშნე ${name}${details} GMGA გიდებთან ერთად. ${summary}` : `Book ${name}${details} with GMGA-certified mountain guides. ${summary}`
    : lang === "ka" ? `დაჯავშნე ${name}${details}. ${summary}` : `Book ${name}${details}. ${summary}`);

  // Omit price/rating markup: group supplements and on-request prices are not generic offers.
  const trip = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description,
    url: `${SITE}${pathname}`,
    touristType: meta.familyFriendly ? "Family" : "Adventure",
    provider: { "@type": "TravelAgency", name: "MM Travel Georgia", url: SITE },
  };
  return {
    ...base,
    title,
    description,
    jsonLd: [trip, ...(props.jsonLd ?? []).filter((data) => data["@type"] !== "TouristTrip")],
  };
};

const upsertMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    el.setAttribute(MARK, "true");
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    el.setAttribute(MARK, "true");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/** Client-side head + JSON-LD manager for tour, category, and blog pages. */
export const Seo = (props: SeoProps) => {
  const { pathname } = useLocation();
  const { title, description, image, path, locale, ogType = "website", jsonLd = [], noindex = false } = resolvePageSEO(props, pathname);
  useEffect(() => {
    const url = `${SITE}${path}`;
    const absImage = image ? toAbsoluteUrl(image) : undefined;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", url);
    if (absImage) upsertMeta("property", "og:image", absImage);
    upsertMeta("property", "og:locale", locale);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    if (absImage) upsertMeta("name", "twitter:image", absImage);
    upsertLink("canonical", url);

    if (noindex) {
      upsertMeta("name", "robots", "noindex, nofollow");
    } else {
      document.head.querySelector<HTMLMetaElement>(`meta[name="robots"][${MARK}]`)?.remove();
    }

    // The static homepage fallback must not duplicate or leak into another route.
    document.head.querySelectorAll('script[data-site-seo]').forEach((script) => script.remove());
    const scripts = jsonLd.map((data) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.setAttribute(MARK, "true");
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
      return s;
    });

    return () => scripts.forEach((s) => s.remove());
  }, [title, description, image, path, locale, ogType, jsonLd, noindex]);

  return null;
};

export const SITE_URL = SITE;
