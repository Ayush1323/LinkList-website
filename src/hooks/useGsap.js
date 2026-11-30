import { useLayoutEffect, useRef } from 'react';
import { gsap, registerGsap, reducedMotion } from '../animations/animationConfig';

/**
 * Pauses every CSS transition on the page until the next paint.
 *
 * GSAP `from()` tweens read an element's *current computed* style as their end value. If an element also has a
 * CSS transition (e.g. `transition-all`) and was just reset by a revert, the browser is mid-transition and GSAP
 * would record the wrong end value (opacity 0 → 0: the element never appears). This happens on every React
 * StrictMode remount in development and on fast route changes, so setup and teardown always run with
 * transitions suspended.
 */
let frame = 0;
export function suspendTransitions() {
  const root = document.documentElement;
  root.classList.add('gsap-setup');
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => root.classList.remove('gsap-setup')); });
}

/**
 * Runs `setup(root, { reduced })` inside a gsap.context scoped to the returned ref.
 * Everything created inside (tweens, timelines, ScrollTriggers) is reverted on unmount,
 * so navigating between pages never leaks animations or triggers.
 *
 * Performance:
 *  - `lazy` (default): the setup only runs once the element is about one screen away. Creating every
 *    ScrollTrigger on load made the browser re-layout the whole page dozens of times in a row (a ~2 s freeze
 *    on slower laptops); now each section pays its small cost just before it is needed.
 *    Pass `{ lazy: false }` for content that is visible on load (hero, page headers).
 *  - Endless loops (repeat: -1) created by the setup are paused while the element is off-screen.
 */
export function useGsap(setup, deps = [], { lazy = true } = {}) {
  const scope = useRef(null);
  useLayoutEffect(() => {
    registerGsap();
    const el = scope.current;
    let ctx = null;
    let loopsIO = null;

    const run = () => {
      suspendTransitions();
      ctx = gsap.context(() => setup(el, { reduced: reducedMotion() }), scope);
      // pause endless loops while off-screen
      const loops = ctx.getTweens().filter((t) => t.repeat() === -1 && !t.scrollTrigger);
      if (loops.length && el && 'IntersectionObserver' in window) {
        loopsIO = new IntersectionObserver(([e]) => loops.forEach((t) => (e.isIntersecting ? t.resume() : t.pause())), { rootMargin: '100px 0px' });
        loopsIO.observe(el);
      }
    };

    let startIO = null;
    // already on screen at mount (hero, page header, a section you reloaded into): set up now, so it never flashes
    const onScreen = el && el.getBoundingClientRect().top < window.innerHeight;
    if (!lazy || onScreen || !el || !('IntersectionObserver' in window)) run();
    else {
      startIO = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        startIO.disconnect();
        startIO = null;
        run();
      }, { rootMargin: '100% 0px' });
      startIO.observe(el);
    }

    return () => {
      if (startIO) startIO.disconnect();
      if (loopsIO) loopsIO.disconnect();
      if (ctx) { suspendTransitions(); ctx.revert(); }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return scope;
}
