import { Link } from 'react-router-dom';
import { Logo } from '../Common';
import { STORE_URL, HAS_STORE_URL, LINKEDIN_URL, CONTACT_EMAIL } from '../../config';
import { useGsap } from '../../hooks/useGsap';
import { gsap, reveal } from '../../animations/animationConfig';

const COLS = [
  { title: 'Product', links: [['Overview', '/'], ['Features', '/features'], ['How It Works', '/how-it-works'], ['Keyboard shortcuts', '/shortcuts']] },
  { title: 'Use cases', links: [['Designers', '/use-cases#designers'], ['Developers', '/use-cases#developers'], ['SEO specialists', '/use-cases#seo'], ['QA engineers', '/use-cases#qa']] },
  { title: 'Company', links: [['Privacy', '/privacy'], ['FAQ', '/faq'], ['Contact', '/contact']] },
];

export default function Footer() {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    reveal(root.querySelectorAll('[data-f]'), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: root, start: 'top 92%' } });
    const word = root.querySelector('[data-big]');
    gsap.fromTo(word, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: word, start: 'top bottom' } });
  });
  const year = new Date().getFullYear();
  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/10 bg-[#060a14] pt-20">
      <div className="container-x grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div data-f>
          <Link to="/" aria-label="LinkLens home" className="footer-logo inline-block rounded-lg"><Logo /></Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">A privacy-first Chrome extension. Hover any website element, discover its information, copy exactly what you need.</p>
          {HAS_STORE_URL
            ? <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex text-sm font-semibold text-indigo-300 hover:text-white">Chrome Web Store →</a>
            : <Link to="/#install" className="mt-5 inline-flex text-sm font-semibold text-indigo-300 hover:text-white">Chrome Web Store →</Link>}
        </div>
        {COLS.map((c) => (
          <nav key={c.title} data-f aria-label={c.title}>
            <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[.16em] text-slate-500">{c.title}</h2>
            <ul className="space-y-2.5">
              {c.links.map(([l, to]) => <li key={to}><Link to={to} className="text-sm text-slate-300 transition hover:text-white">{l}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-x mt-16 flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-slate-500 lg:flex-row lg:items-center" data-f>
        <p>© {year} LinkLens. All rights reserved.</p>
        <p className="text-slate-400">
          Designed &amp; built by{' '}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-semibold text-white underline decoration-indigo-400/60 underline-offset-4 transition hover:decoration-sky-300">Ayush Patel<span className="sr-only"> (LinkedIn, opens in a new tab)</span></a>
          <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
          <a href={`mailto:${CONTACT_EMAIL}`} className="transition hover:text-white">{CONTACT_EMAIL}</a>
        </p>
        <p>Hover. Discover. Copy. - No backend, no analytics, no tracking.</p>
      </div>
      {/* Big wordmark: a soft gradient fill (no outline - outlining a variable font traces its overlapping inner contours). */}
      <div aria-hidden="true" className="relative mt-4 overflow-hidden">
        <div data-big className="footer-word pointer-events-none select-none whitespace-nowrap text-center font-display font-extrabold leading-[.78]" style={{ fontSize: 'clamp(72px, 17.5vw, 280px)', letterSpacing: '-0.035em' }}>LinkLens</div>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent" />
      </div>
      <style>{`.footer-logo .logo-mark{transition:transform .5s cubic-bezier(.2,.9,.3,1.4)}.footer-logo:hover .logo-mark{transform:rotate(-12deg) scale(1.08)}
.footer-word{color:transparent;background-image:linear-gradient(180deg,rgba(165,180,252,.24) 0%,rgba(99,102,241,.12) 45%,rgba(56,189,248,.04) 75%,rgba(6,10,20,0) 100%);-webkit-background-clip:text;background-clip:text;padding-top:.06em}`}</style>
    </footer>
  );
}
