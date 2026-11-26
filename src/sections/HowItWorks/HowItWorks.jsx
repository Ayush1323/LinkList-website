import { STEPS } from '../../data/content';
import { Icon, SectionHeading } from '../../components/Common';
import { useGsap } from '../../hooks/useGsap';
import { gsap, split } from '../../animations/animationConfig';

/** Horizontal animated timeline on desktop, vertical on mobile. */
export default function HowItWorks({ id = 'how-it-works' }) {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add({ desk: '(min-width: 768px)', mob: '(max-width: 767px)' }, (c) => {
      const line = root.querySelector('[data-line]');
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector('[data-steps]'), start: 'top 75%' } });
      tl.fromTo(line, c.conditions.desk ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 }, { scaleX: 1, scaleY: 1, duration: 1.6, ease: 'power2.inOut' });
      root.querySelectorAll('[data-step-card]').forEach((el, i) => {
        tl.fromTo(el.querySelector('[data-dot]'), ...split({ scale: 0, duration: 0.5, ease: 'back.out(2.2)' }), 0.25 + i * 0.5)
          .fromTo(el.querySelectorAll('[data-sc-body] > *'), ...split({ y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.6 }), 0.35 + i * 0.5);
      });
    });
    return () => mm.revert();
  });
  return (
    <section ref={ref} id={id} className="section section-navy scroll-mt-20 overflow-hidden" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <SectionHeading id={`${id}-title`} eyebrow="How it works" title="Three Steps. Zero Complexity." lead="No account, no setup wizard. Install, hover, copy." />
        <div data-steps className="relative mt-16 md:mt-20">
          <div data-line aria-hidden="true" className="absolute left-[27px] top-0 h-full w-0.5 origin-top bg-gradient-to-b from-indigo-500 via-sky-400 to-violet-400 md:left-[8%] md:right-[8%] md:top-[27px] md:h-0.5 md:w-auto md:origin-left md:bg-gradient-to-r" />
          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((s) => (
              <li key={s.n} data-step-card className="relative flex gap-6 md:flex-col md:items-center md:text-center">
                <span data-dot className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-[0_0_0_6px_#0a1020,0_12px_30px_-6px_rgba(99,102,241,.8)]">
                  <Icon name={s.icon} size={24} />
                </span>
                <div data-sc-body>
                  <p className="font-mono text-sm text-indigo-300">{s.n}</p>
                  <h3 className="mt-1 text-2xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-[15.5px] leading-relaxed text-slate-400 md:mx-auto">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
