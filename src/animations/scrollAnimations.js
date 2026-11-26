import { gsap, ScrollTrigger, reveal } from './animationConfig';

/** Split feature row: copy slides in from its side, the visual rises with a soft parallax. */
export function featureRow(root, { reduced, reverse }) {
  if (reduced) return;
  const copy = root.querySelector('[data-fc]');
  const visual = root.querySelector('[data-fv]');
  reveal(copy, { x: reverse ? 40 : -40, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 78%' } });
  reveal(copy.querySelectorAll('li'), { x: -12, autoAlpha: 0, stagger: 0.08, duration: 0.6, delay: 0.25, scrollTrigger: { trigger: root, start: 'top 78%' } });
  reveal(visual, { y: 70, autoAlpha: 0, scale: 0.96, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 80%' } });
  gsap.to(visual, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
}

/** Image/visual mask reveal: the clip opens as the block scrolls in. */
export function maskReveal(el, { reduced }) {
  if (reduced) return;
  gsap.fromTo(el, { clipPath: 'inset(18% 12% 18% 12% round 32px)', scale: 0.94 }, {
    clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 30%', scrub: 0.6 },
  });
}

/** Pinned horizontal scroller on large screens; stacked cards elsewhere. Returns a cleanup. */
export function horizontalScroll(section, track, { reduced }) {
  if (reduced) return () => {};
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const distance = () => track.scrollWidth - track.parentElement.clientWidth;
    const tween = gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    const bar = section.querySelector('[data-hprogress]');
    if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: tween.scrollTrigger ? { trigger: section, start: 'top top', end: () => `+=${distance()}`, scrub: true } : undefined });
  });
  mm.add('(max-width: 1023px)', () => {
    reveal(track.children, { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.9, scrollTrigger: { trigger: track, start: 'top 85%' } });
  });
  return () => mm.revert();
}

/** Highlights words of a paragraph as you scroll through it. */
export function scrubHighlight(el, { reduced }) {
  if (reduced) return;
  const words = el.querySelectorAll('[data-hw]');
  gsap.fromTo(words, { opacity: 0.18 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
}

export const refresh = () => ScrollTrigger.refresh();
