import { Copy, Eye, FileText, LayoutPanelTop, Rows3, ExternalLink, Pencil, MoveUpRight, Square, Circle, Highlighter, Type, Hash, Droplets, Eraser, Undo2, Redo2, Download, Save, MousePointer2, Minus } from 'lucide-react';
import { Cursor, Hl, Toast, Row, Panel } from './Ui';
import TextUtilsWidget from './TextUtilsWidget';
import SeoWidget from './SeoWidget';

export const SCENE_W = 760;
export const SCENE_H = 470;

/* A small fictional website ("Aster") used as the page LinkLens works on. It is clearly not a real company. */
export function SiteNav({ compact }) {
  return (
    <div className="ws-nav" style={compact ? { padding: '14px 28px' } : undefined}>
      <span className="ws-brand"><i />Aster</span>
      <span className="flex gap-6"><span>Platform</span><span>Pricing</span><span>Docs</span><span>Changelog</span></span>
      <span className="ws-cta">Start free</span>
    </div>
  );
}

export function Toolbar({ step, until, style, active }) {
  const items = [
    [Copy, 'Copy Text'], [FileText, 'Copy Element'], [LayoutPanelTop, 'Copy Card'], [Rows3, 'Copy Section'],
  ];
  return (
    <div className="ll-toolbar" data-step={step} data-until={until} style={style}>
      {items.map(([I, l], i) => (
        <button key={l} type="button" tabIndex={-1} className={active === i ? 'on' : ''}><I size={13} />{l}</button>
      ))}
      <button type="button" tabIndex={-1} aria-label="Preview"><Eye size={13} /></button>
    </div>
  );
}

/* ---------------------------------------------------------------- Text Picker */
function TextPicker() {
  return (
    <div className="ws">
      <SiteNav compact />
      <div style={{ padding: '54px 56px 0' }}>
        <span className="ws-tag">New · Edge regions</span>
        <Hl step={1} label="H1 HEADING" style={{ marginTop: 40, width: 560 }}>
          <div className="ws-h" style={{ fontSize: 44, lineHeight: 1.06, fontWeight: 800 }}>Infrastructure that stays out of your way.</div>
          <Toolbar step={1} until={3} active={0} style={{ left: -8, top: 'calc(100% + 14px)' }} />
        </Hl>
        <Hl step={3} label="PARAGRAPH" style={{ marginTop: 72, width: 520 }}>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: '#475569' }}>Deploy, scale and observe every service from one calm dashboard. No YAML marathons, no surprise bills.</p>
        </Hl>
        <div className="flex gap-3" style={{ marginTop: 26 }}><span className="ws-cta">Start free</span><span className="ws-cta alt">Book a demo</span></div>
      </div>
      <Toast step={2} until={3} style={{ right: 24, bottom: 24 }}>Copied · Heading (42 characters)</Toast>
      <Toast step={4} style={{ right: 24, bottom: 24 }}>Copied · Paragraph (Rich text)</Toast>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Card Extractor */
const CARDS = [
  { tag: 'Compute', title: 'Edge Functions', text: 'Run code in 30 regions with cold starts under 50 ms.', stat: '30 regions' },
  { tag: 'Data', title: 'Realtime Sync', text: 'Keep every client in sync with conflict-free updates.', stat: '12 ms p95' },
  { tag: 'Ops', title: 'Calm Alerts', text: 'One alert per incident, grouped and de-duplicated.', stat: '−80% noise' },
];
function SiteCard({ c, grad }) {
  return (
    <div className="ws-card" style={{ width: 214 }}>
      <div className="ws-img" style={{ height: 96, background: grad }} />
      <span className="ws-tag" style={{ marginTop: 12 }}>{c.tag}</span>
      <div className="ws-h" style={{ fontSize: 17, fontWeight: 800, marginTop: 8 }}>{c.title}</div>
      <p style={{ fontSize: 12.5, lineHeight: 1.5, color: '#64748b', marginTop: 4 }}>{c.text}</p>
      <div className="flex items-center justify-between" style={{ marginTop: 12 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#0b1226' }}>{c.stat}</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#4f46e5' }}>Learn more →</span>
      </div>
    </div>
  );
}
const GRADS = ['linear-gradient(135deg,#c7d2fe,#818cf8)', 'linear-gradient(135deg,#bae6fd,#38bdf8 60%,#6366f1)', 'linear-gradient(135deg,#fde68a,#fb7185)'];
function Card() {
  return (
    <div className="ws" style={{ background: '#f8fafc' }}>
      <SiteNav compact />
      <div style={{ padding: '30px 40px 0' }}>
        <div className="ws-h" style={{ fontSize: 26, fontWeight: 800 }}>Everything you need to ship</div>
        <div className="flex gap-5" style={{ marginTop: 34 }}>
          {CARDS.map((c, i) => i === 1
            ? <Hl key={c.title} step={1} label="CARD"><SiteCard c={c} grad={GRADS[i]} /></Hl>
            : <SiteCard key={c.title} c={c} grad={GRADS[i]} />)}
        </div>
      </div>
      <Panel step={2} title="Card extracted" badge="5 parts" style={{ right: 18, top: 70, width: 236 }}>
        <Row k="Heading" v="Realtime Sync" />
        <Row k="Tag" v="Data" />
        <Row k="Description" v="Keep every client…" />
        <Row k="Statistic" v="12 ms p95" />
        <Row k="Button" v="Learn more →" />
        <div className="flex gap-2" style={{ padding: '8px 14px 12px' }}>
          <span className="ll-chip">Copy All</span><span className="ll-chip">Plain</span><span className="ll-chip">Rich</span>
        </div>
      </Panel>
      <Toast step={3} style={{ right: 24, bottom: 22 }}>Copied · Card (5 blocks)</Toast>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Section Extractor */
function Section() {
  const feats = [['Realtime sync', 'Conflict-free updates on every client.'], ['Edge functions', 'Code that runs next to your users.'], ['Calm alerts', 'One alert per incident, not fifty.']];
  return (
    <div className="ws">
      <SiteNav compact />
      <div style={{ padding: '34px 40px 0' }}>
        <Hl step={1} label="SECTION" style={{ width: 420, padding: '4px 2px' }} inset="-14px -16px">
          <span className="ws-tag">Platform</span>
          <div className="ws-h" style={{ fontSize: 26, fontWeight: 800, marginTop: 10 }}>Built for teams that ship daily</div>
          <p style={{ fontSize: 13, color: '#64748b', marginTop: 6, lineHeight: 1.55 }}>Aster gives every engineer the same calm view of production.</p>
          <ul style={{ marginTop: 14 }} className="grid gap-3">
            {feats.map(([h, t]) => (
              <li key={h} className="flex gap-3"><span style={{ width: 28, height: 28, borderRadius: 8, background: '#eef2ff', flex: 'none' }} />
                <span><b style={{ fontSize: 14 }}>{h}</b><br /><span style={{ fontSize: 12.5, color: '#64748b' }}>{t}</span></span></li>
            ))}
          </ul>
          <div className="flex gap-2" style={{ marginTop: 16 }}><span className="ws-cta">Start free</span><span className="ws-cta alt">Read the docs</span></div>
        </Hl>
      </div>
      <Panel step={2} title="Section preview" badge="Markdown" style={{ right: 18, top: 62, width: 262 }}>
        <pre style={{ margin: 0, padding: '10px 14px', fontSize: 11, lineHeight: 1.6, color: '#334155', fontFamily: 'var(--font-mono)', whiteSpace: 'pre-wrap' }}>{`## Built for teams that ship daily
Aster gives every engineer the same
calm view of production.

- **Realtime sync** - Conflict-free…
- **Edge functions** - Code that…
- **Calm alerts** - One alert per…

[Start free] [Read the docs]`}</pre>
        <div className="ll-row" style={{ borderTop: '1px solid #eef2f7' }}><span>9 blocks · 286 characters</span><b style={{ color: '#4f46e5' }}>Copy All</b></div>
      </Panel>
      <Toast step={3} style={{ right: 24, bottom: 22 }}>Copied · Section as Markdown</Toast>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Link Inspector */
function Link() {
  return (
    <div className="ws">
      <SiteNav compact />
      <div style={{ padding: '44px 48px 0', width: 430 }}>
        <span className="ws-tag">Release notes</span>
        <div className="ws-h" style={{ fontSize: 30, fontWeight: 800, marginTop: 12, lineHeight: 1.12 }}>Edge regions are now generally available.</div>
        <p style={{ fontSize: 14, color: '#64748b', marginTop: 10, lineHeight: 1.6 }}>Thirty regions, one config line. Everything you need to know is in the full announcement.</p>
        <Hl step={1} label="LINK" tag="span" style={{ display: 'inline-block', marginTop: 16 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#4f46e5', textDecoration: 'underline', textUnderlineOffset: 4 }}>Read the changelog →</span>
        </Hl>
      </div>
      <Panel step={2} title="Link attributes" badge="<a>" style={{ right: 18, top: 60, width: 272 }}>
        <Row k="Text" v="Read the changelog →" />
        <Row k="URL" v="aster.example/changelog/edge" />
        <Row k="target" v="_blank" />
        <Row k="rel" v="noopener · noreferrer" />
        <Row k="title" v="Changelog" />
        <Row k="download" v={<span style={{ color: '#94a3b8', fontWeight: 500 }}>Not specified</span>} />
        <Row k="aria-label" v={<span style={{ color: '#94a3b8', fontWeight: 500 }}>Not specified</span>} />
        <div className="flex gap-2" style={{ padding: '8px 14px 10px' }}><span className="ll-chip">Copy URL</span><span className="ll-chip">Copy rel</span><span className="ll-chip">Copy HTML</span></div>
        <div data-step={3} style={{ margin: '0 14px 14px', borderRadius: 10, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <div style={{ height: 70, background: 'linear-gradient(135deg,#eef2ff,#e0f2fe)', padding: 10 }}>
            <div style={{ width: 90, height: 8, borderRadius: 4, background: '#c7d2fe' }} />
            <div style={{ width: 150, height: 12, borderRadius: 4, background: '#818cf8', marginTop: 8 }} />
            <div style={{ width: 120, height: 6, borderRadius: 4, background: '#cbd5e1', marginTop: 8 }} />
          </div>
          <div className="flex items-center justify-between" style={{ padding: '6px 10px', fontSize: 11, color: '#475569' }}><span>Live preview</span><span className="flex items-center gap-1" style={{ color: '#4f46e5', fontWeight: 600 }}>Open in new tab <ExternalLink size={11} /></span></div>
        </div>
      </Panel>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Inspect Images & Text */
function Swatch({ c, label }) {
  return <span><i className="ll-sw" style={{ background: c }} />{label || c}</span>;
}
function Inspect() {
  return (
    <div className="ws">
      <SiteNav compact />
      <div style={{ padding: '40px 44px 0', display: 'flex', gap: 28 }}>
        <div style={{ width: 300 }}>
          <Hl step={1} label="TEXT · H1">
            <div className="ws-h" style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.05 }}>Calm by default.</div>
          </Hl>
          <p style={{ fontSize: 14, color: '#64748b', marginTop: 16, lineHeight: 1.6 }}>Typography, colour and spacing tuned for long sessions.</p>
          <Hl step={3} label="IMG" style={{ marginTop: 22, width: 260 }}>
            <div className="ws-img" style={{ height: 150 }} />
          </Hl>
        </div>
      </div>
      <Panel step={2} until={3} title="Text" badge="Manrope" style={{ right: 18, top: 58, width: 300 }}>
        <div style={{ padding: '10px 14px 6px', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: '#0b1226' }}>Aa Bb 123</div>
        <Row k="Font family" v="Manrope, ui-sans-serif" />
        <Row k="Size" v="40px · 2.5rem" />
        <Row k="Weight" v="800 · Extra Bold" />
        <Row k="Line height · Spacing" v="42px · −1.2px" />
        <Row k="Text colour" v={<Swatch c="#0B1226" />} />
        <Row k="Background" v={<Swatch c="#FFFFFF" />} />
        <Row k="Contrast" v={<span style={{ color: '#047857' }}>18.6 : 1 · AAA</span>} />
        <div className="flex gap-2" style={{ padding: '8px 14px 12px' }}><span className="ll-chip">HEX</span><span className="ll-chip">RGB</span><span className="ll-chip">HSL</span><span className="ll-chip">Copy CSS</span></div>
      </Panel>
      <Panel step={3} title="Image" badge="<img>" style={{ right: 18, top: 160, width: 300 }}>
        <Row k="Rendered" v="260 × 150 · 26:15" />
        <Row k="Intrinsic" v="1040 × 600 · 26:15" />
        <Row k="File size" v="84 KB" />
        <Row k="Source" v="aster.example/img/calm.webp" />
      </Panel>
      <Toast step={4} style={{ right: 24, bottom: 22 }}>Copied · #0B1226</Toast>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Dimensions */
function Num({ children, style }) {
  return <span style={{ position: 'absolute', font: '700 10px var(--font-sans)', color: '#0b1226', background: 'rgba(255,255,255,.85)', padding: '1px 4px', borderRadius: 4, ...style }}>{children}</span>;
}
function Dimensions() {
  const card = { width: 230, height: 150, borderRadius: 14, border: '1px solid #cbd5e1', background: '#fff', padding: 18, position: 'relative' };
  return (
    <div className="ws" style={{ background: '#f8fafc' }}>
      <SiteNav compact />
      <div style={{ padding: '70px 60px 0', display: 'flex', gap: 32 }} data-cursor-to={1}>
        <div style={card}>
          <div style={{ fontWeight: 800, fontSize: 15 }}>Usage</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>1.2 TB</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>of 2 TB this month</div>
          {/* box model overlay */}
          <div data-step={1} style={{ position: 'absolute', inset: -20, background: 'rgba(249,146,60,.28)', border: '1px dashed #f97316', borderRadius: 4 }}>
            <Num style={{ left: '50%', top: 3, transform: 'translateX(-50%)' }}>20</Num>
            <Num style={{ left: 3, top: '50%', transform: 'translateY(-50%)' }}>20</Num>
          </div>
          <div data-step={1} style={{ position: 'absolute', inset: 0, background: 'rgba(52,211,153,.30)', borderRadius: 14 }}>
            <Num style={{ left: '50%', top: 2, transform: 'translateX(-50%)' }}>18</Num>
            <div style={{ position: 'absolute', inset: 18, background: 'rgba(56,189,248,.35)', border: '1px solid #0ea5e9' }} />
          </div>
          <span className="ll-label" data-step={1} style={{ top: -52, left: -20 }}>DIV.card · 230 × 150</span>
        </div>
        <div style={card} data-cursor-to={3}>
          <div style={{ fontWeight: 800, fontSize: 15 }}>Requests</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>48.1M</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>+12% vs last month</div>
          <div data-step={3} style={{ position: 'absolute', inset: -2, border: '2px solid #a78bfa', borderRadius: 14 }} />
        </div>
      </div>
      {/* flex gap + distance */}
      <div data-step={3} style={{ position: 'absolute', left: 290, top: 132, width: 32, height: 150, background: 'repeating-linear-gradient(45deg, rgba(236,72,153,.35) 0 4px, rgba(236,72,153,.12) 4px 8px)' }}>
        <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: '#db2777', color: '#fff', font: '700 10px var(--font-sans)', padding: '2px 6px', borderRadius: 5 }}>32</span>
      </div>
      <Panel step={2} title="Dimensions" badge="pinned" style={{ right: 18, bottom: 18, width: 210 }}>
        <Row k="Size" v="230 × 150" />
        <Row k="Margin" v="20" />
        <Row k="Border" v="1" />
        <Row k="Padding" v="18" />
        <Row k="Gap" v="32 (column)" />
        <Row k="Display · Position" v="block · relative" />
      </Panel>
      <Toast step={4} style={{ left: 60, bottom: 22 }}>Copied measurements as CSS</Toast>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Screenshot */
function Screenshot() {
  const tools = [MousePointer2, Pencil, MoveUpRight, Minus, Square, Circle, Highlighter, Type, Hash, Droplets, Eraser];
  return (
    <div className="ws">
      <SiteNav compact />
      <div style={{ padding: '30px 44px 0' }}>
        <div className="ws-h" style={{ fontSize: 28, fontWeight: 800 }}>Invoices</div>
        <div className="grid gap-2" style={{ marginTop: 16, width: 470 }}>
          {['INV-2041 · Northwind · $4,200', 'INV-2042 · Contoso · $1,180', 'INV-2043 · Fabrikam · $9,640', 'INV-2044 · Tailspin · $2,075'].map((r) => (
            <div key={r} className="ws-card" style={{ padding: '11px 14px', fontSize: 13, display: 'flex', justifyContent: 'space-between' }}><span>{r.split(' · ').slice(0, 2).join(' · ')}</span><b>{r.split(' · ')[2]}</b></div>
          ))}
        </div>
      </div>
      {/* dim + selection */}
      <div data-step={1} style={{ position: 'absolute', inset: 0, background: 'rgba(8,13,26,.45)', clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%,0 0,30px 78px,30px 400px,540px 400px,540px 78px,30px 78px)' }} />
      <div data-step={1} data-cursor-to={1} style={{ position: 'absolute', left: 30, top: 78, width: 510, height: 322, border: '2px solid #fff', boxShadow: '0 0 0 1px #6366f1' }}>
        {[[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]].map(([x, y]) => (
          <i key={`${x}${y}`} style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: 9, height: 9, margin: -5, background: '#fff', border: '2px solid #6366f1', borderRadius: 2 }} />
        ))}
        <span style={{ position: 'absolute', left: 0, top: -26, font: '600 11px var(--font-sans)', color: '#fff', background: '#0b1226', padding: '3px 8px', borderRadius: 6 }}>510 × 322</span>
      </div>
      {/* tool column */}
      <div data-step={2} className="ll-panel" style={{ left: 556, top: 78, padding: 6, display: 'grid', gap: 2 }}>
        {tools.map((I, i) => <span key={i} style={{ width: 30, height: 28, display: 'grid', placeItems: 'center', borderRadius: 7, background: i === 2 ? '#eef2ff' : 'transparent', color: i === 2 ? '#4338ca' : '#334155' }}><I size={15} /></span>)}
      </div>
      {/* annotations */}
      <svg data-step={3} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width="760" height="470" aria-hidden="true">
        <rect x="282" y="196" width="230" height="42" rx="6" fill="none" stroke="#ef4444" strokeWidth="3" />
        <path d="M200 330 C 240 300, 260 270, 276 246" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M266 246 L278 242 L280 255" fill="none" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="62" cy="152" r="12" fill="#ef4444" /><text x="62" y="156.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Inter Variable, sans-serif">1</text>
        <circle cx="62" cy="214" r="12" fill="#ef4444" /><text x="62" y="218.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Inter Variable, sans-serif">2</text>
        <rect x="150" y="345" width="150" height="30" rx="8" fill="#fff" stroke="#ef4444" strokeWidth="2" /><text x="225" y="364.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ef4444" fontFamily="Inter Variable, sans-serif">Wrong total?</text>
      </svg>
      <div data-step={4} style={{ position: 'absolute', left: 344, top: 252, width: 170, height: 34, borderRadius: 6, backdropFilter: 'blur(5px)', WebkitBackdropFilter: 'blur(5px)', background: 'repeating-conic-gradient(rgba(148,163,184,.55) 0 25%, rgba(226,232,240,.55) 0 50%) 0 0/10px 10px' }} />
      {/* action bar */}
      <div data-step={2} className="ll-panel" style={{ left: 30, top: 414, padding: 6, display: 'flex', gap: 4, alignItems: 'center', font: '600 12px var(--font-sans)' }}>
        <span className="flex items-center gap-1" style={{ padding: '6px 9px', color: '#334155' }}><Undo2 size={14} /><Redo2 size={14} /></span>
        <span style={{ width: 1, height: 20, background: '#e2e8f0' }} />
        <span className="flex items-center gap-1" style={{ padding: '6px 10px', borderRadius: 8, background: '#4f46e5', color: '#fff' }}><Copy size={13} />Copy</span>
        <span className="flex items-center gap-1" style={{ padding: '6px 10px', color: '#334155' }}><Download size={13} />Download</span>
        <span className="flex items-center gap-1" style={{ padding: '6px 10px', color: '#334155' }}><Save size={13} />Save</span>
      </div>
      <Toast step={5} style={{ right: 24, bottom: 22 }}>Screenshot copied</Toast>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Selected Text */
function Selected() {
  return (
    <div className="ws">
      <SiteNav compact />
      <div style={{ padding: '48px 60px 0', width: 600 }}>
        <span className="ws-tag">Blog</span>
        <div className="ws-h" style={{ fontSize: 30, fontWeight: 800, marginTop: 12 }}>How we cut alert noise by 80%</div>
        <p style={{ fontSize: 15, color: '#475569', marginTop: 14, lineHeight: 1.75 }}>
          Most incidents trigger dozens of alerts. <span data-cursor-to={1} style={{ position: 'relative' }}><span data-step={1} style={{ position: 'absolute', inset: '-1px -2px', background: 'rgba(99,102,241,.28)', borderRadius: 3 }} /><span style={{ position: 'relative' }}>We group them by service and time window, then send one message with everything an on-call engineer needs to act.</span></span> The result is quieter nights and faster fixes.
        </p>
      </div>
      <div className="ll-toolbar" data-step={2} style={{ left: 470, top: 292 }}><button type="button" tabIndex={-1} className="on"><Copy size={13} />Copy</button></div>
      <Toast step={3} style={{ right: 24, bottom: 22 }}>Copied · Selection</Toast>
      <Cursor />
    </div>
  );
}

/* ---------------------------------------------------------------- Interactive widgets */
function TextUtils() {
  return (
    <div className="ws" style={{ background: 'linear-gradient(180deg,#f8fafc,#eef2ff)' }}>
      <SiteNav compact />
      <div style={{ position: 'absolute', left: 40, top: 80, width: 300, opacity: 0.55 }}>
        <div className="ws-h" style={{ fontSize: 24, fontWeight: 800 }}>Release checklist</div>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 10, borderRadius: 5, background: '#cbd5e1', marginTop: 14, width: `${90 - i * 12}%` }} />)}
      </div>
      <TextUtilsWidget style={{ position: 'absolute', right: 22, top: 64, width: 400 }} />
    </div>
  );
}

function Seo() {
  return (
    <div className="ws" style={{ background: '#f1f5f9' }}>
      <SiteNav compact />
      <div style={{ position: 'absolute', left: 28, top: 70, width: 220, opacity: 0.5 }}>
        <div className="ws-h" style={{ fontSize: 22, fontWeight: 800 }}>Aster Platform</div>
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ height: 9, borderRadius: 5, background: '#cbd5e1', marginTop: 12, width: `${95 - i * 10}%` }} />)}
      </div>
      <SeoWidget style={{ position: 'absolute', right: 18, top: 58, width: 470, height: 396 }} />
    </div>
  );
}

export const SCENES = {
  textPicker: { Comp: TextPicker, url: 'aster.example', label: 'Text Picker demo: a heading is outlined, the LinkLens toolbar appears and the text is copied' },
  card: { Comp: Card, url: 'aster.example/platform', label: 'Card Extractor demo: a feature card is outlined and its parts are extracted' },
  section: { Comp: Section, url: 'aster.example/teams', label: 'Section Extractor demo: a section is outlined and previewed as Markdown' },
  link: { Comp: Link, url: 'aster.example/blog/edge-regions', label: 'Link Inspector demo: link attributes and a live preview' },
  inspect: { Comp: Inspect, url: 'aster.example/design', label: 'Inspect Images & Text demo: font, size, weight, colours and contrast of a heading, then image details' },
  dimensions: { Comp: Dimensions, url: 'aster.example/dashboard', label: 'Dimensions demo: margin, padding, content and the gap between two cards' },
  screenshot: { Comp: Screenshot, url: 'aster.example/invoices', label: 'Screenshot demo: area selection, annotation tools, arrow, numbered steps and blur' },
  selected: { Comp: Selected, url: 'aster.example/blog/alert-noise', label: 'Selected Text demo: a Copy button appears next to selected text' },
  textUtils: { Comp: TextUtils, url: 'aster.example/notes', label: 'Interactive Text Utilities panel', interactive: true },
  seo: { Comp: Seo, url: 'aster.example/platform', label: 'Interactive SEO Analyzer panel', interactive: true },
};
