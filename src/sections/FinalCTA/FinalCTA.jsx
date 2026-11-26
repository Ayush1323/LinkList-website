import { Info } from 'lucide-react';
import { InstallButton } from '../../components/Buttons';
import { SplitWords, Logo } from '../../components/Common';
import { HAS_STORE_URL } from '../../config';
import { useGsap } from '../../hooks/useGsap';
import { gsap, split } from '../../animations/animationConfig';

export default function FinalCTA() {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 70%' } });
    tl.fromTo(root.querySelector('[data-cta-card]'), ...split({ scale: 0.92, autoAlpha: 0, duration: 1.1, ease: 'expo.out' }))
      .fromTo(root.querySelectorAll('h2 .word > span'), ...split({ yPercent: 110, stagger: 0.05, duration: 0.9, ease: 'expo.out' }), 0.2)
      .fromTo(root.querySelectorAll('[data-cta-fade]'), ...split({ y: 18, autoAlpha: 0, stagger: 0.1, duration: 0.7 }), 0.5);
    gsap.to(root.querySelector('[data-cta-beam]'), { xPercent: 220, duration: 5, repeat: -1, ease: 'sine.inOut', yoyo: true });
  });
  return (
    <section ref={ref} id="install" className="section scroll-mt-20 bg-[#080d1a]" aria-labelledby="cta-title">
      <div className="container-x">
        <div data-cta-card className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#1a1f4a] via-[#111a33] to-[#0b1426] px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70" />
          <div aria-hidden="true" data-cta-beam className="absolute -left-1/3 top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
          <div aria-hidden="true" className="orb -bottom-40 left-1/2 h-80 w-[640px] -translate-x-1/2 bg-indigo-500/40" />
          <div className="relative">
            <div data-cta-fade className="mb-8 flex justify-center"><Logo size={56} withWord={false} /></div>
            <h2 id="cta-title" className="h-section mx-auto max-w-3xl"><SplitWords text="Make Every Website More Useful." /></h2>
            <p data-cta-fade className="lead mx-auto mt-5 max-w-xl">Stop switching between tools. Start discovering more with LinkLens.</p>
            <div data-cta-fade className="mt-9 flex justify-center"><InstallButton size="btn-lg">Add LinkLens to Chrome</InstallButton></div>
            <p data-cta-fade className="mt-6 font-display text-sm font-semibold tracking-[.2em] text-indigo-200/80">HOVER. DISCOVER. COPY.</p>
            {!HAS_STORE_URL && (
              <p data-cta-fade className="mx-auto mt-8 flex max-w-lg items-start justify-center gap-2 text-left text-sm text-slate-400">
                <Info size={16} className="mt-0.5 shrink-0 text-sky-300" aria-hidden="true" />
                The Chrome Web Store listing is on its way. This button will take you straight to it as soon as it is published.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
