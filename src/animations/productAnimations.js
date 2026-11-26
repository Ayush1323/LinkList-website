import { gsap, registerGsap, reducedMotion, EASE } from './animationConfig';

/**
 * Generic "product scene" timeline.
 *
 * A scene is plain markup with:
 *   [data-step="n"]       things that appear at step n (outline, toolbar, panel, toast ...)
 *   [data-until="n"]      (optional, on the same element) it fades out again when step n starts
 *   [data-cursor-to="n"]  where the animated cursor goes before step n appears
 *   [data-cursor] [data-ripple]  the cursor + click ripple
 * Coordinates live in the stage's design space, so the same timeline works at every screen size.
 *
 * `still` renders the finished state without motion (used for rendered images and reduced motion).
 * Returns { tl, kill }.
 */
export function playScene(root, { loop = true, still = false, gap = 1.1, startDelay = 0.4, hold = 2.6 } = {}) {
  registerGsap();
  const stage = root.closest('.stage-inner') || root;
  const all = [...root.querySelectorAll('[data-step]')];
  const steps = [...new Set(all.map((e) => +e.dataset.step))].sort((a, b) => a - b);
  const cursor = root.querySelector('[data-cursor]');
  const ripple = root.querySelector('[data-ripple]');
  const noop = { tl: null, kill() {} };

  const designW = stage.offsetWidth || 1;
  const toLocal = (el, fx = 0.5, fy = 0.5) => {
    const sr = stage.getBoundingClientRect();
    const k = sr.width / designW || 1;
    const r = el.getBoundingClientRect();
    return { x: (r.left - sr.left + r.width * fx) / k, y: (r.top - sr.top + r.height * fy) / k };
  };

  // Static state "as of step N" (still === true or reduced motion: everything that stays visible at the end).
  if (still || reducedMotion()) {
    const N = typeof still === 'number' ? still : Infinity;
    all.forEach((el) => {
      const s = +el.dataset.step;
      const u = el.dataset.until ? +el.dataset.until : Infinity;
      gsap.set(el, { autoAlpha: s <= N && (u === Infinity || u > N) ? 1 : 0 });
    });
    if (cursor) {
      const targetStep = [...steps].reverse().find((n) => n <= N && root.querySelector(`[data-cursor-to="${n}"]`));
      if (typeof still === 'number' && targetStep) {
        const p = toLocal(root.querySelector(`[data-cursor-to="${targetStep}"]`), 0.62, 0.55);
        gsap.set(cursor, { x: p.x, y: p.y, autoAlpha: 1 });
      } else gsap.set(cursor, { autoAlpha: 0 });
    }
    return noop;
  }
  if (!steps.length) return noop;

  gsap.set(all, { autoAlpha: 0 });
  const first = root.querySelector('[data-cursor-to]');
  const start = first ? toLocal(first, -0.35, 1.9) : { x: 40, y: 40 };
  if (cursor) gsap.set(cursor, { x: start.x, y: start.y, autoAlpha: 0, scale: 1 });

  const tl = gsap.timeline({ repeat: loop ? -1 : 0, repeatDelay: 0.5, delay: startDelay, defaults: { ease: EASE.out } });
  steps.forEach((n, i) => {
    const target = root.querySelector(`[data-cursor-to="${n}"]`);
    const els = root.querySelectorAll(`[data-step="${n}"]`);
    const leaving = root.querySelectorAll(`[data-until="${n}"]`);
    if (leaving.length) tl.to(leaving, { autoAlpha: 0, duration: 0.3 }, '>');
    if (cursor && target) {
      const p = toLocal(target, 0.3 + (i % 3) * 0.14, 0.55);
      tl.to(cursor, { autoAlpha: 1, duration: 0.2 }, '>').to(cursor, { x: p.x, y: p.y, duration: 0.95, ease: EASE.inOut }, '<');
      if (ripple) {
        tl.set(ripple, { x: p.x + 3, y: p.y + 3, scale: 0.4, autoAlpha: 0.9 })
          .to(ripple, { scale: 2.6, autoAlpha: 0, duration: 0.55 }, '<')
          .to(cursor, { scale: 0.85, duration: 0.09, yoyo: true, repeat: 1 }, '<');
      }
    }
    tl.fromTo(els, { autoAlpha: 0, y: 8, scale: 0.985 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.07 }, '<0.12').to({}, { duration: gap });
  });
  tl.to({}, { duration: hold });
  if (loop) tl.to([...all, cursor].filter(Boolean), { autoAlpha: 0, duration: 0.45 });
  return { tl, kill: () => tl.kill() };
}

/** Pause a scene while it is off-screen (saves CPU on long pages). */
export function pauseWhenHidden(el, tl) {
  if (!tl || !('IntersectionObserver' in window)) return () => {};
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.resume() : tl.pause()), { threshold: 0.15 });
  io.observe(el);
  return () => io.disconnect();
}
