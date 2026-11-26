import { useLayoutEffect, useRef } from 'react';
import { Copy, Search, FileCode2, MousePointer2 } from 'lucide-react';
import BrowserFrame from '../../mockups/BrowserFrame';
import { SCENES, SCENE_W, SCENE_H } from '../../mockups/scenes';
import PrivacyArt from '../../sections/Privacy/PrivacyArt';
import { Logo } from '../../components/Common';
import { gsap, registerGsap } from '../../animations/animationConfig';
import { playScene } from '../../animations/productAnimations';

/**
 * The 45-second product video as a single, seekable GSAP timeline at 1920×1080.
 * scripts/render-video.mjs calls window.__video.seek(t) for every frame and records it.
 * Storyboard: docs/video-storyboard.md
 */
export const DURATION = 45;

const DEMO = [
  { scene: 'textPicker', at: 11.2, len: 3.2, caption: 'Hover a heading. Copy it.' },
  { scene: 'card', at: 14.4, len: 2.8, caption: 'Extract a complete card.' },
  { scene: 'inspect', at: 17.2, len: 3.0, caption: 'Inspect typography and colour.' },
  { scene: 'dimensions', at: 20.2, len: 2.4, caption: 'See margin, padding and gaps.' },
  { scene: 'seo', at: 22.6, len: 2.6, caption: 'Open the SEO Analyzer.' },
];

function VScene({ name, width = 1500 }) {
  const { Comp, url, interactive } = SCENES[name];
  return (
    <div data-vscene={name} data-interactive={interactive ? '1' : undefined} style={{ position: 'absolute', left: '50%', top: 170, width, marginLeft: -width / 2 }}>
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
        <b>notes.txt</b><div style={{ marginTop: 12, lineHeight: 1.6 }}>Realtime Sync — Keep every cl…<br />#4f46e5? #4F46E6?<br />margin 24? 20?</div>
      </div>
      {[[Copy, 1250, 170], [Search, 170, 520], [FileCode2, 1640, 240]].map(([I, x, y], i) => (
        <div key={i} data-w style={{ ...win, left: x, top: y, width: 110, height: 110, display: 'grid', placeItems: 'center', color: '#a5b4fc' }}><I size={44} /></div>
      ))}
      <MousePointer2 data-pcursor size={46} fill="#fff" color="#0b1226" style={{ position: 'absolute', left: 0, top: 0 }} />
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

      // 1 — Problem (0–6)
      show('[data-s="problem"]', 0, 0.01);
      master.from(qa('[data-s="problem"] [data-w]'), { y: 120, scale: 0.85, autoAlpha: 0, rotation: () => gsap.utils.random(-6, 6), duration: 0.9, stagger: 0.18, ease: 'back.out(1.4)' }, 0.1);
      master.to(qa('[data-s="problem"] [data-w]'), { x: () => gsap.utils.random(-30, 30), y: () => gsap.utils.random(-24, 24), rotation: () => gsap.utils.random(-3, 3), duration: 1.2, ease: 'sine.inOut', stagger: 0.05, repeat: 2, yoyo: true }, 1.6);
      const pc = q('[data-pcursor]');
      master.fromTo(pc, { x: 300, y: 300 }, { keyframes: [{ x: 1100, y: 520, duration: 0.6 }, { x: 420, y: 760, duration: 0.6 }, { x: 1500, y: 300, duration: 0.6 }, { x: 700, y: 400, duration: 0.6 }, { x: 1250, y: 820, duration: 0.6 }], ease: 'power2.inOut' }, 0.8);
      master.to(q('[data-s="problem"]'), { filter: 'blur(10px) brightness(.45)', duration: 0.8 }, 3.2);
      title('problem', 3.4, 5.4);
      master.to(q('[data-s="problem"]'), { autoAlpha: 0, scale: 1.1, duration: 0.7, ease: 'power2.in' }, 5.4);

      // 2 — Intro (6–11)
      show('[data-s="intro"]', 6, 0.01);
      master.fromTo(q('[data-logo]'), { scale: 0.4, autoAlpha: 0, rotation: -14 }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 1.2, ease: 'expo.out' }, 6.1);
      master.fromTo(q('[data-sweep]'), { xPercent: -160 }, { xPercent: 260, duration: 1.4, ease: 'power2.inOut' }, 6.7);
      master.fromTo(q('[data-glow]'), { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6 }, 6.2);
      title('meet', 7.2);
      title('tag', 8.1);
      master.to(q('[data-s="intro"]'), { autoAlpha: 0, y: -60, duration: 0.6, ease: 'power2.in' }, 10.4);
      hide('[data-t="meet"]', 10.4); hide('[data-t="tag"]', 10.4);

      // 3 — Product demo (11–25)
      DEMO.forEach((d, i) => {
        const host = q(`[data-vscene="${d.scene}"]`);
        const sroot = host.querySelector('[data-vroot]');
        master.fromTo(host, { autoAlpha: 0, scale: 0.94, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.55, ease: 'expo.out' }, d.at);
        master.fromTo(host, { scale: 1 }, { scale: 1.06, duration: d.len, ease: 'none' }, d.at + 0.55);
        if (!host.dataset.interactive) {
          const { tl } = playScene(sroot, { loop: false, gap: 0.25, hold: 0.15, startDelay: 0 });
          if (tl) { tl.pause(0); tl.timeScale(Math.max(1, tl.duration() / (d.len - 0.2))); master.add(tl.paused(false), d.at + 0.25); }
        }
        const cap = q(`[data-cap="${i}"]`);
        master.fromTo(cap, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5 }, d.at + 0.1);
        master.to(cap, { autoAlpha: 0, y: -16, duration: 0.35 }, d.at + d.len - 0.3);
        if (i < DEMO.length - 1) master.to(host, { autoAlpha: 0, duration: 0.4 }, d.at + d.len - 0.2);
        else master.to(host, { autoAlpha: 0, scale: 0.9, duration: 0.5 }, d.at + d.len);
      });

      // 4 — Screenshot (25–33)
      const shot = q('[data-vscene="screenshot"]');
      master.fromTo(shot, { autoAlpha: 0, y: 80, rotationX: 18, transformPerspective: 1600 }, { autoAlpha: 1, y: 0, rotationX: 0, duration: 1, ease: 'expo.out' }, 25.3);
      const st = playScene(shot.querySelector('[data-vroot]'), { loop: false, gap: 0.45, hold: 0.3, startDelay: 0 }).tl;
      if (st) { st.pause(0); st.timeScale(Math.max(1, st.duration() / 4.6)); master.add(st.paused(false), 25.8); }
      master.to(shot, { scale: 0.72, y: 90, duration: 1.2, ease: 'power3.inOut' }, 30.4);
      title('everything', 30.8, 32.6);
      master.to(shot, { autoAlpha: 0, duration: 0.5 }, 32.6);

      // 5 — Privacy (33–38)
      show('[data-s="privacy"]', 33, 0.8);
      master.fromTo(q('[data-s="privacy"] svg'), { scale: 0.85 }, { scale: 1, duration: 4.6, ease: 'power1.out' }, 33);
      master.to(qa('[data-s="privacy"] [data-pa-orb]'), { rotation: '+=140', svgOrigin: '280 226', duration: 5, ease: 'none' }, 33);
      title('privacy', 34);
      master.to([q('[data-s="privacy"]'), q('[data-t="privacy"]')], { autoAlpha: 0, duration: 0.6 }, 37.6);

      // 6 — CTA (38–45)
      show('[data-s="cta"]', 38.2, 0.01);
      master.fromTo(q('[data-cta-logo]'), { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.1, ease: 'expo.out' }, 38.3);
      master.fromTo(q('[data-sweep2]'), { xPercent: -160 }, { xPercent: 260, duration: 1.4, ease: 'power2.inOut' }, 38.9);
      title('final', 39.1);
      title('add', 40.1);
      master.fromTo(q('[data-cta-pill]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 40.6);
      master.to(q('[data-url]'), { autoAlpha: 1, duration: 0.8 }, 41.2);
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
      <Title id="tag" style={{ top: 680, fontSize: 48, color: '#cbd5e1', letterSpacing: '-.02em' }}>Hover. Discover. Copy.</Title>

      {DEMO.map((d) => <VScene key={d.scene} name={d.scene} />)}
      {DEMO.map((d, i) => (
        <div key={i} data-cap={i} style={{ position: 'absolute', left: 0, right: 0, top: 64, textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 56, letterSpacing: '-.04em', color: '#fff', visibility: 'hidden' }}>{d.caption}</div>
      ))}

      <VScene name="screenshot" width={1320} />
      <Title id="everything" style={{ top: 50 }} size={78}>Everything you need.<br /><span className="grad-text">Right where you work.</span></Title>

      <div data-s="privacy" style={{ position: 'absolute', left: 560, top: 60, width: 800 }}><PrivacyArt className="block w-full" /></div>
      <Title id="privacy" style={{ top: 860 }} size={76}>Private by design. <span className="grad-text">Processed locally.</span></Title>

      <div data-s="cta" style={{ position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', left: 660, top: 140, width: 600, height: 400, borderRadius: 999, background: 'radial-gradient(closest-side, rgba(99,102,241,.5), transparent)', transform: 'scale(1.6)' }} />
        <div data-cta-logo style={{ position: 'absolute', left: 885, top: 190, width: 150, height: 150, borderRadius: 36, overflow: 'hidden' }}>
          <Logo size={150} withWord={false} />
          <div data-sweep2 style={{ position: 'absolute', top: -40, bottom: -40, width: 70, left: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent)', transform: 'skewX(-18deg)' }} />
        </div>
        <div data-cta-pill style={{ position: 'absolute', left: '50%', top: 760, transform: 'translateX(-50%)', visibility: 'hidden' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14, padding: '22px 40px', borderRadius: 22, background: 'linear-gradient(135deg,#6366f1,#4f46e5 60%,#3b82f6)', color: '#fff', fontWeight: 700, fontSize: 32, boxShadow: '0 30px 70px -20px rgba(99,102,241,.9)' }}>Add LinkLens to Chrome</span>
        </div>
        <div data-url style={{ position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontSize: 26, color: '#94a3b8', visibility: 'hidden' }}>linklens.in</div>
      </div>
      <Title id="final" style={{ top: 400 }} size={110}>Hover. Discover. <span className="grad-text">Copy.</span></Title>
      <Title id="add" style={{ top: 560, fontSize: 40, color: '#cbd5e1', letterSpacing: '-.02em' }}>The Chrome extension that makes every website more useful.</Title>
    </div>
  );
}
