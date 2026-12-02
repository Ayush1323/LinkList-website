import { useLayoutEffect, useRef } from 'react';
import { MousePointer2, Check, Timer, X, RotateCcw, Ruler, ScanSearch, Camera, Chrome, FileText, Type } from 'lucide-react';
import BrowserFrame from '../../mockups/BrowserFrame';
import { SCENES, SCENE_W, SCENE_H } from '../../mockups/scenes';
import PrivacyArt from '../../sections/Privacy/PrivacyArt';
import { Logo } from '../../components/Common';
import { gsap, registerGsap } from '../../animations/animationConfig';
import { playScene } from '../../animations/productAnimations';
import { LINKEDIN_SCRIPT, layout } from '../../data/videoScript';
import timings from './linkedin-timings.json';

/**
 * The LinkedIn cut: 1920×1080 (16:9), about 87 s, captions burned in because LinkedIn autoplays muted.
 * Problem first (hook in the first second), then the other everyday problems, "Meet LinkLens", how it works in
 * three steps, every other tool in its own full scene, privacy and the call to action. Words on the left, picture on
 * the right. Scene lengths come from the spoken narration (src/data/videoScript.js -> LINKEDIN_SCRIPT,
 * linkedin-timings.json). Rendered by `npm run assets:video -- --linkedin` into linkedin-post/.
 */
const W = 1920; const H = 1080;
const { segments: SEG, total: TOTAL } = layout(timings.durations, LINKEDIN_SCRIPT);
const seg = (id) => SEG.find((x) => x.id === id);
const TOOLS = SEG.filter((s) => s.tool);
/** The everyday problems shown after the colour struggle (one per caption chunk, after "And it's not just colours."). */
const PROBLEMS = [
  { icon: FileText, text: "Text won't copy cleanly", tag: 'Broken formatting' },
  { icon: Type, text: 'Which font is this?', tag: 'Aa ???' },
  { icon: Ruler, text: 'How much spacing?', tag: '24px? 20px?' },
  { icon: ScanSearch, text: 'Is this page SEO-ready?', tag: 'No idea' },
  { icon: Camera, text: 'Screenshot, crop, blur…', tag: '3 apps' },
];
// tool demos sit on the right; their titles on the left
const STAGE = { left: 790, top: 120, width: 1040 };
const LEFT = { position: 'absolute', left: 110, width: 640 };

/** Narration split into short caption chunks, timed by their share of the spoken line. */
function captionChunks() {
  const out = [];
  SEG.forEach((s) => {
    // never end a chunk on a small word ("scroll through hundreds of" / "lines of code")
    const SMALL = /^(of|the|a|an|and|to|for|in|on|your|you|from|with|it|is)$/i;
    const parts = s.cap ? s.cap.split('|') : s.say.split(/(?<=[.,?!:])\s+/).flatMap((p) => {
      const w = p.split(' ');
      if (w.length <= 6) return [p];
      let cut = Math.ceil(w.length / 2);
      while (cut < w.length - 1 && SMALL.test(w[cut - 1])) cut++;
      return [w.slice(0, cut).join(' '), w.slice(cut).join(' ')];
    });
    const chars = parts.reduce((n, p) => n + p.length, 0);
    let t = s.voiceAt;
    parts.forEach((p) => {
      const d = (p.length / chars) * s.voiceLen;
      out.push({ text: p, at: t, end: t + d, seg: s.id });
      t += d;
    });
  });
  // keep each chunk up until the next one starts (no flicker between chunks of the same line)
  out.forEach((c, i) => { const n = out[i + 1]; c.out = n && n.at - c.end < 0.6 ? n.at : c.end + 0.25; });
  return out;
}
const CAPTIONS = captionChunks();

const display = { fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-.045em', lineHeight: 1.02, color: '#fff' };
const center = { position: 'absolute', left: 0, right: 0, textAlign: 'center' };

function VScene({ name, left = STAGE.left, top = STAGE.top, width = STAGE.width }) {
  const { Comp, url, interactive } = SCENES[name];
  return (
    <div data-vscene={name} data-interactive={interactive ? '1' : undefined} style={{ position: 'absolute', left, top, width }}>
      <BrowserFrame w={SCENE_W} h={SCENE_H} url={url}>
        <div data-vroot data-scene={interactive ? undefined : name} style={{ width: SCENE_W, height: SCENE_H }}><Comp /></div>
      </BrowserFrame>
    </div>
  );
}

const CODE = [
  '<section class="hero hero--xl">', '  <div class="hero__inner container">', '    <h1 class="title title--display">', '      Infrastructure that stays…',
  '.title--display {', '  font-family: var(--font-2), Manrope;', '  font-size: clamp(2.4rem, 5vw, 4rem);', '  color: var(--c-ink-900);', '}',
  ':root {', '  --c-brand-500: #4f46e5;', '  --c-brand-550: #4b44e0;', '  --c-brand-600: #4338ca;', '  --c-accent: #38bdf8;', '}',
  '.btn--primary {', '  background: var(--c-brand-550);', '  padding: 14px 22px;', '  border-radius: 12px;', '}', '.btn--primary:hover {',
  '  background: color-mix(in srgb, …);', '}', '@media (min-width: 768px) {', '  .hero { padding: 120px 0 96px; }', '}', '.card { margin: 0 0 24px; }',
  '.card__title { font: 600 20px/1.3 Inter; }', '.grid { gap: 32px 24px; }',
];

export default function LinkedInComposition() {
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
      // the hook is never hidden: it must be on screen in the very first frame (LinkedIn's autoplay frame)
      gsap.set(qa('[data-s]:not([data-s="hook"]), [data-vscene], [data-cap]'), { autoAlpha: 0 });
      master = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      const pop = (el, at, d = 0.45) => master.fromTo(el, { autoAlpha: 0, y: 26, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: d, ease: 'back.out(1.6)' }, at);
      const out = (el, at, d = 0.3) => master.to(el, { autoAlpha: 0, duration: d, ease: 'power2.in' }, at);

      master.fromTo(q('[data-bg]'), { backgroundPosition: '0% 0%' }, { backgroundPosition: '100% 100%', duration: TOTAL, ease: 'none' }, 0);

      // ---------- 1. Hook: visible from the very first frame (it is also LinkedIn's autoplay frame)
      master.fromTo(q('[data-hook-cursor]'), { x: 1640, y: 860 }, { x: 1330, y: 640, duration: 1.4, ease: 'power2.inOut' }, 0.2);
      master.fromTo(q('[data-hook-q]'), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'back.out(2)' }, 1.3);
      master.to(q('[data-hook-swatch]'), { boxShadow: '0 0 0 10px rgba(99,102,241,.35)', duration: 0.5, yoyo: true, repeat: 3 }, 0.9);

      // ---------- 2. Struggle: the DevTools grind, step by step, with a timer running
      const S = seg('struggle');
      master.to(q('[data-s="hook"] [data-site]'), { x: 80, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, S.start);
      master.to(q('[data-hook-title]'), { autoAlpha: 0, duration: 0.3 }, S.start);
      master.set(q('[data-s="hook"]'), { autoAlpha: 0 }, S.start + 0.5);
      master.set(q('[data-s="struggle"]'), { autoAlpha: 1 }, S.start);
      master.fromTo(q('[data-devtools]'), { x: 160, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out' }, S.start + 0.05);
      master.fromTo(q('[data-code]'), { y: 0 }, { y: -760, duration: S.len, ease: 'power1.in' }, S.start + 1.6);
      const timer = q('[data-timer-text]');
      const clock = { s: 0 };
      master.fromTo(q('[data-timer]'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, S.start + 0.4);
      master.fromTo(clock, { s: 0 }, {
        s: 599, duration: S.len + 1.2, ease: 'power2.in',
        onUpdate: () => { const v = Math.round(clock.s); timer.textContent = `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; },
      }, S.start + 0.4);
      const chips = qa('[data-step-chip]');
      // each chip lands as the voice says it (spread over the spoken line)
      chips.forEach((c, i) => pop(c, S.voiceAt + (S.voiceLen * i) / chips.length, 0.4));
      master.to(q('[data-wrong]'), { x: 8, duration: 0.06, yoyo: true, repeat: 5, ease: 'none' }, S.voiceAt + (S.voiceLen * 3) / chips.length + 0.3);

      // ---------- 3. Ten minutes gone
      const G = seg('wasted');
      master.to([q('[data-devtools]'), ...chips], { filter: 'blur(8px) brightness(.35)', duration: 0.5 }, G.start);
      master.to(q('[data-timer]'), { scale: 1.5, x: -720, y: 150, backgroundColor: 'rgba(225,29,72,.95)', borderColor: 'rgba(253,164,175,.9)', duration: 0.5, ease: 'back.out(1.6)' }, G.start);
      master.call(() => { timer.textContent = '10:00'; }, null, G.start + 0.5);
      master.fromTo(q('[data-gone]'), { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'expo.out' }, G.voiceAt);
      master.fromTo(q('[data-gone2]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4 }, G.voiceAt + G.voiceLen * 0.45);
      master.to(q('[data-s="struggle"]'), { autoAlpha: 0, scale: 1.04, duration: 0.45, ease: 'power2.in' }, G.end - 0.4);

      // ---------- 3b. And it's not just colours: the other everyday problems, one card per spoken item
      const O = seg('others');
      master.set(q('[data-s="others"]'), { autoAlpha: 1 }, O.start);
      master.fromTo(q('[data-others-title]'), { autoAlpha: 0, y: 30, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, O.start + 0.1);
      const oCaps = CAPTIONS.filter((c) => c.seg === 'others').slice(1); // first chunk is the title line
      qa('[data-problem]').forEach((card, i) => {
        const at = oCaps[i] ? oCaps[i].at : O.voiceAt + i;
        master.fromTo(card, { autoAlpha: 0, x: 120, scale: 0.95 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.45, ease: 'back.out(1.5)' }, at);
        master.fromTo(card.querySelector('[data-ptag]'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2.2)' }, at + 0.35);
        master.to(card, { x: 6, duration: 0.05, yoyo: true, repeat: 3, ease: 'none' }, at + 0.55);
      });
      master.to(q('[data-others-title]'), { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power2.in' }, O.voiceAt + O.voiceLen + 0.05);
      master.fromTo(q('[data-too-many]'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'expo.out' }, O.voiceAt + O.voiceLen + 0.32);
      master.to(q('[data-s="others"]'), { autoAlpha: 0, scale: 1.04, duration: 0.4, ease: 'power2.in' }, O.end - 0.4);

      // ---------- 4. There's a better way. Meet LinkLens.
      const I = seg('intro');
      master.set(q('[data-s="intro"]'), { autoAlpha: 1 }, I.start);
      master.fromTo(q('[data-better]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.45 }, I.start + 0.1);
      master.fromTo(q('[data-logo]'), { scale: 0.3, autoAlpha: 0, rotation: -18 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 0.9, ease: 'expo.out' }, I.voiceAt + I.voiceLen * 0.45);
      master.fromTo(q('[data-sweep]'), { xPercent: -160 }, { xPercent: 260, duration: 1.1, ease: 'power2.inOut' }, I.voiceAt + I.voiceLen * 0.45 + 0.4);
      master.fromTo(q('[data-glow]'), { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.2 }, I.voiceAt + I.voiceLen * 0.4);
      master.fromTo(q('[data-meet]'), { autoAlpha: 0, y: 40, filter: 'blur(10px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' }, I.voiceAt + I.voiceLen * 0.55);
      master.to(q('[data-s="intro"]'), { autoAlpha: 0, y: -50, duration: 0.4, ease: 'power2.in' }, I.end - 0.4);

      // ---------- 5. Every tool in its own full scene: Hover, Discover, Copy, then Spacing, SEO, Screenshot
      master.set(q('[data-s="tools"]'), { autoAlpha: 1 }, TOOLS[0].start);
      TOOLS.forEach((d, i) => {
        const host = q(`[data-vscene="${d.scene}"]`);
        const head = q(`[data-tool-head="${i}"]`);
        master.fromTo(host, { autoAlpha: 0, x: 140, scale: 0.96 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.6, ease: 'expo.out' }, d.start);
        master.fromTo(host, { scale: 1 }, { scale: 1.03, duration: d.len - 0.6, ease: 'none', immediateRender: false }, d.start + 0.6);
        if (!host.dataset.interactive) {
          const { tl } = playScene(host.querySelector('[data-vroot]'), { loop: false, gap: 0.55, hold: 0.5, startDelay: 0 });
          // readable speed: only a demo longer than its scene is sped up, just enough to finish before the cut
          if (tl) { tl.pause(0); tl.timeScale(Math.max(1, tl.duration() / (d.len - 1.1))); master.add(tl.paused(false), d.start + 0.45); }
        }
        master.fromTo(head.querySelectorAll('[data-hp]'), { autoAlpha: 0, x: -40 }, { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.09, ease: 'back.out(1.6)' }, d.start + 0.05);
        out(head.querySelectorAll('[data-hp]'), d.end - 0.3, 0.25);
        master.to(host, { autoAlpha: 0, x: -100, duration: 0.35, ease: 'power2.in' }, d.end - 0.35);
        const dot = q(`[data-dot="${i}"]`);
        master.to(dot, { backgroundColor: '#6366f1', width: 54, duration: 0.3 }, d.start + 0.05);
        master.to(dot, { backgroundColor: '#34d399', width: 18, duration: 0.3 }, d.end - 0.2);
      });
      master.set(q('[data-s="tools"]'), { autoAlpha: 0 }, TOOLS[TOOLS.length - 1].end);

      // ---------- 6. Privacy
      const P = seg('privacy');
      master.set(q('[data-s="privacy"]'), { autoAlpha: 1 }, P.start);
      master.fromTo(q('[data-priv-art]'), { scale: 0.8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: 'expo.out' }, P.start);
      master.to(qa('[data-s="privacy"] [data-pa-orb]'), { rotation: '+=160', svgOrigin: '280 226', duration: P.len, ease: 'none' }, P.start);
      master.fromTo(q('[data-priv-title]'), { autoAlpha: 0, x: -40 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'back.out(1.6)' }, P.start + 0.1);
      qa('[data-priv-chip]').forEach((c, i) => pop(c, P.voiceAt + P.voiceLen * (0.55 + i * 0.22)));
      master.to(q('[data-s="privacy"]'), { autoAlpha: 0, duration: 0.35 }, P.end - 0.35);

      // ---------- 7. Call to action (stays to the end)
      const C = seg('cta');
      master.set(q('[data-s="cta"]'), { autoAlpha: 1 }, C.start);
      master.fromTo(q('[data-cta-logo]'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: 'expo.out' }, C.start + 0.05);
      master.fromTo(q('[data-sweep2]'), { xPercent: -160 }, { xPercent: 260, duration: 1.2, ease: 'power2.inOut' }, C.start + 0.5);
      master.fromTo(q('[data-cta-title]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'expo.out' }, C.start + 0.3);
      master.fromTo(q('[data-cta-btn]'), { autoAlpha: 0, y: 30, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, C.voiceAt + 0.4);
      master.to(q('[data-cta-btn] > span'), { scale: 1.05, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 5 }, C.voiceAt + 1);
      master.fromTo(q('[data-cta-sub]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, C.voiceAt + 0.9);
      master.fromTo(q('[data-cta-link]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45 }, C.voiceAt + C.voiceLen + 0.2);

      // ---------- burned-in captions
      CAPTIONS.forEach((c, i) => {
        const el = q(`[data-cap="${i}"]`);
        master.fromTo(el, { autoAlpha: 0, y: 14, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out' }, c.at);
        master.to(el, { autoAlpha: 0, duration: 0.1 }, c.out - 0.1); // gone before the next one appears: never two at once
      });

      master.to({}, { duration: 0.01 }, TOTAL - 0.01);
      window.__video = { duration: TOTAL, seek: (t) => { master.seek(Math.min(t, TOTAL), false); }, ready: true, width: W, height: H };
      master.seek(0);
      if (new URLSearchParams(location.search).has('play')) master.play(0);
    };
    let id;
    document.fonts.ready.then(() => { id = requestAnimationFrame(() => requestAnimationFrame(build)); });
    return () => { cancelled = true; cancelAnimationFrame(id); master && master.kill(); delete window.__video; };
  }, []);

  const chip = { display: 'inline-flex', alignItems: 'center', gap: 14, padding: '16px 28px', borderRadius: 18, fontSize: 36, fontWeight: 700, fontFamily: 'var(--font-sans)' };
  const kicker = { display: 'inline-block', padding: '8px 20px', borderRadius: 999, background: 'rgba(99,102,241,.2)', border: '1px solid rgba(129,140,248,.5)', color: '#c7d2fe', fontSize: 24, fontWeight: 800, letterSpacing: '.14em' };
  return (
    <div ref={root} id="video-root" style={{ width: W, height: H, position: 'relative', overflow: 'hidden', background: '#080d1a', fontFamily: 'var(--font-sans)' }}>
      <div data-bg style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(900px 650px at 12% 10%, rgba(99,102,241,.38), transparent 60%), radial-gradient(800px 600px at 92% 90%, rgba(56,189,248,.22), transparent 60%), radial-gradient(700px 500px at 70% 20%, rgba(167,139,250,.16), transparent 60%)', backgroundSize: '140% 140%' }} />
      <div className="bg-grid" style={{ position: 'absolute', inset: 0 }} />
      <style>{'#video-root .browser{box-shadow:0 40px 70px -24px rgba(0,0,0,.75),0 0 0 1px rgba(99,102,241,.15)}#video-root .ll-panel{box-shadow:0 20px 40px -14px rgba(15,23,42,.5)}'}</style>

      {/* 1. hook: question on the left, a website on the right */}
      <div data-s="hook" style={{ position: 'absolute', inset: 0 }}>
        <div data-hook-title style={{ ...LEFT, top: 250, width: 820, ...display, fontSize: 112 }}>
          Want to copy<br /><span className="grad-text">one colour</span><br />from a website?
        </div>
        <div data-site style={{ position: 'absolute', left: 1000, top: 190, width: 820, height: 560, borderRadius: 28, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 80px -24px rgba(0,0,0,.8)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '20px 30px', borderBottom: '1px solid #e2e8f0' }}>
            <span style={{ width: 30, height: 30, borderRadius: 9, background: 'linear-gradient(135deg,#fb923c,#f43f5e)' }} />
            <b style={{ fontSize: 26, color: '#0f172a' }}>Aster</b>
          </div>
          <div style={{ padding: '50px 50px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 60, letterSpacing: '-.04em', lineHeight: 1.05, color: '#0b1226' }}>Ship faster.<br />Sleep better.</div>
            <div style={{ marginTop: 18, fontSize: 26, color: '#64748b' }}>Deploy and scale from one calm dashboard.</div>
            <span data-hook-swatch style={{ display: 'inline-block', marginTop: 42, padding: '22px 42px', borderRadius: 16, background: '#4b44e0', color: '#fff', fontSize: 30, fontWeight: 700 }}>Start free</span>
          </div>
        </div>
        <div data-hook-q style={{ position: 'absolute', left: 1380, top: 560, padding: '10px 20px', borderRadius: 14, background: '#0b1226', color: '#fff', fontSize: 32, fontWeight: 800, fontFamily: 'var(--font-mono)', visibility: 'hidden' }}>#??????</div>
        <MousePointer2 data-hook-cursor size={64} fill="#fff" color="#0b1226" style={{ position: 'absolute', left: 0, top: 0 }} />
      </div>

      {/* 2-3. struggle (steps on the left, DevTools on the right) + ten minutes gone */}
      <div data-s="struggle" style={{ position: 'absolute', inset: 0 }}>
        <div data-devtools style={{ position: 'absolute', left: 880, top: 140, width: 940, height: 760, borderRadius: 24, overflow: 'hidden', background: '#0f172a', border: '1px solid rgba(255,255,255,.12)', boxShadow: '0 40px 80px -20px rgba(0,0,0,.8)' }}>
          <div style={{ display: 'flex', gap: 28, padding: '16px 24px', background: '#151d33', fontSize: 22, color: '#94a3b8' }}><b style={{ color: '#e2e8f0' }}>Elements</b><span>Styles</span><span>Computed</span><span>Console</span></div>
          <div data-code style={{ padding: '18px 26px', fontFamily: 'var(--font-mono)', fontSize: 24, lineHeight: 1.75, color: '#94a3b8', whiteSpace: 'pre' }}>
            {[...CODE, ...CODE].map((l, i) => (
              <div key={i} style={{ color: /#[0-9a-f]{6}/.test(l) ? '#fde68a' : l.trim().startsWith('<') ? '#c4b5fd' : undefined }}>{l}</div>
            ))}
          </div>
        </div>
        <div style={{ position: 'absolute', left: 110, top: 190, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>
          {[['Right-click', null], ['Inspect', null], ['Scroll 300+ lines of code', null], ['Copy the wrong value', 'wrong'], ['Try again…', 'again']].map(([t, k]) => (
            <span key={t} data-step-chip data-wrong={k === 'wrong' ? '' : undefined} style={{ ...chip, visibility: 'hidden', background: k === 'wrong' ? 'rgba(225,29,72,.92)' : 'rgba(255,255,255,.95)', color: k === 'wrong' ? '#fff' : '#0b1226', boxShadow: '0 24px 48px -16px rgba(0,0,0,.7)' }}>
              {k === 'wrong' ? <X size={36} strokeWidth={3} /> : k === 'again' ? <RotateCcw size={34} strokeWidth={2.6} /> : <MousePointer2 size={32} />}{t}
            </span>
          ))}
        </div>
        <div data-timer style={{ position: 'absolute', right: 110, top: 52, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '12px 22px', borderRadius: 999, background: 'rgba(15,23,42,.92)', border: '1px solid rgba(255,255,255,.2)', color: '#fff', fontSize: 34, fontWeight: 800, fontFamily: 'var(--font-mono)', visibility: 'hidden' }}>
          <Timer size={34} /><span data-timer-text>00:00</span>
        </div>
        <div data-gone style={{ ...center, top: 380, ...display, fontSize: 130, visibility: 'hidden' }}>10 minutes gone.</div>
        <div data-gone2 style={{ ...center, top: 560, ...display, fontSize: 72, color: '#fda4af', visibility: 'hidden' }}>For one colour. 😩</div>
      </div>

      {/* 3b. the other everyday problems: title on the left, cards on the right */}
      <div data-s="others" style={{ position: 'absolute', inset: 0 }}>
        <div data-others-title style={{ ...LEFT, top: 340, width: 720, ...display, fontSize: 92, visibility: 'hidden' }}>And it's not<br /><span style={{ color: '#fda4af' }}>just colours.</span></div>
        <div data-too-many style={{ ...LEFT, top: 340, width: 720, ...display, fontSize: 92, visibility: 'hidden' }}>Too many tools.<br /><span style={{ color: '#fda4af' }}>Too many clicks.</span></div>
        <div style={{ position: 'absolute', left: 860, right: 100, top: 100, display: 'flex', flexDirection: 'column', gap: 22 }}>
          {PROBLEMS.map((p) => {
            const I = p.icon;
            return (
              <div key={p.text} data-problem style={{ visibility: 'hidden', display: 'flex', alignItems: 'center', gap: 26, padding: '24px 30px', borderRadius: 28, background: 'rgba(15,23,42,.92)', border: '1px solid rgba(255,255,255,.12)', boxShadow: '0 24px 48px -18px rgba(0,0,0,.7)' }}>
                <span style={{ display: 'grid', placeItems: 'center', width: 84, height: 84, borderRadius: 22, background: 'rgba(244,63,94,.16)', color: '#fb7185', flexShrink: 0 }}><I size={44} /></span>
                <span style={{ flex: 1, color: '#fff', fontSize: 42, fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-.02em' }}>{p.text}</span>
                <span data-ptag style={{ padding: '10px 18px', borderRadius: 14, background: 'rgba(244,63,94,.92)', color: '#fff', fontSize: 26, fontWeight: 800, whiteSpace: 'nowrap' }}>{p.tag}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. meet LinkLens */}
      <div data-s="intro" style={{ position: 'absolute', inset: 0 }}>
        <div data-better style={{ ...center, top: 120, fontSize: 48, fontWeight: 700, color: '#cbd5e1', visibility: 'hidden' }}>There's a better way.</div>
        <div data-glow style={{ position: 'absolute', left: 710, top: 150, width: 500, height: 500, borderRadius: 999, background: 'radial-gradient(closest-side, rgba(99,102,241,.65), transparent)' }} />
        <div data-logo style={{ position: 'absolute', left: 840, top: 260, width: 240, height: 240, borderRadius: 56, overflow: 'hidden', visibility: 'hidden' }}>
          <Logo size={240} withWord={false} />
          <div data-sweep style={{ position: 'absolute', top: -40, bottom: -40, width: 100, left: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)' }} />
        </div>
        <div data-meet style={{ ...center, top: 580, ...display, fontSize: 132, visibility: 'hidden' }}>Meet <span className="grad-text">LinkLens.</span></div>
      </div>

      {/* 5. every tool, one full scene each: title + shortcut on the left, demo on the right */}
      <div data-s="tools" style={{ position: 'absolute', inset: 0 }}>
        {TOOLS.map((d, i) => (
          <div key={d.id} data-tool-head={i} style={{ ...LEFT, top: 290 }}>
            <div data-hp style={{ ...kicker, visibility: 'hidden' }}>{d.kicker}</div>
            <div data-hp style={{ visibility: 'hidden', marginTop: 18, ...display, fontSize: d.title.length > 10 ? 96 : 120 }}><span className="grad-text">{d.title}</span></div>
            <div data-hp style={{ visibility: 'hidden', marginTop: 26, display: 'flex', alignItems: 'center', gap: 12 }}>
              {d.keys.map((k, j) => (
                <span key={k + j} style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                  {j > 0 && <span style={{ color: '#64748b', fontSize: 28 }}>+</span>}
                  <kbd style={{ display: 'inline-grid', placeItems: 'center', minWidth: 58, height: 56, padding: '0 16px', borderRadius: 12, background: 'linear-gradient(#1e2745,#141b33)', border: '1px solid rgba(255,255,255,.2)', borderBottomWidth: 4, color: '#e2e8f0', fontSize: 26, fontWeight: 800, fontFamily: 'var(--font-sans)' }}>{k}</kbd>
                </span>
              ))}
            </div>
          </div>
        ))}
        {TOOLS.map((d) => <VScene key={d.id} name={d.scene} />)}
        <div style={{ position: 'absolute', left: STAGE.left, width: STAGE.width, top: 850, display: 'flex', justifyContent: 'center', gap: 14 }}>
          {TOOLS.map((d, i) => <span key={d.id} data-dot={i} style={{ width: 18, height: 18, borderRadius: 999, background: 'rgba(255,255,255,.2)' }} />)}
        </div>
      </div>

      {/* 6. privacy: title + chips on the left, illustration on the right */}
      <div data-s="privacy" style={{ position: 'absolute', inset: 0 }}>
        <div data-priv-title style={{ ...LEFT, top: 270, width: 780, ...display, fontSize: 108, visibility: 'hidden' }}>Runs in<br /><span className="grad-text">your browser.</span></div>
        <div data-priv-art style={{ position: 'absolute', left: 960, top: 90, width: 860 }}><PrivacyArt className="block w-full" /></div>
        <div style={{ position: 'absolute', left: 110, top: 560, display: 'flex', gap: 20 }}>
          {['No servers', 'No tracking'].map((t) => (
            <span key={t} data-priv-chip style={{ ...chip, visibility: 'hidden', border: '2px solid rgba(52,211,153,.5)', background: 'rgba(16,185,129,.16)', color: '#a7f3d0' }}><Check size={36} strokeWidth={3} />{t}</span>
          ))}
        </div>
      </div>

      {/* 7. call to action */}
      <div data-s="cta" style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', left: 560, top: 40, width: 800, height: 560, borderRadius: 999, background: 'radial-gradient(closest-side, rgba(99,102,241,.55), transparent)' }} />
        <div data-cta-logo style={{ position: 'absolute', left: 875, top: 110, width: 170, height: 170, borderRadius: 42, overflow: 'hidden', visibility: 'hidden' }}>
          <Logo size={170} withWord={false} />
          <div data-sweep2 style={{ position: 'absolute', top: -40, bottom: -40, width: 80, left: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)' }} />
        </div>
        <div data-cta-title style={{ ...center, top: 330, ...display, fontSize: 120, visibility: 'hidden' }}>Hover. Discover. <span className="grad-text">Copy.</span></div>
        <div data-cta-btn style={{ ...center, top: 520, visibility: 'hidden' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 16, padding: '26px 48px', borderRadius: 24, background: 'linear-gradient(135deg,#6366f1,#4f46e5 60%,#3b82f6)', color: '#fff', fontWeight: 800, fontSize: 42, boxShadow: '0 30px 70px -18px rgba(99,102,241,.95)' }}><Chrome size={44} />Add to Chrome - it's free</span>
        </div>
        <div data-cta-sub style={{ ...center, top: 680, fontSize: 32, color: '#94a3b8', visibility: 'hidden' }}>Chrome Web Store <span style={{ color: '#475569', margin: '0 10px' }}>·</span> linklens.in</div>
        <div data-cta-link style={{ ...center, top: 760, visibility: 'hidden' }}>
          <span style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 999, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', color: '#e2e8f0', fontSize: 30, fontWeight: 700 }}>🔗 Link in the comments 👇</span>
        </div>
      </div>

      {/* burned-in captions (LinkedIn autoplays muted) */}
      {CAPTIONS.map((c, i) => (
        <div key={i} data-cap={i} style={{ position: 'absolute', left: 120, right: 120, bottom: 42, display: 'flex', justifyContent: 'center' }}>
          <span style={{ maxWidth: 1500, padding: '14px 32px', borderRadius: 20, background: 'rgba(8,13,26,.84)', border: '1px solid rgba(255,255,255,.12)', color: '#fff', fontSize: 46, fontWeight: 800, lineHeight: 1.2, textAlign: 'center', fontFamily: 'var(--font-display)', letterSpacing: '-.02em', boxShadow: '0 20px 40px -12px rgba(0,0,0,.6)' }}>{c.text}</span>
        </div>
      ))}
    </div>
  );
}
