import { Download, ExternalLink, Map, Mountain } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import type { RouteProfile } from "@/data/routeProfiles";

export const RouteProfileCard = ({
  profile,
  onDownloadPdf,
}: {
  profile: RouteProfile;
  onDownloadPdf: () => void;
}) => {
  const { t } = useLang();
  const pts = profile.points;
  if (pts.length < 2) return null;

  const minAlt = Math.min(...pts.map((p) => p.altitudeM));
  const maxAlt = Math.max(...pts.map((p) => p.altitudeM));
  const range = Math.max(200, maxAlt - minAlt);

  const W = 680;
  const H = 200;
  const padX = 36;
  const padTop = 34;
  const padBottom = 38;
  const plotW = W - padX * 2;
  const plotH = H - padTop - padBottom;

  const coords = pts.map((p, idx) => {
    const x = padX + (idx / (pts.length - 1)) * plotW;
    const y = padTop + plotH - ((p.altitudeM - minAlt) / range) * plotH;
    return { x, y, ...p };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(H - padBottom).toFixed(1)} L${coords[0].x.toFixed(1)},${(H - padBottom).toFixed(1)} Z`;

  return (
    <section className="rounded-2xl border border-gold/25 bg-card/85 p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="eyebrow">{t({ en: "Route Map & Elevation Profile", ka: "მარშრუტის რუკა და სიმაღლის პროფილი" })}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <Mountain size={13} className="text-gold" />
              {t({ en: "Max altitude:", ka: "მაქს. სიმაღლე:" })} {profile.maxAltitudeM.toLocaleString()} m
            </span>
            {profile.distanceLabel && (
              <>
                <span>·</span>
                <span>{t(profile.distanceLabel)}</span>
              </>
            )}
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <a
            href={profile.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-[11px] font-medium text-foreground hover:border-gold hover:text-gold transition-colors"
          >
            <Map size={13} className="text-gold" />
            {t({ en: "Google Maps", ka: "Google რუკა" })}
            <ExternalLink size={11} />
          </a>
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[11px] font-medium text-gold hover:bg-gold hover:text-white transition-colors"
          >
            <Download size={13} />
            {t({ en: "PDF Program", ka: "PDF პროგრამა" })}
          </button>
        </div>
      </div>

      {/* Responsive SVG Elevation Chart */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[460px] h-auto"
          role="img"
          aria-label={t({ en: "Route elevation profile", ka: "მარშრუტის სიმაღლის პროფილი" })}
        >
          <defs>
            <linearGradient id="elevFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(28 48% 42%)" stopOpacity="0.34" />
              <stop offset="100%" stopColor="hsl(28 48% 42%)" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal guide lines */}
          {[0, 0.5, 1].map((tLine) => {
            const y = padTop + plotH * tLine;
            return (
              <line
                key={tLine}
                x1={padX}
                x2={W - padX}
                y1={y}
                y2={y}
                stroke="currentColor"
                className="text-border"
                strokeDasharray="3 4"
                strokeWidth="1"
              />
            );
          })}

          <path d={areaPath} fill="url(#elevFill)" />
          <path
            d={linePath}
            fill="none"
            stroke="hsl(28 48% 42%)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {coords.map((c, idx) => {
            const isPeak = c.altitudeM === maxAlt;
            return (
              <g key={`${c.label.en}-${idx}`}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isPeak ? 5 : 3.8}
                  fill={isPeak ? "hsl(28 48% 42%)" : "hsl(var(--background))"}
                  stroke="hsl(28 48% 42%)"
                  strokeWidth="2"
                />
                <text
                  x={c.x}
                  y={c.y - 10}
                  textAnchor="middle"
                  className="fill-foreground text-[10px] font-semibold"
                >
                  {c.altitudeM}m
                </text>
                <text
                  x={c.x}
                  y={H - 14}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[9.5px]"
                >
                  {c.day ? `${c.day} · ` : ""}
                  {t(c.label).length > 15 ? `${t(c.label).slice(0, 14)}…` : t(c.label)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
};
