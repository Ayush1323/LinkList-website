import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRIVACY_POINTS } from '../../data/content';
import { Icon, SectionHeading } from '../../components/Common';
import PrivacyArt from './PrivacyArt';
import { useGsap } from '../../hooks/useGsap';
import { gsap, reveal } from '../../animations/animationConfig';

export default function Privacy({ id = 'privacy', showLink = true }) {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    gsap.to(root.querySelectorAll('[data-pa-orb]'), { rotation: '+=360', duration: 28, repeat: -1, ease: 'none', svgOrigin: '280 226' });
    gsap.to(root.querySelector('[data-pa-ring]'), { strokeDashoffset: -120, duration: 8, repeat: -1, ease: 'none' });
    reveal(root.querySelector('[data-pa-shield]'), { scale: 0, transformOrigin: '50% 50%', duration: 1, ease: 'back.out(2)', scrollTrigger: { trigger: root, start: 'top 70%' } });
    reveal(root.querySelectorAll('[data-pp]'), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: root.querySelector('[data-ppgrid]'), start: 'top 85%' } });
  });
  return (
    <section ref={ref} id={id} className="section section-navy noise scroll-mt-20 overflow-hidden" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id={`${id}-title`} align="left" eyebrow="Privacy & security" title="Your Data Stays Yours." lead="LinkLens runs entirely on the page you activate it on. There is nothing on the other end: no servers, no analytics, no AI services." />
            {showLink && <Link to="/privacy" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-indigo-300 hover:text-white">Read how permissions are used <ArrowUpRight size={16} aria-hidden="true" /></Link>}
          </div>
          <PrivacyArt className="mx-auto w-full max-w-[560px]" />
        </div>
        <ul data-ppgrid className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRIVACY_POINTS.map((p) => (
            <li key={p.title} data-pp className="glass rounded-2xl p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/25"><Icon name={p.icon} size={20} /></span>
              <h3 className="mt-4 text-lg font-bold text-white">{p.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-400">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
