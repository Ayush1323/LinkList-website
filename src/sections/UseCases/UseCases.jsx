import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { AUDIENCES } from '../../data/content';
import { SectionHeading } from '../../components/Common';
import { useGsap } from '../../hooks/useGsap';
import { gsap, reveal } from '../../animations/animationConfig';

/* One small original visual per audience. */
const ART = {
  designers: () => (
    <div className="flex h-full items-center gap-4 p-5">
      <div className="font-display text-5xl font-extrabold text-slate-900">Aa</div>
      <div className="grid flex-1 gap-1.5">
        {[['#6366F1', 'Indigo'], ['#38BDF8', 'Sky'], ['#0B1226', 'Ink']].map(([c, n]) => (
          <div key={c} className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200"><span className="h-4 w-4 rounded" style={{ background: c }} />{c}<span className="ml-auto text-slate-400">{n}</span></div>
        ))}
      </div>
    </div>
  ),
  developers: () => (
    <pre className="h-full overflow-hidden p-5 font-mono text-[11.5px] leading-[1.7] text-slate-600"><span className="text-violet-600">&lt;a</span> <span className="text-sky-700">href</span>=<span className="text-emerald-700">"/changelog"</span>{'\n'}   <span className="text-sky-700">target</span>=<span className="text-emerald-700">"_blank"</span>{'\n'}   <span className="text-sky-700">rel</span>=<span className="text-emerald-700">"noopener noreferrer"</span><span className="text-violet-600">&gt;</span>{'\n'}  Read the changelog{'\n'}<span className="text-violet-600">&lt;/a&gt;</span></pre>
  ),
  seo: () => (
    <div className="flex h-full items-center gap-4 p-5">
      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full text-lg font-extrabold text-slate-900" style={{ background: 'conic-gradient(#6366f1 0 82%, #e2e8f0 0)' }}><span className="grid h-12 w-12 place-items-center rounded-full bg-white">82</span></div>
      <div className="grid flex-1 gap-1 font-mono text-[11px] text-slate-600">
        <div><b className="text-indigo-600">H1</b> Platform</div><div className="pl-3"><b className="text-indigo-600">H2</b> Features</div><div className="pl-6"><b className="text-indigo-600">H3</b> Realtime Sync</div><div className="text-amber-600"><b>H4</b> skipped level</div>
      </div>
    </div>
  ),
  writers: () => (
    <div className="h-full p-5 font-mono text-[11.5px] leading-[1.7] text-slate-600">
      <div className="font-bold text-slate-900">## Built for teams that ship daily</div>
      <div>Aster gives every engineer the same calm view…</div>
      <div>- **Realtime sync** - conflict-free updates</div>
      <div>- **Calm alerts** - one alert per incident</div>
    </div>
  ),
  qa: () => (
    <div className="relative h-full p-5">
      <div className="grid gap-1.5">{[0, 1, 2].map((i) => <div key={i} className="h-6 rounded-md bg-white ring-1 ring-slate-200" />)}</div>
      <span className="absolute left-3 top-4 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">1</span>
      <span className="absolute left-3 top-[52px] grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">2</span>
      <div className="absolute right-6 top-[44px] h-8 w-28 rounded-md ring-2 ring-rose-500" />
      <div className="absolute bottom-4 left-5 rounded-md bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-700">margin 24 · padding 16</div>
    </div>
  ),
  researchers: () => (
    <div className="grid h-full content-center gap-1.5 p-5">
      {[['Card', 'Realtime Sync - Keep every…'], ['Section', '## Built for teams…'], ['Text', 'Edge regions are now…']].map(([t, v], i) => (
        <div key={t} className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[11px] ring-1 ring-slate-200" style={{ marginLeft: i * 8 }}><span className="ll-chip" style={{ padding: '2px 7px' }}>{t}</span><span className="truncate text-slate-600">{v}</span></div>
      ))}
    </div>
  ),
};

export default function UseCases({ id = 'use-cases', detailed = false }) {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    reveal(root.querySelectorAll('[data-uc]'), { y: 50, autoAlpha: 0, duration: 0.9, stagger: { each: 0.08, grid: 'auto', from: 'start' }, ease: 'expo.out', scrollTrigger: { trigger: root.querySelector('[data-ucgrid]'), start: 'top 82%' } });
  });
  return (
    <section ref={ref} id={id} className="section section-light scroll-mt-20" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <SectionHeading id={`${id}-title`} eyebrow="Who is it for" title="Built for People Who Work on the Web." lead="Different jobs, same problem: the information is right there on the page. LinkLens gets it out." />
        <div data-ucgrid className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((a) => {
            const Art = ART[a.id];
            return (
              <article key={a.id} id={detailed ? a.id : undefined} data-uc className="card-light group flex scroll-mt-28 flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(79,70,229,.45)]">
                <div className="h-40 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-indigo-50/60"><Art /></div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-slate-900">{a.name}</h3>
                  <p className="mt-2 text-slate-600">{a.line}</p>
                  {detailed && <p className="mt-3 text-[15px] leading-relaxed text-slate-500">{a.detail}</p>}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {a.tools.map((t) => <li key={t} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"><Check size={12} aria-hidden="true" />{t}</li>)}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
        {!detailed && <div className="mt-10 text-center"><Link to="/use-cases" className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 hover:text-indigo-900">See every use case <ArrowUpRight size={16} aria-hidden="true" /></Link></div>}
      </div>
    </section>
  );
}
