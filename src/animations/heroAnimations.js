import { gsap, split } from './animationConfig';

/** Hero entrance: a quick, calm fade-up of the copy and the product preview. Plus a gentle idle float on the chips. */
export function heroIntro(root, { reduced }) {
  if (reduced) return;
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  tl.fromTo(root.querySelectorAll('[data-h-eyebrow], h1, [data-h-fade]'), ...split({ y: 14, opacity: 0, duration: 0.6, stagger: 0.06 }), 0.05)
    .fromTo(root.querySelector('[data-h-visual]'), ...split({ y: 24, autoAlpha: 0, duration: 0.7 }), 0.25)
    .fromTo(root.querySelectorAll('[data-chip]'), ...split({ autoAlpha: 0, y: 8, duration: 0.5, stagger: 0.08 }), 0.6);

  root.querySelectorAll('[data-chip]').forEach((el, i) => {
    gsap.to(el, { y: i % 2 ? 6 : -6, duration: 3 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.2 + i * 0.2 });
  });
  return undefined;
}

/** Kept for API compatibility: the hero no longer fades out while scrolling (it made the copy hard to read). */
export function heroScroll() {}
