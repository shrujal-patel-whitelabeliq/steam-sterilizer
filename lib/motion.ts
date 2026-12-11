'use client';
// Page motion, driven by data attributes that server components put on their markup
// (docs/animation-guidelines.md §4). Runs inside one gsap.context per page, so everything
// here is reverted on route change.
//
//   data-reveal              M-REVEAL   element fades and rises once
//   data-reveal="children"   M-REVEAL   direct children, staggered
//   data-stagger             M-STAGGER  direct children enter in batches (card grids)
//   data-split               M-SPLIT    heading: words rise behind a line mask
//   data-count               M-COUNT    whole number counts up once (the final text stays in the HTML)
//   data-img-reveal          M-IMG      media box wipes open while its image settles from a zoom
//   data-parallax            M-PARALLAX image moves against the scroll inside its frame (desktop)
//   data-frame               M-FRAME    media frame grows from inset while entering (desktop)
//   data-drift               M-HERO-SUB hero image drifts while the hero scrolls out (desktop)
//   data-steps / data-step   M-STEPS    the step crossing mid-viewport gets data-active (desktop)
//   data-marquee             M-MARQUEE  pausable loop; with data-kinetic it also skews and
//                                       speeds up with scroll velocity
//   data-wordmark            M-WORDMARK decorative footer wordmark, letters rise with the scroll
//   data-magnetic            M-MAGNET   primary buttons lean towards the pointer (fine pointers)
//   data-cursor="view"       M-CURSOR   the follower ring shows a "View" label over this element
//   data-depth-scope         M-DEPTH    inside it, [data-depth] layers shift with the mouse and
//                                       [data-tilt] tilts in 3D (fine pointers, desktop)
//
// Content is never hidden in CSS: only elements that are still below the fold when this runs
// get a start state, so nothing already on screen flickers. Opacity (not visibility) is used,
// so hidden-until-scrolled content stays in the accessibility tree and the tab order.
// Nothing here pins sections or takes over scrolling: the page always scrolls natively.
import { gsap, MOTION, ScrollTrigger, SplitText } from './gsap';

const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

export function setupPageMotion(root: HTMLElement): void {
  const mm = gsap.matchMedia();
  mm.add(
    {
      motionOK: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 1024px)',
      finePointer: '(hover: hover) and (pointer: fine)',
    },
    (ctx) => {
      const { motionOK, desktop, finePointer } = ctx.conditions as { motionOK: boolean; desktop: boolean; finePointer: boolean };
      if (!motionOK) return; // reduced motion: end states only, nothing is touched
      const cleanups: (() => void)[] = [];

      reveal(root);
      stagger(root);
      split(root);
      imgReveal(root);
      count(root, cleanups);
      marquee(root, cleanups);
      wordmark();
      if (desktop) {
        parallax(root);
        frame(root);
        drift(root);
        steps(root, cleanups);
      }
      if (desktop && finePointer) {
        cursor(cleanups);
        magnetic(cleanups);
        depth(root, cleanups);
      }
      return () => cleanups.forEach((fn) => fn());
    },
  );
}

function reveal(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (!belowFold(el)) return;
    const targets = el.dataset.reveal === 'children' ? Array.from(el.children) : el;
    gsap.from(targets, {
      opacity: 0,
      y: MOTION.distance,
      duration: MOTION.reveal,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: MOTION.start, once: true },
    });
  });
}

function stagger(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((list) => {
    const items = Array.from(list.children).filter(belowFold);
    if (!items.length) return;
    gsap.set(items, { opacity: 0, y: MOTION.distance * 1.5, rotate: 1.5, transformOrigin: '0% 100%' });
    ScrollTrigger.batch(items, {
      start: MOTION.start,
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: MOTION.reveal,
          ease: 'expo.out',
          stagger: MOTION.stagger,
          overwrite: true,
          clearProps: 'transform,transformOrigin',
        }),
    });
  });
}

function split(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (!belowFold(el)) return;
    SplitText.create(el, {
      type: 'lines,words',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, {
          yPercent: 115,
          rotate: 4,
          transformOrigin: '0% 100%',
          duration: MOTION.split,
          ease: 'expo.out',
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: MOTION.start, once: true },
          // Restore the original heading markup once it has been revealed.
          onComplete: () => {
            self.kill();
            self.revert();
          },
        }),
    });
  });
}

/** Media boxes wipe open from the bottom edge while the image inside settles from a zoom. */
function imgReveal(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-img-reveal]').forEach((box) => {
    if (!belowFold(box)) return;
    // A parallax image is already driven by its own scrubbed tween; only the box wipes open.
    const img = box.hasAttribute('data-parallax') ? null : box.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'clamp(top 90%)', once: true } });
    tl.fromTo(
      box,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', clearProps: 'clipPath' },
    );
    // The image has a CSS hover transition on transform; switch it off while GSAP drives the zoom.
    if (img)
      tl.fromTo(
        img,
        { scale: 1.35, transition: 'none' },
        { scale: 1, duration: 1.6, ease: 'expo.out', clearProps: 'transform,transition' },
        0,
      );
  });
}

/** The image moves against the scroll inside its (overflow-hidden) frame. */
function parallax(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((box) => {
    const img = box.querySelector('img');
    if (!img) return;
    gsap.fromTo(
      img,
      { yPercent: -7, scale: 1.14, transition: 'none' },
      { yPercent: 7, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

function count(root: HTMLElement, cleanups: (() => void)[]) {
  root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    if (!belowFold(el)) return;
    const final = el.textContent ?? '';
    if (!/^\d+$/.test(final)) return; // whole numbers only; anything else is shown as published
    const target = Number(final);
    const counter = { value: 0 };
    el.textContent = '0';
    cleanups.push(() => {
      el.textContent = final;
    });
    gsap.to(counter, {
      value: target,
      duration: 2,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: MOTION.start, once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.value));
      },
      onComplete: () => {
        el.textContent = final;
      },
    });
  });
}

function frame(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-frame]').forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 0.86, borderRadius: 40 },
      { scale: 1, borderRadius: 8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: 0.6 } },
    );
  });
}

function drift(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-drift]').forEach((el) => {
    gsap.to(el, {
      yPercent: -12,
      scale: 0.96,
      ease: 'none',
      scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top top', end: 'bottom top', scrub: true },
    });
  });
}

function steps(root: HTMLElement, cleanups: (() => void)[]) {
  root.querySelectorAll<HTMLElement>('[data-steps]').forEach((list) => {
    const items = Array.from(list.querySelectorAll<HTMLElement>('[data-step]'));
    items.forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 60%',
        end: 'bottom 60%',
        onToggle: (self) => {
          if (!self.isActive) return;
          items.forEach((s) => s.removeAttribute('data-active'));
          step.setAttribute('data-active', '');
        },
      });
    });
    cleanups.push(() => items.forEach((s) => s.removeAttribute('data-active')));
  });
}

function marquee(root: HTMLElement, cleanups: (() => void)[]) {
  root.querySelectorAll<HTMLElement>('[data-marquee]').forEach((box) => {
    const track = box.querySelector<HTMLElement>('[data-marquee-track]');
    const group = track?.firstElementChild as HTMLElement | null;
    const toggle = box.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
    if (!track || !group) return;

    // A second, hidden copy makes the loop seamless: moving the track by -50% shows the copy exactly where the original began.
    const copy = group.cloneNode(true) as HTMLElement;
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));
    track.appendChild(copy);
    box.setAttribute('data-running', '');

    const speed = Number(box.dataset.marqueeSpeed ?? 45);
    const reverse = box.dataset.marqueeReverse !== undefined;
    const tween = gsap.fromTo(
      track,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, ease: 'none', duration: Math.max(14, group.offsetWidth / speed), repeat: -1 },
    );
    const state = { user: false, hover: false, focus: false, away: false };
    const paused = () => state.user || state.hover || state.focus || state.away;
    const sync = () => (paused() ? tween.pause() : tween.play());
    const kinetic = box.hasAttribute('data-kinetic');
    const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' });
    let settle: gsap.core.Tween | undefined;

    ScrollTrigger.create({
      trigger: box,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        state.away = !self.isActive;
        sync();
      },
      // Kinetic bands lean into the scroll and speed up with it, then settle back.
      onUpdate: kinetic
        ? (self) => {
            if (paused()) return;
            const v = self.getVelocity();
            skewTo(gsap.utils.clamp(-12, 12, v / -180));
            tween.timeScale(1 + Math.min(Math.abs(v) / 350, 5));
            settle?.kill();
            settle = gsap.delayedCall(0.12, () => {
              skewTo(0);
              gsap.to(tween, { timeScale: 1, duration: 1, ease: 'power2.out', overwrite: true });
            });
          }
        : undefined,
    });

    const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      box.addEventListener(type, fn);
      cleanups.push(() => box.removeEventListener(type, fn));
    };
    if (!kinetic) {
      // Logo loops stop under the pointer so a logo can be read; kinetic text keeps moving.
      on('pointerenter', () => {
        state.hover = true;
        sync();
      });
      on('pointerleave', () => {
        state.hover = false;
        sync();
      });
    }
    on('focusin', () => {
      state.focus = true;
      sync();
    });
    on('focusout', (e) => {
      if (!box.contains(e.relatedTarget as Node | null)) {
        state.focus = false;
        sync();
      }
    });

    const onToggle = () => {
      state.user = !state.user;
      box.toggleAttribute('data-paused', state.user);
      sync();
    };
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener('click', onToggle);
    }

    cleanups.push(() => {
      toggle?.removeEventListener('click', onToggle);
      if (toggle) toggle.hidden = true;
      copy.remove();
      box.removeAttribute('data-running');
      box.removeAttribute('data-paused');
    });
  });
}

/** Decorative footer wordmark (aria-hidden): its letters rise into place as the footer scrolls in. */
function wordmark() {
  document.querySelectorAll<HTMLElement>('[data-wordmark]').forEach((el) => {
    const letters = el.querySelectorAll<HTMLElement>('[data-letter]');
    if (!letters.length) return;
    gsap.fromTo(
      letters,
      { yPercent: 105 },
      {
        yPercent: 0,
        ease: 'none',
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
      },
    );
  });
}

/**
 * Follower ring for mouse and trackpad users. The system cursor stays visible; the ring trails it,
 * grows over links and buttons and shows "View" over product and category cards. Decorative only:
 * aria-hidden and pointer-events: none.
 */
function cursor(cleanups: (() => void)[]) {
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  ring.innerHTML = '<span class="cursor-label">View</span>';
  document.body.appendChild(ring);

  gsap.set(ring, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
  const toX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
  const toY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    ring.dataset.visible = '';
    toX(e.clientX);
    toY(e.clientY);
  };
  const over = (e: PointerEvent) => {
    const t = e.target as Element | null;
    const view = t?.closest('[data-cursor="view"]');
    const hot = t?.closest('a, button, [role="button"], input, select, textarea, label, summary');
    ring.toggleAttribute('data-view', Boolean(view));
    ring.toggleAttribute('data-hot', Boolean(hot) && !view);
  };
  const leave = () => delete ring.dataset.visible;
  const down = () => ring.setAttribute('data-down', '');
  const up = () => ring.removeAttribute('data-down');

  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerover', over, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  window.addEventListener('pointerdown', down, { passive: true });
  window.addEventListener('pointerup', up, { passive: true });
  cleanups.push(() => {
    window.removeEventListener('pointermove', move);
    document.removeEventListener('pointerover', over);
    document.documentElement.removeEventListener('pointerleave', leave);
    window.removeEventListener('pointerdown', down);
    window.removeEventListener('pointerup', up);
    ring.remove();
  });
}

/** Primary buttons lean a few pixels towards the pointer and spring back when it leaves. */
function magnetic(cleanups: (() => void)[]) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const toX = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const toY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      toX((e.clientX - (r.left + r.width / 2)) * 0.3);
      toY((e.clientY - (r.top + r.height / 2)) * 0.4);
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)', overwrite: true });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.set(el, { clearProps: 'transform' });
    });
  });
}

/** Mouse depth: layers move against the pointer by their data-depth factor; [data-tilt] tilts towards it. */
function depth(root: HTMLElement, cleanups: (() => void)[]) {
  root.querySelectorAll<HTMLElement>('[data-depth-scope]').forEach((scope) => {
    const layers = Array.from(scope.querySelectorAll<HTMLElement>('[data-depth]')).map((el) => ({
      factor: Number(el.dataset.depth) || 0.03,
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }),
    }));
    const tilts = Array.from(scope.querySelectorAll<HTMLElement>('[data-tilt]')).map((el) => {
      gsap.set(el, { transformPerspective: 1200 });
      return {
        rx: gsap.quickTo(el, 'rotationX', { duration: 0.9, ease: 'power3.out' }),
        ry: gsap.quickTo(el, 'rotationY', { duration: 0.9, ease: 'power3.out' }),
      };
    });
    const move = (e: PointerEvent) => {
      const r = scope.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      layers.forEach((l) => {
        l.x(-dx * l.factor * 2);
        l.y(-dy * l.factor * 2);
      });
      tilts.forEach((t) => {
        t.ry((dx / r.width) * 10);
        t.rx((-dy / r.height) * 8);
      });
    };
    const leave = () => {
      layers.forEach((l) => {
        l.x(0);
        l.y(0);
      });
      tilts.forEach((t) => {
        t.rx(0);
        t.ry(0);
      });
    };
    scope.addEventListener('pointermove', move);
    scope.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      scope.removeEventListener('pointermove', move);
      scope.removeEventListener('pointerleave', leave);
    });
  });
}
