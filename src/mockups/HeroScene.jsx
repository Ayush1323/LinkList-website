import { useLayoutEffect, useRef } from 'react';
import BrowserFrame from './BrowserFrame';
import { Cursor, Hl, Toast, Row, Panel } from './Ui';
import { SiteNav, Toolbar } from './scenes';
import { playScene, pauseWhenHidden } from '../animations/productAnimations';

export const HERO_W = 1040;
export const HERO_H = 600;

/** The hero product shot: LinkLens hovering a heading on a (fictional) website. */
export default function HeroScene({ still = false, className = '' }) {
  const root = useRef(null);
  const outer = useRef(null);
  useLayoutEffect(() => {
    let run = { kill() {} };
    let un = () => {};
    const id = requestAnimationFrame(() => {
      run = playScene(root.current, { still, gap: 1.2, startDelay: 1.1, hold: 3 });
      un = pauseWhenHidden(outer.current, run.tl);
    });
    return () => { cancelAnimationFrame(id); run.kill(); un(); };
  }, [still]);

  return (
    <figure ref={outer} className={className} aria-label="LinkLens on a website: the main heading is outlined and labelled H1 HEADING, the LinkLens toolbar offers Copy Text, Copy Element, Copy Card and Copy Section, a preview panel shows the heading, and a toast confirms it was copied.">
      <BrowserFrame w={HERO_W} h={HERO_H} url="aster.example">
        <div ref={root} data-scene="hero" className="ws" style={{ width: HERO_W, height: HERO_H }}>
          <SiteNav />
          <div style={{ display: 'flex', padding: '58px 56px 0', gap: 40 }}>
            <div style={{ width: 540 }}>
              <span className="ws-tag">New · Edge regions in 30 cities</span>
              <Hl step={1} label="H1 HEADING" style={{ marginTop: 42 }}>
                <div className="ws-h" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 800 }}>Infrastructure that stays out of your way.</div>
                <Toolbar step={1} active={0} style={{ left: -8, top: 'calc(100% + 16px)' }} />
              </Hl>
              <p style={{ fontSize: 16.5, lineHeight: 1.6, color: '#475569', marginTop: 78, maxWidth: 470 }}>Deploy, scale and observe every service from one calm dashboard. No YAML marathons, no surprise bills.</p>
              <div className="flex gap-3" style={{ marginTop: 24 }}><span className="ws-cta">Start free</span><span className="ws-cta alt">Book a demo</span></div>
            </div>
            <div style={{ flex: 1, position: 'relative' }}>
              <div className="ws-card" style={{ height: 300, padding: 16, background: 'linear-gradient(160deg,#fff,#f5f7ff)' }}>
                <div className="flex justify-between" style={{ fontSize: 12, color: '#64748b' }}><b style={{ color: '#0b1226' }}>Requests</b><span>Last 24 h</span></div>
                <svg viewBox="0 0 320 150" width="100%" height="150" style={{ marginTop: 14 }} aria-hidden="true">
                  <defs><linearGradient id="hg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#818cf8" stopOpacity=".45" /><stop offset="1" stopColor="#818cf8" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0 120 C40 100 60 110 90 80 S150 60 180 70 240 30 270 40 320 20 320 20 V150 H0Z" fill="url(#hg)" />
                  <path d="M0 120 C40 100 60 110 90 80 S150 60 180 70 240 30 270 40 320 20 320 20" fill="none" stroke="#6366f1" strokeWidth="2.5" />
                </svg>
                <div className="grid grid-cols-3 gap-2" style={{ marginTop: 14 }}>
                  {[['48.1M', 'requests'], ['12 ms', 'p95'], ['99.99%', 'uptime']].map(([a, b]) => <div key={b} style={{ background: '#f1f5f9', borderRadius: 10, padding: '8px 10px' }}><b style={{ fontSize: 15 }}>{a}</b><div style={{ fontSize: 11, color: '#64748b' }}>{b}</div></div>)}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-10" style={{ position: 'absolute', left: 56, bottom: 36, fontSize: 13, fontWeight: 700, color: '#94a3b8', letterSpacing: '.02em' }}>
            <span>NORTHWIND</span><span>CONTOSO</span><span>FABRIKAM</span><span>TAILSPIN</span>
          </div>
          <Panel step={2} title="Preview · Heading" badge="H1" style={{ right: 30, top: 96, width: 292 }}>
            <div style={{ padding: '10px 14px', fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 800, lineHeight: 1.25, color: '#0b1226' }}>Infrastructure that stays out of your way.</div>
            <Row k="Characters · Words" v="42 · 7" />
            <Row k="Blocks" v="1 heading" />
            <Row k="Format" v="Plain · Rich · Markdown" />
            <div className="flex gap-2" style={{ padding: '8px 14px 12px' }}><span className="ll-chip">Copy All</span><span className="ll-chip">Plain</span><span className="ll-chip">Rich</span></div>
          </Panel>
          <Toast step={3} style={{ right: 30, bottom: 30 }}>Copied · Heading</Toast>
          <Cursor />
        </div>
      </BrowserFrame>
    </figure>
  );
}
