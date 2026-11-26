import { MousePointer2, CaseSensitive, Camera, ScanSearch, Image, Ruler, LayoutPanelTop, Rows3, TextCursorInput, Settings, FileText, Zap, Link2 } from 'lucide-react';

/** A faithful recreation of the LinkLens toolbar popup (default Indigo theme). */
export default function PopupMock({ style }) {
  const featured = [[MousePointer2, 'Text Picker', 'Hover & copy any text', 'Alt E'], [CaseSensitive, 'Text Utils', 'Case, spaces & find / replace', 'Alt U'], [Camera, 'Screenshot', 'Capture & annotate the page', 'Alt ⇧ S'], [ScanSearch, 'SEO Analyzer', 'Meta, links, images & schema', 'Alt O']];
  const more = [[Image, 'Inspect Images & Text'], [Ruler, 'Dimensions'], [LayoutPanelTop, 'Card Extractor'], [Rows3, 'Section Extractor'], [TextCursorInput, 'Selected Text']];
  return (
    <div style={{ width: 380, background: '#f7f8fc', borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 90px -20px rgba(0,0,0,.7), 0 0 0 1px rgba(15,23,42,.08)', fontFamily: 'var(--font-sans)', color: '#0f172a', ...style }}>
      <div className="flex items-center justify-between" style={{ padding: '14px 16px', background: '#fff', borderBottom: '1px solid #e3e6ef' }}>
        <div className="flex items-center gap-2.5">
          <img src="/assets/icons/linklens-48.png" width="34" height="34" alt="" style={{ borderRadius: 9 }} />
          <div><div style={{ fontWeight: 800, fontSize: 16, fontFamily: 'var(--font-display)' }}>Link<span style={{ color: '#4F46E5' }}>Lens</span></div><div style={{ fontSize: 11, color: '#64748b' }}>Hover. Discover. Copy.</div></div>
        </div>
        <span style={{ width: 32, height: 32, borderRadius: 9, display: 'grid', placeItems: 'center', color: '#475569', border: '1px solid #e3e6ef' }}><Settings size={16} /></span>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19, letterSpacing: '-.02em' }}>Hover. Discover. <span style={{ color: '#4F46E5' }}>Copy.</span></div>
        <div className="grid grid-cols-2 gap-2" style={{ marginTop: 12 }}>
          {featured.map(([I, t, d, k], i) => (
            <div key={t} style={{ background: i === 0 ? '#4F46E5' : '#fff', color: i === 0 ? '#fff' : '#0f172a', borderRadius: 14, padding: 11, border: '1px solid ' + (i === 0 ? '#4F46E5' : '#e3e6ef') }}>
              <span style={{ width: 32, height: 32, borderRadius: 10, display: 'grid', placeItems: 'center', background: i === 0 ? 'rgba(255,255,255,.18)' : '#eef0fd', color: i === 0 ? '#fff' : '#4F46E5' }}><I size={17} /></span>
              <div style={{ fontWeight: 700, fontSize: 13, marginTop: 8 }}>{t}</div>
              <div style={{ fontSize: 10.5, opacity: 0.75, marginTop: 1 }}>{d}</div>
              <div style={{ fontSize: 9.5, fontWeight: 700, marginTop: 6, opacity: 0.7 }}>{k}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', margin: '14px 2px 6px', textTransform: 'uppercase', letterSpacing: '.08em' }}>More tools</div>
        <div className="grid gap-1">
          {more.map(([I, t]) => <div key={t} className="flex items-center gap-2.5" style={{ background: '#fff', borderRadius: 10, padding: '7px 10px', fontSize: 12.5, fontWeight: 600, border: '1px solid #eceef6' }}><I size={15} color="#4F46E5" />{t}</div>)}
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', margin: '14px 2px 6px', textTransform: 'uppercase', letterSpacing: '.08em' }}>Extraction format</div>
        <div className="grid grid-cols-3" style={{ background: '#eceef6', borderRadius: 11, padding: 3, fontSize: 11.5, fontWeight: 600 }}>
          {[[FileText, 'Plain Text'], [Zap, 'Rich Text'], [Link2, 'Markdown']].map(([I, l], i) => <span key={l} className="flex items-center justify-center gap-1" style={{ padding: '6px 0', borderRadius: 8, background: i === 0 ? '#fff' : 'transparent', color: i === 0 ? '#4F46E5' : '#475569', boxShadow: i === 0 ? '0 1px 3px rgba(15,23,42,.12)' : 'none' }}><I size={12} />{l}</span>)}
        </div>
      </div>
    </div>
  );
}
