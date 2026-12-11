'use client';
// GSAP is registered once, here. Only the lazily loaded motion engine imports this module,
// so GSAP never sits in a page's initial JavaScript (docs/animation-guidelines.md §6).
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power2.out', duration: 0.6 });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Motion tokens (animation-guidelines §3). */
export const MOTION = {
  reveal: 1,
  split: 1.1,
  stagger: 0.09,
  distance: 40,
  start: 'clamp(top 88%)',
} as const;
