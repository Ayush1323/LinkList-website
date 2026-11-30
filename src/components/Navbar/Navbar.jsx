import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '../Common';
import { InstallButton } from '../Buttons';
import { gsap, reducedMotion } from '../../animations/animationConfig';

export const NAV = [
  { label: 'Features', hash: 'features', page: '/features' },
  { label: 'How It Works', hash: 'how-it-works', page: '/how-it-works' },
  { label: 'Use Cases', hash: 'use-cases', page: '/use-cases' },
  { label: 'Privacy', hash: 'privacy', page: '/privacy' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const panel = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // entrance
  // (explicit fromTo + revert: a bare from() re-run by StrictMode would animate 0 → 0 and hide the header)
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const t = gsap.fromTo(bar.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power1.out' });
    return () => t.revert();
  }, []);

  // mobile menu
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const el = panel.current;
    if (!el) return undefined;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      gsap.set(el, { display: 'flex' });
      if (!reducedMotion()) {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'power1.out' });
      }
      el.querySelector('a')?.focus();
    } else {
      gsap.set(el, { display: 'none' });
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (n) => pathname === n.page;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div ref={bar} className={`transition-all duration-300 ${scrolled || open ? 'border-b border-white/10 bg-[#080d1a]/90 backdrop-blur-md' : 'border-b border-transparent'}`}>
        <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main">
          <Link to="/" className="logo-link rounded-lg" aria-label="LinkLens home"><Logo /></Link>
          <div className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <Link key={n.hash} to={n.page}
                className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${isActive(n) ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                aria-current={isActive(n) ? 'page' : undefined}>
                {n.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <InstallButton size="btn-sm" className="hidden sm:inline-flex">Add to Chrome</InstallButton>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>
      <div id="mobile-menu" ref={panel} className="fixed inset-x-0 bottom-0 top-[72px] hidden flex-col gap-2 overflow-y-auto bg-[#080d1a] px-6 pb-10 pt-6 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
        {NAV.map((n) => (
          <Link data-m key={n.hash} to={n.page} onClick={() => setOpen(false)} aria-current={isActive(n) ? 'page' : undefined} className={`border-b border-white/10 py-4 font-display text-2xl font-bold tracking-tight ${isActive(n) ? 'text-sky-300' : 'text-white'}`}>{n.label}</Link>
        ))}
        {[['Shortcuts', '/shortcuts'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([l, to]) => (
          <NavLink data-m key={to} to={to} onClick={() => setOpen(false)} className={({ isActive: on }) => `py-2 text-lg ${on ? 'text-sky-300' : 'text-slate-300'}`}>{l}</NavLink>
        ))}
        <div data-m className="mt-6 flex flex-col gap-3">
          <InstallButton size="btn-lg" />
        </div>
      </div>
    </header>
  );
}
