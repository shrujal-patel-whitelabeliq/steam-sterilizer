'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const MotionEngine = dynamic(() => import('./MotionEngine'), { ssr: false });

/**
 * Starts the motion engine once the page has loaded and the browser is idle, so GSAP never
 * competes with the first render. Until then (and without JavaScript) every element is simply visible.
 */
export function PageMotion() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const go = () => setReady(true);
    const schedule = () => {
      // Safari before 18 has no requestIdleCallback.
      if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(go, { timeout: 2500 });
      else timer = window.setTimeout(go, 300);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      if (idle) window.cancelIdleCallback(idle);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return ready ? <MotionEngine /> : null;
}
