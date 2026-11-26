import { gsap, split } from './animationConfig';

/** Hero entrance: masked headline words, copy, CTAs, then the browser rising in. Plus idle floating + pointer parallax. */
export function heroIntro(root, { reduced }) {
  if (reduced) return;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.fromTo(root.querySelectorAll('[data-h-eyebrow]'), ...split({ y: 16, autoAlpha: 0, duration: 0.8 }), 0.15)
    .fromTo(root.querySelectorAll('h1 .word > span'), ...split({ yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.06 }), 0.2)
    .fromTo(root.querySelectorAll('[data-h-fade]'), ...split({ y: 22, autoAlpha: 0, duration: 0.9, stagger: 0.08 }), 0.55)
    .fromTo(root.querySelector('[data-h-visual]'), ...split({ y: 80, rotateX: 14, scale: 0.94, autoAlpha: 0, duration: 1.5, transformPerspective: 1400, transformOrigin: '50% 0%' }), 0.55)
    .fromTo(root.querySelectorAll('[data-chip]'), ...split({ scale: 0.6, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(1.8)' }), 1.3);

  // gentle idle float on the chips
  root.querySelectorAll('[data-chip]').forEach((el, i) => {
    gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 + i * 0.2 });
  });

  // slow gradient orbs
  root.querySelectorAll('[data-orb]').forEach((el, i) => {
    gsap.to(el, { xPercent: i ? -18 : 14, yPercent: i ? 12 : -10, duration: 9 + i * 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });

  // pointer parallax on fine pointers only
  if (window.matchMedia('(pointer: fine)').matches) {
    const layers = [...root.querySelectorAll('[data-depth]')].map((el) => ({
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }),
      d: +el.dataset.depth,
    }));
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d); });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }
  return undefined;
}

/** As you scroll past the hero, the browser flattens and the copy drifts up. */
export function heroScroll(root, { reduced }) {
  if (reduced) return;
  gsap.to(root.querySelector('[data-h-copy]'), { yPercent: -12, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } });
}
