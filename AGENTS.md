# Project rules

- Derive route-specific bilingual metadata in the shared SEO helper from the existing tour catalogue and explicit metadata, using the current pathname for canonicals and replacing static homepage schemas to avoid duplicates; keep price/rating fields out of TouristTrip markup so group-price conditions are not misrepresented.

- Keep Meridian's packing interaction in its own component and share session/team inputs through its data module so bilingual views and booking messages use the same facts.

- Add tours through the shared English catalogue and matching Georgian overview and supplementary dictionaries, using identical stable slugs so both languages and category listings stay aligned.
- Keep category assignments explicit in the tour metadata map so descriptions cannot accidentally place tours in unrelated categories.
- For tours without supplied photos, use the brand mark and an explicit empty gallery instead of assigning unrelated destination photos.
- **Strict image rule:** Always place all static content photos (tours, blog, gallery, category covers) in `public/images/` (tracked by Git, never ignored by `.gitignore`), name every file in lowercase kebab-case ASCII only (`[a-z0-9-]`, no spaces, no uppercase, no Georgian/special characters, e.g., `racha-winter-1.webp`), and reference them strictly with root-relative paths starting with `/` (e.g., `/images/tours/...`, never `./images/...`, `images/...`, or Lovable `/__l5e/assets-v1/...` CDN URLs). Keep any `src/assets/` images imported via ES `import` statements, include `loading="lazy"` on non-hero images, and ensure `npm run check:images` (run automatically in `prebuild`) passes before pushing.
- Do not invent schedules, group limits, seasons or tour formats when a supplied brief omits them; leave them unspecified and override derived defaults for that tour.
- Represent explicitly unspecified duration and difficulty as null metadata and exclude them from matching filters; this prevents derived facts from appearing on incomplete briefs.- Trekking tour prices come only from src/data/pricing.ts (cost config + per-slug inputs), applied to the catalogue at load so cards, filters, SEO and the detail table share one source.

- Scope Meridian calendar geometry to its page and switch packing layout at 768px, so shared calendars and desktop orbital controls retain their existing behavior.
- Keep Meridian's cinematic banner in its own component and derive header contrast from its measured bottom edge, so sound state stays local and navigation follows the actual banner height.
- Serve Meridian's compressed fast-start MP4 first on mobile and keep a prioritized lightweight poster beneath the video until playback starts, so slow or blocked media never leaves the banner blank.
