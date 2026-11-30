import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, XCircle, GripVertical } from 'lucide-react';
import { gsap, reducedMotion } from '../animations/animationConfig';

/** Sample data for the fictional "aster.example" page. Illustrative only. */
const TABS = ['Overview', 'Headings', 'Status', 'Links', 'Images', 'Schema', 'Social', 'Resources'];
const ok = 'ok', warn = 'warn', bad = 'bad';
const Icon = ({ s }) => s === ok ? <CheckCircle2 size={13} className="shrink-0 text-emerald-600" /> : s === warn ? <AlertTriangle size={13} className="shrink-0 text-amber-500" /> : <XCircle size={13} className="shrink-0 text-rose-500" />;

function Gauge({ label, value, max, good }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="px-3.5 py-1.5">
      <div className="flex justify-between text-[11px] text-slate-500"><span>{label}</span><b className="text-slate-800">{value} chars</b></div>
      <div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className={`h-full rounded-full ${good ? 'bg-emerald-500' : 'bg-amber-400'}`} style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
const L = ({ s, k, v }) => <div className="flex items-center gap-2 px-3.5 py-[5px] text-[11.5px] text-slate-600"><Icon s={s} /><span className="flex-1">{k}</span><b className="max-w-[55%] truncate text-right font-semibold text-slate-800">{v}</b></div>;

const CONTENT = {
  Overview: () => (<>
    <Gauge label="Title" value={52} max={70} good />
    <Gauge label="Description" value={168} max={160} />
    <L s={ok} k="Canonical" v="aster.example/platform" />
    <L s={ok} k="Meta robots" v="index, follow" />
    <L s={ok} k="Language · Viewport" v="en · width=device-width" />
    <L s={warn} k="hreflang" v="Not specified" />
    <div className="mx-3.5 mt-1.5 grid grid-cols-5 gap-1 text-center text-[10px] text-slate-500">
      {[['LCP', '1.9 s', ok], ['INP', '120 ms', ok], ['CLS', '0.02', ok], ['FCP', '1.1 s', ok], ['TTFB', '640 ms', warn]].map(([k, v, s]) => (
        <div key={k} className={`rounded-lg py-1.5 ${s === ok ? 'bg-emerald-50' : 'bg-amber-50'}`}><div className="font-semibold">{k}</div><div className="text-[11px] font-bold text-slate-800">{v}</div></div>
      ))}
    </div>
  </>),
  Headings: () => (<div className="px-3.5 py-1 font-mono text-[11px] leading-[1.9] text-slate-700">
    {[[1, 'Infrastructure that stays out of your way'], [2, 'Everything you need to ship'], [3, 'Edge Functions'], [3, 'Realtime Sync'], [3, 'Calm Alerts'], [2, 'Built for teams that ship daily'], [4, 'Skipped level: H2 → H4']].map(([l, t], i) => (
      <div key={i} style={{ paddingLeft: (l - 1) * 14 }} className={l === 4 ? 'text-amber-600' : ''}><b className="mr-2 text-indigo-600">H{l}</b>{t}</div>
    ))}
    <div className="mt-1 font-sans text-[11px] text-slate-500">1 × H1 · 1 issue · Copy as Markdown</div>
  </div>),
  Status: () => (<>
    <L s={ok} k="HTTP status" v="200 OK" />
    <L s={ok} k="Indexable" v="Yes" />
    <L s={ok} k="X-Robots-Tag" v="Not set" />
    <L s={ok} k="Strict-Transport-Security" v="max-age=31536000" />
    <L s={warn} k="Content-Security-Policy" v="Missing" />
    <L s={ok} k="Response time" v="412 ms" />
  </>),
  Links: () => (<>
    <div className="mx-3.5 my-1.5 grid grid-cols-4 gap-1 text-center text-[10px] text-slate-500">
      {[['Internal', 38], ['External', 9], ['Nofollow', 2], ['Sponsored', 0]].map(([k, v]) => <div key={k} className="rounded-lg bg-slate-50 py-1.5"><div>{k}</div><div className="text-[13px] font-bold text-slate-800">{v}</div></div>)}
    </div>
    <L s={warn} k='Weak anchor text' v='"click here" × 2' />
    <L s={ok} k="/docs/getting-started" v="200" />
    <L s={bad} k="/blog/old-pricing" v="404" />
    <L s={ok} k="github.com/aster" v="200" />
  </>),
  Images: () => (<>
    <L s={bad} k="hero-dashboard.png" v="No alt text" />
    <L s={warn} k="team.jpg" v="1.4 MB · oversized" />
    <L s={warn} k="logo-strip.svg" v="Missing width / height" />
    <L s={ok} k="edge-map.webp" v="alt ✓ · 84 KB" />
    <L s={ok} k="12 more images" v="OK" />
  </>),
  Schema: () => (<>
    <L s={ok} k="JSON-LD · Organization" v="valid" />
    <L s={warn} k="JSON-LD · Product" v="missing: offers" />
    <L s={ok} k="Microdata" v="none" />
    <L s={ok} k="RDFa" v="none" />
  </>),
  Social: () => (<div className="px-3.5 py-1.5">
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <div className="h-20 bg-gradient-to-br from-indigo-200 via-sky-200 to-violet-200" />
      <div className="p-2.5"><div className="text-[10px] uppercase text-slate-400">aster.example</div><div className="text-[12.5px] font-bold text-slate-800">Aster - calm infrastructure</div><div className="text-[11px] text-slate-500">Deploy, scale and observe every service…</div></div>
    </div>
    <div className="mt-1.5 text-[11px] text-slate-500">og:image 1200 × 630 · 7 Open Graph tags · 4 Twitter tags</div>
  </div>),
  Resources: () => (<>
    <L s={ok} k="Requests" v="64" />
    <L s={ok} k="Transfer size" v="1.1 MB" />
    <L s={warn} k="Third parties" v="5 domains" />
    <L s={warn} k="Render-blocking" v="2 stylesheets" />
  </>),
};

export default function SeoWidget({ style, initialTab = 'Overview' }) {
  const [tab, setTab] = useState(initialTab);
  const ring = useRef(null);
  const num = useRef(null);
  const SCORE = 82;
  useEffect(() => {
    const C = 2 * Math.PI * 22;
    if (!ring.current) return;
    if (reducedMotion()) { ring.current.style.strokeDashoffset = C * (1 - SCORE / 100); num.current.textContent = SCORE; return; }
    const o = { v: 0 };
    const t = gsap.to(o, { v: SCORE, duration: 1.6, ease: 'power3.out', delay: 0.3, onUpdate: () => {
      if (!ring.current) return;
      ring.current.style.strokeDashoffset = C * (1 - o.v / 100);
      num.current.textContent = Math.round(o.v);
    } });
    return () => t.kill();
  }, []);
  const Body = CONTENT[tab];
  const onKey = (e) => {
    const i = TABS.indexOf(tab);
    if (e.key === 'ArrowRight' || e.key === ']') { e.preventDefault(); setTab(TABS[(i + 1) % TABS.length]); }
    if (e.key === 'ArrowLeft' || e.key === '[') { e.preventDefault(); setTab(TABS[(i + TABS.length - 1) % TABS.length]); }
  };
  return (
    <div className="ll-panel flex flex-col" style={{ position: 'absolute', ...style }} role="group" aria-label="SEO Analyzer demo">
      <div className="ll-panel-h"><span className="flex items-center gap-1.5"><GripVertical size={13} className="text-slate-400" />SEO Analyzer</span><span className="ll-chip">aster.example/platform</span></div>
      <div className="flex items-center gap-3 px-3.5 py-2.5">
        <svg width="56" height="56" viewBox="0 0 56 56" aria-label={`SEO score ${SCORE} out of 100`} role="img">
          <circle cx="28" cy="28" r="22" fill="none" stroke="#eef2ff" strokeWidth="6" />
          <circle ref={ring} cx="28" cy="28" r="22" fill="none" stroke="url(#sg)" strokeWidth="6" strokeLinecap="round" transform="rotate(-90 28 28)" strokeDasharray={2 * Math.PI * 22} strokeDashoffset={2 * Math.PI * 22} />
          <defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stopColor="#6366f1" /><stop offset="1" stopColor="#38bdf8" /></linearGradient></defs>
          <text ref={num} x="28" y="33" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0b1226" fontFamily="Manrope Variable, sans-serif">0</text>
        </svg>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Fix first</div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-slate-700"><Icon s={bad} />1 image without alt text</div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-slate-700"><Icon s={bad} />1 broken internal link (404)</div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-slate-700"><Icon s={warn} />Description is 8 characters too long</div>
        </div>
      </div>
      <div className="scrollbar-none flex gap-0.5 overflow-x-auto border-y border-slate-100 px-2 py-1.5" role="tablist" aria-label="SEO tabs" onKeyDown={onKey}>
        {TABS.map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} tabIndex={tab === t ? 0 : -1} onClick={() => setTab(t)}
            className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold transition ${tab === t ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'}`}>{t}</button>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-auto py-1.5" role="tabpanel" aria-label={tab}><Body /></div>
      <div className="flex justify-between border-t border-slate-100 px-3.5 py-2 text-[10.5px] text-slate-500"><span>H1 1 · H2 2 · H3 3 · Links 47 · Images 16</span><span className="font-semibold text-indigo-600">robots.txt · sitemap</span></div>
    </div>
  );
}
