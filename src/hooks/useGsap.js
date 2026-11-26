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
 */
export function useGsap(setup, deps = []) {
  const scope = useRef(null);
  useLayoutEffect(() => {
    registerGsap();
    suspendTransitions();
    const ctx = gsap.context(() => setup(scope.current, { reduced: reducedMotion() }), scope);
    return () => { suspendTransitions(); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return scope;
}
