# Website Audit: steamsterilizer.in (JB Brothers)

**Stage:** 1 (Audit) · **Captured:** 2026-12-11 · **Status:** for approval. Nothing on the live site has been changed.

Companion documents:
- [pages-inventory.md](pages-inventory.md): every URL and what's on it
- [products-inventory.md](products-inventory.md): all 21 products, verbatim
- [assets-inventory.md](assets-inventory.md): logo, product photos, diagrams, video, client logos, stock and decorative images
- [brand-guidelines.md](brand-guidelines.md): logo, colours, type and imagery rules, extracted from the live site
- [existing-urls.md](existing-urls.md): every existing URL with a proposed redirect target

Machine-readable sources (verbatim):
- [data/content-snapshot.json](data/content-snapshot.json): structured verbatim copy of all product and company pages
- [data/media-inventory.json](data/media-inventory.json): media library with usage map
- [data/redirects.json](data/redirects.json): proposed redirect map

---

## 1. Method

| Source | What it gave | Result |
|---|---|---|
| `robots.txt`, `wp-sitemap.xml` and 9 sub-sitemaps | Every published page, post, portfolio and taxonomy URL | 38 pages, 8 posts, 13 portfolios, 23 taxonomy archives |
| Rendered HTML of all 59 sitemap URLs | Content, navigation, images, forms, SEO tags | All returned HTTP 200 |
| WordPress REST API (`/wp-json/wp/v2/pages`, `/media`, `/types`, `/taxonomies`) | Raw page records and the media library, including raw WPBakery shortcodes | 38 pages; 319 media items listed (the API reports 370 in total; 51 belong to non-public parents and aren't exposed) |
| Homepage AJAX media grid (`vc_get_vc_grid_data`), called the same way a visitor's browser does | Gallery contents | Returns `Nothing found`. The grid is broken on the live site. Its intended 19 images were recovered from the shortcode's `include=` list. |
| Real browser (Chrome via Playwright, 1440 px desktop and 390 px mobile) | Visual layout, computed fonts and colours, failed requests | Screenshots kept locally for reference (not published) |
| Logo PNG pixel analysis | Exact logo colours and lettering weight | Indigo `#393185`, cyan `#009AD3`; wordmark ≈ Bold (700) |

The WordPress users endpoint and the users sitemap were deliberately **not** inventoried (usernames are personal data). The users sitemap returns an HTML page instead of XML.

## 2. Platform snapshot

| Item | Finding |
|---|---|
| CMS | WordPress 6.3.x (core asset version `6.3.15`) |
| Server | nginx + PHP 7.4.33. PHP 7.4 reached end-of-life in Nov 2022. |
| Theme | “nah” (Themesflat), with the Themesflat shortcode plugin |
| Page builder | WPBakery Page Builder (js_composer) 5.1.1 |
| Slider | Slider Revolution 5.4.5.1 (homepage hero, 1 slide) |
| Forms | Contact Form 7 5.7.3 (Feedback form only) |
| Other plugins | Recent Tweets widget (shows “Could not authenticate you.” in the hidden sidebar) |
| Front-end weight (home) | 23 stylesheets, 24 scripts (jQuery, jQuery Migrate, Revolution, Owl ×2, Flexslider ×2, Isotope, prettyPhoto, Skrollr, Waypoints…). HTML is 74 KB. |
| Fonts | Google Fonts: Muli 400 (body), Montserrat 500 (headings and nav), Montserrat 700 (hero slider only) |
| Analytics | A Universal Analytics (`UA-…`) property via `gtag`. Google stopped processing UA data in July 2023, so the site currently has **no working analytics**. |
| Sitemaps | WordPress core `wp-sitemap.xml` (no SEO plugin). The users sub-sitemap is broken (returns HTML). |
| robots.txt | `Disallow: /wp-admin/`, `Allow: /wp-admin/admin-ajax.php`, sitemap reference |

## 3. Information architecture (live)

**Header navigation**, in live order:
1. Home
2. **Products**, which links to `#` (no landing page) and opens a drop-down of 21 products (see below)
3. Management
4. Quality
5. Export
6. Infrastructure (page says “Coming Soon”)
7. Mission
8. Network (page says “Coming Soon”)

There is also a search icon that opens WordPress search.

The **Products drop-down**, in live order:
1. Semi Continues Steam Sterllizer
2. Batch Steam Sterilizer
3. Continuous Steam Sterilizer With Dryer
4. Retort Steam Sterilizer
5. ETO Sterilizer
6. MBR Fumigation Machine
7. Mass Ribben Paddle Blender
8. Cone Mixuture
9. S. S. Liquid Mixing
10. S. S. Centrifugal Pump
11. Vacuum dryer
12. Continuous Conveyor Dryer
13. Tray dryer
14. Bottle Pouch filling machine
15. Fruits & vegetable Cutting machine
16. Chatni Cooking Kettle
17. Pineapple Skin Remover
18. Cont.Fruit & Veg.Washer
19. Materials & packing conveyers
20. Walk in Cold room
21. Continues Rotary Dryer

**Footer menus**
- Column 1: About Us · R & D · Vision · Our Clients · Export
- Column 2: Feedback · Contact Us · Management · Quality · Mission
- Footer “Contact Us” widget: address, email `j.b.brothers@hotmail.com`, mobile numbers
- Bottom bar: “Copyright 2018 by JB Brothers.” and “Back to Top”

**Pages not linked from any menu:**
- MD’s Desk (its text also appears on the homepage)
- Our Service (empty)
- Products (empty)
- Gallery (empty; the homepage has a “The Gallery” block instead)

**Pages named in the redesign brief that do not exist as pages on the live site:**
- Industries, Food Industry, Textile Industry, Fabrication and Chemical Vessel exist only as four icon boxes in the homepage “What We Do” section. They have a title and icon but no description and no link.
- “Quality Policy” is a heading inside the **Quality** page, not a page of its own.

## 4. Homepage (live), section by section

| # | Section | Content (verbatim where quoted) | Issues |
|---|---|---|---|
| 1 | Header over hero | White logo variant (`logo_white-1.png`), transparent header, nav | On mobile the header logo collides with the hero icon |
| 2 | Hero (Revolution Slider, 1 slide) | Background `new_banner-1.jpg` (whole spices, 3057×2848, 862 KB); `icon_white.png`; text **“FOOD PROCESSING MACHINERY”** | Hero shows spices, not machinery. Heavy image. Montserrat 700 is heavier than the 400/500 rule for the new site. |
| 3 | Featured products carousel (3 per view) | “Semi Continues Steam Sterlizer” (03), “Batch Steam Sterlizer” (02), “Continues Steam Sterlizer” (01), each with a product photo | Cards are **not linked** to product pages. Names are spelled differently from the product pages. |
| 4 | “What We Do” (dark band, icon boxes) | “Food Insustry”, “Textile Industry” (2), “Fabrication” (3), “Chemical Vessal” (4), each with a 64×64 line icon | No descriptions, no links; first box has no number |
| 5 | “The Gallery” | Company video `jb_brothers.mp4` (13.6 MB, 1:41, native controls) and a WPBakery media grid meant to show 19 images with a “View All Gallery” button | **The grid renders 0 items** (AJAX returns “Nothing found”), leaving a large empty gap. The video has no captions and no poster. |
| 6 | Testimonials slider | Empty markup; nothing renders | No testimonials exist. Must not be invented. |
| 7 | “MD's Desk” (parallax, iStock spice photo with dark overlay) | Three paragraphs (verbatim in content snapshot) | Italic grey text over a busy image; low legibility |
| 8 | “Our Clients” (logo carousel) | 15 client logos (2020 uploads), all with `alt="images"` | No names in text form |
| 9 | Footer | Contact widget, two link columns, copyright 2018 | — |

## 5. Product catalogue (summary)

Full verbatim detail is in [products-inventory.md](products-inventory.md).

- **21 products.** Each is a WordPress *page* (there is no product post type). All share the same template: an H1 “Features” heading, a bulleted feature/spec list and 1–5 images on the right.
- **19 products are complete; 2 are empty.** **Tray dryer** and **Fruits & vegetable Cutting machine** show only “Coming Soon”, with no specs and no image.
- **There are no categories.** The live site lists every product in one flat drop-down. The groupings in the inventory are a proposal.
- **Spec data is free text.** It's not a structured table. Specs appear as “Label :- value” lines inside bullets (e.g. “CAPACITY :- 500 Ltrs. to 2,000 Ltrs.”), nested sub-lists (sizes and HP ratings), and bold sub-headings with line breaks (washer components).
- **Hidden content.** Two spec lines on **Continues Rotary Dryer** exist in the page source but are invisible on the live site because of a malformed `<li.` tag. One visible line carries a raw HTML artefact (“Heating Direct or Indirect.,/li>”).
- **Typos and markup artefacts** are recorded verbatim, with proposed corrections listed per product. None are applied.
- **Assets.** There are no prices, model numbers, certifications, brochures/PDFs or downloadable datasheets.
- **Images.** Product images display as 270×270 crops; the originals are mostly 500×500. Some higher-resolution originals of the same machines exist unused in the media library.
- **Vacuum kettle.** Two images titled “vaccum-kettle” are in the library and in the broken gallery grid, but there's **no Vacuum Kettle product**.

## 6. Company content (summary)

All copy is captured verbatim in `data/content-snapshot.json`.

| Page | Content | Notes |
|---|---|---|
| About Us | 6 history paragraphs and a “COMPANY PROFILE” block. The profile covers: established 1945; founder Mr. Ramanlal K. Panchal; partners Mr. Bharat R. Panchal B.E. (Elec) and Mr. Atul R. Panchal Diploma (Auto. Eng.); land area 38000 Sq.ft.; constructed area 18500 Sq.ft.; two awards; office facilities. | Mentions the firm as “House of KARSANDAS BECHARDAS & SONS – KB” and a textile-machinery history. “five decades ago” conflicts with “1945”. |
| MD’s Desk | 3 paragraphs (same text as the homepage block) | Refers to being a “Specialist for Plasting for all type job”, which looks like text carried over from another business. Needs client confirmation. |
| Management | 1 paragraph | Generic; no names |
| Vision | 2 paragraphs | “from last 47 years” conflicts with the 1945 founding date and with “five decades” |
| Mission | 2 paragraphs | “We donot want to manufacture only bags”, likely carried-over text. Needs client confirmation. |
| Quality | “Quality Objective:” and “Quality Policy:” sections | Mentions own testing laboratories. **No certifications are claimed** (no ISO/CE). None may be added. |
| R & D | 1 paragraph | — |
| Export | 1 paragraph listing exported products and regions | Ends “For further details you can just mail us to :” **with no email address**. |
| Our Clients | Heading and a numbered table of **105** client entries (name, city) | Mostly textile mills. Some names repeat (e.g. Elgin Mills, New Shorrock Mills, Arvind International, Laxmi Vishnu Textile Mills, Binny). Kept as published. |
| Infrastructure | “Coming Soon” | No content |
| Network | “Coming Soon” | No content |
| Our Service | Empty | Not linked anywhere |
| Gallery | Empty page | Header banner is hotlinked from the theme vendor’s demo domain |
| Products | Empty page | The header “Products” item links to `#`, not to this page |

## 7. Contact details and forms

| Item | Value (as published) | Where |
|---|---|---|
| Address | 432-B,Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad -380 025. Gujarat, INDIA | Footer and Contact |
| Phone | +91 – 79 – 22200977 | Contact |
| Mobile | +91 -9825009661 / 9909923992 | Footer and Contact |
| Fax | +91-79 – 22200593 | Contact |
| Email (footer) | j.b.brothers@hotmail.com | Footer (all pages) |
| Email (contact page) | kbsons@hotmail.com | Contact |

⚠ **Two different email addresses are published.** The client needs to confirm which one should receive enquiries (or both).

**Feedback form** (Contact Form 7, form 1211, on `/feedback/`):
- Fields: Name\* · Address (textarea) · Phone Number · Fax Number · Email\* · Comments (textarea)
- Buttons: “Submmit” (typo) and “Reset”. Both are `type="submit"`, so “Reset” also submits.
- The Contact page itself has **no form and no map**.

**Search:** WordPress search (`/?s=`) is reachable from the header icon.

## 8. Media and assets (summary)

Detail is in [assets-inventory.md](assets-inventory.md).

- **Real JB imagery:** product photos, two process schematics, sterilizer flow diagrams, batch-sterilizer floor plans, control-panel photos and the company video. All have empty alt text.
- **Stock and decorative imagery:**
  - 32 page-header banners (1920×600): CNC parts, gears, servers, keyboard keys, maps, a telephone and rating dials
  - spice photographs used for the hero and parallax backgrounds, one of them an explicitly iStock-named file
  - a “cookies factory” stock photo used as the Quality page banner
- **Theme demo files:** 193 media items dated 2016–2017 belong to the theme demo (Lorem-ipsum posts and portfolios) and aren't JB content.
- **External hotlinks to dead or third-party domains:**
  - `testwebxyz.000webhostapp.com` (homepage CSS background; fails DNS)
  - `corpthemes.com` (header banner on Gallery, posts and portfolios)

## 9. Brand (summary)

Detail is in [brand-guidelines.md](brand-guidelines.md).

**Logo:** a rounded-square frame and the “JB Brothers” wordmark in indigo **#393185**, with an italic, fractured “JB” monogram in cyan **#009AD3**. A white variant (cyan monogram, white frame and wordmark) is used over dark images. Wordmark stem/cap-height is ≈ 0.19, which is roughly a Bold (700) grotesque.

**Website UI colours (theme):**
- accent: amber **#EDB820** (links, hovers, underlines, check icons)
- dark neutrals: #222222, #1A1A1A, #2D2D2D, #333333
- body text: #666666; footer text: #999999

**Fonts:** Montserrat 500 (headings, nav) and Muli 400 (body, 14 px / 23 px).

## 10. SEO findings

| Check | Finding |
|---|---|
| `<title>` | Present on all pages: `<Page> – JB Brothers`. Homepage: “JB Brothers – Leading Food Processing Machinary Company” (“Machinary” sic). |
| Meta description | **Missing on every page** |
| Canonical | Present (WordPress default) |
| Open Graph / Twitter cards | **None** |
| Structured data (JSON-LD) | **None** |
| Headings | Every product page's only H1 in content is “Features” (the page-title H1 is a separate theme element), so there are multiple H1s per page. Homepage section titles are H1s. |
| Image alt text | **Empty on all product, diagram and hero images.** Client logos use `alt="images"`. |
| Indexable junk | 8 Lorem-ipsum blog posts, 13 demo portfolios and 23 demo taxonomy archives are in the sitemap and indexable |
| Internal linking | Homepage featured products aren't linked. The Products menu item links to `#`. |
| URL quality | Typos in slugs (`semi-continues-steam-sterllizer`, `cone-mixuture`, `mass-ribben-paddle-blender`, `continues-rotary-dryer`) and a `-2` suffix (`batch-steam-sterilizer-2`) |

## 11. Accessibility findings (WCAG 2.2 AA)

- Images have no meaningful text alternatives: product photos, diagrams, client logos.
- The video has no captions, transcript or poster. The flow diagram's legend is text, which is good.
- Amber (#EDB820) links and hover text on white give **1.83:1** contrast (fails 1.4.3).
- MD’s Desk italic grey text sits over a busy photo.
- Heading structure is incorrect (multiple H1s; “Features” as H1).
- The feedback form relies on placeholders. A second submit button labelled “Reset” submits the form.
- Carousels auto-advance with only dot controls. There's no pause control and no visible text alternative.
- The mobile hero overlaps the logo.

## 12. Performance findings

- Hero background is 3057×2848 (862 KB) with no responsive sources. The company video is 13.6 MB and loads on the homepage and on Semi Continues Steam Sterllizer.
- 23 render-blocking stylesheets and 24 scripts on the homepage, including duplicated carousel libraries (2× Owl, 2× Flexslider).
- Browser test, time to network idle: about 4 s per page on desktop and about 26 s on mobile for the homepage (video).
- There are requests to a dead third-party host (DNS failure).

## 13. Broken or legacy items to retire (not content)

- Homepage media grid (0 items)
- Empty testimonial slider
- Hidden demo sidebar (demo categories, demo recent posts, broken Twitter widget, demo tag cloud)
- Demo posts, portfolios and archives
- Dead UA analytics
- Hotlinked demo images
- “Copyright 2018”

## 14. Missing, inaccessible or unclear information

These are recorded as gaps. Nothing has been assumed or filled in.

1. **Tray dryer:** no content, no image (“Coming Soon”).
2. **Fruits & vegetable Cutting machine:** no content, no image (“Coming Soon”).
3. **Infrastructure** and **Network** pages: “Coming Soon”. **Our Service:** empty.
4. **Gallery:** the page is empty and the homepage grid is broken. The intended 19 images were identified from the shortcode.
5. **Industries** (Food, Textile, Fabrication, Chemical Vessel): names and icons only, no descriptions, no product mapping.
6. **Export email address:** missing after “mail us to :”.
7. **Which email is primary:** j.b.brothers@hotmail.com or kbsons@hotmail.com.
8. **Company age:** conflicting statements (“1945”, “five decades ago”, “last 47 years”).
9. **Possibly carried-over copy:** “manufacture only bags” (Mission) and “Specialist for Plasting for all type job” (MD’s Desk and homepage).
10. **Vacuum kettle:** images exist, no product page.
11. **Unclear spec terms**, listed per product. Examples: “Entero bad”, “Sieve oscillating Beg”, “Dry Met material”, “Gas : R – 22 , 310 , R – 404”, “ORM.s.”.
12. **No certifications, test reports, capacities beyond those listed, or prices** exist. None will be added.
13. **Qran design reference:** couldn't be accessed (bot-protection challenge). Techniques were taken from the other three references only.
14. **GA4 / Search Console:** no current property known. The client needs to supply one if wanted.
15. **Form delivery:** where enquiries should go, and by what method (no server-side mail setup exists for the new site yet).

## 15. Recommendations (feeding Stage 2)

1. **Product-first information architecture.** Add a real `/products/` index, proposed category pages and one detail page per product. Every product stays, including the two “Coming Soon” ones, shown honestly as “Details on request” with no placeholder specs.
2. **Keep every company page and its URL.** Restructure the navigation without removing anything: a Products mega-menu, Industries, Company (About Us, MD’s Desk, Management, Vision, Mission, Quality, R & D, Infrastructure, Network, Our Clients, Export), Gallery and Contact.
3. **Lead with real JB imagery.** Use the higher-resolution originals where they exist and retire the stock banners. Don't add stock or AI machinery imagery.
4. **Keep the content verbatim.** Apply typo and spec corrections only where the client approves them.
5. **Rebuild the gallery from the 19 intended images and the company video.** Add a poster frame and captions if the client supplies a transcript.
6. **Fix SEO basics:**
   - meta descriptions built only from existing facts (client to review)
   - Organization, Product and Breadcrumb JSON-LD from verified facts only
   - a clean sitemap and robots file
   - 301s from every old URL
7. **Meet WCAG 2.2 AA:** real alt text written from the visible subject, contrast-safe colour use, correct headings, an accessible enquiry form, and reduced-motion support.
8. **Performance:** use `next/image` with responsive sizes, load the video on demand, cut the third-party scripts, and target Lighthouse 90+/95+/95+/95+.
