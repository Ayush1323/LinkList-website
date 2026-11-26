import { useId, useState } from 'react';
import { Plus } from 'lucide-react';

/** Accessible accordion (button + region), one item open at a time. */
export default function Faq({ items, tone = 'light' }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  const light = tone === 'light';
  return (
    <div className={`divide-y ${light ? 'divide-slate-200 border-y border-slate-200' : 'divide-white/10 border-y border-white/10'}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const bid = `${base}-b${i}`; const pid = `${base}-p${i}`;
        return (
          <div key={it.q}>
            <h3>
              <button id={bid} type="button" aria-expanded={isOpen} aria-controls={pid} onClick={() => setOpen(isOpen ? -1 : i)}
                className={`flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold ${light ? 'text-slate-900' : 'text-white'}`}>
                {it.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-indigo-600 text-white' : light ? 'bg-slate-100 text-slate-600' : 'bg-white/10 text-slate-300'}`}><Plus size={16} aria-hidden="true" /></span>
              </button>
            </h3>
            <div id={pid} role="region" aria-labelledby={bid} className="faq-panel" data-open={isOpen}>
              <div><p className={`pb-6 pr-12 text-[15.5px] leading-relaxed ${light ? 'text-slate-600' : 'text-slate-400'}`}>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
