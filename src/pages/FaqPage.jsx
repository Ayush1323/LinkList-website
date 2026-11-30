import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Mail, Linkedin, ArrowRight, Sparkles, ShieldCheck, Keyboard, MousePointer2, LayoutGrid } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import { FAQ, FAQ_CATEGORIES } from '../data/content';
import { CONTACT_EMAIL, LINKEDIN_URL } from '../config';
import PageHeader from '../components/Common/PageHeader';
import Faq from '../components/Common/Faq';

const CAT_ICONS = { All: LayoutGrid, Basics: Sparkles, Privacy: ShieldCheck, Shortcuts: Keyboard, 'Using LinkLens': MousePointer2 };

export default function FaqPage() {
  useSeo(PAGES['/faq']);
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ.filter((f) => (cat === 'All' || f.cat === cat) && (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)));
  }, [cat, query]);
  const count = (c) => (c === 'All' ? FAQ.length : FAQ.filter((f) => f.cat === c).length);

  return (
    <>
      <PageHeader eyebrow="FAQ" title="LinkLens FAQ: Questions, Answered." lead="Straight answers about what the LinkLens Chrome extension does, what it needs and where its limits are.">
        <div className="relative mx-auto max-w-xl">
          <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions..." aria-label="Search the FAQ"
            className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.06] pl-12 pr-12 text-[15px] text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-400/70 focus:ring-4 focus:ring-indigo-500/15 [&::-webkit-search-cancel-button]:hidden" />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white" aria-label="Clear search"><X size={16} aria-hidden="true" /></button>
          )}
        </div>
      </PageHeader>

      <section className="relative pb-24 sm:pb-32" aria-label="Frequently asked questions">
        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
          {/* topics + contact */}
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <h2 className="mb-3 hidden text-xs font-semibold uppercase tracking-[.16em] text-slate-400 lg:block">Topics</h2>
            <div className="scrollbar-none -mx-[clamp(18px,4vw,40px)] flex gap-2 overflow-x-auto px-[clamp(18px,4vw,40px)] lg:mx-0 lg:grid lg:overflow-visible lg:px-0" role="group" aria-label="Filter by topic">
              {['All', ...FAQ_CATEGORIES].map((c) => {
                const I = CAT_ICONS[c]; const on = cat === c;
                return (
                  <button key={c} type="button" aria-pressed={on} onClick={() => setCat(c)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition lg:w-full ${on ? 'border-indigo-400/50 bg-indigo-500/15 text-white' : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'}`}>
                    <I size={16} className={on ? 'text-sky-300' : 'text-slate-400'} aria-hidden="true" />
                    <span className="flex-1 whitespace-nowrap">{c}</span>
                    <span className={`rounded-md px-1.5 text-xs ${on ? 'bg-indigo-400/20 text-indigo-100' : 'bg-white/[0.06] text-slate-400'}`}>{count(c)}</span>
                  </button>
                );
              })}
            </div>

            <div className="card-dark relative mt-8 hidden overflow-hidden p-6 lg:block">
              <div aria-hidden="true" className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-indigo-500/25 glow" />
              <p className="relative font-display text-lg font-bold text-white">Still have a question?</p>
              <p className="relative mt-1.5 text-sm text-slate-400">Ask directly - every message is read.</p>
              <div className="relative mt-4 grid gap-2">
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary btn-sm"><Mail size={15} aria-hidden="true" />Email me</a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Linkedin size={15} aria-hidden="true" />LinkedIn</a>
              </div>
            </div>
          </aside>

          {/* questions */}
          <div className="min-w-0">
            <p className="mb-4 text-sm text-slate-400" aria-live="polite">
              {items.length === FAQ.length ? `${FAQ.length} questions` : `${items.length} of ${FAQ.length} questions`}
              {query && <> matching <span className="font-semibold text-white">"{query}"</span></>}
            </p>
            {items.length ? (
              <Faq items={items} tone="cards" resetKey={`${cat}|${query}`} />
            ) : (
              <div className="card-dark grid place-items-center px-6 py-14 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] text-slate-300"><Search size={22} aria-hidden="true" /></span>
                <p className="mt-4 text-lg font-semibold text-white">No question matches that.</p>
                <p className="mt-1 text-slate-400">Try another word, or ask directly.</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button type="button" onClick={() => { setQuery(''); setCat('All'); }} className="btn btn-ghost btn-sm">Show all questions</button>
                  <Link to="/contact" className="btn btn-primary btn-sm">Contact me</Link>
                </div>
              </div>
            )}

            <div className="card-dark mt-10 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-display text-xl font-bold text-white">Didn't find your answer?</p>
                <p className="mt-1 text-slate-400">Send a question, a bug report or an idea.</p>
              </div>
              <Link to="/contact" className="btn btn-primary group shrink-0">Contact me<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
