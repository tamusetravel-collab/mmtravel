# Roadmap

## Bakhmaro snowshoeing tour (uploaded brief)
- [x] Add the supplied bilingual tour only to Trekking, with on-request pricing and unspecified group/format facts left empty
- [x] Upload the four supplied photos as high-quality originals and lightweight previews
- [x] Wire the supplied bilingual search metadata, sitemap entry and focused regression tests
- [x] Verify both languages, category listing, photos, price and search metadata in Chromium; 86 tests passed, all originals serve at 1280 x 720

## Dynamic bilingual technical SEO (uploaded brief)
- [x] Update only the shared SEO helper and static head defaults for homepage, trekking and individual tours
- [x] Verify custom-domain canonicals, bilingual metadata and clean TravelAgency/TouristTrip structured data
- [x] Run focused tests and browser checks without changing visual pages or Meridian functionality; 78 tests pass, route/language browser checks pass, build OK (Search Console verdict not checked; per-page social crawler previews require SSR)

## Homepage Georgian copy and map cleanup
- [x] Format Georgian card prices with the amount first and GEL as ლარიდან
- [x] Remove map weather requests/status and derive the total from category counts
- [x] Correct the two Georgian card excerpts and standardize homepage UI to თქვენ
- [x] Run focused tests and verify the Georgian homepage and map in Chromium

## Meridian mobile video loading
- [x] Create compressed mobile MP4 with early playback metadata and a lightweight WebP poster
- [x] Prefer the mobile source below 768px and keep a visible poster until playback starts or if it fails
- [x] Verify mobile/desktop source selection, delayed/failed video fallback and sound controls in Chromium; three existing tests pass, build OK

## Meridian cinematic video banner
- [x] Add supplied MP4, poster, bilingual animated slogan, logo badge and sound toggle
- [x] Move quick stats below the video and adapt navigation contrast to the banner boundary
- [x] Verify muted inline playback, sound toggle, both CTA destinations and both languages at 360/390/951/1280px; three existing tests pass, no runtime errors (physical iOS/Android devices not tested)

## Meridian mobile-first redesign
- [x] Polish mobile header/drawer and route-specific floating controls
- [x] Rebalance hero, levels/maps, safety, packing game and calendar for 360-430px
- [x] Verify both languages at 360/390/430px and desktop, three maps, packing/reset, calendar navigation and demo booking confirmation (WhatsApp delivery not sent)

## Meridian polish (uploaded brief)
- [x] Refine bilingual hero and safety content; remove fixed guide ratio
- [x] Build animated backpack packing, unpacking and reset
- [x] Preload level maps, move zoom control and align level 1 steps
- [x] Fix language contrast and localize navigable booking calendar and afternoon slot
- [x] Verify both languages, desktop/mobile and booking handoff (message not sent); three rule tests passed

## Done: Technical SEO audit + implementation (uploaded brief)
- [x] Audit all routes and existing metadata coverage
- [x] index.html: absolute og:image/twitter:image, og:site_name, og:url, canonical, TravelAgency + WebSite JSON-LD
- [x] Per-page Seo coverage: Home, About, Contact, Adventures, Book, Checklist (unique bilingual title/description)
- [x] TourDetail/AdventureCategory already had TouristTrip/BreadcrumbList/ItemList JSON-LD - verified
- [x] public/sitemap.xml: 39 URLs (12 static routes + 27 tours), auto-regenerated via prebuild script
- [x] robots.txt: Sitemap directive + Disallow /admin /auth
- [x] noindex on /admin, /auth, 404
- [x] Verified via Playwright: unique titles/descriptions/canonicals, 1 H1 per page, JSON-LD types, robots.txt + sitemap.xml serve 200
- [x] 24/24 tests pass

## Open (blocked)
- Email notifications to mmtravelcompany@yahoo.com - blocked on email domain setup ("Set up email domain" button)
- Publish to mmtravelgeorgia.com (SEO changes, Kakhisi photos, Guria/Adjara, Vashlovani) - needs user to click Publish

## Photo loading recovery
- [x] Replace retired image origin for every uploaded tour album and preview mapping
- [x] Verify tour cards, gallery images and high-quality fullscreen photos - 174 originals + 174 previews decoded successfully; four gallery flows and mobile checked

## Homepage reviews section
- [x] Replace generated reviews with a 3-item editable array (quote, author, tour, year)
- [x] Remove rating box, review counter, verified badges, initial avatars, star icons
- [x] Add Instagram trust link -> @mmtravelgeorgia (per user answer)
- [x] Tests: src/test/reviews.test.ts (4 pass); Playwright KA/EN + mobile checked

## 10-Day Grand Georgia Tour correction
- [x] Replace the mislabeled tour slug, bilingual summary, highlights, itinerary and inclusions
- [x] Add the four supplied group price tiers and preserve the new card/detail links
- [x] Remove generated review blocks and ratings from tour detail pages
- [x] Regenerate the sitemap, run all 55 tests and verify both languages plus mobile pricing in Chromium

## Remove Georgia Only Mountains tour
- [x] Delete the tour, bilingual overrides, category and image references
- [x] Remove its sitemap URL and verify the old address returns 404 and cards are gone; all 56 tests pass

## Canyoning photo distribution and uploaded Lekhidari brief
- [x] Add bilingual Lekhidari tour from the supplied brief
- [x] Assign one distinct supplied photo to each canyoning tour
- [x] Verify category cards, details and pricing; 69 tests passed, three photos loaded in Chromium
