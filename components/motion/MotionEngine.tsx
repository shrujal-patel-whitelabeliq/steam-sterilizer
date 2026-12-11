'use client';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { setupPageMotion } from '@/lib/motion';

declare global {
  interface Window {
    /** Read by the Playwright motion tests (ScrollTrigger leak check). */
    __jbMotion?: { ready: boolean; pathname: string; triggers: () => number };
  }
}

/** Loaded lazily by PageMotion. One gsap context per page: reverted on every route change. */
export default function MotionEngine() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  useGSAP(
    (context) => {
      // Route-change curtain (M-CURTAIN): on a client navigation a brand-coloured panel covers the
      // new page before it paints (this runs as a layout effect), then lifts off once motion is set up.
      // Never on the first load, never under reduced motion; aria-hidden, pointer-events: none.
      const curtain = document.querySelector<HTMLElement>('[data-curtain]');
      const lift = Boolean(curtain) && pathname !== firstPath.current && matchMedia('(prefers-reduced-motion: no-preference)').matches;
      firstPath.current = '';
      if (lift) gsap.set(curtain, { scaleY: 1 });
      let second = 0;
      // Wait two frames so the router has restored or reset the scroll position before measuring.
      const first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => {
          const main = document.getElementById('main');
          if (!main || !context) return;
          context.add(() => {
            setupPageMotion(main);
            if (lift) gsap.to(curtain, { scaleY: 0, duration: 0.9, ease: 'expo.inOut', transformOrigin: '50% 0%' });
          });
          void document.fonts?.ready.then(() => ScrollTrigger.refresh());
          window.__jbMotion = { ready: true, pathname, triggers: () => ScrollTrigger.getAll().length };
        });
      });
      return () => {
        cancelAnimationFrame(first);
        cancelAnimationFrame(second);
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
