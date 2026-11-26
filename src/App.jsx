import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import { ScrollTrigger, registerGsap, reducedMotion } from './animations/animationConfig';

const Features = lazy(() => import('./pages/Features'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const UseCasesPage = lazy(() => import('./pages/UseCasesPage'));
const ShortcutsPage = lazy(() => import('./pages/ShortcutsPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
// Dev-only asset compositions; compiled out of production builds unless VITE_ENABLE_RENDER=1.
const RenderPage = import.meta.env.DEV || import.meta.env.VITE_ENABLE_RENDER === '1' ? lazy(() => import('./pages/render/RenderPage')) : null;

/** Scroll to the top on navigation, or to #hash targets (retrying while lazy content mounts). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    registerGsap();
    let tries = 0;
    let t;
    const go = () => {
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) { el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' }); return; }
        if (tries++ < 20) { t = setTimeout(go, 60); return; }
      }
      window.scrollTo(0, 0);
    };
    go();
    return () => clearTimeout(t);
  }, [pathname, hash]);
  // Recalculate trigger positions once a new page has laid out (not on hash changes: it would cut smooth scrolling short).
  useEffect(() => {
    const r = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(r);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return <div className="min-h-[70vh]" aria-busy="true" />;
}

export default function App() {
  const { pathname } = useLocation();
  if (RenderPage && pathname.startsWith('/__render')) {
    return <Suspense fallback={null}><RenderPage /></Suspense>;
  }
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/use-cases" element={<UseCasesPage />} />
            <Route path="/shortcuts" element={<ShortcutsPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
