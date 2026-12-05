import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { Seo, resolvePageSEO } from "@/components/Seo";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import { blogPosts, getBlogPostBySlug } from "@/data/blogPosts";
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

describe("blog data & content integrity", () => {
  it("contains the ready-to-publish sample post with valid related tours", () => {
    const post = getBlogPostBySlug("best-time-for-trekking-in-georgia");
    expect(post).toBeDefined();
    expect(post?.category).toBe("trekking");
    expect(post?.author.en).toBe("MM Travel Georgia - GMGA Guides");
    expect(post?.en.blocks.some((b) => b.type === "h2")).toBe(true);
    expect(post?.en.blocks.some((b) => b.type === "h3")).toBe(true);
    expect(post?.ka.blocks.some((b) => b.type === "h2")).toBe(true);
    expect(post?.ka.blocks.some((b) => b.type === "h3")).toBe(true);
    expect(post?.relatedTourSlugs.length).toBeGreaterThanOrEqual(2);
    for (const slug of post?.relatedTourSlugs ?? []) {
      expect(getTourBySlug(slug)).toBeDefined();
    }
  });

  it("uses short dashes only, never en-dashes or em-dashes", () => {
    const serialized = JSON.stringify(blogPosts);
    expect(serialized).not.toMatch(/[–—]/);
  });
});

describe("blog technical SEO & sitemap", () => {
  it("sets bilingual metadata and canonical URL for /blog", () => {
    const en = resolvePageSEO(base, "/blog");
    const ka = resolvePageSEO({ ...base, locale: "ka_GE" }, "/blog");
    expect(en.title).toBe("Georgia Adventure & Trekking Blog | MM Travel Georgia");
    expect(ka.title).toBe("ბლოგი - ლაშქრობა და თავგადასავლები საქართველოში | MM Travel Georgia");
    expect(en.path).toBe("/blog");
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

  it("includes /blog and all blog post slugs in public/sitemap.xml", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(sitemap).toContain("<loc>https://mmtravelgeorgia.com/blog</loc>");
    for (const post of blogPosts) {
      expect(sitemap).toContain(`<loc>https://mmtravelgeorgia.com/blog/${post.slug}</loc>`);
    }
  });
});

describe("blog pages rendering", () => {
  it("renders /blog hero, all category filter tabs, and filters articles", () => {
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

    expect(
      screen.getByRole("heading", { level: 1, name: "Georgia Adventure & Trekking Blog" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Trekking" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Canyoning & Rafting" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Winter" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Travel Tips" })).toBeInTheDocument();

    expect(
      screen.getByText(/Best Time for Trekking in Georgia/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Winter" }));
    expect(screen.getByText(/New articles coming soon/i)).toBeInTheDocument();
  });

  it("renders /blog/:slug with H1, author, related tours, WhatsApp CTA, and back links", () => {
    localStorage.setItem("mmtravel-lang", "en");
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={["/blog/best-time-for-trekking-in-georgia"]}>
          <Routes>
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </MemoryRouter>
      </LanguageProvider>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Best Time for Trekking in Georgia/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("MM Travel Georgia - GMGA Guides")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Back to Blog/i }).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole("link", { name: /Ask on WhatsApp/i })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    );
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href") === "/tours/mestia-to-ushguli-4-day-classical-trek"),
    ).toBe(true);
  });
});
