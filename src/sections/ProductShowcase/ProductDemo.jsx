import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { DEMO_TOOLS } from '../../data/tools';
import { Icon, Keys, SectionHeading } from '../../components/Common';
import SceneView from '../../mockups/SceneView';
import { gsap, Flip, reducedMotion, registerGsap } from '../../animations/animationConfig';

/**
 * "One Extension. Endless Possibilities." - pick a tool on the right, the simulated page on the left
 * shows it working. Text Utils and SEO Analyzer are fully interactive.
 */
export default function ProductDemo({ id = 'demo', heading = true }) {
  const [active, setActive] = useState(DEMO_TOOLS[0].id);
  const tool = DEMO_TOOLS.find((t) => t.id === active);
  const preview = useRef(null);
  const flipState = useRef(null);
  const list = useRef(null);

  const choose = (tid) => {
    if (tid === active) return;
    registerGsap();
    const bg = list.current?.querySelector('[data-flip-bg]');
    if (bg && !reducedMotion()) flipState.current = Flip.getState(bg);
    setActive(tid);
  };

  useLayoutEffect(() => {
    const bg = list.current?.querySelector('[data-flip-bg]');
    if (flipState.current && bg) {
      Flip.from(flipState.current, { targets: bg, duration: 0.5, ease: "power3.inOut" });
      flipState.current = null;
    }
    if (preview.current && !reducedMotion()) {
      gsap.fromTo(preview.current, { autoAlpha: 0, y: 14, scale: 0.985 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' });
      gsap.fromTo(preview.current.parentElement.querySelectorAll('[data-demo-copy] > *'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.5 });
    }
    // keep the active chip visible in the horizontal list on small screens
    // (scrolls only the chip strip sideways: scrollIntoView would also drag the whole page down to the demo)
    const strip = list.current;
    const btn = strip?.querySelector(`[data-tool="${active}"]`);
    if (btn && window.innerWidth < 1024 && strip.scrollWidth > strip.clientWidth) {
      const b = btn.getBoundingClientRect();
      const left = strip.scrollLeft + b.left - strip.getBoundingClientRect().left - (strip.clientWidth - b.width) / 2;
      strip.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  }, [active]);

  const onKey = (e) => {
    const i = DEMO_TOOLS.findIndex((t) => t.id === active);
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!next) return;
    e.preventDefault();
    const t = DEMO_TOOLS[(i + next + DEMO_TOOLS.length) % DEMO_TOOLS.length];
    choose(t.id);
    list.current.querySelector(`[data-tool="${t.id}"]`)?.focus();
  };

  return (
    <section id={id} className="section section-navy noise overflow-hidden" aria-labelledby="demo-title">
      <div aria-hidden="true" className="orb left-1/2 top-24 h-[420px] w-[720px] -translate-x-1/2 bg-indigo-700/25" />
      <div className="container-x relative">
        {heading && (
          <SectionHeading id="demo-title" eyebrow="Interactive demo" title="One Extension. Endless Possibilities." lead="Pick a tool and watch it work on a sample page. Text Utilities and the SEO Analyzer are live - try them." />
        )}
        {!heading && <h2 id="demo-title" className="sr-only">Interactive demo</h2>}

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <div className="order-2 min-w-0 lg:order-1">
            <div ref={preview}>
              <SceneView key={active} name={tool.scene} />
            </div>
            <div data-demo-copy className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-xl">
                <h3 className="text-xl font-bold text-white">{tool.headline}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{tool.description}</p>
              </div>
              <Link to={`/features#${tool.id}`} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-white">
                Learn more <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2">
            <div ref={list} role="tablist" aria-label="LinkLens tools" aria-orientation="vertical" onKeyDown={onKey}
              className="scrollbar-none -mx-[clamp(18px,4vw,40px)] flex gap-2 overflow-x-auto px-[clamp(18px,4vw,40px)] pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
              {DEMO_TOOLS.map((t) => {
                const on = t.id === active;
                return (
                  <button key={t.id} type="button" role="tab" data-tool={t.id} aria-selected={on} aria-controls="demo-panel" tabIndex={on ? 0 : -1} onClick={() => choose(t.id)}
                    className={`group relative flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors lg:w-full ${on ? 'border-indigo-400/40 text-white' : 'border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-slate-200'}`}>
                    {on && <span data-flip-bg data-flip-id="demo-bg" aria-hidden="true" className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/25 to-sky-500/10 ring-1 ring-inset ring-indigo-400/30" />}
                    <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-xl ${on ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/40' : 'bg-white/5 text-slate-300'}`}><Icon name={t.icon} size={17} /></span>
                    <span className="relative min-w-0">
                      <span className="block whitespace-nowrap text-[14.5px] font-semibold">{t.name}</span>
                      <span className="hidden text-[12.5px] text-slate-500 lg:block">{t.short}</span>
                    </span>
                    <span className="relative ml-auto hidden xl:block"><Keys keys={t.keys} size="sm" /></span>
                    {(t.scene === 'textUtils' || t.scene === 'seo') && <Sparkles size={13} className="relative text-sky-300" aria-label="interactive" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div id="demo-panel" className="sr-only" role="tabpanel" aria-live="polite">{tool.name}: {tool.description}</div>
      </div>
    </section>
  );
}
