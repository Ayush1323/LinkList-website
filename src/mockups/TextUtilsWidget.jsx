import { useRef, useState } from 'react';
import { Copy, Undo2, Redo2, Trash2, Check, GripVertical } from 'lucide-react';
import { ACTIONS, findReplace, countWords } from '../lib/textUtils';
import { copyText } from '../lib/clipboard';

const SAMPLE = '  hover   discover   AND copy.   the  quick release notes   for aster edge regions.  ';

/** A working replica of the LinkLens Text Utils panel. Select part of the text to change only that part. */
export default function TextUtilsWidget({ style, compact = false }) {
  const [text, setText] = useState(SAMPLE);
  const [hist, setHist] = useState({ past: [], future: [] });
  const [find, setFind] = useState('');
  const [repl, setRepl] = useState('');
  const [mode, setMode] = useState('plain');
  const [msg, setMsg] = useState('');
  const ta = useRef(null);

  const commit = (next) => {
    if (next === text) return;
    setHist((h) => ({ past: [...h.past.slice(-49), text], future: [] }));
    setText(next);
  };
  const timer = useRef(0);
  const flash = (m) => { setMsg(m); clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(''), 1600); };

  const apply = (fn) => {
    const el = ta.current;
    const a = el ? el.selectionStart : 0;
    const b = el ? el.selectionEnd : 0;
    if (el && b > a) commit(text.slice(0, a) + fn(text.slice(a, b)) + text.slice(b));
    else commit(fn(text));
  };
  const undo = () => {
    if (!hist.past.length) return;
    setHist({ past: hist.past.slice(0, -1), future: [text, ...hist.future] });
    setText(hist.past[hist.past.length - 1]);
  };
  const redo = () => {
    if (!hist.future.length) return;
    const [next, ...rest] = hist.future;
    setHist({ past: [...hist.past, text], future: rest });
    setText(next);
  };
  const replaceAll = () => {
    const r = findReplace(text, find, repl, mode);
    if (r.error) return flash(r.error);
    commit(r.text);
    flash(`${r.count} replaced`);
  };
  const onCopy = async () => flash((await copyText(text)) ? 'Copied to clipboard' : 'Copy blocked by the browser');

  return (
    <div className="ll-panel" style={{ position: 'relative', ...style }} role="group" aria-label="Text Utilities demo">
      <div className="ll-panel-h"><span className="flex items-center gap-1.5"><GripVertical size={13} className="text-slate-400" />Text Utils</span>
        <span className="flex items-center gap-1">
          <button type="button" className="tu-icon" onClick={undo} disabled={!hist.past.length} aria-label="Undo"><Undo2 size={14} /></button>
          <button type="button" className="tu-icon" onClick={redo} disabled={!hist.future.length} aria-label="Redo"><Redo2 size={14} /></button>
          <button type="button" className="tu-icon" onClick={() => commit('')} aria-label="Clear"><Trash2 size={14} /></button>
        </span>
      </div>
      <div style={{ padding: 12 }}>
        <label className="sr-only" htmlFor="tu-text">Text to transform</label>
        <textarea id="tu-text" ref={ta} value={text} onChange={(e) => commit(e.target.value)} rows={compact ? 3 : 4} spellCheck={false}
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ACTIONS.map((a) => (
            <button key={a.id} type="button" onClick={() => apply(a.fn)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11.5px] font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700">{a.label}</button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-[1fr_1fr_auto] gap-1.5">
          <input aria-label="Find" placeholder="Find" value={find} onChange={(e) => setFind(e.target.value)} className="min-w-0 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] text-slate-800 outline-none focus:border-indigo-400" />
          <input aria-label="Replace with" placeholder="Replace" value={repl} onChange={(e) => setRepl(e.target.value)} className="min-w-0 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] text-slate-800 outline-none focus:border-indigo-400" />
          <button type="button" onClick={replaceAll} className="rounded-lg bg-indigo-600 px-3 text-[12px] font-semibold text-white hover:bg-indigo-500">Replace all</button>
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[11px]" role="radiogroup" aria-label="Find mode">
          {[['plain', 'Plain'], ['case', 'Match case'], ['regex', 'Regex']].map(([v, l]) => (
            <button key={v} type="button" role="radio" aria-checked={mode === v} onClick={() => setMode(v)} className={`rounded-md px-2 py-1 font-semibold ${mode === v ? 'bg-indigo-100 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'}`}>{l}</button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2 text-[11.5px] text-slate-500">
        <span aria-live="polite">{msg ? <span className="flex items-center gap-1 font-semibold text-emerald-600"><Check size={13} />{msg}</span> : `${countWords(text)} words · ${text.length} characters`}</span>
        <button type="button" onClick={onCopy} className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-700"><Copy size={12} />Copy</button>
      </div>
      <style>{`.tu-icon{display:grid;place-items:center;width:26px;height:26px;border-radius:7px;color:#475569}.tu-icon:hover:not(:disabled){background:#eef2ff;color:#4338ca}.tu-icon:disabled{opacity:.35}`}</style>
    </div>
  );
}
