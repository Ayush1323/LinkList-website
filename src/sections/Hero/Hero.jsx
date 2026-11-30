import { ShieldCheck, Copy, Palette, Ruler } from 'lucide-react';
import { InstallButton, GhostLink } from '../../components/Buttons';
import { SplitWords, Keys } from '../../components/Common';
import HeroScene from '../../mockups/HeroScene';
import { useGsap } from '../../hooks/useGsap';
import { heroIntro, heroScroll } from '../../animations/heroAnimations';

export default function Hero() {
  const ref = useGsap((root, opts) => {
    const off = heroIntro(root, opts);
    heroScroll(root, opts);
    return off;
  });
  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-[120px] sm:pt-[140px] lg:pb-28" aria-labelledby="hero-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div data-orb className="orb left-[-10%] top-[-12%] h-[520px] w-[620px] bg-indigo-600/35" />
        <div data-orb className="orb right-[-12%] top-[18%] h-[460px] w-[520px] bg-sky-500/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#080d1a]" />
      </div>

      <div className="container-x relative">
        <div data-h-copy className="mx-auto max-w-4xl text-center">
          <p data-h-eyebrow className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[13px] text-slate-300">
            <ShieldCheck size={15} className="text-emerald-400" aria-hidden="true" />
            Private by design<span className="hidden sm:inline"> · processed locally in your browser</span>
          </p>
          <h1 id="hero-title" className="h-display">
            <SplitWords text="Inspect Any Website." />
            <br />
            <span className="grad-text"><SplitWords text="Copy What You Need." /></span>
          </h1>
          <p data-h-fade className="lead mx-auto mt-7 max-w-2xl">
            LinkLens is a Chrome extension that lets you hover any element to copy its text, find its font and colours, measure its spacing and read its SEO data - no DevTools needed.
          </p>
          <div data-h-fade className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <InstallButton size="btn-lg" />
            <GhostLink to="/#how-it-works" size="btn-lg">See How It Works</GhostLink>
          </div>
          <p data-h-fade className="mt-6 text-sm text-slate-500">Built for designers, developers, SEO specialists and curious minds.</p>
        </div>

        <div className="relative mx-auto mt-16 max-w-[1100px] sm:mt-20" style={{ perspective: 1400 }}>
          <div data-h-visual data-depth="-10">
            <HeroScene />
          </div>
          <div aria-hidden="true" className="hidden md:block">
            <div data-chip data-depth="26" className="float-chip left-[-3%] top-[18%]"><Keys keys={['Alt', 'E']} size="sm" /> Text Picker</div>
            <div data-chip data-depth="-22" className="float-chip right-[-3%] top-[8%]"><span className="ll-sw" style={{ background: '#6366F1', margin: 0 }} /> #6366F1 <Copy size={13} className="text-slate-400" /></div>
            <div data-chip data-depth="30" className="float-chip bottom-[14%] left-[-4%]"><Ruler size={14} className="text-orange-400" /> margin 20 · padding 18</div>
            <div data-chip data-depth="-26" className="float-chip bottom-[24%] right-[-4%]"><Palette size={14} className="text-violet-300" /> Manrope · 800 · 54px</div>
          </div>
          <div aria-hidden="true" className="absolute inset-x-[10%] -bottom-10 -z-10 h-24 rounded-full bg-indigo-600/40 glow" />
        </div>
      </div>
    </section>
  );
}
