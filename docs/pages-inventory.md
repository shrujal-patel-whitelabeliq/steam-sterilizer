# Pages Inventory: steamsterilizer.in

Captured 2026-12-11. The live site publishes **59 sitemap URLs** (all HTTP 200):
- 38 WordPress pages, of which 21 are products
- 8 blog posts
- 13 portfolio items

There are also **23 taxonomy archives**. Verbatim page copy is in [data/content-snapshot.json](data/content-snapshot.json); product copy is rendered in [products-inventory.md](products-inventory.md).

**Legend**
- **Nav:** H = header menu, P = header ▸ Products drop-down, F1/F2 = footer link columns, (none) = not linked from any menu
- **Status:** Complete · Coming Soon (only that text) · Empty (no content at all)
- **Banner:** the page-header background image. All of them are generic stock photography, not JB imagery (see [assets-inventory.md](assets-inventory.md)).

## 1. Homepage

| URL | WP ID | HTML title (verbatim) | Nav | Status |
|---|---|---|---|---|
| `/` | 1164 | JB Brothers – Leading Food Processing Machinary Company | H | Complete |

Sections, in order (detail in [website-audit.md §4](website-audit.md)):
1. Hero slider: “FOOD PROCESSING MACHINERY”
2. Three featured sterilizers, not linked
3. “What We Do”: four industries, names and icons only
4. “The Gallery”: company video, plus a media grid that's broken (0 of 19 images render)
5. Empty testimonial slider
6. “MD's Desk”: 3 paragraphs
7. “Our Clients”: 15 logos
8. Footer

## 2. Company pages (16)

| URL | WP ID | Live title | Nav | Status | Words | Content (structure) | Banner | Redesign treatment (proposal) |
|---|---|---|---|---|---|---|---|---|
| `/about-us/` | 2695 | About Us | F1 | Complete | 282 | H “About Us…” + 6 paragraphs; H “COMPANY PROFILE” + 5 paragraphs (established 1945, founder, partners, land/constructed area, awards, office) | about_us.jpg | Keep URL; verbatim copy; profile facts as a definition list |
| `/mds-desk/` | 2699 | MD’s Desk | (none) | Complete | 108 | 3 paragraphs (also on homepage) | 10.jpg | Keep URL; link from Company menu |
| `/management/` | 2541 | Management | H, F2 | Complete | 64 | 1 paragraph | managment.jpg | Keep URL |
| `/vision/` | 2701 | Vision | F1 | Complete | 60 | 2 paragraphs | mission.jpg | Keep URL |
| `/mission/` | 2549 | Mission | H, F2 | Complete | 72 | H “Mission…” + 2 paragraphs | mission.jpg | Keep URL; flag “bags” sentence for client |
| `/quality/` | 2543 | Quality | H, F2 | Complete | 173 | H “Quality Objective:” + paragraph; H “Quality Policy:” + paragraph | cookies-factory-PXE45ME-1.jpg (stock) | Keep URL; covers the brief’s “Quality Policy” page |
| `/r-d/` | 2697 | R & D | F1 | Complete | 81 | 1 paragraph | 10.jpg | Keep URL |
| `/infrastructure/` | 2547 | Infrastructure | H | Coming Soon | 2 | “Coming Soon” | Infrastructure.jpg | Keep URL and nav entry; honest “information coming soon” state with contact CTA, unless the client supplies content |
| `/network/` | 2552 | Network | H | Coming Soon | 2 | “Coming Soon” | network-1.jpg | Same as Infrastructure |
| `/our-clients/` | 2703 | Our Clients | F1 | Complete | 803 | H “LIST OF SOME OF OUR VALUED CLIENTS” + table of 105 rows (No., Name, City) | our_clients.jpg | Keep URL; full list kept as a searchable table, plus the 15 homepage logos |
| `/export/` | 2545 | Export | H, F1 | Complete | 82 | 2 paragraphs; the second ends “mail us to :” with **no address** | export.jpg | Keep URL; missing email flagged |
| `/gallery/` | 2818 | Gallery | (none) | Empty | 0 | — | corpthemes.com demo image (hotlinked) | Keep URL; populate with the 19 intended gallery images and the company video |
| `/products/` | 2741 | Products | (none; nav “Products” links to `#`) | Empty | 0 | — | — | Keep URL; becomes the real product index |
| `/contact/` | 2709 | Contact Us | F2 | Complete | 38 | H “Our Location” + address; H “Contact us Anytime” + phone/mobile/fax; H “Write Some Words” + email | contact_us.jpg | Keep URL; add enquiry form; confirm the email address |
| `/feedback/` | 2707 | Feedback | F2 | Complete (form only) | 0 | Contact Form 7 #1211: Name\*, Address, Phone Number, Fax Number, Email\*, Comments; buttons “Submmit” / “Reset” | feedback-1.jpg | Keep URL; accessible form with the same fields |
| `/our-service/` | 2705 | Our Service | (none) | Empty | 0 | — | — | Proposal: 301 to `/products/`, unless the client supplies content |

## 3. Product pages (21)

All are in the header **Products** drop-down (P), in this order. Full verbatim content is in [products-inventory.md](products-inventory.md).

| # | URL | WP ID | Live title | Status | Images | Banner |
|---|---|---|---|---|---|---|
| 1 | `/semi-continues-steam-sterllizer/` | 3046 | Semi Continues Steam Sterllizer | Complete (+ flow diagram, video) | 3 | 8.jpg |
| 2 | `/batch-steam-sterilizer-2/` | 2568 | Batch Steam Sterilizer | Complete | 4 | 1.jpg |
| 3 | `/continuous-steam-sterilizer-with-dryer/` | 2642 | Continuous Steam Sterilizer With Dryer | Complete | 5 | 4.jpg |
| 4 | `/retort-steam-sterilizer/` | 2634 | Retort Steam Sterilizer | Complete | 2 | 2.jpg |
| 5 | `/eto-sterilizer/` | 2637 | ETO Sterilizer | Complete | 1 | 3.jpg |
| 6 | `/mbr-fumigation-machine/` | 2653 | MBR Fumigation Machine | Complete | 1 | 5.jpg |
| 7 | `/mass-ribben-paddle-blender/` | 2660 | Mass Ribben Paddle Blender | Complete | 1 | 6.jpg |
| 8 | `/cone-mixuture/` | 2662 | Cone Mixuture | Complete | 1 | 7.jpg |
| 9 | `/s-s-liquid-mixing/` | 2664 | S. S. Liquid Mixing | Complete | 1 | 8.jpg |
| 10 | `/s-s-centrifugal-pump/` | 2666 | S. S. Centrifugal Pump | Complete | 1 | 9.jpg |
| 11 | `/vacuum-dryer/` | 2668 | Vacuum dryer | Complete | 1 | 10.jpg |
| 12 | `/continuous-conveyor-dryer/` | 2670 | Continuous Conveyor Dryer | Complete | 1 | 11.jpg |
| 13 | `/tray-dryer/` | 2672 | Tray dryer | **Coming Soon** | 0 | 12.jpg |
| 14 | `/bottle-pouch-filling-machine/` | 2674 | Bottle Pouch filling machine | Complete | 1 | 13.jpg |
| 15 | `/fruits-vegetable-cutting-machine/` | 2676 | Fruits & vegetable Cutting machine | **Coming Soon** | 0 | 14.jpg |
| 16 | `/chatni-cooking-kettle/` | 2678 | Chatni Cooking Kettle | Complete | 1 | 15.jpg |
| 17 | `/pineapple-skin-remover/` | 2680 | Pineapple Skin Remover | Complete | 1 | 16.jpg |
| 18 | `/cont-fruit-veg-washer/` | 2682 | Cont.Fruit & Veg.Washer | Complete | 1 | 17.jpg |
| 19 | `/materials-packing-conveyers/` | 2685 | Materials & packing conveyers | Complete | 1 | 18.jpg |
| 20 | `/walk-in-cold-room/` | 2687 | Walk in Cold room | Complete | 1 | 19.jpg |
| 21 | `/continues-rotary-dryer/` | 2935 | Continues Rotary Dryer | Complete (2 lines hidden by broken HTML) | 1 | 20.jpg |

## 4. Theme demo content (not JB content)

Everything in this section is Lorem-ipsum or “de Finibus Bonorum et Malorum” filler from the theme demo, dated 2016–2017. None of it appears in any menu, but all of it is in the sitemaps and indexable. **None will be migrated.** Redirect targets are in [existing-urls.md](existing-urls.md).

| Group | Count | Examples (verbatim titles) |
|---|---|---|
| Blog posts (`/here-are-some-pictures-of-our-jobs-electric-did-last-year*/`) | 8 | “Here are some pictures of our jobs Electric did last year.”; “HERE ARE SOME PICTURE OF OUR JOBS ELECTRIC DID” |
| Portfolio items (`/portfolios/*/`) | 13 | “Build Design” (×6), “Elegant family house”, “Album No.02: Right description”, “Album No.04: Velit esse molestie”, “Album No.05: Euismod tincidunt”, “Album No.06: Bottom description”, “Album No.08: Photography”, “Album No.09: Motion” |
| Category archives | 6 | life-style, business, entertainment, fashion-trend, photography, real-life |
| Tag archives | 11 | fashion-trend, real-life, image, quote, tag, video, psd-teplates, business, portfolio, construction, one-page |
| Post-format archives | 2 | video, gallery |
| Portfolio category and tag archives | 4 | builder, electric, hammer; test |

## 5. Global elements (every page)

| Element | Live behaviour | Content |
|---|---|---|
| Header | Transparent over hero or banner; white logo; uppercase Montserrat 500 nav; Products drop-down (dark #222, amber hover); search toggle; hamburger on mobile | Logo, 8 menu items, search |
| Page-title banner (interior pages) | 1920×600 stock image, dark overlay, H1 page title, breadcrumb “Home / Page” | — |
| Sidebar | In the HTML but **not displayed**. Contains demo Search, Categories, Recent Posts, a Twitter widget (“Could not authenticate you.”) and Popular Tags. | Demo only. Not migrated. |
| Footer | Dark (#1A1A1A with theme texture image `f1.jpg`) | “Contact Us” widget (address, email j.b.brothers@hotmail.com, mobiles), two link columns, “Copyright 2018 by JB Brothers.”, Back to Top |

## 6. Coverage of pages named in the brief

| Brief page | Live equivalent | New-site plan (proposal) |
|---|---|---|
| Home | `/` | Rebuilt, product-first |
| About Us | `/about-us/` | Kept |
| Products | `/products/` (empty) and the 21 product pages | Real index, category pages and 21 detail pages |
| Industries | Homepage “What We Do” only | `/industries/` page listing the four industries (names and icons as published). No invented descriptions. |
| Food Industry · Textile Industry · Fabrication · Chemical Vessel | Icon boxes only (“Food Insustry”, “Chemical Vessal” as spelled live) | Anchored sections on `/industries/`. Dedicated pages only if the client supplies content. |
| Gallery | `/gallery/` (empty) and the homepage block | Rebuilt from the 19 intended images and the video |
| MD’s Desk | `/mds-desk/` | Kept |
| Our Clients | `/our-clients/` | Kept (105-row list and 15 logos) |
| R&D | `/r-d/` | Kept |
| Export | `/export/` | Kept (missing email flagged) |
| Vision | `/vision/` | Kept |
| Mission | `/mission/` | Kept |
| Quality Policy | Section of `/quality/` | Kept inside Quality, with an anchor `#quality-policy` |
| Contact Us | `/contact/` | Kept, plus an enquiry form |
| (not in brief) Management, Infrastructure, Network, Feedback | Existing pages | Kept, since no existing page may be removed |
