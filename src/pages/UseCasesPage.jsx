import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import PageHeader from '../components/Common/PageHeader';
import UseCases from '../sections/UseCases/UseCases';
import { FeatureRow } from '../sections/Features/FeatureShowcase';
import FinalCTA from '../sections/FinalCTA/FinalCTA';

const SCENARIOS = [
  { who: 'Designer', id: 'inspect', title: 'Match a typeface and colour from a reference site', text: 'Turn on Inspect Images & Text, hover the heading you like and copy its font stack, size, weight and colour as HEX - or the whole CSS block.' },
  { who: 'SEO specialist', id: 'seo', title: 'Audit a competitor page in a minute', text: 'Open the SEO Analyzer for a score and a fix-first list, check the heading outline, canonical, structured data and social previews, then copy the links as CSV.' },
  { who: 'QA engineer', id: 'screenshot', title: 'File a clear bug report', text: 'Check spacing with Dimensions, then capture the area, add numbered steps and an arrow, blur customer data and paste the image straight into the ticket.' },
];

export default function UseCasesPage() {
  useSeo(PAGES['/use-cases']);
  return (
    <>
      <PageHeader eyebrow="Use cases" title="One Extension for Designers, Developers & SEO." lead="LinkLens fits into the work of anyone who reads, studies or builds websites - from grabbing a font and colour to auditing a page for SEO." />
      <UseCases id="audiences" detailed />
      <section className="section section-navy" aria-labelledby="scenarios-title">
        <div className="container-x">
          <h2 id="scenarios-title" className="h-section mx-auto max-w-3xl text-center !text-[clamp(1.8rem,3.4vw,2.8rem)]">Real tasks, start to finish</h2>
          <div className="mt-20 space-y-28">
            {SCENARIOS.map((s, i) => (
              <div key={s.id}>
                <p className="eyebrow mb-3">{s.who}</p>
                <h3 className="max-w-2xl text-2xl font-bold text-white">{s.title}</h3>
                <p className="mb-12 mt-3 max-w-2xl text-slate-400">{s.text}</p>
                <FeatureRow id={s.id} reverse={i % 2 === 1} headingLevel="h4" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
