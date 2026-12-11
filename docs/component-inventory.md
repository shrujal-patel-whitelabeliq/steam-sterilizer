# Component Inventory

**Stage:** 2 (Plan) · **Status:** proposal for approval.

**Conventions**
- Server Components by default. Components marked **(client)** use state, effects, GSAP or Motion.
- All copy comes from `content/*`. Components never hard-code product or company facts.
- “Motion” names the pattern in [animation-guidelines.md](animation-guidelines.md). Every pattern has a reduced-motion fallback.

## 1. Layout and navigation

| Component | Purpose | Key props | Accessibility | Motion |
|---|---|---|---|---|
| `SkipLink` | Jump to `#main` | — | First focusable element; visible on focus | — |
| `SiteHeader` (client) | Sticky header: logo, primary nav, search, Enquire | `variant: 'default' \| 'condensed'` | `<header>` landmark. Condensed state via IntersectionObserver; no layout shift. | M-HDR |
| `MegaMenu` (client) | Products ▾: six category columns, featured panel, “All products (21)” | `categories`, `products`, `featured` | Disclosure button (`aria-expanded`, `aria-controls`). Esc closes and returns focus. Closes on focus-out and route change. Links are a plain list. | M-MENU |
| `CompanyMenu` (client) | Company ▾ drop-down (11 pages) | `items` | As MegaMenu | M-MENU |
| `MobileNav` (client) | Full-height dialog: Products accordion per category, Industries, Company, Gallery, Contact | `nav` | `role="dialog"`, `aria-modal`, focus trap, inert background, Esc and close button | M-MENU |
| `SiteFooter` | Logo, verbatim contact block, products by category, company links, © line, back to top | `site` | `<footer>`. Links are lists with headings. | — |
| `Breadcrumbs` | Trail and BreadcrumbList JSON-LD | `items` | `<nav aria-label="Breadcrumb">`, `aria-current="page"` | — |
| `PageHeader` | H1, eyebrow and optional intro for inner pages | `eyebrow`, `title`, `intro?`, `media?` | Exactly one H1 per page | M-REVEAL |
| `Container` / `Section` | Width and vertical rhythm, with optional surface tone | `tone: 'light' \| 'surface' \| 'dark' \| 'indigo'` | Dark tones use contrast-checked tokens | — |
| `StickyActionBar` (client) | Mobile product pages: Call and Enquire | `phone`, `productSlug` | ≥ 44 px targets; doesn't cover focused content (`scroll-padding-bottom`) | M-FADE |
| `BackToTop` | Footer link to `#top` | — | Real link; smooth scroll only if motion is allowed | — |

## 2. Product system

| Component | Purpose | Key props | Accessibility | Motion |
|---|---|---|---|---|
| `ProductCard` | **The reusable product card.** Image (contain on `photo` surface), category eyebrow, name, optional verbatim key-spec line, status badge, “View specifications →” | `product`, `size: 'sm' \| 'md' \| 'lg'`, `showSpec?`, `headingLevel` | Whole card is one link (the name is the accessible name; the image `alt` is empty to avoid duplication). The badge is text. | M-CARD (hover), M-STAGGER |
| `ProductGrid` | Responsive grid of cards: 1 col <480, 2 cols ≥480, 3 ≥1024, 4 ≥1536 | `products`, `columns?` | List semantics (`ul` / `li`) | M-STAGGER |
| `CategoryCard` | Category tile: representative real photo, name, count | `category` | Single link | M-CARD |
| `CategoryChips` | Anchor or filter chips for the six categories | `categories`, `active?` | `nav` with `aria-current`. Not a tablist; these are links. | — |
| `ProductFinder` (client) | Search field filtering the listing by name, category or verbatim text. Syncs `?q=`. | `index` | Labelled search input. Results count announced via `role="status"`. Without JS, everything shows. | M-LAYOUT (Motion `layout`) |
| `ProductHero` | Detail-page top: media gallery and summary column (eyebrow, H1, key specs, CTAs) | `product` | H1 = product name (display or live) | M-HERO-SUB |
| `ProductMedia` (client) | Main image, thumbnails, kind labels (Photo, Diagram, Drawing), opens lightbox | `images` | Thumbnails are buttons with `aria-pressed`. The main image has real alt text. | M-FADE |
| `Lightbox` (client) | Full-screen zoomable viewer for photos and diagrams | `images`, `index` | Dialog, focus trap, Esc, arrow keys, visible caption, pinch-zoom on touch | M-MENU (open/close) |
| `KeySpecs` | Up to six verbatim spec lines as label/value pairs | `specs` | `<dl>`. Labels keep the live separator text. | — |
| `SpecContent` | **Renders verbatim `Block[]`**: headings at the right outline level, nested lists, `details`, recovered-line flags (approval-gated), tables, figures | `blocks`, `baseHeadingLevel` | Semantic `ul`/`ol`/`li`, `dl` where structured, `table` with `scope`. `**x**` becomes `<strong>` styled at weight 500. | none (spec text is never animated) |
| `FlowDiagram` (client) | Diagram image and verbatim numbered legend. Active step syncs with scroll and focus. | `image`, `legend` | Legend is an `ol` of real text. Step focus doesn't depend on hover. | M-STEPS |
| `RelatedNote` | “Also available” with the verbatim basis sentence | `relation` | — | — |
| `MoreInCategory` | Cards for other products in the same category | `category`, `excludeSlug` | Section heading | M-STAGGER |
| `DetailsOnRequest` | Status block for products with no published specs | `product` | Plain text and an Enquire CTA. No fake specs. | — |
| `ProductPlaceholderTile` | Typographic tile (product name on surface) for products with **no photo** | `name` | `aria-hidden` (decorative); the name is in the heading | — |
| `EnquiryCTA` | Inline call-to-action band | `productSlug?`, `tone` | Real links and buttons | M-REVEAL |

## 3. Homepage sections

| Component | Content | Motion |
|---|---|---|
| `HomeHero` (client) | H1 “FOOD PROCESSING MACHINERY” (verbatim live hero text; casing via CSS), approved sub-line, 2 CTAs, real ★ product image, category chips | M-HERO |
| `FeaturedCategories` | Six `CategoryCard`s | M-STAGGER |
| `FeaturedProducts` | The three live-featured sterilizers as large `ProductCard`s | M-STAGGER |
| `ProcessShowcase` (client) | `FlowDiagram` for the Semi Continuous sterilizer, with a link to the product | M-STEPS |
| `IndustriesStrip` | Four industries (live labels and icons), link to `/industries/` | M-REVEAL |
| `FactsGrid` | Verbatim fact tiles, each with a source link. The selection needs approval. | M-COUNT (numerals only), M-REVEAL |
| `ManufacturingRail` (client) | Scroll-snap rail of real plant and equipment photos, with prev/next buttons | M-RAIL |
| `RDQuality` | R & D paragraph and Quality Objective (verbatim), links | M-REVEAL |
| `GalleryPreview` | Bento of eight gallery images and a `VideoCard` | M-FRAME |
| `ClientsMarquee` (client) | 15 logos with a pause/play button and a link to the full list | M-MARQUEE |
| `EnquirySection` | `EnquiryForm` and contact summary | M-REVEAL |

## 4. Media

| Component | Purpose | Accessibility | Motion |
|---|---|---|---|
| `VideoCard` / `VideoPlayer` (client) | Poster with a play button. Loads `<video controls preload="none">` only on click. | Button labelled “Play company video (1 min 41 s)”. Native controls. Captions track once available. | M-FRAME |
| `GalleryGrid` (client) | Masonry/bento of the 19 images that opens the Lightbox | Each tile is a button with real alt text | M-STAGGER |
| `LogoGrid` | Static client-logo grid (reduced motion, Our Clients page) | Alt text is the company name | — |
| `ResponsiveImage` | `next/image` wrapper enforcing `sizes`, `contain` vs `cover`, max display width ≤ native | — | — |

## 5. Forms

| Component | Fields | Notes |
|---|---|---|
| `EnquiryForm` (client) | Name\*, Email\*, Phone, Company, Product (select: 21 products plus “General enquiry”), Message\*, honeypot | Prefilled product on detail pages. Server validation (zod), error summary, `role="status"` result. The field set is a proposal. |
| `FeedbackForm` (client) | Name\*, Address, Phone Number, Fax Number, Email\*, Comments | **Same fields as the live Contact Form 7 #1211.** One submit button (the live “Reset” submit is dropped as a defect). |
| `Field`, `TextArea`, `Select`, `ErrorSummary`, `SubmitButton` | Primitives | Labels always visible, ≥ 44 px inputs, `autocomplete` tokens |

## 6. Company and content

| Component | Purpose |
|---|---|
| `CompanyLayout` | Page header, verbatim content, sticky company sub-nav (desktop) or select (mobile), product CTA |
| `CompanyNav` | 11 company pages, plus Contact and Feedback |
| `ProfileFacts` | About Us “COMPANY PROFILE” lines as a `<dl>` (verbatim) |
| `ClientsTable` (client) | All 105 rows (No., Name, City) verbatim, with a filter input and an announced count |
| `ComingSoonNotice` | Verbatim “Coming Soon” and Contact CTA (Infrastructure, Network) |
| `IndustryList` | Four industries with anchors, live labels and icons |
| `ContactCards` | Location, phone, mobile, fax and email as published (`tel:`/`mailto:` links), plus a Maps link |

## 7. UI primitives

| Component | Variants | Notes |
|---|---|---|
| `Button` / `ButtonLink` | `primary` (indigo-500, white text), `secondary` (outline indigo), `accent` (cyan-500, ink text), `ghost`; sizes sm/md/lg | Weight 500. Visible focus ring. Icon slot (Lucide). |
| `Badge` | `neutral`, `info` (“Details on request”), `category` | Text always present |
| `Eyebrow` | Uppercase Montserrat 500, 0.75rem, 0.14em | Decorative separators are `aria-hidden` |
| `Heading` | `as` h1–h4 with the visual size decoupled from the level | Enforces outline order |
| `Prose` | Typography for verbatim paragraphs | 65–75ch measure |
| `Icon` | Lucide wrapper, 1.5 stroke | `aria-hidden` unless standalone |
| `VisuallyHidden` | SR-only text | — |
| `JsonLd` | Serialises verified structured data | Lint/test: no empty values |

## 8. Motion utilities (client)

| Utility | Purpose |
|---|---|
| `lib/gsap.ts` | Registers ScrollTrigger and SplitText once, sets defaults, exports `gsap` |
| `Reveal` | Wrapper for the M-REVEAL and M-STAGGER patterns via `useGSAP` with scope; reverts on unmount |
| `SplitHeading` | M-SPLIT line reveal for H2s (SplitText `lines`, `mask: 'lines'`), with `autoSplit` re-split on resize |
| `useReducedMotionPref` | One source of truth: `gsap.matchMedia()` and Motion’s `MotionConfig reducedMotion="user"` |
