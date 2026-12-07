// Generates public/sitemap.xml from the tour catalogue, blog posts, and static public routes.
// Runs automatically before every build (see "prebuild" in package.json).
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://mmtravelgeorgia.com";

const toursSrc = readFileSync(new URL("../src/data/tours.ts", import.meta.url), "utf8");
const tourSlugs = [...toursSrc.matchAll(/"slug": "([^"]+)"/g)].map((m) => m[1]);

const blogSrc = readFileSync(new URL("../src/data/blogPosts.ts", import.meta.url), "utf8");
const blogSlugs = [...blogSrc.matchAll(/\bslug:\s*"([^"]+)"/g)].map((m) => m[1]);

const staticRoutes = [
  "/",
  "/tours",
  "/adventures",
  "/adventures/trekking",
  "/adventures/ski-tour",
  "/adventures/mountain-expeditions",
  "/adventures/overland-tours",
  "/adventures/rafting",
  "/adventures/canyoning",
  "/adventures/speleology",
  "/adventures/cultural-wine-tours",
  "/about",
  "/contact",
  "/book",
  "/checklist",
  "/meridian",
  "/blog",
];

const urls = [
  ...staticRoutes,
  ...tourSlugs.map((s) => `/tours/${s}`),
  ...blogSlugs.map((s) => `/blog/${s}`),
];

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n") +
  `\n</urlset>\n`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml generated with ${urls.length} URLs`);
