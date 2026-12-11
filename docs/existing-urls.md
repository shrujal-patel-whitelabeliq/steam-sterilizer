# Existing URLs and Redirect Map

Captured 2026-12-11 from the live sitemaps and pages of https://www.steamsterilizer.in. Every URL in the live sitemaps is listed, plus the WordPress system URL patterns.

**Policy (proposal, for approval):**

- **Company pages keep their exact URL**, so no redirect is needed.
- **Product pages** move to `/products/<category>/<product>/` with a **301**.
- **Theme demo content** (Lorem-ipsum posts, portfolios and archives) is retired with a **301** to the closest real page. 410 Gone is the alternative if preferred.
- Trailing slashes are preserved (`trailingSlash: true`), matching the live URL style.
- The same map is stored as [data/redirects.json](data/redirects.json) and will drive `next.config` redirects in Stage 4.

**Totals:** 91 rows · keep: 16 · 301: 75 · needs review: 0

## Pages kept at the same URL (16)

| Existing URL | Type | Live title (verbatim) | New URL | Action | Notes |
|---|---|---|---|---|---|
| `/about-us/` | Company page | About Us – JB Brothers | `/about-us/` | keep | URL unchanged. |
| `/contact/` | Company page | Contact Us – JB Brothers | `/contact/` | keep | URL unchanged. |
| `/export/` | Company page | Export – JB Brothers | `/export/` | keep | URL unchanged. |
| `/feedback/` | Company page | Feedback – JB Brothers | `/feedback/` | keep | Contact Form 7 form #1211. Rebuilt as an accessible enquiry/feedback form. |
| `/gallery/` | Company page | Gallery – JB Brothers | `/gallery/` | keep | Live page is empty. The new Gallery uses the 19 images from the homepage grid plus the company video. |
| `/` | Homepage | JB Brothers – Leading Food Processing Machinary Company | `/` | keep | URL unchanged. |
| `/infrastructure/` | Company page | Infrastructure – JB Brothers | `/infrastructure/` | keep | Live page says “Coming Soon”. Keep the URL; content needed from client. |
| `/management/` | Company page | Management – JB Brothers | `/management/` | keep | URL unchanged. |
| `/mds-desk/` | Company page | MD’s Desk – JB Brothers | `/mds-desk/` | keep | Not in live menus; the same text appears on the homepage. |
| `/mission/` | Company page | Mission – JB Brothers | `/mission/` | keep | URL unchanged. |
| `/network/` | Company page | Network – JB Brothers | `/network/` | keep | Live page says “Coming Soon”. Keep the URL; content needed from client. |
| `/our-clients/` | Company page | Our Clients – JB Brothers | `/our-clients/` | keep | URL unchanged. |
| `/products/` | Company page | Products – JB Brothers | `/products/` | keep | Live page is empty and the nav links to “#”. The new site makes this the real product index. |
| `/quality/` | Company page | Quality – JB Brothers | `/quality/` | keep | URL unchanged. |
| `/r-d/` | Company page | R & D – JB Brothers | `/r-d/` | keep | URL unchanged. |
| `/vision/` | Company page | Vision – JB Brothers | `/vision/` | keep | URL unchanged. |

## Product pages (301 to new product URLs) (21)

| Existing URL | Type | Live title (verbatim) | New URL | Action | Notes |
|---|---|---|---|---|---|
| `/batch-steam-sterilizer-2/` | Product page | Batch Steam Sterilizer – JB Brothers | `/products/sterilization-fumigation/batch-steam-sterilizer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/bottle-pouch-filling-machine/` | Product page | Bottle Pouch filling machine – JB Brothers | `/products/pumps-filling-conveying/bottle-pouch-filling-machine/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/chatni-cooking-kettle/` | Product page | Chatni Cooking Kettle – JB Brothers | `/products/mixing-blending-cooking/chatni-cooking-kettle/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/cone-mixuture/` | Product page | Cone Mixuture – JB Brothers | `/products/mixing-blending-cooking/cone-mixture/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/cont-fruit-veg-washer/` | Product page | Cont.Fruit & Veg.Washer – JB Brothers | `/products/fruit-vegetable-processing/continuous-fruit-vegetable-washer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/continues-rotary-dryer/` | Product page | Continues Rotary Dryer – JB Brothers | `/products/drying/continuous-rotary-dryer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/continuous-conveyor-dryer/` | Product page | Continuous Conveyor Dryer – JB Brothers | `/products/drying/continuous-conveyor-dryer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/continuous-steam-sterilizer-with-dryer/` | Product page | Continuous Steam Sterilizer With Dryer – JB Brothers | `/products/sterilization-fumigation/continuous-steam-sterilizer-with-dryer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/eto-sterilizer/` | Product page | ETO Sterilizer – JB Brothers | `/products/sterilization-fumigation/eto-sterilizer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/fruits-vegetable-cutting-machine/` | Product page | Fruits & vegetable Cutting machine – JB Brothers | `/products/fruit-vegetable-processing/fruits-vegetable-cutting-machine/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/mass-ribben-paddle-blender/` | Product page | Mass Ribben Paddle Blender – JB Brothers | `/products/mixing-blending-cooking/mass-ribbon-paddle-blender/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/materials-packing-conveyers/` | Product page | Materials & packing conveyers – JB Brothers | `/products/pumps-filling-conveying/material-packing-conveyors/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/mbr-fumigation-machine/` | Product page | MBR Fumigation Machine – JB Brothers | `/products/sterilization-fumigation/mbr-fumigation-machine/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/pineapple-skin-remover/` | Product page | Pineapple Skin Remover – JB Brothers | `/products/fruit-vegetable-processing/pineapple-skin-remover/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/retort-steam-sterilizer/` | Product page | Retort Steam Sterilizer – JB Brothers | `/products/sterilization-fumigation/retort-steam-sterilizer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/s-s-centrifugal-pump/` | Product page | S. S. Centrifugal Pump – JB Brothers | `/products/pumps-filling-conveying/ss-centrifugal-pump/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/s-s-liquid-mixing/` | Product page | S. S. Liquid Mixing – JB Brothers | `/products/mixing-blending-cooking/ss-liquid-mixing/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/semi-continues-steam-sterllizer/` | Product page | Semi Continues Steam Sterllizer – JB Brothers | `/products/sterilization-fumigation/semi-continuous-steam-sterilizer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/tray-dryer/` | Product page | Tray dryer – JB Brothers | `/products/drying/tray-dryer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/vacuum-dryer/` | Product page | Vacuum dryer – JB Brothers | `/products/drying/vacuum-dryer/` | 301 | Product moves under /products/<category>/ (proposed slug). |
| `/walk-in-cold-room/` | Product page | Walk in Cold room – JB Brothers | `/products/cold-storage/walk-in-cold-room/` | 301 | Product moves under /products/<category>/ (proposed slug). |

## Other pages (1)

| Existing URL | Type | Live title (verbatim) | New URL | Action | Notes |
|---|---|---|---|---|---|
| `/our-service/` | Empty page (unlinked) | Our Service – JB Brothers | `/products/` | 301 | Empty on live and not linked anywhere. Proposal: redirect to the product index (needs approval; alternative: keep as a page if the client supplies content). |

## Theme demo posts and portfolios (301) (21)

| Existing URL | Type | Live title (verbatim) | New URL | Action | Notes |
|---|---|---|---|---|---|
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year/` | Theme demo blog post (Lorem ipsum) | Here are some pictures of our jobs Electric did last year. – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year-2/` | Theme demo blog post (Lorem ipsum) | Here are some pictures of our jobs Electric did last year. – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year-3/` | Theme demo blog post (Lorem ipsum) | Here are some pictures of our jobs Electric did last year. – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year-4/` | Theme demo blog post (Lorem ipsum) | Here are some pictures of our jobs Electric did last year. – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year-5/` | Theme demo blog post (Lorem ipsum) | Here are some pictures of our jobs Electric did last year. – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year-5-2/` | Theme demo blog post (Lorem ipsum) | Here are some pictures of our jobs Electric did last year. – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year-6/` | Theme demo blog post (Lorem ipsum) | Here are some pictures of our jobs Electric did last year. – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/here-are-some-pictures-of-our-jobs-electric-did-last-year-7/` | Theme demo blog post (Lorem ipsum) | HERE ARE SOME PICTURE OF OUR JOBS ELECTRIC DID – JB Brothers | `/` | 301 | Theme demo content; not JB content. Alternative: 410 Gone. |
| `/portfolios/album-no-02-right-description/` | Theme demo portfolio (Lorem ipsum) | Album No.02: Right description – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/album-no-04-velit-esse-molestie/` | Theme demo portfolio (Lorem ipsum) | Album No.04: Velit esse molestie – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/album-no-05-euismod-tincidunt/` | Theme demo portfolio (Lorem ipsum) | Album No.05: Euismod tincidunt – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/album-no-06-bottom-description/` | Theme demo portfolio (Lorem ipsum) | Album No.06: Bottom description – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/album-no-08-photography/` | Theme demo portfolio (Lorem ipsum) | Album No.08: Photography – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/album-no-09-motion/` | Theme demo portfolio (Lorem ipsum) | Album No.09: Motion – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/clinical-research-center/` | Theme demo portfolio (Lorem ipsum) | Build Design – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/clinical-research-center-copy/` | Theme demo portfolio (Lorem ipsum) | Elegant family house – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/clinical-research-center-copy-2/` | Theme demo portfolio (Lorem ipsum) | Build Design – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/clinical-research-center-copy-2-copy/` | Theme demo portfolio (Lorem ipsum) | Build Design – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/clinical-research-center-copy-2-copy-copy/` | Theme demo portfolio (Lorem ipsum) | Build Design – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/clinical-research-center-copy-2-copy-copy-2/` | Theme demo portfolio (Lorem ipsum) | Build Design – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |
| `/portfolios/clinical-research-center-copy-2-copy-copy-2-copy/` | Theme demo portfolio (Lorem ipsum) | Build Design – JB Brothers | `/gallery/` | 301 | Theme demo content; nearest real section is Gallery. Alternative: 410 Gone. |

## Theme demo taxonomy archives (301) (23)

| Existing URL | Type | Live title (verbatim) | New URL | Action | Notes |
|---|---|---|---|---|---|
| `/category/life-style/` | Demo taxonomy archive (category) | — | `/` | 301 | Theme demo archive. |
| `/category/business/` | Demo taxonomy archive (category) | — | `/` | 301 | Theme demo archive. |
| `/category/entertainment/` | Demo taxonomy archive (category) | — | `/` | 301 | Theme demo archive. |
| `/category/fashion-trend/` | Demo taxonomy archive (category) | — | `/` | 301 | Theme demo archive. |
| `/category/photography/` | Demo taxonomy archive (category) | — | `/` | 301 | Theme demo archive. |
| `/category/real-life/` | Demo taxonomy archive (category) | — | `/` | 301 | Theme demo archive. |
| `/tag/fashion-trend/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/real-life/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/image/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/quote/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/tag/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/video/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/psd-teplates/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/business/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/portfolio/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/construction/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/tag/one-page/` | Demo taxonomy archive (tag) | — | `/` | 301 | Theme demo archive. |
| `/type/video/` | Demo taxonomy archive (type) | — | `/` | 301 | Theme demo archive. |
| `/type/gallery/` | Demo taxonomy archive (type) | — | `/` | 301 | Theme demo archive. |
| `/portfolios_category/builder/` | Demo taxonomy archive (portfolios_category) | — | `/gallery/` | 301 | Theme demo archive. |
| `/portfolios_category/electric/` | Demo taxonomy archive (portfolios_category) | — | `/gallery/` | 301 | Theme demo archive. |
| `/portfolios_category/hammer/` | Demo taxonomy archive (portfolios_category) | — | `/gallery/` | 301 | Theme demo archive. |
| `/portfolios_tag/test/` | Demo taxonomy archive (portfolios_tag) | — | `/gallery/` | 301 | Theme demo archive. |

## WordPress system URLs and patterns (301) (9)

| Existing URL | Type | Live title (verbatim) | New URL | Action | Notes |
|---|---|---|---|---|---|
| `/portfolios/` | Demo portfolio archive | — | `/gallery/` | 301 | Post-type archive. |
| `/feed/` | RSS feed | — | `/` | 301 | No blog on the new site. |
| `/comments/feed/` | Comments feed | — | `/` | 301 | No comments on the new site. |
| `/wp-sitemap.xml` | Sitemap index | — | `/sitemap.xml` | 301 | Replaced by the Next.js sitemap. |
| `/wp-sitemap-:name.xml` | Sub-sitemaps (pattern) | — | `/sitemap.xml` | 301 | Replaced by the Next.js sitemap. |
| `/author/:slug/` | Author archives (pattern) | — | `/` | 301 | No author pages on the new site. |
| `/page/:n/` | Paginated home (pattern) | — | `/` | 301 |  |
| `/?s=:q` | WordPress search (query) | — | `/products/?q=:q` | 301 | Search is redirected to the product finder. |
| `/wp-content/uploads/:path*` | Uploaded media (pattern) | — | `/media/:path*` | 301 | Only for media migrated to the new site with the same year/month/filename. Others return 404. |

## Not redirected

- `/wp-admin/`, `/wp-login.php` and `/wp-json/` return 404 on the new site. There's no CMS, so these shouldn't be redirected.
- Image files that aren't migrated, mainly the theme-demo media from 2016–2017, return 404.

## Verification plan (Stage 6)

A Playwright test requests every `source` in `redirects.json` and asserts a single 301/308 hop to the expected `destination`, with no chains and no loops. The new sitemap must contain every kept URL and every new product and category URL.