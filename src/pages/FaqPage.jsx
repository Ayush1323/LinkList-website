import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import { FAQ } from '../data/content';
import PageHeader from '../components/Common/PageHeader';
import Faq from '../components/Common/Faq';

export default function FaqPage() {
  useSeo(PAGES['/faq']);
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (
    <>
      <PageHeader crumb="FAQ" eyebrow="FAQ" title="Questions, Answered." lead="Straight answers about what LinkLens does, what it needs and where its limits are." />
      <section className="section section-light" aria-label="Frequently asked questions">
        <div className="container-x max-w-3xl">
          <Faq items={FAQ} />
          <p className="mt-10 text-center text-slate-600">Still curious? See the <Link to="/features" className="font-semibold text-indigo-700 underline underline-offset-2">features</Link>, the <Link to="/privacy" className="font-semibold text-indigo-700 underline underline-offset-2">privacy details</Link> or <Link to="/contact" className="font-semibold text-indigo-700 underline underline-offset-2">contact us</Link>.</p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
