# Project rules

- Derive route-specific bilingual metadata in the shared SEO helper from the existing tour catalogue and explicit metadata, using the current pathname for canonicals and replacing static homepage schemas to avoid duplicates; keep price/rating fields out of TouristTrip markup so group-price conditions are not misrepresented.

- Keep Meridian's packing interaction in its own component and share session/team inputs through its data module so bilingual views and booking messages use the same facts.

- Add tours through the shared English catalogue and matching Georgian overview and supplementary dictionaries, using identical stable slugs so both languages and category listings stay aligned.
- Keep category assignments explicit in the tour metadata map so descriptions cannot accidentally place tours in unrelated categories.
- For tours without supplied photos, use the brand mark and an explicit empty gallery instead of assigning unrelated destination photos.
- Keep each new tour's photo pointers and high-quality-to-preview mapping in its own data module, using https://mmtravelgeorgia.com as the published asset origin for both originals and preview mappings because retired project aliases fail and localhost does not serve CDN asset paths.
- Do not invent schedules, group limits, seasons or tour formats when a supplied brief omits them; leave them unspecified and override derived defaults for that tour.
- Represent explicitly unspecified duration and difficulty as null metadata and exclude them from matching filters; this prevents derived facts from appearing on incomplete briefs.- Trekking tour prices come only from src/data/pricing.ts (cost config + per-slug inputs), applied to the catalogue at load so cards, filters, SEO and the detail table share one source.

- Scope Meridian calendar geometry to its page and switch packing layout at 768px, so shared calendars and desktop orbital controls retain their existing behavior.
- Keep Meridian's cinematic banner in its own component and derive header contrast from its measured bottom edge, so sound state stays local and navigation follows the actual banner height.
- Serve Meridian's compressed fast-start MP4 first on mobile and keep a prioritized lightweight poster beneath the video until playback starts, so slow or blocked media never leaves the banner blank.
