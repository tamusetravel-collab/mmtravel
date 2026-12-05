import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { Seo, resolvePageSEO } from "@/components/Seo";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import {
  blogPosts,
  formatReadingTime,
  getBlogPostBySlug,
} from "@/data/blogPosts";
import { getTourBySlug } from "@/data/tours";

beforeAll(() => {
  if (typeof globalThis.IntersectionObserver === "undefined") {
    globalThis.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver;
  }
});

const base = {
  title: "Fallback",
  description: "Fallback description",
  path: "/blog",
  locale: "en_US" as const,
};

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
  localStorage.clear();
});

describe("blog data & Bakhmaro bilingual article integrity", () => {
  it("contains the complete bilingual Bakhmaro Winter Snowshoeing guide", () => {
    const post = getBlogPostBySlug("bakhmaro-in-winter-snowshoeing-guide");
    expect(post).toBeDefined();
    expect(post?.category).toBe("winter");
    expect(post?.publishedAt).toBe("2026-12-05");
    expect(formatReadingTime(post?.readingTimeMinutes ?? 0, "en")).toBe("5 min read");
    expect(formatReadingTime(post?.readingTimeMinutes ?? 0, "ka")).toBe("5 წთ წასაკითხი");
    expect(post?.author.en).toBe("MM Travel Georgia - GMGA Guides");
    expect(post?.relatedTourSlugs).toContain("snowshoeing-bakhmaro-sunset-hill");
    expect(post?.en.quickFacts).toHaveLength(5);
    expect(post?.ka.quickFacts).toHaveLength(5);
    expect(post?.en.blocks.filter((b) => b.type === "h2")).toHaveLength(5);
    expect(post?.ka.blocks.filter((b) => b.type === "h2")).toHaveLength(5);

    for (const entry of blogPosts) {
      for (const tourSlug of entry.relatedTourSlugs) {
        expect(getTourBySlug(tourSlug)).toBeDefined();
      }
    }
  });

  it("uses short dashes only, never en-dashes or em-dashes", () => {
    const serialized = JSON.stringify(blogPosts);
    expect(serialized).not.toMatch(/[–—]/);
  });
});

describe("blog technical SEO & sitemap", () => {
  it("sets editorial journal bilingual metadata and canonical URL for /blog", () => {
    const en = resolvePageSEO(base, "/blog");
    const ka = resolvePageSEO({ ...base, locale: "ka_GE" }, "/blog");
    expect(en.title).toBe("Stories & Trail Guides from the Caucasus | MM Travel Georgia");
    expect(ka.title).toBe("თავგადასავლები, მარშრუტები და სალაშქრო გზამკვლევები კავკასიონიდან | MM Travel Georgia");
    expect(en.path).toBe("/blog");
  });

  it("sets exact EN & KA Meta Title and Description for Bakhmaro guide", () => {
    const path = "/blog/bakhmaro-in-winter-snowshoeing-guide";
    const en = resolvePageSEO({ ...base, path, locale: "en_US" }, path);
    const ka = resolvePageSEO({ ...base, path, locale: "ka_GE" }, path);

    expect(en.title).toBe(
      "Bakhmaro in Winter: Snowshoeing, Snowcats & Sunset Hill Guide | MM Travel Georgia",
    );
    expect(en.description).toContain("snowcat transfer from Chkhakoura");
    expect(ka.title).toBe(
      "ზამთრის ბახმარო: თხილმარის ტური, თოვლმავალი და მზის ჩასვლის გორა | MM Travel Georgia",
    );
    expect(ka.description).toContain("ჩხაკოურადან თოვლმავლით");
  });

  it("emits BlogPosting JSON-LD, og:type article, and canonical URL for every blog post", () => {
    for (const post of blogPosts) {
      for (const locale of ["en_US", "ka_GE"] as const) {
        cleanup();
        document.head.innerHTML = "";
        const path = `/blog/${post.slug}`;
        render(
          <MemoryRouter initialEntries={[path]}>
            <Seo {...base} path={path} locale={locale} />
          </MemoryRouter>,
        );

        expect(
          document.head.querySelector('link[rel="canonical"]')?.getAttribute("href"),
        ).toBe(`https://mmtravelgeorgia.com${path}`);
        expect(
          document.head.querySelector('meta[property="og:type"]')?.getAttribute("content"),
        ).toBe("article");
        expect(
          document.head.querySelector('meta[property="og:url"]')?.getAttribute("content"),
        ).toBe(`https://mmtravelgeorgia.com${path}`);

        const schemas = Array.from(
          document.head.querySelectorAll('script[type="application/ld+json"]'),
        ).map((script) => JSON.parse(script.textContent ?? "{}"));

        const posting = schemas.find((item) => item["@type"] === "BlogPosting");
        expect(posting).toBeDefined();
        expect(posting.headline).toBeTruthy();
        expect(posting.description).toBeTruthy();
        expect(posting.image).toMatch(/^https:\/\/mmtravelgeorgia\.com\//);
        expect(posting.datePublished).toBe(post.publishedAt);
        expect(posting.author).toEqual(
          expect.objectContaining({ name: "MM Travel Georgia" }),
        );
        expect(posting.publisher).toEqual(
          expect.objectContaining({ name: "MM Travel Georgia" }),
        );
      }
    }
  });

  it("includes /blog and /blog/bakhmaro-in-winter-snowshoeing-guide in public/sitemap.xml", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(sitemap).toContain("<loc>https://mmtravelgeorgia.com/blog</loc>");
    expect(sitemap).toContain(
      "<loc>https://mmtravelgeorgia.com/blog/bakhmaro-in-winter-snowshoeing-guide</loc>",
    );
    for (const post of blogPosts) {
      expect(sitemap).toContain(`<loc>https://mmtravelgeorgia.com/blog/${post.slug}</loc>`);
    }
  });
});

describe("editorial blog pages rendering", () => {
  it("renders /blog hero, pill category filters, featured Bakhmaro story, and magazine grid", () => {
    localStorage.setItem("mmtravel-lang", "en");
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={["/blog"]}>
          <Routes>
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </MemoryRouter>
      </LanguageProvider>,
    );

    expect(screen.getByText("MM TRAVEL JOURNAL")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Stories & Trail Guides from the Caucasus",
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("tab", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Winter" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Trekking" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Canyoning & Rafting" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Travel Tips" })).toBeInTheDocument();

    expect(
      screen.getByText(/Bakhmaro in Winter: Complete Guide to Snowshoeing/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Travel Tips" }));
    expect(screen.getByText(/New stories coming soon/i)).toBeInTheDocument();
  });

  it("renders /blog/bakhmaro-in-winter-snowshoeing-guide with progress bar, Quick Facts, TOC, sidebar tour card, WhatsApp button, and CTA banner", () => {
    localStorage.setItem("mmtravel-lang", "en");
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={["/blog/bakhmaro-in-winter-snowshoeing-guide"]}>
          <Routes>
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </MemoryRouter>
      </LanguageProvider>,
    );

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Bakhmaro in Winter: Complete Guide to Snowshoeing, Snowcats & Sunset Hill",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("MM Travel Georgia - GMGA Guides")).toBeInTheDocument();
    expect(screen.getByText("Quick Trail Facts")).toBeInTheDocument();
    expect(screen.getByText("2,050 m (Sunset Hill: 2,148 m)")).toBeInTheDocument();
    expect(screen.getByText("In This Guide")).toBeInTheDocument();
    expect(screen.getByText("Experience This Route")).toBeInTheDocument();
    expect(screen.getByText("Ready for the Trail?")).toBeInTheDocument();

    expect(screen.getAllByRole("link", { name: /Back to Journal/i }).length).toBeGreaterThanOrEqual(2);
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href") === "/tours/snowshoeing-bakhmaro-sunset-hill"),
    ).toBe(true);
    expect(
      screen
        .getAllByRole("link")
        .some((link) => (link.getAttribute("href") ?? "").startsWith("https://wa.me/995593435383")),
    ).toBe(true);
  });
});
