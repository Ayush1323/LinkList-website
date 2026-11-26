import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { NOT_FOUND } from '../data/seo';
import { useGsap } from '../hooks/useGsap';
import { gsap } from '../animations/animationConfig';

export default function NotFound() {
  useSeo(NOT_FOUND);
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    const c = root.querySelector('[data-nf-cursor]');
    gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
      .fromTo(c, { x: -120, y: 60 }, { x: 0, y: 0, duration: 1.2, ease: 'power2.inOut' })
      .fromTo(root.querySelector('[data-nf-hl]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 })
      .to({}, { duration: 1.6 })
      .to(root.querySelector('[data-nf-hl]'), { autoAlpha: 0, duration: 0.3 });
  });
  return (
    <section ref={ref} className="relative grid min-h-[86vh] place-items-center overflow-hidden px-6 pt-28 text-center">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div className="relative">
        <div className="relative inline-block">
          <p className="font-display text-[clamp(7rem,22vw,14rem)] font-extrabold leading-none tracking-[-.06em] text-white/90">404</p>
          <span data-nf-hl aria-hidden="true" className="ll-hl" style={{ inset: '8px -14px' }} />
          <span data-nf-hl aria-hidden="true" className="ll-label" style={{ top: -18, left: -14 }}>NOTHING TO COPY HERE</span>
          <svg data-nf-cursor aria-hidden="true" className="absolute bottom-6 right-4 h-8 w-8" viewBox="0 0 26 26"><path d="M4 2.5l17 8.2-7.4 2.3-2.6 7.6z" fill="#fff" stroke="#0b1226" strokeWidth="1.6" /></svg>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold text-white">This page could not be found.</h1>
        <p className="lead mx-auto mt-3 max-w-md">We hovered everywhere. The link may be broken or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary"><Home size={17} aria-hidden="true" />Back to home</Link>
          <Link to="/features" className="btn btn-ghost">Explore features</Link>
        </div>
      </div>
    </section>
  );
}
