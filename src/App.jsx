import { lazy, Suspense, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import { ScrollTrigger, registerGsap, reducedMotion } from './animations/animationConfig';

import Features from './pages/Features';
import HowItWorksPage from './pages/HowItWorksPage';
import PrivacyPage from './pages/PrivacyPage';
import UseCasesPage from './pages/UseCasesPage';
import ShortcutsPage from './pages/ShortcutsPage';
import FaqPage from './pages/FaqPage';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
// Dev-only asset compositions; compiled out of production builds unless VITE_ENABLE_RENDER=1.
const RenderPage = import.meta.env.DEV || import.meta.env.VITE_ENABLE_RENDER === '1' ? lazy(() => import('./pages/render/RenderPage')) : null;

/**
 * Scroll to the top on navigation, or to a #hash target.
 * Same page: smooth scroll to the target. New page: jump there instantly, so a click never turns into a long
 * animated ride through content the visitor did not ask for.
 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(pathname);
  useEffect(() => {
    registerGsap();
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    let tries = 0;
    let t;
    const go = () => {
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) {
          // animate only short hops; a long smooth ride through the whole page feels slow and disorienting
          const near = Math.abs(el.getBoundingClientRect().top) < window.innerHeight * 2.5;
          el.scrollIntoView({ behavior: samePage && near && !reducedMotion() ? 'smooth' : 'instant', block: 'start' });
          return;
        }
        if (tries++ < 20) { t = setTimeout(go, 60); return; }
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    go();
    return () => clearTimeout(t);
  }, [pathname, hash, key]);
  // Recalculate trigger positions once a new page has laid out (not on hash changes: it would cut smooth scrolling short).
  useEffect(() => {
    const r = setTimeout(() => {
      ScrollTrigger.refresh();
      // a refresh can reset the scroll position: if a #section was asked for meanwhile, go back to it
      const h = window.location.hash;
      const el = h && document.getElementById(decodeURIComponent(h.slice(1)));
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, 400);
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
