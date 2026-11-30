import { MousePointer2, Layers, Copy, Check } from 'lucide-react';
import { SectionHeading } from '../../components/Common';
import { useGsap } from '../../hooks/useGsap';
import { gsap, reveal } from '../../animations/animationConfig';

/* Three small, original illustrations built from LinkLens UI pieces. */
function HoverArt() {
  return (
    <div className="relative h-40 overflow-hidden rounded-2xl bg-white p-5 ring-1 ring-slate-200">
      <div className="h-2.5 w-24 rounded bg-slate-200" />
      <div className="relative mt-4 inline-block">
        <div className="font-display text-[22px] font-extrabold leading-tight tracking-tight text-slate-900">Hover anything.</div>
        <span className="ll-hl" data-va-hl />
        <span className="ll-label" style={{ top: -26 }} data-va-hl>H2 HEADING</span>
      </div>
      <div className="mt-3 h-2 w-48 rounded bg-slate-100" /><div className="mt-2 h-2 w-40 rounded bg-slate-100" />
      <svg data-va-cursor className="absolute h-6 w-6" style={{ left: 150, top: 70 }} viewBox="0 0 26 26" aria-hidden="true"><path d="M4 2.5l17 8.2-7.4 2.3-2.6 7.6z" fill="#0b1226" stroke="#fff" strokeWidth="1.8" /></svg>
    </div>
  );
}
function UnderstandArt() {
  return (
    <div className="relative h-40 overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-slate-200">
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        {[['Font', 'Inter · 600'], ['Size', '16px · 1rem'], ['Margin', '24 · 0 · 24 · 0'], ['SEO score', '82 / 100']].map(([k, v]) => (
          <div key={k} data-va-row className="rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-100"><div className="text-slate-400">{k}</div><div className="font-semibold text-slate-800">{v}</div></div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center gap-2 text-[11px] font-semibold text-slate-600"><span className="ll-sw" style={{ background: '#4F46E5', margin: 0 }} />#4F46E5<span className="ml-auto rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-700">AA 6.3:1</span></div>
    </div>
  );
}
function CopyArt() {
  return (
    <div className="relative h-40 overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-slate-200">
      <div className="flex flex-wrap gap-1.5">
        {['Text', 'Link', 'Card', 'Section', 'Colour', 'Screenshot'].map((t) => <span key={t} data-va-chip className="ll-chip">{t}</span>)}
      </div>
      <div className="mt-3 rounded-xl bg-slate-50 p-2.5 font-mono text-[10.5px] leading-relaxed text-slate-600 ring-1 ring-slate-100">## Realtime Sync<br />Keep every client in sync…</div>
      <div className="ll-toast" style={{ right: 12, bottom: 12, position: 'absolute', padding: '7px 11px', fontSize: 11 }}><Check size={13} />Copied</div>
    </div>
  );
}

const ITEMS = [
  { icon: MousePointer2, title: 'Hover Anything', text: 'Discover website elements instantly. LinkLens outlines and names what is under your pointer.', Art: HoverArt },
  { icon: Layers, title: 'Understand Everything', text: 'Explore content, design, dimensions and SEO information - straight from the live page.', Art: UnderstandArt },
  { icon: Copy, title: 'Copy What Matters', text: 'Extract text, links, cards, sections and screenshots as plain text, rich text or Markdown.', Art: CopyArt },
];

export default function ValueProps() {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    reveal(root.querySelectorAll('[data-va-card]'), { y: 60, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: root.querySelector('[data-va-grid]'), start: 'top 82%' } });
    const c = root.querySelector('[data-va-cursor]');
    gsap.fromTo(c, { x: 60, y: 50 }, { x: 0, y: 0, duration: 1.4, ease: 'power2.inOut', repeat: -1, repeatDelay: 1.6, yoyo: true });
    gsap.fromTo(root.querySelectorAll('[data-va-hl]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, repeat: -1, repeatDelay: 2.7, yoyo: true, delay: 1.2 });
    reveal(root.querySelectorAll('[data-va-row]'), { autoAlpha: 0, y: 10, stagger: 0.12, duration: 0.6, scrollTrigger: { trigger: root.querySelector('[data-va-grid]'), start: 'top 70%' } });
    reveal(root.querySelectorAll('[data-va-chip]'), { scale: 0.6, autoAlpha: 0, stagger: 0.07, duration: 0.5, ease: 'back.out(2)', scrollTrigger: { trigger: root.querySelector('[data-va-grid]'), start: 'top 70%' } });
  });
  return (
    <section ref={ref} className="section section-light" aria-labelledby="value-title">
      <div className="container-x">
        <SectionHeading id="value-title" eyebrow="Why LinkLens" title="Stop Inspecting. Start Discovering." lead="DevTools are built for debugging. LinkLens is built for the moment you just want the text, the colour, the spacing or the SEO facts of what is in front of you." />
        <div data-va-grid className="mt-16 grid gap-6 md:grid-cols-3">
          {ITEMS.map(({ icon: I, title, text, Art }) => (
            <article key={title} data-va-card className="card-light group p-6 transition-transform duration-500 hover:-translate-y-1.5">
              <Art />
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100"><I size={19} aria-hidden="true" /></span>
                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
