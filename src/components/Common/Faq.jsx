import { useEffect, useId, useState } from 'react';
import { Plus } from 'lucide-react';

/**
 * Accessible accordion (button + region), one item open at a time.
 * tone: 'light' | 'dark' (divided list) or 'cards' (each question in its own dark card).
 * `resetKey` re-opens the first item whenever it changes (e.g. after filtering).
 */
export default function Faq({ items, tone = 'light', resetKey }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  useEffect(() => { setOpen(0); }, [resetKey]);
  const light = tone === 'light';
  const cards = tone === 'cards';
  return (
    <div className={cards ? 'grid gap-3' : `divide-y ${light ? 'divide-slate-200 border-y border-slate-200' : 'divide-white/10 border-y border-white/10'}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const bid = `${base}-b${i}`; const pid = `${base}-p${i}`;
        return (
          <div key={it.q} className={cards ? `rounded-2xl border transition-colors duration-300 ${isOpen ? 'border-indigo-400/40 bg-gradient-to-b from-indigo-500/[0.09] to-white/[0.02]' : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]'}` : undefined}>
            <h3 className="font-sans tracking-normal">
              <button id={bid} type="button" aria-expanded={isOpen} aria-controls={pid} onClick={() => setOpen(isOpen ? -1 : i)}
                className={`flex w-full items-center justify-between gap-6 text-left text-[16.5px] font-semibold leading-snug ${cards ? 'rounded-2xl px-5 py-5 sm:px-6' : 'py-5'} ${light ? 'text-slate-900' : 'text-white'}`}>
                {it.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-indigo-600 text-white' : light ? 'bg-slate-100 text-slate-600' : 'bg-white/10 text-slate-300'}`}><Plus size={16} aria-hidden="true" /></span>
              </button>
            </h3>
            <div id={pid} role="region" aria-labelledby={bid} className="faq-panel" data-open={isOpen}>
              <div><p className={`pr-12 text-[15.5px] leading-relaxed ${cards ? 'px-5 pb-6 sm:px-6' : 'pb-6'} ${light ? 'text-slate-600' : 'text-slate-300'}`}>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
