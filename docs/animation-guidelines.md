# Animation Guidelines

**Stage:** 2 (Plan), revised in Stage 5 · **Status:** approved in Stage 3; motion strength revised on 2026-12-11 at the client's request (see §0).

## 0. Revision, 2026-12-11: stronger, reference-style motion

The client reviewed the first build and asked for the animations and visual effects of the four reference sites, finding the original motion too subtle to notice. This revision supersedes the distances, durations and parts of the banned list below where they conflict. What changed:

| Pattern | Effect | Where |
|---|---|---|
| M-HERO (revised) | Each H1 word rises from behind its own mask (CSS); the hero photo opens from a rounded inset frame while its zoom settles from 1.3; two soft glows drift behind the grid | Home hero |
| M-REVEAL / M-STAGGER / M-SPLIT (revised) | 40 px rise (60 px for cards, with a slight rotation), 1 s expo-out; headings rise word by word behind line masks | Site-wide |
| M-IMG (new) | Media box wipes open from the bottom while the image settles from a 1.35 zoom | Product, category, rail and gallery tiles |
| M-PARALLAX (new) | Image moves against the scroll inside its frame (desktop, scrubbed) | Home gallery tiles |
| M-KINETIC (new) | Category names in large type loop and lean/speed up with scroll velocity; aria-hidden; Pause button | Home, after the category grid |
| M-CURSOR (new) | Follower ring for mouse users; grows over links, shows "View" over cards. System cursor stays visible | Desktop, fine pointer |
| M-MAGNET (new) | Hero CTAs lean towards the pointer and spring back | Desktop, fine pointer |
| M-CURTAIN (new) | Brand-colour panel lifts off the page on client navigation (not on first load) | Site-wide |
| M-PROGRESS (new) | Reading progress bar, CSS scroll-driven animation | Site-wide, supporting browsers |
| M-WORDMARK (new) | Large decorative "JB BROTHERS" wordmark whose letters rise as the footer scrolls in; aria-hidden | Footer |
| M-FRAME, M-HERO-SUB (revised) | Frame grows from 0.86 scale; hero image drifts 12% | As before |

Still in force: no smooth-scroll library, no pinning, no wheel hijacking (the brief forbids scroll-jacking); everything off under reduced motion; no motion on spec text, tables or diagrams; no weight above 500; content never hidden in CSS; all ScrollTriggers and listeners reverted on route change.


**Libraries:**
- **GSAP 3.15** with ScrollTrigger and SplitText via `@gsap/react` (`useGSAP`), for section and scroll choreography
- **Motion 15** (Motion for React), for UI micro-interactions: menus, layout changes, presence

## 1. Principles

1. **Product information first.** Spec text, capacity lines, diagrams and CTAs are **never** hidden, delayed or animated in a way that slows reading. Spec content isn't animated at all.
2. **Progressive enhancement.** Server-rendered HTML is fully visible. GSAP sets initial states only after hydration, inside `useGSAP`, so content is never stuck invisible if JS fails.
3. **No scroll-jacking.** Native scrolling only: no Lenis, no ScrollSmoother, no wheel hijacking, no pinned horizontal sections. `position: sticky` is allowed for the process showcase, since it doesn't change scroll speed or direction.
4. **Reduced motion is a first-class mode.** Under `prefers-reduced-motion: reduce`, every pattern jumps to its end state and the marquees become static grids. Only opacity cross-fades of 150 ms or less remain.
5. **Cheap to render.** Animate only `transform`, `opacity` and `clip-path`. No layout properties. `will-change` is applied only during animation.
6. **Clean up.** Every timeline and ScrollTrigger is created inside `useGSAP(() => …, { scope })`, so it reverts on unmount and route change. There are no global ScrollTriggers.
7. **Subtle.** Distances are 12–24 px and scale changes ≤ 1.05. Decorative motion must never compete with a product photo.

## 2. Techniques taken from the references

These are techniques only; no branding, content, images or full layouts are copied.

| Reference | Technique observed | Adopted as | Rejected |
|---|---|---|---|
| Orisa | GSAP + ScrollTrigger + SplitText; logo ticker; image hover zoom; floating header | M-SPLIT, M-MARQUEE (pausable), M-CARD | ScrollSmoother (scroll-jacking), cursor effects, heavy display weights |
| Azurio (Next.js) | Lenis smooth scroll; mono uppercase eyebrows; large type marquee behind media | Eyebrow labels (in Montserrat 500, not mono), M-FRAME | Lenis, oversized background type (competes with products) |
| FLST | Contained floating header; rounded media frames that expand on scroll; section kickers | M-HDR (condensing), M-FRAME | Lenis, 600-weight condensed display type (too heavy) |
| Qran | — | — | Not accessible (bot-protection challenge); not studied |

## 3. Tokens

| Token | Value | Use |
|---|---|---|
| `dur.fast` | 0.15 s | Hover, press, focus |
| `dur.base` | 0.25 s | Menus, badges, small UI |
| `dur.reveal` | 0.6 s | Section and element reveals |
| `dur.hero` | 0.9 s | Hero entrance |
| `ease.out` | `power2.out` / CSS `cubic-bezier(.33,1,.68,1)` | Default |
| `ease.emph` | `power3.out` / `cubic-bezier(.22,1,.36,1)` | Hero, headings |
| `stagger` | 0.06–0.08 s (max total 0.4 s) | Card grids |
| `distance` | 16 px (mobile 12 px) | Rise on reveal |
| `trigger.start` | `top 85%` | Reveals fire once (`once: true`) |

## 4. Pattern catalogue

| ID | Pattern | Implementation | Reduced motion |
|---|---|---|---|
| **M-HDR** | Header condenses after 80 px (80 → 64 px height, shadow on) | IntersectionObserver sentinel and CSS transition (no GSAP) | Instant state change |
| **M-MENU** | Mega-menu, Company menu, mobile dialog and lightbox open/close | Motion `AnimatePresence`: opacity 0→1, y −8→0, 0.18 s. Focus moves after mount. | Opacity only, 0.1 s |
| **M-REVEAL** | Section intro (eyebrow, heading, lead) fades and rises 16 px | `gsap.from(targets, { autoAlpha: 0, y: 16, duration: .6, ease: 'power2.out', scrollTrigger: { start: 'top 85%', once: true } })` | No animation |
| **M-STAGGER** | Card grids enter row by row | `ScrollTrigger.batch('.card', { onEnter: b => gsap.from(b, { autoAlpha: 0, y: 16, stagger: .07 }) , once: true })` | No animation |
| **M-SPLIT** | H2 line reveal behind a mask | `SplitText.create(h2, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 100, stagger: .08, duration: .7, ease: 'power3.out' }) })`. H2 only, never body or spec text. | Not split |
| **M-HERO** | Home hero: H1 lines rise; product image clip-path reveal (`inset(8% 8% 8% 8% round 8px)` → `inset(0 round 8px)`) with scale 1.04 → 1; CTAs fade last. Total under 1.2 s. | GSAP timeline on mount | Static |
| **M-HERO-SUB** | Hero image drifts −6% yPercent while the hero scrolls out (scrub) | ScrollTrigger `scrub: true`, desktop ≥ 1024 px only, via `gsap.matchMedia()` | None |
| **M-CARD** | Product card hover/focus: image scale 1.03, arrow nudges 4 px, border tint | CSS transitions (`dur.fast`), triggered by `:hover` and `:focus-visible` | Colour change only |
| **M-STEPS** | Process showcase: sticky diagram; the active legend step highlights as each step crosses mid-viewport. Clicking or focusing a step activates it. | ScrollTrigger per step with `onToggle` setting `data-active` (no scrub on text) | Legend shown as a plain list, all steps equal |
| **M-COUNT** | Numeric facts count up once (e.g. “38000 Sq.ft.”), using verbatim numbers only. Years such as 1945 never count. | GSAP tween on `textContent` with `snap: 1`. The final text is in the HTML for SEO and screen readers (`aria-live` off). | Final number shown |
| **M-RAIL** | Manufacturing rail: native horizontal scroll-snap, prev/next buttons, drag on desktop | CSS scroll-snap. Optional GSAP fade of the edge masks. | Same (native) |
| **M-FRAME** | Gallery and video frame grows from inset (scale .94 → 1, radius 24 → 8 px) while entering view | ScrollTrigger `scrub: .5` between `top bottom` and `top 40%`, desktop only | Static frame |
| **M-MARQUEE** | Client logos loop horizontally at constant speed. **Pause on hover or focus, plus a visible Pause/Play button** (WCAG 2.2.2). | GSAP `horizontalLoop` helper (xPercent), paused when off-screen (ScrollTrigger `onToggle`) | Static wrapping grid; no loop |
| **M-FADE** | Sticky mobile action bar and thumbnail swaps | Motion / CSS opacity 0.15 s | Instant |
| **M-LAYOUT** | Product finder results reflow | Motion `layout` on cards (0.25 s) | Instant |

## 5. Reduced-motion implementation

```ts
// lib/motion.ts (sketch)
export const mm = () => gsap.matchMedia();
// inside useGSAP:
const m = gsap.matchMedia();
m.add({
  motionOK: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 1024px)',
}, (ctx) => {
  const { motionOK, desktop } = ctx.conditions!;
  if (!motionOK) return;            // end states only: nothing is hidden by default
  // …register reveals; scrub effects only when desktop
});
```

Motion for React is wrapped app-wide in `<MotionConfig reducedMotion="user">`.

## 6. Lifecycle and cleanup rules

1. `gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)` runs once in `lib/gsap.ts`, imported only by client components.
2. Every GSAP call lives inside `useGSAP(() => {…}, { scope: ref, dependencies: […] })`. Event-driven animations use `contextSafe`.
3. No `ScrollTrigger.create` at module scope. No `window` listeners outside a context.
4. After the layout changes (fonts loaded, images with known dimensions), call `ScrollTrigger.refresh()` once from a `useEffect` on `document.fonts.ready`. `next/image` reserves space, so no CLS-driven drift.
5. On route change, App Router unmounts the page and `useGSAP` reverts its context. An E2E test asserts `ScrollTrigger.getAll().length` returns to the layout-only baseline after navigation.
6. SplitText uses `autoSplit: true` and returns its animation from `onSplit`, so re-splits on resize revert cleanly.

## 7. Banned

- Smooth-scroll and scroll-hijack libraries, scroll snapping on the page body, pinned horizontal sections
- Autoplaying video with sound, or autoplaying the 13.6 MB company video at all
- ~~Cursor followers, magnetic buttons~~ (allowed since the §0 revision, decorative and fine-pointer only); text scramble/glitch; letter-by-letter animation on readable content (the aria-hidden footer wordmark is the one exception)
- Parallax or motion on spec text, tables or diagrams
- Animating content to `opacity: 0` in CSS (it must be visible without JS)
- Any font weight above 500 in animated display type

## 8. QA checklist (Stage 6)

- [ ] Every page is fully readable with JS disabled.
- [ ] Emulating `prefers-reduced-motion: reduce` (Playwright `reducedMotion: 'reduce'`) shows no element with a running animation (`document.getAnimations()` is empty after load, ignoring 0.15 s fades), and the marquee is static.
- [ ] No ScrollTrigger leaks after five client navigations.
- [ ] No CLS from animations: Lighthouse CLS < 0.05.
- [ ] Marquee pause button works by keyboard and pauses on focus.
- [ ] TBT < 200 ms on mobile Lighthouse with animations enabled.
