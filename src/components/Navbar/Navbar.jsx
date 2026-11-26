import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '../Common';
import { InstallButton, GhostLink } from '../Buttons';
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
  const [active, setActive] = useState('');
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const panel = useRef(null);
  const bar = useRef(null);
  const pill = useRef(null);
  const links = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // active-section indicator on the home page
  useEffect(() => {
    if (!isHome) { setActive(''); return undefined; }
    const els = NAV.map((n) => document.getElementById(n.hash)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome, pathname]);

  // slide the pill under the active link
  useEffect(() => {
    const key = isHome ? active : NAV.find((n) => n.page === pathname)?.hash;
    const el = key && links.current[key];
    if (!pill.current) return;
    if (!el) { gsap.to(pill.current, { autoAlpha: 0, duration: 0.2 }); return; }
    const d = reducedMotion() ? 0 : 0.45;
    gsap.to(pill.current, { x: el.offsetLeft, width: el.offsetWidth, autoAlpha: 1, duration: d, ease: 'power3.out' });
  }, [active, isHome, pathname]);

  // entrance
  // (explicit fromTo + revert: a bare from() re-run by StrictMode would animate 0 → 0 and hide the header)
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const t = gsap.fromTo(bar.current, { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', delay: 0.1 });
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
        gsap.fromTo(el, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.6, ease: 'power3.inOut' });
        gsap.fromTo(el.querySelectorAll('[data-m]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.05, delay: 0.2, duration: 0.5 });
      }
      el.querySelector('a')?.focus();
    } else {
      gsap.set(el, { display: 'none' });
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const href = (n) => (isHome ? `/#${n.hash}` : n.page);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div ref={bar} className={`transition-all duration-300 ${scrolled || open ? 'border-b border-white/10 bg-[#080d1a]/75 backdrop-blur-xl' : 'border-b border-transparent'}`}>
        <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main">
          <Link to="/" className="logo-link rounded-lg" aria-label="LinkLens home"><Logo /></Link>
          <div className="relative hidden items-center lg:flex">
            <span ref={pill} aria-hidden="true" className="absolute left-0 top-0 h-full rounded-full bg-white/[0.07] ring-1 ring-white/10" style={{ opacity: 0, width: 0 }} />
            {NAV.map((n) => (
              <Link key={n.hash} to={href(n)} ref={(el) => { links.current[n.hash] = el; }}
                className={`relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${(isHome ? active === n.hash : pathname === n.page) ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                aria-current={(isHome ? active === n.hash : pathname === n.page) ? 'true' : undefined}>
                {n.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <GhostLink to="/features" size="btn-sm" className="hidden md:inline-flex" arrow={false}>Explore Features</GhostLink>
            <InstallButton size="btn-sm" className="hidden sm:inline-flex">Add to Chrome</InstallButton>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>
      <div id="mobile-menu" ref={panel} className="fixed inset-x-0 bottom-0 top-[72px] hidden flex-col gap-2 overflow-y-auto bg-[#080d1a]/97 px-6 pb-10 pt-6 backdrop-blur-xl lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
        {NAV.map((n) => (
          <Link data-m key={n.hash} to={href(n)} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 font-display text-3xl font-bold tracking-tight text-white">{n.label}</Link>
        ))}
        {[['Shortcuts', '/shortcuts'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([l, to]) => (
          <NavLink data-m key={to} to={to} className="py-2 text-lg text-slate-400">{l}</NavLink>
        ))}
        <div data-m className="mt-6 flex flex-col gap-3">
          <InstallButton size="btn-lg" />
          <GhostLink to="/features" size="btn-lg">Explore Features</GhostLink>
        </div>
      </div>
    </header>
  );
}
