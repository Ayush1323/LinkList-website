import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Zap, Settings2 } from 'lucide-react';
import { SHORTCUTS } from '../../data/content';
import { Icon, Keys, SectionHeading } from '../../components/Common';
import { useGsap } from '../../hooks/useGsap';
import { reveal } from '../../animations/animationConfig';

const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  ['Ctrl', 'Alt', 'Space', 'Alt'],
];
const sig = (keys) => keys.join('+');
const letterOf = (keys) => keys[keys.length - 1];
const used = new Set(SHORTCUTS.map((s) => letterOf(s.keys)));
const imgSrc = (s) => `/assets/images/${s.img}.webp`;
const preload = (s) => { const i = new Image(); i.src = imgSrc(s); };

/**
 * Pick a shortcut (or press it on your keyboard): the keys light up and the preview shows what that key opens.
 */
export default function ShortcutsSection({ id = 'shortcuts', compact = false }) {
  const [sel, setSel] = useState(SHORTCUTS[0]);
  const lit = new Set(sel.keys);

  useEffect(() => {
    const onKey = (e) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const letter = e.code.startsWith('Key') ? e.code.slice(3) : null;
      const hit = SHORTCUTS.find((s) => letterOf(s.keys) === letter && s.keys.includes('Shift') === e.shiftKey);
      if (hit) setSel(hit);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    reveal(root.querySelector('[data-preview]'), { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: root.querySelector('[data-preview]'), start: 'top 85%' } });
    reveal(root.querySelectorAll('[data-k]'), { y: 10, autoAlpha: 0, stagger: { each: 0.01, from: 'random' }, duration: 0.5, scrollTrigger: { trigger: root.querySelector('[data-kb]'), start: 'top 92%' } });
    reveal(root.querySelectorAll('[data-sc]'), { x: 20, autoAlpha: 0, stagger: 0.04, duration: 0.6, scrollTrigger: { trigger: root.querySelector('[data-sclist]'), start: 'top 85%' } });
  });

  return (
    <section ref={ref} id={id} className="section section-light scroll-mt-20" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        {!compact && <SectionHeading id={`${id}-title`} eyebrow="Keyboard shortcuts" title="Your Workflow, One Shortcut Away." lead="Every tool has a key. Pick one - or press it right now - to see exactly what it opens." />}
        {compact && <h2 id={`${id}-title`} className="sr-only">Keyboard shortcuts</h2>}
        <div className={`${compact ? '' : 'mt-14'} grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10`}>
          {/* ---------- preview of the selected shortcut ---------- */}
          <div className="lg:sticky lg:top-24">
            <div data-preview className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgba(15,23,42,.45)] ring-1 ring-slate-200" aria-live="polite">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"><Icon name={sel.icon} size={20} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-bold leading-tight text-slate-900">{sel.tool}</p>
                  <p className={`mt-0.5 inline-flex items-center gap-1 text-[12.5px] font-semibold ${sel.default ? 'text-emerald-700' : 'text-slate-500'}`}>
                    {sel.default ? <Zap size={13} aria-hidden="true" /> : <Settings2 size={13} aria-hidden="true" />}{sel.note}
                  </p>
                </div>
                <Keys keys={sel.keys} />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1020]">
                <img key={sel.img} src={imgSrc(sel)} width="1600" height="1000" loading="lazy" decoding="async" className="sc-fade absolute inset-0 h-full w-full object-cover"
                  alt={`${sel.tool}: ${sel.what}`} />
              </div>
              <p className="px-5 py-4 text-[15.5px] leading-relaxed text-slate-600 sm:px-6"><b className="font-semibold text-slate-900">What it does - </b>{sel.what}</p>
            </div>

            {/* compact keyboard: the keys of the selected shortcut light up */}
            <div data-kb className="mx-auto mt-5 max-w-[560px] rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 p-2.5 shadow-xl shadow-slate-900/20 ring-1 ring-slate-700 sm:p-3" aria-hidden="true">
              <div className="space-y-1 sm:space-y-1.5">
                {ROWS.map((row, r) => (
                  <div key={r} className="flex gap-1 sm:gap-1.5" style={{ paddingLeft: r === 1 ? '3%' : 0 }}>
                    {row.map((k, i) => {
                      const on = lit.has(k);
                      const tool = used.has(k);
                      const grow = k === 'Space' ? 'flex-[5]' : k === 'Shift' ? 'flex-[1.8]' : k === 'Alt' || k === 'Ctrl' ? 'flex-[1.3]' : 'flex-1';
                      return (
                        <span key={k + i} data-k className={`${grow} grid h-7 min-w-0 place-items-center rounded-md text-[9px] font-semibold transition-colors duration-300 sm:h-9 sm:rounded-lg sm:text-[11px] ${on ? 'bg-gradient-to-b from-indigo-400 to-indigo-600 text-white shadow-[0_4px_16px_-2px_rgba(99,102,241,.9)]' : tool ? 'bg-slate-700 text-indigo-200 ring-1 ring-indigo-400/30' : 'bg-slate-700/50 text-slate-500'}`}>
                          {k === 'Space' ? '' : k}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ---------- all shortcuts ---------- */}
          <div>
            <ul data-sclist className="grid gap-1.5" aria-label="All shortcuts">
              {SHORTCUTS.map((s) => {
                const on = sig(s.keys) === sig(sel.keys);
                return (
                  <li key={sig(s.keys)} data-sc>
                    <button type="button" onClick={() => setSel(s)} onMouseEnter={() => { preload(s); setSel(s); }} onFocus={() => setSel(s)} aria-pressed={on}
                      className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${on ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25' : 'text-slate-700 hover:bg-white hover:shadow-sm'}`}>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${on ? 'bg-white/15 text-white' : 'bg-indigo-50 text-indigo-600'}`}><Icon name={s.icon} size={17} /></span>
                      <span className="min-w-0 flex-1 font-semibold">{s.tool}</span>
                      <span className={`shrink-0 whitespace-nowrap font-mono text-[12.5px] ${on ? 'text-indigo-100' : 'text-slate-500'}`}>{s.keys.join(' + ')}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex gap-3 rounded-2xl bg-indigo-50 p-4 text-[14px] leading-relaxed text-indigo-950 ring-1 ring-indigo-100">
              <Info size={18} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <p>Chrome lets an extension suggest only four global shortcuts (Alt+E, Alt+S, Alt+Shift+S, Alt+C). Assign any other at <code className="rounded bg-white px-1.5 py-0.5 text-[13px]">chrome://extensions/shortcuts</code>. Once any LinkLens tool is on, every key above switches straight to that tool. {!compact && <Link to="/shortcuts" className="font-semibold text-indigo-700 underline underline-offset-2">Full reference</Link>}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
