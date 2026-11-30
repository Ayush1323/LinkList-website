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
 * remounts in development, fast navigation, CSS transitions) - it then animates from 0 to 0 and never appears.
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
/**
 * Keeps every entrance short and gentle: content should be readable almost immediately, never hidden behind a
 * long, dramatic animation. Big offsets, rotations, masked word slides and slow durations are toned down here,
 * so all sections share one calm motion style.
 */
function calm(vars) {
  const v = { ...vars };
  const clamp = (n, m) => Math.max(-m, Math.min(m, n));
  if ('yPercent' in v) { delete v.yPercent; v.y = 14; v.autoAlpha = 0; }
  if ('xPercent' in v) { delete v.xPercent; v.autoAlpha = 0; }
  delete v.rotate; delete v.rotation; delete v.rotateX; delete v.rotateY;
  if (typeof v.y === 'number') v.y = clamp(v.y, 18);
  if (typeof v.x === 'number') v.x = clamp(v.x, 18);
  if (typeof v.scale === 'number') v.scale = Math.max(v.scale, 0.98);
  v.duration = Math.min(v.duration ?? 0.6, 0.6);
  if (typeof v.delay === 'number') v.delay = Math.min(v.delay, 0.15);
  if (typeof v.stagger === 'number') v.stagger = Math.min(v.stagger, 0.05);
  else if (v.stagger && typeof v.stagger === 'object') v.stagger = { ...v.stagger, each: Math.min(v.stagger.each ?? 0.05, 0.05) };
  if (v.ease && /expo|back/.test(v.ease)) v.ease = 'power2.out';
  if (v.scrollTrigger && !v.scrollTrigger.scrub) v.scrollTrigger = { ...v.scrollTrigger, start: 'top bottom' };
  return v;
}
/** Drop-in replacement for gsap.from() with explicit end values. */
export const reveal = (targets, vars) => gsap.fromTo(targets, ...split(calm(vars)));

export const EASE ={ out: 'power3.out', inOut: 'power2.inOut', soft: 'expo.out', back: 'back.out(1.6)' };
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isCoarse = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
export { gsap, ScrollTrigger, Flip };
