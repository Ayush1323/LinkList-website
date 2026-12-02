import { useLayoutEffect, useRef } from 'react';
import { MousePointer2, Check, Timer, X, RotateCcw, Chrome } from 'lucide-react';
import BrowserFrame from '../../mockups/BrowserFrame';
import { SCENES, SCENE_W, SCENE_H } from '../../mockups/scenes';
import { Logo } from '../../components/Common';
import { gsap, registerGsap } from '../../animations/animationConfig';
import { playScene } from '../../animations/productAnimations';
import { LINKEDIN_SHORT, layoutFixed } from '../../data/videoScript';

/**
 * The short LinkedIn cut: 1080×1350 (4:5, fills a phone feed), about 35 s, music only.
 * Every message is big on-screen text (the feed autoplays muted): the colour struggle as the hook,
 * "Meet LinkLens", three tools (Inspect, Card, Screenshot), and the call to action.
 * Scene lengths: src/data/videoScript.js -> LINKEDIN_SHORT. Rendered by `npm run assets:video -- --short`.
 */
const W = 1080; const H = 1350;
const { segments: SEG, total: TOTAL } = layoutFixed(LINKEDIN_SHORT);
const seg = (id) => SEG.find((x) => x.id === id);
const TOOLS = SEG.filter((s) => s.tool);
const STAGE = { left: 60, top: 520, width: 960 };

const display = { fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-.045em', lineHeight: 1.02, color: '#fff' };
const center = { position: 'absolute', left: 40, right: 40, textAlign: 'center' };
const chip = { display: 'inline-flex', alignItems: 'center', gap: 14, padding: '18px 30px', borderRadius: 20, fontSize: 44, fontWeight: 800, fontFamily: 'var(--font-sans)' };

const CODE = [
  '<section class="hero hero--xl">', '  <div class="hero__inner">', '    <h1 class="title">', '.title--display {', '  font-family: var(--font-2);',
  '  font-size: clamp(2.4rem, 5vw, 4rem);', '  color: var(--c-ink-900);', '}', ':root {', '  --c-brand-500: #4f46e5;', '  --c-brand-550: #4b44e0;',
  '  --c-brand-600: #4338ca;', '  --c-accent: #38bdf8;', '}', '.btn--primary {', '  background: var(--c-brand-550);', '  padding: 14px 22px;', '}',
  '@media (min-width: 768px) {', '  .hero { padding: 120px 0; }', '}', '.card { margin: 0 0 24px; }', '.grid { gap: 32px 24px; }',
];

function VScene({ name }) {
  const { Comp, url } = SCENES[name];
  return (
    <div data-vscene={name} style={{ position: 'absolute', ...STAGE }}>
      <BrowserFrame w={SCENE_W} h={SCENE_H} url={url}>
        <div data-vroot data-scene={name} style={{ width: SCENE_W, height: SCENE_H }}><Comp /></div>
      </BrowserFrame>
    </div>
  );
}

export default function LinkedInShortComposition() {
  const root = useRef(null);
  useLayoutEffect(() => {
    registerGsap();
    let master;
    let cancelled = false;
    const build = () => {
      if (cancelled) return;
      const r = root.current;
      const q = (s) => r.querySelector(s);
      const qa = (s) => [...r.querySelectorAll(s)];
      gsap.set(qa('[data-s]:not([data-s="hook"]), [data-vscene]'), { autoAlpha: 0 });
      master = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      const pop = (el, at, d = 0.4) => master.fromTo(el, { autoAlpha: 0, y: 26, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: d, ease: 'back.out(1.7)' }, at);

      master.fromTo(q('[data-bg]'), { backgroundPosition: '0% 0%' }, { backgroundPosition: '100% 100%', duration: TOTAL, ease: 'none' }, 0);

      // 1. hook: the question is on screen from frame 0 (LinkedIn's autoplay / thumbnail frame)
      const K = seg('hook');
      master.fromTo(q('[data-hook-cursor]'), { x: 900, y: 1250 }, { x: 640, y: 1000, duration: 1.3, ease: 'power2.inOut' }, 0.2);
      master.to(q('[data-hook-swatch]'), { boxShadow: '0 0 0 12px rgba(99,102,241,.4)', duration: 0.45, yoyo: true, repeat: 3 }, 1.1);
      master.fromTo(q('[data-hook-q]'), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'back.out(2)' }, 1.5);
      master.to(q('[data-s="hook"]'), { autoAlpha: 0, y: -40, duration: 0.35, ease: 'power2.in' }, K.end - 0.35);

      // 2. struggle: DevTools, the steps landing one by one, a timer racing
      const S = seg('struggle');
      master.set(q('[data-s="struggle"]'), { autoAlpha: 1 }, S.start);
      master.fromTo(q('[data-devtools]'), { y: 120, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'expo.out' }, S.start);
      master.fromTo(q('[data-code]'), { y: 0 }, { y: -620, duration: S.len + 2.4, ease: 'power1.in' }, S.start + 0.6);
      const timer = q('[data-timer-text]');
      const clock = { s: 0 };
      master.fromTo(q('[data-timer]'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, S.start + 0.2);
      master.fromTo(clock, { s: 0 }, {
        s: 599, duration: S.len + 0.4, ease: 'power2.in',
        onUpdate: () => { const v = Math.round(clock.s); timer.textContent = `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; },
      }, S.start + 0.2);
      const chips = qa('[data-step-chip]');
      chips.forEach((c, i) => pop(c, S.start + 0.4 + i * 0.85));
      master.to(q('[data-wrong]'), { x: 10, duration: 0.05, yoyo: true, repeat: 7, ease: 'none' }, S.start + 0.4 + 3 * 0.85 + 0.35);

      // 3. ten minutes gone
      const G = seg('wasted');
      master.to([q('[data-devtools]'), ...chips], { filter: 'blur(10px) brightness(.3)', duration: 0.4 }, G.start);
      master.call(() => { timer.textContent = '10:00'; }, null, G.start);
      master.to(q('[data-timer]'), { backgroundColor: 'rgba(225,29,72,.95)', scale: 1.3, duration: 0.35, ease: 'back.out(2)' }, G.start);
      master.fromTo(q('[data-gone]'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'expo.out' }, G.start + 0.1);
      master.fromTo(q('[data-gone2]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.35 }, G.start + 0.7);
      master.to(q('[data-s="struggle"]'), { autoAlpha: 0, scale: 1.05, duration: 0.35, ease: 'power2.in' }, G.end - 0.35);

      // 4. meet LinkLens
      const I = seg('intro');
      master.set(q('[data-s="intro"]'), { autoAlpha: 1 }, I.start);
      master.fromTo(q('[data-better]'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35 }, I.start + 0.05);
      master.fromTo(q('[data-glow]'), { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1 }, I.start + 0.2);
      master.fromTo(q('[data-logo]'), { scale: 0.3, autoAlpha: 0, rotation: -18 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 0.8, ease: 'expo.out' }, I.start + 0.35);
      master.fromTo(q('[data-sweep]'), { xPercent: -160 }, { xPercent: 260, duration: 1, ease: 'power2.inOut' }, I.start + 0.9);
      master.fromTo(q('[data-meet]'), { autoAlpha: 0, y: 40, filter: 'blur(10px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.5, ease: 'expo.out' }, I.start + 0.7);
      master.to(q('[data-s="intro"]'), { autoAlpha: 0, y: -50, duration: 0.35, ease: 'power2.in' }, I.end - 0.35);

      // 5. three tools, each a full scene: big words on top, the demo below
      master.set(q('[data-s="tools"]'), { autoAlpha: 1 }, TOOLS[0].start);
      TOOLS.forEach((d, i) => {
        const host = q(`[data-vscene="${d.scene}"]`);
        const head = q(`[data-tool-head="${i}"]`);
        master.fromTo(host, { autoAlpha: 0, y: 120, scale: 0.95 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'expo.out' }, d.start);
        const { tl } = playScene(host.querySelector('[data-vroot]'), { loop: false, gap: 0.45, hold: 0.4, startDelay: 0 });
        if (tl) { tl.pause(0); tl.timeScale(Math.max(1, tl.duration() / (d.len - 1))); master.add(tl.paused(false), d.start + 0.4); }
        master.fromTo(head.querySelectorAll('[data-hp]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'back.out(1.6)' }, d.start + 0.05);
        master.to(head.querySelectorAll('[data-hp]'), { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, d.end - 0.3);
        master.to(host, { autoAlpha: 0, y: -80, duration: 0.3, ease: 'power2.in' }, d.end - 0.3);
        const dot = q(`[data-dot="${i}"]`);
        master.to(dot, { backgroundColor: '#6366f1', width: 60, duration: 0.3 }, d.start + 0.05);
        master.to(dot, { backgroundColor: '#34d399', width: 20, duration: 0.3 }, d.end - 0.2);
      });
      master.set(q('[data-s="tools"]'), { autoAlpha: 0 }, TOOLS[TOOLS.length - 1].end);

      // 6. call to action (stays to the end)
      const C = seg('cta');
      master.set(q('[data-s="cta"]'), { autoAlpha: 1 }, C.start);
      master.fromTo(q('[data-cta-logo]'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.7, ease: 'expo.out' }, C.start + 0.05);
      master.fromTo(q('[data-sweep2]'), { xPercent: -160 }, { xPercent: 260, duration: 1.1, ease: 'power2.inOut' }, C.start + 0.5);
      master.fromTo(q('[data-cta-title]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'expo.out' }, C.start + 0.25);
      qa('[data-cta-chip]').forEach((c, i) => pop(c, C.start + 0.7 + i * 0.18));
      master.fromTo(q('[data-cta-btn]'), { autoAlpha: 0, y: 30, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, C.start + 1.4);
      master.to(q('[data-cta-btn] > span'), { scale: 1.05, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 3 }, C.start + 1.9);
      master.fromTo(q('[data-cta-link]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, C.start + 2.1);

      master.to({}, { duration: 0.01 }, TOTAL - 0.01);
      window.__video = { duration: TOTAL, seek: (t) => { master.seek(Math.min(t, TOTAL), false); }, ready: true, width: W, height: H };
      master.seek(0);
      if (new URLSearchParams(location.search).has('play')) master.play(0);
    };
    let id;
    document.fonts.ready.then(() => { id = requestAnimationFrame(() => requestAnimationFrame(build)); });
    return () => { cancelled = true; cancelAnimationFrame(id); master && master.kill(); delete window.__video; };
  }, []);

  const kicker = { display: 'inline-block', padding: '10px 24px', borderRadius: 999, background: 'rgba(99,102,241,.22)', border: '1px solid rgba(129,140,248,.55)', color: '#c7d2fe', fontSize: 30, fontWeight: 800, letterSpacing: '.16em' };
  return (
    <div ref={root} id="video-root" style={{ width: W, height: H, position: 'relative', overflow: 'hidden', background: '#080d1a', fontFamily: 'var(--font-sans)' }}>
      <div data-bg style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(700px 600px at 10% 8%, rgba(99,102,241,.4), transparent 60%), radial-gradient(700px 600px at 95% 92%, rgba(56,189,248,.24), transparent 60%), radial-gradient(600px 500px at 80% 30%, rgba(167,139,250,.16), transparent 60%)', backgroundSize: '140% 140%' }} />
      <div className="bg-grid" style={{ position: 'absolute', inset: 0 }} />
      <style>{'#video-root .browser{box-shadow:0 40px 70px -24px rgba(0,0,0,.75),0 0 0 1px rgba(99,102,241,.15)}#video-root .ll-panel{box-shadow:0 20px 40px -14px rgba(15,23,42,.5)}'}</style>

      {/* 1. hook */}
      <div data-s="hook" style={{ position: 'absolute', inset: 0 }}>
        <div style={{ ...center, top: 110, ...display, fontSize: 104 }}>Copying <span className="grad-text">one colour</span><br />from a website?</div>
        <div style={{ position: 'absolute', left: 110, top: 520, width: 860, height: 600, borderRadius: 30, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 80px -24px rgba(0,0,0,.8)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '22px 34px', borderBottom: '1px solid #e2e8f0' }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#fb923c,#f43f5e)' }} />
            <b style={{ fontSize: 30, color: '#0f172a' }}>Aster</b>
          </div>
          <div style={{ padding: '56px 56px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 70, letterSpacing: '-.04em', lineHeight: 1.05, color: '#0b1226' }}>Ship faster.<br />Sleep better.</div>
            <div style={{ marginTop: 20, fontSize: 30, color: '#64748b' }}>Deploy from one calm dashboard.</div>
            <span data-hook-swatch style={{ display: 'inline-block', marginTop: 44, padding: '24px 46px', borderRadius: 18, background: '#4b44e0', color: '#fff', fontSize: 34, fontWeight: 700 }}>Start free</span>
          </div>
        </div>
        <div data-hook-q style={{ position: 'absolute', left: 560, top: 1070, padding: '12px 24px', borderRadius: 16, background: '#0b1226', color: '#fff', fontSize: 40, fontWeight: 800, fontFamily: 'var(--font-mono)', visibility: 'hidden' }}>#??????</div>
        <MousePointer2 data-hook-cursor size={76} fill="#fff" color="#0b1226" style={{ position: 'absolute', left: 0, top: 0 }} />
      </div>

      {/* 2-3. struggle + ten minutes gone */}
      <div data-s="struggle" style={{ position: 'absolute', inset: 0 }}>
        <div data-devtools style={{ position: 'absolute', left: 60, right: 60, top: 140, height: 560, borderRadius: 26, overflow: 'hidden', background: '#0f172a', border: '1px solid rgba(255,255,255,.12)', boxShadow: '0 40px 80px -20px rgba(0,0,0,.8)' }}>
          <div style={{ display: 'flex', gap: 30, padding: '18px 26px', background: '#151d33', fontSize: 26, color: '#94a3b8' }}><b style={{ color: '#e2e8f0' }}>Elements</b><span>Styles</span><span>Computed</span></div>
          {/* the scrolling code gets its own clipped window, so it never draws over the tab bar */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 68, bottom: 0, overflow: 'hidden', clipPath: 'inset(0)' }}>
            <div data-code style={{ padding: '18px 28px', fontFamily: 'var(--font-mono)', fontSize: 28, lineHeight: 1.7, color: '#94a3b8', whiteSpace: 'pre' }}>
              {[...CODE, ...CODE].map((l, i) => <div key={i} style={{ color: /#[0-9a-f]{6}/.test(l) ? '#fde68a' : l.trim().startsWith('<') ? '#c4b5fd' : undefined }}>{l}</div>)}
            </div>
          </div>
        </div>
        <div data-timer style={{ position: 'absolute', right: 60, top: 40, display: 'inline-flex', alignItems: 'center', gap: 12, padding: '12px 26px', borderRadius: 999, background: 'rgba(15,23,42,.92)', border: '1px solid rgba(255,255,255,.2)', color: '#fff', fontSize: 42, fontWeight: 800, fontFamily: 'var(--font-mono)', visibility: 'hidden', transformOrigin: '100% 50%' }}>
          <Timer size={42} /><span data-timer-text>00:00</span>
        </div>
        <div style={{ position: 'absolute', left: 60, top: 760, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22 }}>
          {[['Right-click → Inspect', null], ['Scroll 300+ lines of CSS', null], ['Find the colour…', null], ['Copy the wrong value', 'wrong'], ['Try again', 'again']].map(([t, k]) => (
            <span key={t} data-step-chip data-wrong={k === 'wrong' ? '' : undefined} style={{ ...chip, visibility: 'hidden', background: k === 'wrong' ? 'rgba(225,29,72,.94)' : 'rgba(255,255,255,.96)', color: k === 'wrong' ? '#fff' : '#0b1226', boxShadow: '0 24px 48px -16px rgba(0,0,0,.7)' }}>
              {k === 'wrong' ? <X size={42} strokeWidth={3} /> : k === 'again' ? <RotateCcw size={40} strokeWidth={2.6} /> : <MousePointer2 size={38} />}{t}
            </span>
          ))}
        </div>
        <div data-gone style={{ ...center, top: 470, ...display, fontSize: 150, visibility: 'hidden' }}>10 minutes.</div>
        <div data-gone2 style={{ ...center, top: 660, ...display, fontSize: 84, color: '#fda4af', visibility: 'hidden' }}>For one colour. 😩</div>
      </div>

      {/* 4. meet LinkLens */}
      <div data-s="intro" style={{ position: 'absolute', inset: 0 }}>
        <div data-better style={{ ...center, top: 230, fontSize: 56, fontWeight: 700, color: '#cbd5e1', visibility: 'hidden' }}>There's a better way.</div>
        <div data-glow style={{ position: 'absolute', left: 240, top: 300, width: 600, height: 600, borderRadius: 999, background: 'radial-gradient(closest-side, rgba(99,102,241,.65), transparent)' }} />
        <div data-logo style={{ position: 'absolute', left: 405, top: 430, width: 270, height: 270, borderRadius: 62, overflow: 'hidden', visibility: 'hidden' }}>
          <Logo size={270} withWord={false} />
          <div data-sweep style={{ position: 'absolute', top: -40, bottom: -40, width: 110, left: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)' }} />
        </div>
        <div data-meet style={{ ...center, top: 800, ...display, fontSize: 136, visibility: 'hidden' }}>Meet<br /><span className="grad-text">LinkLens.</span></div>
      </div>

      {/* 5. tools */}
      <div data-s="tools" style={{ position: 'absolute', inset: 0 }}>
        {TOOLS.map((d, i) => (
          <div key={d.id} data-tool-head={i} style={{ ...center, top: 130 }}>
            <div data-hp style={{ ...kicker, visibility: 'hidden' }}>{d.kicker}</div>
            <div data-hp style={{ visibility: 'hidden', marginTop: 26, ...display, fontSize: 100 }}><span className="grad-text">{d.title}</span></div>
          </div>
        ))}
        {TOOLS.map((d) => <VScene key={d.id} name={d.scene} />)}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center', gap: 16 }}>
          {TOOLS.map((d, i) => <span key={d.id} data-dot={i} style={{ width: 20, height: 20, borderRadius: 999, background: 'rgba(255,255,255,.2)' }} />)}
        </div>
      </div>

      {/* 6. call to action */}
      <div data-s="cta" style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', left: 140, top: 60, width: 800, height: 620, borderRadius: 999, background: 'radial-gradient(closest-side, rgba(99,102,241,.55), transparent)' }} />
        <div data-cta-logo style={{ position: 'absolute', left: 445, top: 170, width: 190, height: 190, borderRadius: 46, overflow: 'hidden', visibility: 'hidden' }}>
          <Logo size={190} withWord={false} />
          <div data-sweep2 style={{ position: 'absolute', top: -40, bottom: -40, width: 90, left: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)' }} />
        </div>
        <div data-cta-title style={{ ...center, top: 420, ...display, fontSize: 118, visibility: 'hidden' }}>Hover. Discover.<br /><span className="grad-text">Copy.</span></div>
        <div style={{ ...center, top: 720, display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          {['Free', 'No sign-up', 'No tracking'].map((t) => (
            <span key={t} data-cta-chip style={{ ...chip, fontSize: 36, padding: '14px 24px', visibility: 'hidden', border: '2px solid rgba(52,211,153,.5)', background: 'rgba(16,185,129,.16)', color: '#a7f3d0' }}><Check size={34} strokeWidth={3} />{t}</span>
          ))}
        </div>
        <div data-cta-btn style={{ ...center, top: 880, visibility: 'hidden' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 16, padding: '28px 50px', borderRadius: 26, background: 'linear-gradient(135deg,#6366f1,#4f46e5 60%,#3b82f6)', color: '#fff', fontWeight: 800, fontSize: 46, boxShadow: '0 30px 70px -18px rgba(99,102,241,.95)' }}><Chrome size={48} />Add to Chrome</span>
        </div>
        <div data-cta-link style={{ ...center, top: 1080, visibility: 'hidden' }}>
          <span style={{ display: 'inline-block', padding: '14px 32px', borderRadius: 999, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', color: '#e2e8f0', fontSize: 36, fontWeight: 700 }}>🔗 Link in the comments 👇</span>
        </div>
      </div>
    </div>
  );
}
