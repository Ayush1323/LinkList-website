import { useLocation } from 'react-router-dom';
import SceneView from '../../mockups/SceneView';
import HeroScene from '../../mockups/HeroScene';
import PopupMock from '../../mockups/PopupMock';
import SeoWidget from '../../mockups/SeoWidget';
import PrivacyArt from '../../sections/Privacy/PrivacyArt';
import { Logo } from '../../components/Common';
import VideoComposition from './VideoComposition';
import LinkedInComposition from './LinkedInComposition';
import LinkedInShortComposition from './LinkedInShortComposition';

/**
 * Dev-only compositions that scripts/render-images.mjs screenshots into public/assets/images/*.webp
 * and scripts/render-video.mjs records frame by frame. Only mounted when RENDER_ENABLED.
 */
const BG = 'radial-gradient(1200px 700px at 20% 0%, rgba(99,102,241,.38), transparent 60%), radial-gradient(900px 600px at 100% 100%, rgba(56,189,248,.22), transparent 60%), #080d1a';

function Canvas({ w, h, children, pad = 80, style }) {
  return (
    <div id="shot" style={{ width: w, height: h, background: BG, position: 'relative', overflow: 'hidden', display: 'grid', placeItems: 'center', padding: pad, ...style }}>
      <div className="bg-grid" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'relative', width: '100%' }}>{children}</div>
    </div>
  );
}

const Scene = ({ name, step }) => <Canvas w={1600} h={1000} pad={110}><SceneView name={name} still={step ?? true} /></Canvas>;

const SHOTS = {
  hero: () => <Canvas w={1920} h={1200} pad={130}><HeroScene still={3} /></Canvas>,
  'text-picker': () => <Scene name="textPicker" step={2} />,
  'card-extractor': () => <Scene name="card" step={3} />,
  'section-extractor': () => <Scene name="section" step={2} />,
  'link-inspector': () => <Scene name="link" step={3} />,
  'seo-analyzer': () => <Scene name="seo" />,
  dimensions: () => <Scene name="dimensions" step={3} />,
  'screenshot-editor': () => <Scene name="screenshot" step={4} />,
  typography: () => <Scene name="inspect" step={2} />,
  'selected-text': () => <Scene name="selected" step={3} />,
  'text-utils': () => <Scene name="textUtils" />,
  privacy: () => <Canvas w={1600} h={1000} pad={60}><PrivacyArt className="mx-auto block w-[1120px]" /></Canvas>,
  extension: () => (
    <Canvas w={1600} h={1000} pad={0}>
      <div style={{ width: 1240, margin: '0 auto', position: 'relative', height: 820 }}>
        <div className="browser" style={{ position: 'absolute', inset: 0 }}>
          <div className="browser-bar" style={{ height: 56 }}>
            <div className="browser-dots"><i /><i /><i /></div>
            <div className="browser-url" style={{ height: 34, fontSize: 14 }}>aster.example/platform</div>
            <div className="flex items-center gap-3" style={{ color: '#64748b' }}>
              <span style={{ width: 26, height: 26, borderRadius: 7, background: '#1e293b' }} />
              <img src="/assets/icons/linklens-48.png" width="30" height="30" alt="" style={{ borderRadius: 8, boxShadow: '0 0 0 3px rgba(99,102,241,.6), 0 0 26px rgba(99,102,241,.8)' }} />
              <span style={{ width: 26, height: 26, borderRadius: 13, background: '#334155' }} />
            </div>
          </div>
          <div className="ws" style={{ height: 764, background: 'linear-gradient(160deg,#ffffff,#eef2ff)' }}><div style={{ padding: 60 }}><div style={{ width: 520, height: 46, borderRadius: 10, background: '#e2e8f0' }} /><div style={{ width: 420, height: 16, borderRadius: 8, background: '#eef0f6', marginTop: 24 }} /><div style={{ width: 380, height: 16, borderRadius: 8, background: '#eef0f6', marginTop: 12 }} /></div></div>
        </div>
        <PopupMock style={{ position: 'absolute', right: 40, top: 70, transform: 'scale(1.15)', transformOrigin: '100% 0' }} />
        <div style={{ position: 'absolute', left: 70, bottom: 90, width: 520, color: '#0b1226' }}>
          <Logo size={72} />
          <p style={{ marginTop: 24, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 56, lineHeight: 1.02, letterSpacing: '-.045em', color: '#0b1226' }}>Hover. Discover.<br /><span style={{ color: '#4F46E5' }}>Copy.</span></p>
        </div>
      </div>
    </Canvas>
  ),
  overview: () => (
    <Canvas w={1920} h={1200} pad={0}>
      <div style={{ position: 'relative', width: 1920, height: 1200 }}>
        <div style={{ position: 'absolute', left: 90, top: 150, width: 980, transform: 'rotate(-2deg)' }}><SceneView name="card" still={2} /></div>
        <div style={{ position: 'absolute', right: 90, top: 90, width: 760, transform: 'rotate(2deg)' }}><SceneView name="inspect" still={2} /></div>
        <div style={{ position: 'absolute', left: 300, bottom: 70, width: 760 }}><SceneView name="dimensions" still={3} /></div>
        <div style={{ position: 'absolute', right: 150, bottom: 80, width: 540, height: 470 }}><SeoWidget style={{ inset: 0 }} /></div>
      </div>
    </Canvas>
  ),
  'og-image': () => (
    <div id="shot" style={{ width: 1200, height: 630, background: BG, position: 'relative', overflow: 'hidden' }}>
      <div className="bg-grid" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', left: 70, top: 80, width: 520 }}>
        <Logo size={56} />
        <p style={{ marginTop: 40, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 66, lineHeight: 1, letterSpacing: '-.05em', color: '#fff' }}>Hover. Discover. <span className="grad-text">Copy.</span></p>
        <p style={{ marginTop: 26, fontSize: 22, lineHeight: 1.45, color: '#94a3b8' }}>Inspect and copy any website element - text, design, dimensions and SEO. Processed locally.</p>
      </div>
      <div style={{ position: 'absolute', left: 640, top: 110, width: 700 }}><SceneView name="textPicker" still={2} /></div>
    </div>
  ),
  'video-poster': () => (
    <div id="shot" style={{ width: 1920, height: 1080, background: BG, position: 'relative', overflow: 'hidden' }}>
      <div className="bg-grid" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', left: 140, top: 300, width: 640 }}>
        <Logo size={76} />
        <p style={{ marginTop: 44, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: '-.05em', color: '#fff' }}>Meet<br /><span className="grad-text">LinkLens.</span></p>
        <p style={{ marginTop: 30, fontSize: 30, color: '#94a3b8' }}>Hover. Discover. Copy.</p>
      </div>
      <div style={{ position: 'absolute', left: 860, top: 210, width: 960 }}><HeroScene still={2} /></div>
    </div>
  ),
};

export default function RenderPage() {
  const { pathname } = useLocation();
  const name = pathname.replace(/^\/__render\/?/, '');
  if (name === 'video') return <VideoComposition />;
  if (name === 'linkedin') return <LinkedInComposition />;
  if (name === 'linkedin-short') return <LinkedInShortComposition />;
  const Shot = SHOTS[name];
  if (!Shot) return <pre style={{ padding: 20 }}>{Object.keys(SHOTS).concat('video', 'linkedin', 'linkedin-short').join('\n')}</pre>;
  return <div style={{ background: '#080d1a' }}><Shot /></div>;
}

export const SHOT_NAMES = Object.keys(SHOTS);
