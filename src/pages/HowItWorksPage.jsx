import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import PageHeader from '../components/Common/PageHeader';
import { Keys, Reveal } from '../components/Common';
import HowItWorks from '../sections/HowItWorks/HowItWorks';
import ProductDemo from '../sections/ProductShowcase/ProductDemo';
import FinalCTA from '../sections/FinalCTA/FinalCTA';
import { InstallButton } from '../components/Buttons';

const GUIDE = [
  { t: 'Add LinkLens to Chrome', b: <>Install the extension (Chrome 111 or newer) and pin it to the toolbar so the icon is one click away.</> },
  { t: 'Open a regular website', b: <>LinkLens works on normal web pages. Chrome blocks every extension on <code>chrome://</code> pages and the Chrome Web Store.</> },
  { t: 'Pick a tool', b: <>Click the LinkLens icon and choose a tool - or press its shortcut, like <Keys keys={['Alt', 'E']} size="sm" /> for the Text Picker. A small bar at the top of the page shows the active tool; switch tools there.</> },
  { t: 'Hover', b: <>Move your pointer. The element underneath is outlined and labelled (<code>H2 HEADING</code>, <code>PARAGRAPH</code>, <code>CARD</code>…). Hovering empty card space selects the whole card. <Keys keys={['Alt', '↑']} size="sm" /> / <Keys keys={['Alt', '↓']} size="sm" /> move to the parent or child.</> },
  { t: 'Click to copy - the page will not navigate', b: <>Click copies in your default format. Or use the floating toolbar: Copy Text, Copy Element, Copy Card, Copy Section, or the eye icon to preview first.</> },
  { t: 'Exit', b: <>Press <Keys keys={['Esc']} size="sm" />. The first Esc closes an open preview, the next one turns the tool off and the page behaves normally again.</> },
];

export default function HowItWorksPage() {
  useSeo(PAGES['/how-it-works']);
  return (
    <>
      <PageHeader eyebrow="How it works" title="How LinkLens Works: Install, Hover, Copy." lead="No account, no configuration. Here is how to inspect and copy anything on a website with the LinkLens Chrome extension, step by step.">
        <InstallButton size="btn-lg" />
      </PageHeader>
      <HowItWorks id="overview" />
      <section className="section section-navy pt-0 sm:pt-0" aria-label="The LinkLens popup">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow mb-4">Step 1 · the popup</p>
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-tight text-white">Everything starts from one click on the icon.</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-400">The popup lists every tool with its shortcut, lets you pick the copy format (Plain, Rich or Markdown) and shows your recent copies. Choose a tool and the popup closes - the page is now yours to hover.</p>
          </div>
          <img src="/assets/images/extension-popup-showcase.webp" width="1600" height="1000" loading="lazy" decoding="async" className="w-full rounded-3xl ring-1 ring-white/10" alt="The LinkLens popup open from the Chrome toolbar, showing Text Picker, Text Utils, Screenshot and SEO Analyzer, more tools, and the Plain, Rich and Markdown copy format choice." />
        </div>
      </section>
      <section className="section section-light" aria-labelledby="guide-title">
        <div className="container-x max-w-4xl">
          <h2 id="guide-title" className="h-section text-center !text-[clamp(1.8rem,3.4vw,2.8rem)] text-slate-900">The step-by-step guide</h2>
          <Reveal as="ol" className="mt-14 space-y-4">
            {GUIDE.map((g, i) => (
              <li key={g.t} className="card-light flex gap-5 p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-600 font-display text-lg font-extrabold text-white">{i + 1}</span>
                <div><h3 className="text-lg font-bold text-slate-900">{g.t}</h3><p className="mt-1.5 text-[15.5px] leading-relaxed text-slate-600 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:text-[13px]">{g.b}</p></div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <ProductDemo id="try" heading={false} />
      <FinalCTA />
    </>
  );
}
