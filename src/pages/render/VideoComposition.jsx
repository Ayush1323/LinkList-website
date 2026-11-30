import { useLayoutEffect, useRef } from 'react';
import { Copy, Search, FileCode2, MousePointer2, Check } from 'lucide-react';
import BrowserFrame from '../../mockups/BrowserFrame';
import { SCENES, SCENE_W, SCENE_H } from '../../mockups/scenes';
import PrivacyArt from '../../sections/Privacy/PrivacyArt';
import { Logo } from '../../components/Common';
import { gsap, registerGsap } from '../../animations/animationConfig';
import { playScene } from '../../animations/productAnimations';
import { TOOL_SCENES, layout } from '../../data/videoScript';
import timings from './narration-timings.json';

/**
 * The narrated product video as a single, seekable GSAP timeline at 1920×1080.
 * Scene lengths come from the spoken narration (src/data/videoScript.js + narration-timings.json, written by
 * scripts/audio.mjs), so the picture always waits for the voice. scripts/render-video.mjs calls
 * window.__video.seek(t) for every frame and records it. Storyboard: docs/video-storyboard.md
 */
const { segments: SEG, total: TOTAL } = layout(timings.durations);
export const DURATION = TOTAL;
const seg = (id) => SEG.find((x) => x.id === id);
const TOOLS = SEG.filter((x) => x.tool);
const STAGE_W = 1220; // browser width for tool scenes: leaves room for the title above and the progress strip below

function VScene({ name, width = STAGE_W, top = 190 }) {
  const { Comp, url, interactive } = SCENES[name];
  return (
    <div data-vscene={name} data-interactive={interactive ? '1' : undefined} style={{ position: 'absolute', left: '50%', top, width, marginLeft: -width / 2 }}>
      <BrowserFrame w={SCENE_W} h={SCENE_H} url={url}>
        <div data-vroot data-scene={interactive ? undefined : name} style={{ width: SCENE_W, height: SCENE_H }}><Comp /></div>
      </BrowserFrame>
    </div>
  );
}

const Title = ({ children, id, size = 92, style }) => (
  <div data-t={id} style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: size, letterSpacing: '-.045em', lineHeight: 1.02, color: '#fff', visibility: 'hidden', ...style }}>{children}</div>
);

function ProblemScene() {
  const win = { position: 'absolute', borderRadius: 16, overflow: 'hidden', background: '#10182b', border: '1px solid rgba(255,255,255,.12)', boxShadow: '0 40px 80px -20px rgba(0,0,0,.8)' };
  return (
    <div data-s="problem" style={{ position: 'absolute', inset: 0 }}>
      {/* tab strip with too many tabs */}
      <div data-w style={{ ...win, left: 160, top: 120, width: 1000, height: 560 }}>
        <div className="flex gap-1 p-2" style={{ background: '#151d33' }}>{Array.from({ length: 14 }).map((_, i) => <span key={i} style={{ flex: 1, height: 26, borderRadius: 7, background: i === 5 ? '#273257' : '#1b2440' }} />)}</div>
        <div className="ws" style={{ height: 520 }}><div style={{ padding: 40 }}><div style={{ width: 460, height: 40, borderRadius: 8, background: '#e2e8f0' }} /><div style={{ width: 380, height: 14, borderRadius: 7, background: '#e2e8f0', marginTop: 20 }} /><div style={{ width: 340, height: 14, borderRadius: 7, background: '#e2e8f0', marginTop: 10 }} /></div></div>
      </div>
      {/* devtools */}
      <div data-w style={{ ...win, left: 860, top: 330, width: 760, height: 520, fontFamily: 'var(--font-mono)', fontSize: 15, color: '#94a3b8' }}>
        <div className="flex gap-6 px-4 py-2.5" style={{ background: '#151d33', fontFamily: 'var(--font-sans)', fontSize: 14 }}><b style={{ color: '#e2e8f0' }}>Elements</b><span>Console</span><span>Sources</span><span>Network</span></div>
        <div style={{ padding: 18, lineHeight: 1.9 }}>
          <div>&lt;<span style={{ color: '#c4b5fd' }}>section</span> <span style={{ color: '#7dd3fc' }}>class</span>=<span style={{ color: '#86efac' }}>"features"</span>&gt;</div>
          <div style={{ paddingLeft: 22 }}>&lt;<span style={{ color: '#c4b5fd' }}>div</span> <span style={{ color: '#7dd3fc' }}>class</span>=<span style={{ color: '#86efac' }}>"card card--lg"</span>&gt;</div>
          <div style={{ paddingLeft: 44, background: 'rgba(99,102,241,.2)' }}>&lt;<span style={{ color: '#c4b5fd' }}>h3</span>&gt;Realtime Sync&lt;/<span style={{ color: '#c4b5fd' }}>h3</span>&gt;</div>
          <div style={{ paddingLeft: 44 }}>&lt;<span style={{ color: '#c4b5fd' }}>p</span>&gt;…&lt;/<span style={{ color: '#c4b5fd' }}>p</span>&gt;</div>
          <div style={{ marginTop: 14, borderTop: '1px solid #1e293b', paddingTop: 12 }}>font-family: <span style={{ color: '#fde68a' }}>Manrope, ui-sans-serif</span>;<br />margin: <span style={{ color: '#fde68a' }}>0 0 24px</span>;<br />padding: <span style={{ color: '#fde68a' }}>18px</span>;</div>
        </div>
      </div>
      {/* notes */}
      <div data-w style={{ ...win, left: 240, top: 640, width: 520, height: 260, background: '#fefce8', color: '#713f12', padding: 26, fontSize: 22, fontFamily: 'var(--font-sans)' }}>
        <b>notes.txt</b><div style={{ marginTop: 12, lineHeight: 1.6 }}>Realtime Sync - Keep every cl…<br />#4f46e5? #4F46E6?<br />margin 24? 20?</div>
      </div>
      {[[Copy, 1250, 170], [Search, 170, 520], [FileCode2, 1640, 240]].map(([I, x, y], i) => (
        <div key={i} data-w style={{ ...win, left: x, top: y, width: 110, height: 110, display: 'grid', placeItems: 'center', color: '#a5b4fc' }}><I size={44} /></div>
      ))}
      <MousePointer2 data-pcursor size={46} fill="#fff" color="#0b1226" style={{ position: 'absolute', left: 0, top: 0 }} />
    </div>
  );
}

const kbd = { display: 'inline-grid', placeItems: 'center', minWidth: 44, height: 44, padding: '0 12px', borderRadius: 10, background: 'linear-gradient(#1e2745,#141b33)', border: '1px solid rgba(255,255,255,.18)', borderBottomWidth: 3, color: '#e2e8f0', fontSize: 21, fontWeight: 700, fontFamily: 'var(--font-sans)' };

/** Tool title block above the demo: step, name, keyboard shortcut and a one-line summary. */
function ToolHeading({ tool, index }) {
  return (
    <div data-head={tool.id} style={{ position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: 'var(--font-sans)' }}>
      <div data-hp style={{ visibility: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <span style={{ padding: '7px 16px', borderRadius: 999, background: 'rgba(99,102,241,.18)', border: '1px solid rgba(129,140,248,.45)', color: '#c7d2fe', fontSize: 22, fontWeight: 700, letterSpacing: '.06em' }}>{index + 1} / {TOOLS.length}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 64, letterSpacing: '-.04em', color: '#fff', lineHeight: 1.05 }}>{tool.name}</span>
      </div>
      <div data-hp style={{ visibility: 'hidden', marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 30, color: '#cbd5e1' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {tool.keys.map((k, j) => <span key={k + j} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>{j > 0 && <span style={{ color: '#64748b', fontSize: 22 }}>+</span>}<kbd style={kbd}>{k}</kbd></span>)}
        </span>
        <span style={{ color: '#475569' }}>·</span>
        <span>{tool.tagline}</span>
      </div>
    </div>
  );
}

/** Chapter strip under the demos: where you are in the tour. */
function ProgressStrip() {
  return (
    <div data-strip style={{ position: 'absolute', left: 0, right: 0, top: 1006, visibility: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
        {TOOLS.map((t, i) => (
          <span key={t.id} data-chip={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 18px', borderRadius: 999, border: '1px solid rgba(255,255,255,.14)', background: 'rgba(255,255,255,.06)', color: '#94a3b8', fontSize: 20, fontWeight: 600, fontFamily: 'var(--font-sans)' }}>
            <span style={{ position: 'relative', display: 'inline-grid', placeItems: 'center', width: 24, height: 24, borderRadius: 999, background: 'rgba(255,255,255,.1)' }}>
              <span data-num style={{ fontSize: 14, fontWeight: 800 }}>{i + 1}</span>
              <span data-tick style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', borderRadius: 999, background: 'rgba(16,185,129,.2)', visibility: 'hidden' }}><Check size={16} strokeWidth={3.2} color="#34d399" /></span>
            </span>
            {t.name}
          </span>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 66, height: 6, background: 'rgba(255,255,255,.06)' }}>
        <div data-bar style={{ height: '100%', background: 'linear-gradient(90deg,#6366f1,#38bdf8)', transformOrigin: '0 50%', transform: 'scaleX(0)' }} />
      </div>
    </div>
  );
}

export default function VideoComposition() {
  const root = useRef(null);
  useLayoutEffect(() => {
    registerGsap();
    let master;
    let cancelled = false;
    const build = () => {
      if (cancelled) return;
      const r = root.current;
      const q = (s) => r.querySelector(s);
      const qa = (s) => r.querySelectorAll(s);
      gsap.set(qa('[data-s], [data-vscene], [data-t]'), { autoAlpha: 0 });
      master = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      const show = (sel, at, d = 0.6) => master.to(q(sel), { autoAlpha: 1, duration: d }, at);
      const hide = (sel, at, d = 0.5) => master.to(q(sel), { autoAlpha: 0, duration: d }, at);
      const title = (id, at, out) => {
        const el = q(`[data-t="${id}"]`);
        master.fromTo(el, { autoAlpha: 0, y: 40, filter: 'blur(12px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }, at);
        if (out) master.to(el, { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.in' }, out);
      };

      // background drift for the whole film
      master.fromTo(q('[data-bg]'), { backgroundPosition: '0% 0%' }, { backgroundPosition: '100% 100%', duration: DURATION, ease: 'none' }, 0);

      // 1 - Problem: too many tools
      const P = seg('problem');
      show('[data-s="problem"]', P.start, 0.01);
      master.from(qa('[data-s="problem"] [data-w]'), { y: 120, scale: 0.85, autoAlpha: 0, rotation: () => gsap.utils.random(-6, 6), duration: 1.1, stagger: 0.28, ease: 'back.out(1.3)' }, P.start + 0.1);
      master.to(qa('[data-s="problem"] [data-w]'), { x: () => gsap.utils.random(-26, 26), y: () => gsap.utils.random(-20, 20), rotation: () => gsap.utils.random(-3, 3), duration: 1.6, ease: 'sine.inOut', stagger: 0.06, repeat: 3, yoyo: true }, P.start + 2);
      const pc = q('[data-pcursor]');
      master.fromTo(pc, { x: 300, y: 300 }, { keyframes: [{ x: 1100, y: 520, duration: 0.9 }, { x: 420, y: 760, duration: 0.9 }, { x: 1500, y: 300, duration: 0.9 }, { x: 700, y: 400, duration: 0.9 }, { x: 1250, y: 820, duration: 0.9 }], ease: 'power2.inOut' }, P.start + 1.2);
      master.to(q('[data-s="problem"]'), { filter: 'blur(10px) brightness(.4)', duration: 1 }, P.start + P.len * 0.55);
      title('problem', P.start + P.len * 0.58, P.end - 0.7);
      master.to(q('[data-s="problem"]'), { autoAlpha: 0, scale: 1.08, duration: 0.8, ease: 'power2.in' }, P.end - 0.8);

      // 2 - Meet LinkLens
      const I = seg('intro');
      show('[data-s="intro"]', I.start, 0.01);
      master.fromTo(q('[data-logo]'), { scale: 0.4, autoAlpha: 0, rotation: -14 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 1.4, ease: 'expo.out' }, I.start + 0.1);
      master.fromTo(q('[data-sweep]'), { xPercent: -160 }, { xPercent: 260, duration: 1.6, ease: 'power2.inOut' }, I.start + 0.8);
      master.fromTo(q('[data-glow]'), { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 2 }, I.start + 0.2);
      master.to(q('[data-logo]'), { y: -10, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, I.start + 1.6);
      title('meet', I.start + 1.0);
      // the three verbs land one by one, in time with "hover, discover, and copy"
      show('[data-t="tag"]', I.start + 0.9, 0.01);
      qa('[data-verb]').forEach((el, k) => master.fromTo(el, { autoAlpha: 0, y: 24, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' }, I.voiceAt + I.voiceLen * 0.6 + k * 0.45));
      master.to(q('[data-s="intro"]'), { autoAlpha: 0, y: -60, duration: 0.6, ease: 'power2.in' }, I.end - 0.6);
      hide('[data-t="meet"]', I.end - 0.6); hide('[data-t="tag"]', I.end - 0.6);

      // 3 - The tools, one at a time: title + shortcut on top, the demo in the middle, progress strip below
      const strip = q('[data-strip]');
      master.fromTo(strip, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6 }, TOOLS[0].start + 0.2);
      TOOLS.forEach((d, i) => {
        const host = q(`[data-vscene="${d.id}"]`);
        const sroot = host.querySelector('[data-vroot]');
        const head = q(`[data-head="${d.id}"]`);
        const last = d.id === 'screenshot';
        // the demo slides in from the right, drifts slowly closer, slides out to the left
        master.fromTo(host, { autoAlpha: 0, x: 140, scale: 0.97 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.8, ease: 'expo.out' }, d.start);
        if (!last) master.fromTo(host, { scale: 1 }, { scale: 1.035, duration: d.len - 0.8, ease: 'none', immediateRender: false }, d.start + 0.8);
        if (!host.dataset.interactive) {
          const { tl } = playScene(sroot, { loop: false, gap: 0.7, hold: 0.6, startDelay: 0 });
          if (tl) {
            tl.pause(0);
            // natural speed; only a demo longer than its scene is gently sped up to fit
            tl.timeScale(Math.max(1, tl.duration() / (d.len - 1.4)));
            master.add(tl.paused(false), d.start + 0.7);
          }
        }
        master.fromTo(head.querySelectorAll('[data-hp]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'expo.out' }, d.start + 0.15);
        master.to(head.querySelectorAll('[data-hp]'), { autoAlpha: 0, y: -14, duration: 0.35, ease: 'power2.in' }, d.end - 0.45);
        if (!last) master.to(host, { autoAlpha: 0, x: -140, duration: 0.5, ease: 'power2.in' }, d.end - 0.5);
        // progress strip: this chip lights up while its tool is on screen, then gets a tick
        const chip = q(`[data-chip="${i}"]`);
        master.fromTo(chip, { backgroundColor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.14)', color: '#94a3b8', scale: 1 },
          { backgroundColor: 'rgba(99,102,241,0.95)', borderColor: 'rgba(165,180,252,0.9)', color: '#ffffff', scale: 1.06, duration: 0.4, immediateRender: false }, d.start + 0.1);
        master.to(chip, { backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'rgba(129,140,248,0.45)', color: '#e2e8f0', scale: 1, duration: 0.4 }, d.end - 0.2);
        master.fromTo(chip.querySelector('[data-tick]'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, immediateRender: false }, d.end - 0.2);
        master.to(chip.querySelector('[data-num]'), { autoAlpha: 0, duration: 0.2 }, d.end - 0.2);
      });
      master.fromTo(q('[data-bar]'), { scaleX: 0 }, { scaleX: 1, duration: seg('screenshot').end - TOOLS[0].start, ease: 'none' }, TOOLS[0].start);
      master.to(strip, { autoAlpha: 0, y: 30, duration: 0.5, ease: 'power2.in' }, seg('screenshot').end - 0.4);

      // 4 - "Everything you need": the screenshot steps back as the line lands
      const E = seg('everything');
      const shot = q('[data-vscene="screenshot"]');
      master.to(shot, { scale: 0.7, y: 40, duration: 1.2, ease: 'power3.inOut' }, E.start);
      title('everything', E.start + 0.3, E.end - 0.5);
      master.to(shot, { autoAlpha: 0, duration: 0.5 }, E.end - 0.5);

      // 5 - Privacy
      const V = seg('privacy');
      show('[data-s="privacy"]', V.start, 0.8);
      master.fromTo(q('[data-s="privacy"] svg'), { scale: 0.85 }, { scale: 1, duration: V.len, ease: 'power1.out' }, V.start);
      master.to(qa('[data-s="privacy"] [data-pa-orb]'), { rotation: '+=200', svgOrigin: '280 226', duration: V.len, ease: 'none' }, V.start);
      title('privacy', V.start + 0.8);
      master.fromTo(qa('[data-nochip]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.3 }, V.voiceAt + V.voiceLen * 0.7);
      master.to([q('[data-s="privacy"]'), q('[data-t="privacy"]'), ...qa('[data-nochip]')], { autoAlpha: 0, duration: 0.6 }, V.end - 0.6);

      // 6 - Call to action (stays to the end)
      const C = seg('cta');
      show('[data-s="cta"]', C.start + 0.1, 0.01);
      master.fromTo(q('[data-cta-logo]'), { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.2, ease: 'expo.out' }, C.start + 0.2);
      master.fromTo(q('[data-sweep2]'), { xPercent: -160 }, { xPercent: 260, duration: 1.6, ease: 'power2.inOut' }, C.start + 0.9);
      title('final', C.start + 1.0);
      title('add', C.start + 2.0);
      master.fromTo(q('[data-cta-pill]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8 }, C.start + 2.6);
      master.to(q('[data-cta-pill] span'), { scale: 1.04, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 3 }, C.start + 3.6);
      master.to(q('[data-url]'), { autoAlpha: 1, duration: 0.8 }, C.start + 3.2);
      master.to({}, { duration: 0.01 }, DURATION - 0.01);

      window.__video = {
        duration: DURATION,
        seek: (t) => { master.seek(Math.min(t, DURATION), false); },
        ready: true,
      };
      master.seek(0);
      if (new URLSearchParams(location.search).has('play')) master.play(0);
    };
    let id;
    document.fonts.ready.then(() => { id = requestAnimationFrame(() => requestAnimationFrame(build)); });
    return () => { cancelled = true; cancelAnimationFrame(id); master && master.kill(); delete window.__video; };
  }, []);

  return (
    <div ref={root} id="video-root" style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden', background: '#080d1a', fontFamily: 'var(--font-sans)' }}>
      <div data-bg style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(900px 600px at 15% 10%, rgba(99,102,241,.35), transparent 60%), radial-gradient(800px 600px at 90% 90%, rgba(56,189,248,.2), transparent 60%), radial-gradient(700px 500px at 70% 20%, rgba(167,139,250,.16), transparent 60%)', backgroundSize: '140% 140%' }} />
      <div className="bg-grid" style={{ position: 'absolute', inset: 0 }} />
      {/* cheaper shadows for frame-by-frame rendering (software compositing in headless Chrome) */}
      <style>{'#video-root .browser{box-shadow:0 40px 70px -24px rgba(0,0,0,.75),0 0 0 1px rgba(99,102,241,.15)}#video-root .ll-panel{box-shadow:0 20px 40px -14px rgba(15,23,42,.5)}'}</style>

      <ProblemScene />
      <Title id="problem" style={{ top: 440 }}>Too many tools.<br /><span style={{ color: '#94a3b8' }}>Too many clicks.</span></Title>

      <div data-s="intro" style={{ position: 'absolute', inset: 0 }}>
        <div data-glow style={{ position: 'absolute', left: 760, top: 160, width: 400, height: 400, borderRadius: 999, background: 'radial-gradient(closest-side, rgba(99,102,241,.6), transparent)', transform: 'scale(1.8)' }} />
        <div data-logo style={{ position: 'absolute', left: 860, top: 230, width: 200, height: 200, borderRadius: 48, overflow: 'hidden' }}>
          <Logo size={200} withWord={false} />
          <div data-sweep style={{ position: 'absolute', top: -40, bottom: -40, width: 90, left: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)' }} />
        </div>
      </div>
      <Title id="meet" style={{ top: 520 }} size={110}>Meet <span className="grad-text">LinkLens.</span></Title>
      <Title id="tag" style={{ top: 680, fontSize: 52, color: '#cbd5e1', letterSpacing: '-.02em' }}>
        {['Hover.', 'Discover.', 'Copy.'].map((w, k) => <span key={w} data-verb style={{ display: 'inline-block', margin: '0 12px', color: k === 2 ? '#a5b4fc' : undefined }}>{w}</span>)}
      </Title>

      {TOOLS.map((d) => <VScene key={d.id} name={d.id} />)}
      {TOOLS.map((d, i) => <ToolHeading key={d.id} tool={d} index={i} />)}
      <ProgressStrip />
      <Title id="everything" style={{ top: 50 }} size={78}>Everything you need.<br /><span className="grad-text">Right where you work.</span></Title>

      <div data-s="privacy" style={{ position: 'absolute', left: 560, top: 60, width: 800 }}><PrivacyArt className="block w-full" /></div>
      <Title id="privacy" style={{ top: 820 }} size={76}>Private by design. <span className="grad-text">Processed locally.</span></Title>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 940, display: 'flex', justifyContent: 'center', gap: 18 }}>
        {['No servers', 'No tracking', 'No AI APIs'].map((t) => (
          <span key={t} data-nochip style={{ visibility: 'hidden', display: 'inline-flex', alignItems: 'center', gap: 10, padding: '12px 22px', borderRadius: 999, border: '1px solid rgba(52,211,153,.4)', background: 'rgba(16,185,129,.12)', color: '#a7f3d0', fontSize: 26, fontWeight: 600 }}>
            <Check size={24} strokeWidth={3} />{t}
          </span>
        ))}
      </div>

      <div data-s="cta" style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', left: 660, top: 140, width: 600, height: 400, borderRadius: 999, background: 'radial-gradient(closest-side, rgba(99,102,241,.5), transparent)', transform: 'scale(1.6)' }} />
        <div data-cta-logo style={{ position: 'absolute', left: 885, top: 190, width: 150, height: 150, borderRadius: 36, overflow: 'hidden' }}>
          <Logo size={150} withWord={false} />
          <div data-sweep2 style={{ position: 'absolute', top: -40, bottom: -40, width: 70, left: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)' }} />
        </div>
        <div data-cta-pill style={{ position: 'absolute', left: '50%', top: 760, transform: 'translateX(-50%)', visibility: 'hidden' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14, padding: '22px 40px', borderRadius: 22, background: 'linear-gradient(135deg,#6366f1,#4f46e5 60%,#3b82f6)', color: '#fff', fontWeight: 700, fontSize: 32, boxShadow: '0 30px 70px -20px rgba(99,102,241,.9)' }}>Add LinkLens to Chrome</span>
        </div>
        <div data-url style={{ position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontSize: 28, color: '#94a3b8', visibility: 'hidden' }}>Free on the Chrome Web Store <span style={{ color: '#475569', margin: '0 10px' }}>·</span> linklens.in</div>
      </div>
      <Title id="final" style={{ top: 400 }} size={110}>Hover. Discover. <span className="grad-text">Copy.</span></Title>
      <Title id="add" style={{ top: 560, fontSize: 40, color: '#cbd5e1', letterSpacing: '-.02em' }}>The Chrome extension that makes every website more useful.</Title>
    </div>
  );
}
