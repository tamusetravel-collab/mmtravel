import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Seo, resolvePageSEO } from "@/components/Seo";
import { getTourBySlug, tours } from "@/data/tours";
import { getToursByCategory, parseTourContent } from "@/data/tourMeta";

const base = { title: "Fallback", description: "Fallback description", path: "/", locale: "en_US" as const };

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("route-aware technical SEO", () => {
  it("sets the requested bilingual homepage search titles", () => {
    expect(resolvePageSEO(base, "/").title).toBe("MM Travel Georgia - Guided Trekking, Canyoning & Adventure Tours");
    expect(resolvePageSEO({ ...base, locale: "ka_GE" }, "/").title).toBe("MM Travel Georgia - ტრეკინგი, ლაშქრობა და სათავგადასავლო ტურები საქართველოში");
  });

  it("sets the requested bilingual trekking category search titles", () => {
    expect(resolvePageSEO(base, "/adventures/trekking").title).toBe("Trekking in Georgia - Guided Mountain Hikes with GMGA Guides | MM Travel");
    expect(resolvePageSEO({ ...base, locale: "ka_GE" }, "/adventures/trekking").title).toBe("ტრეკინგი და ლაშქრობა საქართველოში - სვანეთი, ყაზბეგი, ტობავარჩხილი | MM Travel");
  });

  it("uses trekking templates for every trekking tour in both languages", () => {
    for (const tour of getToursByCategory("trekking")) {
      if (tour.seo) continue;
      for (const locale of ["en_US", "ka_GE"] as const) {
        const lang = locale === "ka_GE" ? "ka" : "en";
        const content = parseTourContent(tour, lang);
        const seo = resolvePageSEO({ ...base, locale }, `/tours/${tour.slug}`);
        expect(seo.title).toBe(`${content.title} - ${lang === "en" ? "Guided Trekking in Georgia | MM Travel" : "ლაშქრობა და ტრეკინგი | MM Travel Georgia"}`);
        expect(seo.description).toContain(lang === "en" ? "GMGA-certified mountain guides" : "GMGA გიდებთან ერთად");
        expect(seo.description).toContain(content.subtitle.replace(/\s+/g, " ").trim().slice(0, 110));
      }
    }
  });

  it("omits unspecified duration instead of inventing it", () => {
    const seo = resolvePageSEO(base, "/tours/kakhisi-lake-trek");
    expect(seo.description).toContain("(Samtskhe-Javakheti)");
    expect(seo.description).not.toMatch(/\d+ days?/);
  });

  it("uses localized duration and region on non-trekking tours", () => {
    const seo = resolvePageSEO({ ...base, locale: "ka_GE" }, "/tours/canyoning-lekhidari-canyon");
    expect(seo.title).toContain("| კანიონინგი - MM Travel Georgia");
    expect(seo.description).toContain("(1 დღე, იმერეთი)");
  });

  it("emits one valid TouristTrip per tour without rating or offer claims", () => {
    for (const tour of tours) {
      for (const locale of ["en_US", "ka_GE"] as const) {
        const path = `/tours/${tour.slug}`;
        const seo = resolvePageSEO({ ...base, locale, jsonLd: [{ "@type": "TouristTrip", offers: {}, aggregateRating: {} }] }, path);
        const trips = seo.jsonLd?.filter((data) => data["@type"] === "TouristTrip");
        expect(trips).toHaveLength(1);
        const trip = trips?.[0];
        expect(trip?.name).toBeTruthy();
        expect(trip?.description).toBeTruthy();
        expect(trip?.touristType).toBeTruthy();
        expect(trip?.provider).toEqual({ "@type": "TravelAgency", name: "MM Travel Georgia", url: "https://mmtravelgeorgia.com" });
        expect(trip?.url).toBe(`https://mmtravelgeorgia.com${path}`);
        expect(trip).not.toHaveProperty("offers");
        expect(trip).not.toHaveProperty("aggregateRating");
      }
    }
  });

  it("uses the actual pathname, excludes query/hash, and updates language without duplicate tags", () => {
    const tree = (locale: "en_US" | "ka_GE") => (
      <MemoryRouter initialEntries={["/adventures/trekking?sort=price#tours"]}>
        <Seo {...base} locale={locale} />
      </MemoryRouter>
    );
    const view = render(tree("en_US"));
    view.rerender(tree("ka_GE"));
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe("https://mmtravelgeorgia.com/adventures/trekking");
    expect(document.head.querySelector('meta[property="og:url"]')?.getAttribute("content")).toBe("https://mmtravelgeorgia.com/adventures/trekking");
    expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(document.title);
    expect(document.head.querySelector('meta[property="og:locale"]')?.getAttribute("content")).toBe("ka_GE");
  });

  it("replaces the static homepage schema with exactly one agency with the supplied phone", () => {
    document.head.innerHTML = '<script type="application/ld+json" data-site-seo>{"@type":"TravelAgency"}</script>';
    render(<MemoryRouter><Seo {...base} /></MemoryRouter>);
    const schemas = Array.from(document.head.querySelectorAll('script[type="application/ld+json"]')).map((script) => JSON.parse(script.textContent ?? "{}"));
    expect(schemas.filter((data) => data["@type"] === "TravelAgency")).toEqual([expect.objectContaining({ name: "MM Travel Georgia", url: "https://mmtravelgeorgia.com", telephone: "+995593435383", areaServed: "Georgia" })]);
  });

  it("preserves Meridian metadata and noindex pages", () => {
    expect(resolvePageSEO(base, "/meridian")).toEqual({ ...base, path: "/meridian" });
    expect(resolvePageSEO({ ...base, noindex: true }, "/missing")).toEqual({ ...base, path: "/missing", noindex: true });
    expect(getTourBySlug("annapurna-circuit-trek-with-tilicho-lake")).toBeUndefined();
  });
});