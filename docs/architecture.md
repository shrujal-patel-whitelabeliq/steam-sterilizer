# Architecture: JB Brothers product-first website

**Stage:** 2 (Plan) · **Status:** approved on 2026-12-11 (Stage 3). Built locally in Stages 4–5; where the build differs from this plan, §12 says how and why.

Inputs:
- [website-audit.md](website-audit.md)
- [products-inventory.md](products-inventory.md)
- [existing-urls.md](existing-urls.md)
- [brand-guidelines.md](brand-guidelines.md)

## 1. Principles

1. **Product-first.** Every primary path leads to a product, a product category, or an enquiry. The catalogue is the site's spine: the mega-menu, listings, detail pages, breadcrumbs and the sitemap are all generated from one typed product dataset.
2. **Verbatim content.** Product and company copy is stored exactly as published (see `docs/data/content-snapshot.json`). Corrections live in a separate **errata layer** and render only when approved.
3. **Nothing removed.** Every live page keeps its URL. Product URLs move under `/products/` with 301s. Demo junk is retired with 301s.
4. **Honest gaps.** Missing data shows as “Details on request” or “Coming soon”. There are never placeholder specs, stock images or invented copy.
5. **Accessible and fast by default.** Pages are static (SSG) HTML that's fully readable without JavaScript. Motion is a progressive enhancement and is off under reduced motion.

## 2. Stack

Versions are the latest at planning time; they'll be pinned at install.

| Concern | Choice |
|---|---|
| Framework | Next.js **16.5** (App Router), React **19.3**, TypeScript (strict). The TS version is pinned to the newest one Next 16.5 supports. |
| Styling | Tailwind CSS **4.3** with CSS-first `@theme` tokens (from brand-guidelines) |
| Fonts | `next/font/google`: **Montserrat 400/500** and **Mulish 400/500**, Latin subset, `display: swap`, `font-synthesis: none` |
| Animation | **GSAP 3.15** with ScrollTrigger and SplitText through `@gsap/react` (`useGSAP`) for scroll and section choreography. **Motion 15** (Motion for React) for UI micro-interactions. |
| Icons | `lucide-react` |
| Forms | Server Action / Route Handler with **zod** validation, a honeypot and a rate limit. The mail adapter is configured by env (client decision). |
| Images | `next/image` (AVIF/WebP, responsive `sizes`). Assets self-hosted under `public/media/<yyyy>/<mm>/<file>`. |
| Testing | Vitest (unit), Playwright (E2E), `@axe-core/playwright` (a11y), Lighthouse 13 (CLI) |
| Rendering | All pages statically generated (`generateStaticParams`, `dynamicParams = false`). The only server code is the enquiry endpoint. |
| Hosting | **Not decided; client decision.** Any Node host or Vercel works. Nothing is deployed without approval. |

## 3. Routes

| Route | Source | Type | Notes |
|---|---|---|---|
| `/` | home | SSG | Product-first homepage (§6) |
| `/products/` | products.ts | SSG and client finder | All 21 products, grouped by category. `?q=` filter is enhanced client-side; without JS, every product is listed. |
| `/products/[category]/` | categories.ts | SSG ×6 | Category listing |
| `/products/[category]/[product]/` | products.ts | SSG ×21 | Product detail |
| `/industries/` | industries.ts | SSG | Four industries from the live homepage (names and icons). Anchors: `#food-industry`, `#textile-industry`, `#fabrication`, `#chemical-vessel`. |
| `/gallery/` | gallery.ts | SSG | 19 intended gallery images and the company video |
| `/about-us/`, `/mds-desk/`, `/management/`, `/vision/`, `/mission/`, `/quality/`, `/r-d/`, `/infrastructure/`, `/network/`, `/our-clients/`, `/export/` | company.ts | SSG | **Same URLs as live** |
| `/contact/` | site.ts | SSG | Contact details and enquiry form |
| `/feedback/` | site.ts | SSG | Feedback form (live fields preserved) |
| `/api/enquiry` | route handler | Dynamic (POST) | Validates and delivers enquiries and feedback |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` | Generated | — |
| 404 | `app/not-found.tsx` | — | Search box, product categories, contact |

**Category slugs (proposal):**
- `sterilization-fumigation`
- `mixing-blending-cooking`
- `drying`
- `fruit-vegetable-processing`
- `pumps-filling-conveying`
- `cold-storage`

**Product slugs:** the proposed new slugs are listed in [products-inventory.md](products-inventory.md). The legacy slug is stored on each product for redirects.

**Redirects:** `next.config.ts` → `redirects()` is generated from `content/redirects.ts`, which mirrors `docs/data/redirects.json`. That's 75 rules covering:
- 21 product URLs
- `/our-service/`
- 21 demo posts and portfolios
- 23 demo archives
- feeds, WordPress sitemaps, author and pagination patterns
- `/?s=` → `/products/?q=`
- `/wp-content/uploads/:path*` → `/media/:path*`

`trailingSlash: true` keeps the live URL style.

## 4. Information architecture and navigation

**Header (desktop ≥ 1024 px), solid and sticky; it condenses on scroll:**

```
[JB Brothers logo]   Products ▾   Industries   Company ▾   Gallery   Contact        [⌕ Search products]  [Enquire]
```

- **Products ▾ (mega-menu).** Six category columns, each listing its products by display name. A highlighted panel shows the three sterilizers the live homepage already features, plus “All products (21)”. The full keyboard model is in component-inventory §Navigation.
- **Company ▾:** About Us · MD’s Desk · Management · Vision · Mission · Quality · R & D · Infrastructure · Network · Our Clients · Export.
- Every live menu item stays reachable. Mapping:
  - Home → logo
  - Products → mega-menu
  - Management, Quality, Export, Infrastructure, Mission, Network → Company menu
  - Footer links → footer

**Mobile (< 1024 px)**
- Logo and menu button. The menu opens a full-height dialog with Products as an accordion per category, then Industries, Company, Gallery and Contact.
- A sticky bottom action bar on product pages: **Call** (`tel:`) and **Enquire**.

**Footer**
- Logo
- Contact block (address, phone, mobile, fax, email, verbatim)
- Products by category
- Company links: all company pages, plus Feedback and Contact
- © line: **proposal** to show the current year (the live site says 2018; needs approval)
- Back to top

**Breadcrumbs** on every page except home: `Home / Products / Category / Product`, `Home / Company / About Us`, and so on. They render as BreadcrumbList JSON-LD too.

## 5. Content model

### 5.1 Files

```
content/
  site.ts          // company name, contact details (verbatim), nav, footer columns
  categories.ts    // 6 categories (proposal) with order and representative image
  products.ts      // 21 products: verbatim blocks, images, status, relations, SEO
  errata.ts        // proposed corrections { productSlug, from, to, approved: false }
  company.ts       // company pages: verbatim blocks from the content snapshot
  industries.ts    // 4 industries: live label, icon, anchor; no descriptions
  clients.ts       // 15 homepage logos + 105-row client table (verbatim)
  gallery.ts       // 19 images in configured order + video
  redirects.ts     // generated from docs/data/redirects.json
```

`products.ts` and `company.ts` are **generated once** from `docs/data/content-snapshot.json` by a script (`scripts/import-content.ts`). After that they're reviewed in Git. A unit test asserts the generated text still equals the snapshot.

### 5.2 Types

```ts
type InlineText = string; // verbatim; "**x**" = bold run; "\n" = line break

type Block =
  | { type: 'heading'; text: InlineText }            // rendered at the correct outline level by the template
  | { type: 'paragraph'; text: InlineText }
  | { type: 'list'; ordered: boolean; items: ListItem[] }
  | { type: 'table'; head?: string[]; rows: string[][] }
  | { type: 'figure'; image: ImageRef; caption?: InlineText }
  | { type: 'video'; video: VideoRef };

interface ListItem {
  text: InlineText;
  children?: ListItem[];   // nested lists (e.g. "Standard Sizes")
  details?: Block[];       // content placed after an <li> inside the <ul> on live (washer, MBR)
  recovered?: true;        // present in source but hidden on live by malformed HTML (rotary dryer)
}

interface ImageRef {
  src: string;             // /media/2018/02/batch-steam-sterilizer.jpg
  width: number; height: number;
  alt: string;             // describes the visible subject; no new specs
  kind: 'photo' | 'diagram' | 'drawing' | 'logo';
  mediaId?: number;        // WordPress media ID (traceability)
  source: 'live-page' | 'library-hi-res' | 'gallery';
}

interface Product {
  slug: string; category: CategorySlug; order: number;    // live menu order
  liveName: string;                                       // verbatim, always kept
  displayName?: string;                                   // used only if the correction is approved
  status: 'complete' | 'details-on-request';
  keySpecs?: { label: string; value: InlineText; sourceIndex: string }[]; // verbatim lines, curated
  content: Block[];                                       // full verbatim content, live order
  images: ImageRef[]; video?: VideoRef;
  relations?: { slug: string; basis: InlineText }[];      // only relations stated on the live site
  legacy: { url: string; wpId: number; title: string };
  seo: { description?: string; descriptionApproved: boolean };
}
```

### 5.3 Errata layer

- `errata.ts` holds every proposed correction from the inventory, each with `approved: false`.
- `applyErrata(text, slug)` replaces **exact** substrings only, and only where `approved === true`.
- Unit tests prove two things: unapproved errata never change output, and approved ones change only their target.
- The two hidden rotary-dryer lines render only if `recoveredLinesApproved` is true.

### 5.4 Key specs (proposal)

Each complete product gets an optional **“Key specifications”** panel near the top of the page.
- It shows up to six lines **copied verbatim** from that product's own content: capacity, M.O.C., size, process time, operation, and so on.
- Label and value are split at the live separator (`:-` or `:`) without changing any character.
- The full verbatim content is always rendered below. The panel is a scanning aid, never a replacement.
- Products without such lines don't get the panel.

### 5.5 Relations

- “Also available” is shown only where the live site states it. Today that's one case: Continuous Steam Sterilizer With Dryer → Batch Steam Sterilizer, quoting the live sentence.
- “More in {Category}” is navigation within the proposed category, not a compatibility claim.

## 6. Page templates

**Homepage (product-first; the order follows the brief)**

| # | Section | Content source | Notes |
|---|---|---|---|
| 1 | Header | site.ts | Full-colour logo on white |
| 2 | Hero | Live hero text **“FOOD PROCESSING MACHINERY”** as the H1. Real image: ★ #2615 semi-continuous plant or ★ #2569 batch sterilizer. | CTAs: “Explore products”, “Send an enquiry”. Category chips under the hero. The sub-line is functional microcopy and needs approval. |
| 3 | Product categories | categories.ts | Six cards: real product photo, name, product count |
| 4 | Featured products | The 3 sterilizers the live homepage features | Cards with one verbatim key spec each |
| 5 | Process / application showcase | Semi-continuous **Sterilizer Flow Diagram** with its verbatim 14-step legend | Sticky diagram and step list (native scroll) |
| 6 | Industries served | industries.ts | 4 labels and live icons; links to `/industries/` |
| 7 | Why JB Brothers (facts only) | About Us company profile, Quality and Export | Each tile quotes a verbatim fact and links to its source page. Exactly which facts appear needs approval. |
| 8 | Manufacturing / fabrication | Real plant and equipment photos (★ originals) and company-profile area figures | Scroll-snap rail |
| 9 | R&D and Quality | Verbatim R & D paragraph and the Quality Objective | Links to full pages |
| 10 | Gallery | 8 of the 19 gallery images and a video card | Links to `/gallery/` |
| 11 | Clients | 15 live logos | Pausable marquee; links to the 105-row list |
| 12 | Product enquiry | Form | Product select with all 21 |
| 13 | Footer | site.ts | — |

*Optional, pending a content decision:* a “From the MD’s Desk” block, since the live homepage shows it.

**Product listing:**
- Page header
- Category filter chips (anchor links) and a search field
- Grouped grid of `ProductCard`s
- Enquiry band

**Category page:**
- Header with category name and count
- Product grid
- Other categories
- Enquiry band

**Product detail:**
1. Breadcrumbs
2. `ProductHero`: media gallery with lightbox, plus name, category, key specs and CTAs
3. “Features & specifications” (full verbatim)
4. Flow diagram and video (where they exist)
5. “Also available” (where it exists)
6. More in this category
7. Enquiry form, prefilled with the product
8. Sticky mobile action bar

For **details-on-request** products, the page shows a status badge and a short functional notice in place of specs and photos. There are no placeholder specs and no stock image; the media area shows a typographic tile with the product name.

**Company page:**
- Page header
- Verbatim content with good typography
- Sticky company sub-nav (desktop) or select (mobile)
- Product CTA

Special cases:
- **Our Clients:** logo grid, plus an accessible table of all 105 rows with a filter
- **About Us:** the company-profile facts as a definition list
- **Infrastructure / Network:** verbatim “Coming Soon” status and a contact CTA

**Contact:**
- Cards for location, phone, mobile, fax and email (verbatim)
- “Open in Google Maps” link built from the address (link only, no embed)
- Enquiry form

**Feedback:** the live fields (Name\*, Address, Phone Number, Fax Number, Email\*, Comments) and a single submit button.

## 7. Design tokens (Tailwind `@theme`)

```css
@theme {
  --color-indigo-50:#F3F3F8; --color-indigo-100:#E3E2EE; --color-indigo-200:#C4C1DA; --color-indigo-300:#9C98C2;
  --color-indigo-400:#6A64A4; --color-indigo-500:#393185; --color-indigo-600:#302A71; --color-indigo-700:#292360;
  --color-indigo-800:#211C4D; --color-indigo-900:#181538;
  --color-cyan-50:#F0F9FC; --color-cyan-100:#DBF1F9; --color-cyan-300:#80CCE9; --color-cyan-500:#009AD3;
  --color-cyan-600:#0083B3; --color-cyan-700:#006F98; --color-cyan-800:#00597A;
  --color-amber-500:#EDB820;
  --color-ink:#1A1A1A; --color-charcoal:#222222; --color-graphite:#2D2D2D; --color-steel:#666666; --color-mist:#999999;
  --color-line:#E3E2EE; --color-surface:#F3F3F8; --color-photo:#EFEFEF;
  --font-display: var(--font-montserrat), ui-sans-serif, system-ui, sans-serif;
  --font-body: var(--font-mulish), ui-sans-serif, system-ui, sans-serif;
  --radius-sm:4px; --radius-md:8px; --radius-pill:999px;
  --ease-out-2: cubic-bezier(.33,1,.68,1); /* ≈ power2.out */
  --ease-out-3: cubic-bezier(.22,1,.36,1); /* ≈ power3.out */
}
```

**Spacing:** a 4 px base. Sections use `clamp(4rem, 8vw, 8rem)` vertical padding.

**Container:** max 1320 px with `clamp(1rem, 4vw, 2.5rem)` gutters.

**Breakpoints:** 320 (min) · 480 · 768 · 1024 · 1280 · 1536 · 1920 (max design width; content capped).

## 8. SEO

- **Metadata API.** Titles follow the live pattern `"<Page> – JB Brothers"`, and the homepage title is verbatim from live. Correcting “Machinary” needs approval.
- **Descriptions** are composed **only from verbatim facts** on that page and capped at 155 characters on a word boundary. They're listed for client approval before launch (`seo.descriptionApproved`).
- **Canonical:** absolute URL with a trailing slash. Open Graph and Twitter `summary_large_image` use the page's real product photo or the logo card.
- **JSON-LD (verified facts only):**
  - `Organization`: name, url, logo, the verbatim address as a PostalAddress, the confirmed telephone and email. `foundingDate` is left out until the conflicting “1945 / five decades / 47 years” statements are resolved.
  - `WebSite`
  - `BreadcrumbList` on every inner page
  - `ItemList` on listings
  - `Product` on detail pages: name, image, description from the verbatim first line, brand and category. **No** offers, prices, ratings or reviews.
  - No `VideoObject` until the client confirms a title, description and upload date.
- **Sitemap** lists every kept and new URL. **robots** allows all, disallows `/api/`, and references the sitemap.
- **Images** get real alt text. The 15 client logos get each company's name, confirmed by the client.

## 9. Accessibility (WCAG 2.2 AA)

- **Structure:** a skip link, landmarks, one H1 per page and an ordered heading outline. The live “Features” H1 becomes an H2 in the template. That's a structural change only; the text is unchanged.
- **Focus:** a visible 2 px cyan-500 outline with 2 px offset (3.2:1). Target sizes are ≥ 24×24 px (2.5.8).
- **Menus:**
  - Disclosure buttons with `aria-expanded`
  - Esc closes and returns focus
  - Tab order is preserved and there are no traps
  - The mobile menu is a modal dialog with an inert background
- **Lightbox:** a dialog with a focus trap, Esc to close, keyboard navigation for previous and next, and a visible caption.
- **Marquee and carousels:** a pause/play control (2.2.2). Under reduced motion they become a static grid.
- **Forms:**
  - Visible labels and `autocomplete`
  - Required fields marked in text
  - Inline errors linked by `aria-describedby`, plus an error summary that receives focus
  - Success and failure announced via `role="status"`
- **Media:**
  - Video is click-to-play with native controls and no autoplay. Captions are added once a transcript is supplied.
  - Diagrams have their legend as real text.
- **Layout:** reflows at 320 px with no horizontal scroll, survives 200% zoom, and doesn't rely on colour alone.

## 10. Performance budget

| Metric (mobile, Lighthouse) | Target |
|---|---|
| Performance score | ≥ 90 (Accessibility, Best Practices and SEO ≥ 95) |
| LCP | < 2.5 s |
| CLS | < 0.05 |
| TBT | < 200 ms |
| Initial JS (gzip) | ≤ 170 KB on content pages |

**Tactics:**
- SSG
- `next/image` with explicit dimensions and a `priority` hero
- Two font families at two weights each, self-hosted
- GSAP loaded only by client components that use it
- SplitText only on H2 reveals
- Video `preload="none"` with a poster
- No third-party scripts unless approved; analytics loads after interaction or consent

## 11. Security and privacy

- **Enquiry endpoint:** zod schema, size limits, honeypot field, IP-based rate limit, and no HTML in outgoing mail (escaped).
- **Secrets:** only in environment variables, never committed. `.env.example` lists names only.
- **Headers:** CSP via `next.config` headers (self plus required origins), `Referrer-Policy`, `X-Content-Type-Options` and `Permissions-Policy`.
- **Personal data:** no cookies without consent. Personal data entered in forms is sent to the configured inbox only and isn't stored by the site.

## 12. Implementation notes (Stages 4–5)

Where the build differs from the plan above:

| Plan | Built | Why |
|---|---|---|
| `products.ts` / `company.ts` generated once by `scripts/import-content.ts` | Both read `content/source/content-snapshot.json` at build time; per-product curation (category, slug, display name, alt text, key-spec paths, relations) lives in `content/catalog.ts` | One source of truth for the verbatim text. A unit test checks the app copy is byte-identical to the approved audit snapshot. |
| `/api/enquiry` route handler | Server Actions in `app/actions.ts` (`submitEnquiry`, `submitFeedback`), same zod schema, honeypot and rate limit | No public JSON endpoint to protect; progressive enhancement comes free with `<form action>`. |
| Enquiry form on every page | While no delivery method is configured (D6 open), pages show the published email addresses and phone numbers instead of a form (`ContactFallback`) | No message can be lost. Setting `ENQUIRY_ADAPTER=webhook` plus `ENQUIRY_WEBHOOK_URL` at build time switches the forms on. |
| GSAP loaded by each client component that animates | One lazy `MotionEngine`, loaded after `load` and an idle callback, reads data attributes (`data-reveal`, `data-stagger`, `data-split`, `data-count`, `data-frame`, `data-drift`, `data-steps`, `data-marquee`) inside one `gsap.context` per route | Pages stay server components; GSAP never blocks first paint; one place to clean up on route change. |
| Hero and menu animation in JS | Hero entrance and header menus are CSS only (`@starting-style`, `transition-behavior: allow-discrete`), with a no-JS `:hover`/`:focus-within` fallback | The LCP element is never hidden by script; menus work before hydration. |
| Motion for React for UI micro-interactions | Used only where it earns its weight: the lightbox (slide transitions) and the product finder (layout animation) | Keeps the shared bundle small. |
| `priority` on hero images | Next 16 `preload` + `fetchPriority="high"` | `priority` is deprecated in Next 16. |
| Product images in live order | One exception: the Continuous Steam Sterilizer with Dryer page opens on the sterilizer (#2853) instead of the rotary valve (`leadImage` in `content/catalog.ts`). Order only; every image is kept. | The first image is also the product's card image and share image. |
| — | `distDir` comes from `NEXT_DIST_DIR`; the Playwright suite builds into `.next-e2e` with `ENQUIRY_ADAPTER=e2e-mock` | Tests exercise the real forms without touching the normal production build. |
| Company breadcrumb `Home / Company / About Us` | `Home / About Us` | There is no Company page; every breadcrumb item must be a real URL (BreadcrumbList). |
| Share images | Pages without a product photo share a logo card (`public/og/jb-brothers.png`, built from the client's logo by `scripts/brand-assets.mjs`); favicon and Apple touch icon come from the published site icon | No stock or generated imagery. |

Known limitations:
- A legacy URL typed **without** its trailing slash takes two hops (slash, then the product redirect). Every published link had the slash.
- The `/?s=` redirect keeps the original `s` parameter alongside `q` (Next.js passes query strings through); the finder reads `q`.
- The Export page's missing email address is shown as missing, with the published contact details below it (D5 open).
