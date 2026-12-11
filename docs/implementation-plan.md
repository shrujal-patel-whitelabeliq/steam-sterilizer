# Implementation Plan

**Stage:** 2 (Plan) · **Status:** proposal for approval. Stages 4–10 start **only after Stage 3 approval**. Nothing is deployed and the live site isn't touched without explicit approval.

## Stage 3: Decisions needed before build

| # | Decision | Recommendation | If no answer |
|---|---|---|---|
| D1 | Product categories (6) and URLs `/products/<category>/<product>/` with 301s from the live URLs | Approve as proposed | Build as proposed |
| D2 | Corrected **display names** (e.g. “Semi Continuous Steam Sterilizer”, “Mass Ribbon Paddle Blender”, “Cone Mixture”) | Approve the name list in products-inventory | Show live names verbatim |
| D3 | **Spec-text corrections** (typos, “0c” → “°C”, markup artefacts) | Approve the clear fixes; client answers the “unclear” ones | Verbatim |
| D4 | Restore the **two hidden spec lines** on Continues Rotary Dryer | Restore (they're in the client's own source) | Not shown |
| D5 | **Enquiry recipient email(s):** j.b.brothers@hotmail.com and/or kbsons@hotmail.com. Also the missing Export email. | Client to confirm | Show both as published; the form can't send until configured |
| D6 | **Form delivery method** (SMTP or an email API) and spam protection (honeypot and rate limit; optional Turnstile) | Email API with honeypot and rate limit | Form shows phone/email fallback |
| D7 | Tray dryer and Fruits & vegetable Cutting machine: keep as **“Details on request”** pages, or client supplies content and photos | Keep pages; request content | “Details on request” |
| D8 | Infrastructure and Network (Coming Soon), Our Service (empty) | Keep the first two with a Coming Soon notice; 301 Our Service → /products/ | As recommended |
| D9 | Industries: one `/industries/` page with anchored sections (names and icons only) vs dedicated pages (needs content) | One page | One page |
| D10 | **Vacuum kettle** images (no product page) | Gallery only, until the client confirms a product | Gallery only |
| D11 | **Stock imagery** (page banners, spice photos, iStock file) | Retire all; use real JB imagery | Retired |
| D12 | Questionable copy: Mission “manufacture only bags”, MD’s Desk “Specialist for Plasting”, company-age conflict (1945 / five decades / 47 years) | Client reviews; keep verbatim meanwhile; omit `foundingDate` | Verbatim; MD’s Desk not featured on the homepage |
| D13 | Homepage **fact tiles** (which verbatim facts to feature) and the hero sub-line microcopy | Approve the list during design review | Facts only, no sub-line |
| D14 | Analytics (GA4 ID, consent) and Search Console | Client supplies an ID if wanted | No analytics |
| D15 | Hosting target and domain cut-over plan | Client decision | Local build only |
| D16 | © year: dynamic current year vs “2018” | Dynamic | Dynamic |
| D17 | Typography: keep the live families (Montserrat and Mulish) at 400/500 | Approve | As recommended |

## Stage 4: Foundations and components

1. **Scaffold** Next.js 16.5 (App Router, TS strict, Tailwind 4, ESLint), `trailingSlash: true`, folder structure per architecture §5.
2. **Tokens** in `app/globals.css` `@theme`. Fonts via `next/font` (Montserrat and Mulish, 400/500 only), with `font-synthesis: none`.
3. **Content import:** `scripts/import-content.ts` turns `docs/data/content-snapshot.json` into `content/products.ts` and `content/company.ts`. Add `errata.ts` (all `approved:false` unless D2–D4 approve) and `redirects.ts` from `docs/data/redirects.json`.
4. **Assets:** download only the approved real images (the product photos and drawings listed in assets-inventory, the gallery 19, client logos, logo/icon files and the video) into `public/media/<yyyy>/<mm>/`, keeping original filenames. Record dimensions. Extract a poster frame from the video, then verify all 21 products and all their images are accounted for.
5. **Primitives and layout:** Button, Badge, Heading, Container/Section, SkipLink, SiteHeader, MegaMenu, MobileNav, SiteFooter, Breadcrumbs, PageHeader.
6. **Product system:** ProductCard (all variants), ProductGrid, CategoryCard, SpecContent (verbatim renderer), KeySpecs, ProductMedia and Lightbox, FlowDiagram, DetailsOnRequest, EnquiryForm.
7. **Motion utilities:** `lib/gsap.ts`, Reveal, SplitHeading and the reduced-motion plumbing.
8. A component review page (`/dev/components`, excluded from build output and the sitemap) for visual QA.

**Exit criteria:**
- Unit tests green for content integrity and errata.
- Every component renders with keyboard focus visible.
- No weight above 500 in the computed styles.

## Stage 5: Pages and routes

1. Homepage (13 sections per architecture §6)
2. `/products/` with the finder; 6 category pages; 21 product pages (`generateStaticParams`, `dynamicParams=false`)
3. `/industries/` and `/gallery/` (19 images and the video)
4. 11 company pages at their live URLs, plus Contact and Feedback (live fields)
5. `/api/enquiry` with zod, honeypot, rate limit and a mail adapter interface (no-op/dev adapter until D6)
6. SEO:
   - Metadata API (titles per the live pattern)
   - descriptions (approved list)
   - OG images (real photo or logo card)
   - JSON-LD (Organization, WebSite, BreadcrumbList, ItemList, Product), verified facts only
   - `sitemap.ts`, `robots.ts`
   - `redirects()` (75 rules)
7. `not-found.tsx`, security headers, `.env.example`

**Exit criteria:**
- `next build` succeeds with all routes static (except `/api/enquiry`).
- The redirect test passes.
- Every legacy product URL resolves in one 301 hop.

## Stage 6: Testing

| Layer | Tool | What is asserted |
|---|---|---|
| Content integrity | Vitest | 21 products, each in exactly one category. Unique slugs. Verbatim text equals the snapshot after unapproved-errata exclusion. Every “complete” product has ≥ 1 list item and ≥ 1 image. Details-on-request products have no specs and no images. No empty spec values. |
| Errata | Vitest | Unapproved corrections never change output; approved ones change only their exact target |
| SEO helpers | Vitest | Title template, description ≤ 155 characters and drawn from the page's own text, JSON-LD has no empty or undefined values and no offers/ratings |
| Redirects | Vitest and Playwright | No chains or loops; every `source` → single 301/308 → expected destination; every kept URL returns 200 |
| E2E journeys | Playwright | Home → mega-menu → category → product → enquiry (prefilled) → validation errors → successful mock submit. Product finder filtering. Gallery lightbox (keyboard). Video click-to-play. Mobile menu dialog. Sticky action bar. 404. |
| Content rendering | Playwright | For every product page, the number of rendered `li` matches the data; recovered lines appear only if approved; each image has non-empty alt |
| Responsive | Playwright | 320, 375, 414, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow (`scrollWidth ≤ clientWidth`), header usable, CTAs visible |
| Motion | Playwright | `reducedMotion: 'reduce'` leaves no running animations and a static marquee; ScrollTrigger count returns to baseline after navigation; JS disabled shows all content |
| Accessibility | `@axe-core/playwright` | **0 violations** (tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) on every route at desktop and mobile. Plus keyboard tests for menus, dialogs and forms. |
| Typography rule | Playwright | Computed `font-weight` ≤ 500 for every text node on every route |
| Performance | Lighthouse 13 CLI (`next build && next start`) | Home, products, one category, three products, About, Gallery and Contact, on mobile and desktop. Targets: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. **Actual scores are recorded in `docs/test-report.md`.** |

## Stage 7: Code-quality review

- Run a review pass for correctness, accessibility and performance anti-patterns.
- Lint and typecheck must be clean; check bundle analysis against the JS budget.
- Verify no secrets are committed, no unused dependencies remain, and no hard-coded facts sit outside `content/`.

## Stage 8: Fix and retest

Fix every finding, then rerun the full suite (unit, E2E, axe, Lighthouse) until all pass.

## Stage 9: Lighthouse report

- Record the actual scores per page and device in `docs/test-report.md`, with LCP/CLS/TBT.
- Note anything below target, with its cause and the fix applied or proposed.

## Stage 10: Final approval

Present the following:
- local preview instructions
- the test report
- screenshots at the key breakpoints
- the redirect verification output
- the open-content list (anything still awaiting the client)

Deployment and DNS cut-over happen **only** after explicit approval of the target host (D15).

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Low-resolution product photos (500×500) make a premium layout look soft | Cap display sizes at native resolution; use the ★ originals for large placements; request new photography (no AI upscaling) |
| Verbatim typos on a polished site | Errata layer: the client approves fixes centrally; nothing silently changed |
| Missing content (2 products, 2 pages, industries) | Honest status states; content can drop into `content/*` later without layout changes |
| SEO loss on URL changes | Company URLs unchanged; product 301s tested; sitemap submitted at launch (client's Search Console) |
| Form deliverability | Delivery adapter decided in D6; phone/email always shown as a fallback |
| Motion overpowering content | Pattern catalogue limits; spec text never animated; reduced-motion parity tests |
