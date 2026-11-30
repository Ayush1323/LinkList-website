import { useRef } from 'react';
import { toolById } from '../../data/tools';
import FeatureCopy from '../../components/FeatureCard/FeatureCopy';
import { SectionHeading } from '../../components/Common';
import SceneView from '../../mockups/SceneView';
import TextUtilsWidget from '../../mockups/TextUtilsWidget';
import SeoWidget from '../../mockups/SeoWidget';
import { useGsap } from '../../hooks/useGsap';
import { featureRow, maskReveal, horizontalScroll } from '../../animations/scrollAnimations';

export function FeatureRow({ id, reverse = false, tone = 'dark', visual, headingLevel }) {
  const tool = toolById(id);
  const ref = useGsap((root, o) => featureRow(root, { ...o, reverse }));
  return (
    <div ref={ref} id={id} className="grid grid-cols-[minmax(0,1fr)] scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <FeatureCopy tool={tool} tone={tone} headingLevel={headingLevel} className={reverse ? 'lg:order-2' : ''} />
      <div data-fv className={`min-w-0 ${reverse ? 'lg:order-1' : ''}`}>{visual || <SceneView name={tool.scene} />}</div>
    </div>
  );
}

function HorizontalBand() {
  const section = useRef(null);
  const track = useRef(null);
  const ref = useGsap((root, o) => horizontalScroll(section.current, track.current, o));
  const ids = ['link-inspector', 'inspect', 'dimensions'];
  return (
    <div ref={ref}>
      <div ref={section} className="relative overflow-hidden py-10 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="container-x mb-8 flex items-end justify-between gap-6 lg:mb-10">
          <h3 className="max-w-xl text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight text-white">Look closer at links, type, colour and space.</h3>
          <div className="hidden h-1 w-48 overflow-hidden rounded-full bg-white/10 lg:block" aria-hidden="true"><div data-hprogress className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" /></div>
        </div>
        <div className="container-x">
          <div ref={track} className="flex flex-col gap-6 lg:w-max lg:flex-row lg:gap-8">
            {ids.map((id) => {
              const tool = toolById(id);
              return (
                <article key={id} id={id} className="card-dark grid grid-cols-[minmax(0,1fr)] scroll-mt-28 gap-8 p-5 sm:p-8 lg:w-[min(1080px,82vw)] lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                  <FeatureCopy tool={tool} />
                  <div className="min-w-0"><SceneView name={tool.scene} /></div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScreenshotBlock() {
  const tool = toolById('screenshot');
  const ref = useGsap((root, o) => maskReveal(root.querySelector('[data-mask]'), o));
  return (
    <div ref={ref} id="screenshot" className="scroll-mt-28">
      <div className="mx-auto max-w-3xl text-center"><FeatureCopy tool={tool} className="[&_ul]:mx-auto [&_ul]:grid [&_ul]:max-w-2xl [&_ul]:gap-3 [&_ul]:text-left sm:[&_ul]:grid-cols-2 [&_ul]:space-y-0 [&>div:first-child]:justify-center" /></div>
      <div data-mask className="mx-auto mt-12 max-w-5xl will-change-[clip-path]"><SceneView name="screenshot" /></div>
    </div>
  );
}

function TextUtilsBlock() {
  const tool = toolById('text-utils');
  const ref = useGsap((root, o) => featureRow(root, { ...o, reverse: true }));
  return (
    <section ref={ref} id="text-utils" className="section section-light scroll-mt-20" aria-label="Text Utilities">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-20">
        <FeatureCopy tool={tool} tone="light" />
        <div data-fv className="relative">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-indigo-200/60 via-sky-100 to-violet-200/60 glow" />
          <TextUtilsWidget style={{ width: '100%' }} />
          <p className="relative mt-4 text-center text-sm text-slate-500">This panel is live - select part of the text to change only that part.</p>
        </div>
      </div>
    </section>
  );
}

function SeoBlock() {
  const tool = toolById('seo');
  const ref = useGsap((root, o) => featureRow(root, { ...o }));
  return (
    <div ref={ref} id="seo" className="grid grid-cols-[minmax(0,1fr)] scroll-mt-28 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <FeatureCopy tool={tool} />
      <div data-fv className="relative min-w-0">
        <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-indigo-600/20 glow" />
        <div className="relative mx-auto" style={{ maxWidth: 560, height: 470 }}>
          <SeoWidget style={{ inset: 0 }} />
        </div>
        <p className="relative mt-4 text-center text-sm text-slate-500">Live demo with sample data - switch tabs with the buttons, ← → or [ ].</p>
      </div>
    </div>
  );
}

export default function FeatureShowcase() {
  return (
    <div id="features" className="scroll-mt-20">
      <section className="section section-navy" aria-labelledby="features-title">
        <div className="container-x">
          <SectionHeading id="features-title" eyebrow="Features" title="Ten tools. One hover away." lead="Copy text, cards and sections, inspect links, fonts and colours, measure spacing, capture screenshots and audit SEO. Each tool does one job well, right on the page." />
          <div className="mt-20 space-y-28 lg:space-y-40">
            <FeatureRow id="text-picker" />
            <FeatureRow id="card-extractor" reverse />
            <FeatureRow id="section-extractor" />
          </div>
        </div>
        <div className="mt-24 lg:mt-28"><HorizontalBand /></div>
        <div className="container-x mt-24 lg:mt-28"><ScreenshotBlock /></div>
      </section>
      <TextUtilsBlock />
      <section className="section section-navy" aria-label="SEO Analyzer and Selected Text">
        <div className="container-x space-y-28 lg:space-y-40">
          <SeoBlock />
          <FeatureRow id="selected-text" reverse />
        </div>
      </section>
    </div>
  );
}
