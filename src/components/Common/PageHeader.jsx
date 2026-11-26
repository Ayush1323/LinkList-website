import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SplitWords } from './index';
import { useGsap } from '../../hooks/useGsap';
import { gsap, reveal } from '../../animations/animationConfig';

/** Hero band for the inner pages, with breadcrumb. */
export default function PageHeader({ eyebrow, title, lead, crumb, children }) {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    reveal(root.querySelectorAll('h1 .word > span'), { yPercent: 115, stagger: 0.05, duration: 1, ease: 'expo.out', delay: 0.1 });
    reveal(root.querySelectorAll('[data-ph]'), { y: 18, autoAlpha: 0, stagger: 0.08, duration: 0.8, delay: 0.3 });
  });
  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-[132px] sm:pb-20 sm:pt-[156px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="orb left-1/2 top-[-30%] h-[420px] w-[760px] -translate-x-1/2 bg-indigo-600/30" />
      </div>
      <div className="container-x relative text-center">
        <nav aria-label="Breadcrumb" data-ph className="mb-6 flex items-center justify-center gap-1.5 text-sm text-slate-500">
          <Link to="/" className="hover:text-white">Home</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page" className="text-slate-300">{crumb}</span>
        </nav>
        {eyebrow && <p data-ph className="eyebrow mb-5">{eyebrow}</p>}
        <h1 className="h-display mx-auto max-w-4xl" style={{ fontSize: 'clamp(2.3rem, 5.6vw, 4.4rem)' }}><SplitWords text={title} /></h1>
        {lead && <p data-ph className="lead mx-auto mt-6 max-w-2xl">{lead}</p>}
        {children && <div data-ph className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
