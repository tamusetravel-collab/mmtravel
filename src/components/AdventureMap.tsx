import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useLang } from "@/i18n/LanguageProvider";
import { adventureCategories } from "@/data/adventures";
import { localizeTour } from "@/data/toursKa";
import { georgiaOutline } from "@/data/georgiaOutline";
import { mapPins, type MapPin as Pin } from "@/data/adventureMapPins";

const catColor: Record<string, string> = {
  trekking: "#2f7d55",
  "ski-tour": "#2b6e9e",
  "mountain-expeditions": "#224669",
  "overland-tours": "#8a5a2b",
  rafting: "#1f7d8c",
  canyoning: "#3f6f6a",
  "cultural-wine-tours": "#8a2f4a",
};

const pinIcon = (color: string, active: boolean) =>
  L.divIcon({
    className: "",
    iconSize: [20, 20],
    iconAnchor: [10, 19],
    html: `<span style="display:flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:999px 999px 999px 3px;transform:rotate(45deg) scale(${
      active ? 1.25 : 1
    });background:${color};border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.32);transition:transform .2s">
      <span style="width:6px;height:6px;border-radius:50%;background:#fff"></span></span>`,
  });

const createTileLayer = (lang: "en" | "ka") =>
  lang === "en"
    ? L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      })
    : L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 17,
      });

export const AdventureMap = () => {
  const { t, lang } = useLang();
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const [filter, setFilter] = useState<string>("all");
  const [active, setActive] = useState<Pin | null>(mapPins[0] ?? null);

  const visible = useMemo(
    () => (filter === "all" ? mapPins : mapPins.filter((p) => p.category === filter)),
    [filter],
  );

  const tooltipHtml = (p: Pin) =>
    `<strong>${t(p.region.name)}</strong> · ${t(p.categoryTitle)}`;

  // init map once, clipped to the shape of Georgia
  useEffect(() => {
    if (!mapEl.current || mapRef.current) return;
    const map = L.map(mapEl.current, {
      center: [42.15, 43.6],
      zoom: 7,
      minZoom: 5.5,
      zoomSnap: 0.1,
      scrollWheelZoom: false,
      touchZoom: true,
      doubleClickZoom: true,
      zoomControl: true,
      attributionControl: true,
    });

    tileLayerRef.current = createTileLayer(lang).addTo(map);

    // Mask everything outside Georgia using the site background tone (no black box).
    const pageBg =
      getComputedStyle(document.documentElement).getPropertyValue("--background").trim() ||
      "38 33% 97%";
    const world: [number, number][] = [
      [-89, -179],
      [89, -179],
      [89, 179],
      [-89, 179],
    ];
    L.polygon([world, georgiaOutline], {
      color: "transparent",
      fillColor: `hsl(${pageBg})`,
      fillOpacity: 1,
      interactive: false,
    }).addTo(map);
    L.polyline([...georgiaOutline, georgiaOutline[0]], {
      color: "#c9a227",
      weight: 1.5,
      opacity: 0.9,
      interactive: false,
    }).addTo(map);

    const bounds = L.latLngBounds(georgiaOutline).pad(0.05);
    const fit = () => {
      map.invalidateSize();
      map.fitBounds(bounds, { animate: false });
    };
    fit();
    map.setMaxBounds(bounds.pad(0.6));

    // Desktop: zoom with Ctrl/Cmd + wheel so page scrolling stays natural.
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      map.setZoom(map.getZoom() + (e.deltaY < 0 ? 0.5 : -0.5));
    };
    mapEl.current.addEventListener("wheel", onWheel, { passive: false });

    // the section reveals with an animation - refit whenever the box resizes
    const ro = new ResizeObserver(() => fit());
    ro.observe(mapEl.current);
    const el = mapEl.current;

    mapRef.current = map;

    return () => {
      ro.disconnect();
      el.removeEventListener("wheel", onWheel);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // swap tile layer when language changes (English Voyager vs Georgian OSM)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    tileLayerRef.current = createTileLayer(lang).addTo(map);
    tileLayerRef.current.bringToBack();
  }, [lang]);

  // sync markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    visible.forEach((p) => {
      const isSelected = active?.id === p.id;
      const marker = L.marker([p.lat, p.lon], {
        icon: pinIcon(catColor[p.category] ?? "#8a6a2b", isSelected),
        title: `${t(p.region.name)} - ${t(p.categoryTitle)}`,
        zIndexOffset: isSelected ? 1000 : 0,
      })
        .addTo(map)
        .on("click", () => setActive(p));
      marker.bindTooltip(tooltipHtml(p), {
        direction: "top",
        opacity: 1,
        className: "adventure-map-tip",
      });
      markersRef.current[p.id] = marker;
    });

    if (visible.length && !visible.some((p) => p.id === active?.id)) setActive(visible[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, active?.id, lang]);

  useEffect(() => {
    if (active && mapRef.current) mapRef.current.panTo([active.lat, active.lon], { animate: true });
  }, [active]);

  return (
    <div>
      {/* Category chips */}
      <div className="mb-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
            filter === "all"
              ? "border-gold bg-gold text-white"
              : "border-border bg-card text-muted-foreground hover:border-gold/50 hover:text-foreground"
          }`}
        >
          {t({ en: "All", ka: "ყველა" })}
        </button>
        {adventureCategories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setFilter(c.slug)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
              filter === c.slug
                ? "border-gold bg-gold text-white"
                : "border-border bg-card text-muted-foreground hover:border-gold/50 hover:text-foreground"
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: catColor[c.slug] }}
              aria-hidden
            />
            {t(c.title)}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        {/* Map */}
        <div className="relative overflow-hidden rounded-2xl border border-gold/25 bg-transparent shadow-[0_18px_50px_-30px_hsl(var(--foreground)/0.35)]">
          <div ref={mapEl} className="adventure-map h-[380px] w-full md:h-[520px]" />
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-[500] -translate-x-1/2 rounded-full border border-gold/30 bg-background/80 px-4 py-1.5 text-center text-[10px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-md">
            {t({
              en: "Pinch with two fingers to zoom · Ctrl + scroll on desktop",
              ka: "გასადიდებლად გამოიყენეთ ორი თითი · კომპიუტერზე Ctrl + სკროლი",
            })}
          </div>
        </div>


        {/* Detail panel */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {active ? (
            <div className="flex h-full flex-col">
              <div className="border-b border-border p-6">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <MapPin size={13} className="text-gold" />
                  {t(active.region.name)}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-foreground">
                  {t(active.categoryTitle)}
                </h3>
                <Link
                  to={`/adventures/${active.category}?region=${active.region.key}`}
                  className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold transition-all hover:gap-3"
                >
                  {t({ en: "See all tours", ka: "ნახეთ ყველა ტური" })} <ArrowRight size={13} />
                </Link>
              </div>

              <div className="space-y-3 p-6">
                {active.tours.slice(0, 3).map((tr) => {
                  const l = localizeTour(tr, lang);
                  return (
                    <Link
                      key={tr.slug}
                      to={`/tours/${tr.slug}`}
                      className="block rounded-xl border border-border bg-background p-4 transition-colors hover:border-gold/50"
                    >
                      <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
                        {l.title}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        {l.duration}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-6 text-sm text-muted-foreground">
              {t({ en: "Select a pin on the map.", ka: "აირჩიეთ წერტილი რუკაზე." })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
