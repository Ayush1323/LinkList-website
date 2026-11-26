import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

let registered = false;
export function registerGsap() {
  if (registered) return gsap;
  gsap.registerPlugin(ScrollTrigger, Flip);
  gsap.defaults({ ease: 'power3.out', duration: 0.8 });
  // Calmer on touch devices: no scroll-linked jank from the URL bar resizing.
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
  return gsap;
}

/**
 * Entrance animations always state where they end. A plain gsap.from() takes its end values from the element's
 * *current* style, which is wrong whenever the element is already hidden or mid-transition (React StrictMode
 * remounts in development, fast navigation, CSS transitions) — it then animates from 0 to 0 and never appears.
 * `split(vars)` turns from()-style vars into [fromVars, toVars] with explicit resting values.
 */
const REST = { autoAlpha: 1, opacity: 1, x: 0, y: 0, xPercent: 0, yPercent: 0, rotate: 0, rotation: 0, rotateX: 0, rotateY: 0, scale: 1 };
const SHARED = new Set(['transformPerspective', 'transformOrigin', 'svgOrigin']);
export function split(vars) {
  const from = {};
  const to = {};
  for (const [k, v] of Object.entries(vars)) {
    if (k in REST) { from[k] = v; to[k] = REST[k]; } else if (SHARED.has(k)) { from[k] = v; to[k] = v; } else to[k] = v;
  }
  return [from, to];
}
/** Drop-in replacement for gsap.from() with explicit end values. */
export const reveal = (targets, vars) => gsap.fromTo(targets, ...split(vars));

export const EASE ={ out: 'power3.out', inOut: 'power2.inOut', soft: 'expo.out', back: 'back.out(1.6)' };
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isCoarse = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
export { gsap, ScrollTrigger, Flip };
