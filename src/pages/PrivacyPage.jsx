import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import { PERMISSIONS } from '../data/content';
import PageHeader from '../components/Common/PageHeader';
import { Reveal } from '../components/Common';
import Privacy from '../sections/Privacy/Privacy';

export default function PrivacyPage() {
  useSeo(PAGES['/privacy']);
  return (
    <>
      <PageHeader crumb="Privacy" eyebrow="Privacy" title="Private by Design. Processed Locally." lead="This page describes how the LinkLens extension handles data and why it asks for each permission. It is a plain-language description of the product, not a legal policy." />
      <Privacy id="principles" showLink={false} />
      <section className="section section-light" aria-labelledby="perm-title">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="perm-title" className="h-section !text-[clamp(1.8rem,3vw,2.6rem)] text-slate-900">Permissions, explained</h2>
            <p className="lead mt-4">LinkLens requests no host permissions up front. It only touches a tab after you click its icon or use one of its shortcuts.</p>
          </div>
          <Reveal as="dl" className="grid gap-3">
            {PERMISSIONS.map((p) => (
              <div key={p.name} className="card-light p-5 sm:p-6">
                <dt><code className="rounded-lg bg-indigo-50 px-2 py-1 text-[14px] font-semibold text-indigo-700">{p.name}</code></dt>
                <dd className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{p.why}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section section-navy" aria-labelledby="data-title">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="data-title" className="text-3xl font-extrabold text-white">What is stored, and where</h2>
            <ul className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-slate-400">
              <li><b className="text-slate-200">Settings</b> — your preferences (copy format, theme, highlight colour, toolbar and toast options) in local extension storage.</li>
              <li><b className="text-slate-200">Copy history</b> — the last 25 copies (content up to 20,000 characters, type, domain and time) in local extension storage. You can turn it off or clear it.</li>
              <li><b className="text-slate-200">Panel positions</b> — where you left the Text Utils and SEO panels. The text you edit in Text Utils is never stored.</li>
              <li><b className="text-slate-200">Screenshot preferences</b> — your last annotation tool, colour and sizes.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-white">Network requests you start</h2>
            <p className="mt-6 text-[15.5px] leading-relaxed text-slate-400">LinkLens reads the page locally. It only makes a request when you ask for something that lives elsewhere:</p>
            <ul className="mt-4 space-y-3 text-[15.5px] leading-relaxed text-slate-400">
              <li>• The SEO Analyzer reading the page&apos;s response headers, <code>robots.txt</code> and sitemap.</li>
              <li>• The optional SEO link status check (other sites need the optional all-sites permission).</li>
              <li>• The optional live preview of a hovered link — links that look like actions (log out, delete…) are never loaded.</li>
            </ul>
            <p className="mt-6 text-[15.5px] leading-relaxed text-slate-400">Copied HTML is passed through an allow-list sanitizer: no scripts, event handlers, inline styles or <code>javascript:</code>/<code>data:</code> links.</p>
          </div>
        </div>
      </section>
      <section className="pb-24 pt-4 text-center text-sm text-slate-500"><p className="container-x">About this website: linklens.in does not include analytics or tracking scripts. Fonts are served from this site.</p></section>
    </>
  );
}
