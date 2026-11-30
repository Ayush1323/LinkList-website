import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import { TOOLS } from '../data/tools';
import PageHeader from '../components/Common/PageHeader';
import { Icon, Keys, Reveal } from '../components/Common';
import { FeatureRow } from '../sections/Features/FeatureShowcase';
import TextUtilsWidget from '../mockups/TextUtilsWidget';
import SeoWidget from '../mockups/SeoWidget';
import FinalCTA from '../sections/FinalCTA/FinalCTA';

const VISUALS = {
  'text-utils': <div className="mx-auto max-w-[460px]"><TextUtilsWidget style={{ width: '100%' }} /></div>,
  seo: <div className="relative mx-auto" style={{ maxWidth: 540, height: 470 }}><SeoWidget style={{ inset: 0 }} /></div>,
};

export default function Features() {
  useSeo(PAGES['/features']);
  return (
    <>
      <PageHeader eyebrow="Features" title="Every Tool to Inspect & Copy a Website." lead="Ten focused tools that work on the page you are already looking at: copy text, inspect fonts, colours and spacing, check links, take screenshots and audit SEO. Here is what each one does - and what it does not." />
      <div className="container-x -mt-4 mb-16">
        <img src="/assets/images/product-overview.webp" width="1920" height="1200" loading="lazy" decoding="async" className="mx-auto w-full max-w-5xl rounded-3xl ring-1 ring-white/10" alt="Several LinkLens tools at once: the Card Extractor, the typography inspector, the Dimensions box model and the SEO Analyzer with a score of 82." />
      </div>
      <section className="pb-10" aria-label="Tool index">
        <Reveal as="ul" className="container-x grid gap-3 sm:grid-cols-2 lg:grid-cols-5" stagger={0.04}>
          {TOOLS.map((t) => (
            <li key={t.id}>
              <Link to={`#${t.id}`} className="glass flex h-full flex-col gap-2 rounded-2xl p-4 transition hover:-translate-y-1 hover:border-indigo-400/40">
                <Icon name={t.icon} size={18} className="text-indigo-300" />
                <span className="font-semibold text-white">{t.name}</span>
                <span className="text-[13px] text-slate-400">{t.short}</span>
              </Link>
            </li>
          ))}
        </Reveal>
      </section>
      <section className="section section-navy" aria-label="All tools">
        <div className="container-x space-y-28 lg:space-y-36">
          {TOOLS.map((t, i) => <FeatureRow key={t.id} id={t.id} reverse={i % 2 === 1} visual={VISUALS[t.id]} headingLevel="h2" />)}
        </div>
      </section>
      <section className="section section-light" aria-labelledby="formats-title">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div>
            <h2 id="formats-title" className="h-section !text-[clamp(1.8rem,3vw,2.6rem)] text-slate-900">Copy formats &amp; everyday details</h2>
            <p className="lead mt-4">The small things that make copying reliable.</p>
          </div>
          <Reveal as="dl" className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {[
              ['Plain, Rich or Markdown', 'Rich text is written as text/html and text/plain together, so each app picks what it supports. Links become [text](url) in Markdown.'],
              ['Sanitized HTML', 'Copied HTML passes an allow-list sanitizer: no scripts, event handlers, inline styles or javascript:/data: links.'],
              ['Local copy history', 'The last 25 copies (content, type, domain, time) in local extension storage. Re-copy, delete, clear or turn it off.'],
              ['Preview before copying', 'A structured preview with character and block counts and per-part copy, or instant copy - your choice in Settings.'],
              ['Eight themes', 'Indigo, Ocean, Mint, Emerald, Teal, Violet, Rose and Moss recolour the popup, settings and every on-page tool instantly.'],
              ['Parent / child selection', <>Picked the wrong element? <Keys keys={['Alt', '↑']} size="sm" /> and <Keys keys={['Alt', '↓']} size="sm" /> move the selection.</>],
            ].map(([k, v]) => (
              <div key={k} className="card-light p-6"><dt className="font-bold text-slate-900">{k}</dt><dd className="mt-2 text-[15px] leading-relaxed text-slate-600">{v}</dd></div>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section section-navy pt-0 sm:pt-0" aria-labelledby="limits-title">
        <div className="container-x pt-20">
          <h2 id="limits-title" className="text-2xl font-bold text-white">Good to know</h2>
          <ul className="mt-6 grid gap-3 text-[15px] leading-relaxed text-slate-400 md:grid-cols-2">
            {[
              'Chrome blocks extensions and screenshots on chrome:// pages, the Chrome Web Store and some other browser pages.',
              'Closed Shadow DOM content is invisible to any extension; cross-origin iframes are reachable only when activeTab covers them.',
              'The text inspector shows the font stack the page requests; browsers do not expose which font actually painted the text.',
              'Full-page screenshots need the page itself to scroll; sticky and fixed elements appear only in the first screen.',
              'Figma pastes plain text. Google Docs keeps headings, lists and links best from rich text.',
              'After reloading the extension, reload open pages too.',
            ].map((l) => <li key={l} className="glass rounded-xl px-4 py-3">{l}</li>)}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
