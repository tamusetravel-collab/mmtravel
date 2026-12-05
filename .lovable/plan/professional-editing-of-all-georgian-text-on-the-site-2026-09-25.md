# Professional editing of all Georgian text on the site

Goal: every Georgian text on the site reads as natural, correct and human, written by a Georgian tourism editor. Facts, design, links and features stay exactly as they are.

## Scope (every file that contains Georgian text, about 540 KB)
- Interface: header, menu, language switcher, footer, buttons, forms, pop-ups, notifications, filters, categories, search, reviews, AI assistant, registration window, admin page, 404 page.
- Pages: Home, Adventures and categories, Tours, Tour page, About, Contact, Booking, Hiking Academy (checklist), map pins.
- Tour content: names, short and full descriptions, routes, day-by-day programs, included/not included, prices text, FAQs, SEO titles and descriptions for all tours.

## How it will be done
1. **Terminology sheet first**: one fixed Georgian form for trekking, hiking, expedition, guide, certified/GMGA guide, glacier, pass, valley, trail, difficulty, private/group tour, rest day, equipment, accommodation, transfer, included/excluded. Used the same way everywhere.
2. **Place names check**: collect all mountains, villages, lakes, glaciers, passes, rivers, parks and monuments, check them against Georgian Wikipedia and other reliable sources, and settle on one form for each (for example Ushguli, Koruldi, Tobavarchkhili, Abano pass, Chalaadi glacier).
3. **Editing in batches**: interface and small pages, then Home/About/Contact/Academy, then tours in groups of 5 to 6. Each text is rewritten from its meaning, using the English as the source, without word-for-word translation. Clichés like „აღმოაჩინეთ უნიკალური…" and „დაუვიწყარი გამოცდილება…" are removed.
4. **Facts locked**: days, dates, prices, distances, heights, routes, group sizes, difficulty, seasons, inclusions. Nothing new gets invented.
5. **Your own wording stays**: texts you gave word for word stay as they are, apart from obvious typos. That includes the About text, the Tusheti route and day edits, the hero headline and the success message.
6. **Final check**: search the whole site for leftover inconsistent terms and name forms, then check pages in Georgian on computer and phone.

## Out of scope
Design, colors, fonts, layout, links, page addresses and data structure. English text stays unchanged.

## Technical details
- Only Georgian string values change in `src/i18n/translations.ts`, `src/data/toursKa.ts`, `src/data/toursKaExtra.ts`, `tourMeta.ts`, `adventures.ts`, `adventureMapPins.ts`, `reviews.ts`, the Georgian branches in pages and components, and the Georgian prompt and replies of the AI assistant.
- Object keys, slugs, IDs and numbers stay the same. The build and TypeScript checks run after each batch.
- Because the amount of text is large, the work runs in several passes in a row. Progress is tracked in the roadmap.
