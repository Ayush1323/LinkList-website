import { useState } from 'react';
import { Mail, Copy, Check, Settings2 } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import { CONTACT_EMAIL, CONTACT_NOTE } from '../config';
import PageHeader from '../components/Common/PageHeader';
import { copyText } from '../lib/clipboard';
import { Link } from 'react-router-dom';

/**
 * Contact details come from VITE_CONTACT_EMAIL / VITE_CONTACT_NOTE. Nothing is invented: until they are set,
 * the page says so. The form opens the visitor's own mail app (no data is sent to any server by this site).
 */
export default function Contact() {
  useSeo(PAGES['/contact']);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', topic: 'Question', message: '' });
  const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!form.message.trim()) { setErr('Please write a message.'); return; }
    setErr('');
    const subject = encodeURIComponent(`[LinkLens] ${form.topic}${form.name ? ` — ${form.name}` : ''}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHeader crumb="Contact" eyebrow="Contact" title="Talk to the LinkLens Team." lead="Questions, bug reports or ideas for a new tool — we would like to hear them." />
      <section className="section section-light" aria-label="Contact details">
        <div className="container-x grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="card-light p-7">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><Mail size={22} aria-hidden="true" /></span>
            <h2 className="mt-5 text-2xl font-bold text-slate-900">Email</h2>
            {CONTACT_EMAIL ? (
              <>
                <p className="mt-2 text-slate-600">{CONTACT_NOTE || 'We read every message.'}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-indigo-700 underline underline-offset-2">{CONTACT_EMAIL}</a>
                  <button type="button" onClick={async () => { setCopied(await copyText(CONTACT_EMAIL)); setTimeout(() => setCopied(false), 1500); }} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50" aria-label="Copy email address">
                    {copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-4 flex gap-3 rounded-xl bg-amber-50 p-4 text-[14.5px] text-amber-900 ring-1 ring-amber-100">
                <Settings2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p>A contact address has not been published yet. In the meantime, the <Link to="/faq" className="font-semibold underline">FAQ</Link> answers the most common questions.</p>
              </div>
            )}
          </div>

          <form onSubmit={submit} className="card-light p-7" noValidate aria-describedby="form-note">
            <h2 className="text-2xl font-bold text-slate-900">Write a message</h2>
            <p id="form-note" className="mt-1 text-sm text-slate-500">This opens your own email app with the message filled in. This site does not store or send it.</p>
            <fieldset disabled={!CONTACT_EMAIL} className="mt-6 grid gap-4 disabled:opacity-60">
              <label className="grid gap-1.5 text-sm font-semibold text-slate-700">Name (optional)
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border border-slate-200 px-3.5 py-2.5 font-normal text-slate-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" autoComplete="name" />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold text-slate-700">Topic
                <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className="rounded-xl border border-slate-200 px-3.5 py-2.5 font-normal text-slate-900 outline-none focus:border-indigo-400">
                  {['Question', 'Bug report', 'Feature idea', 'Other'].map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-semibold text-slate-700">Message
                <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!err} aria-describedby={err ? 'msg-err' : undefined} className="rounded-xl border border-slate-200 px-3.5 py-2.5 font-normal text-slate-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
              </label>
              {err && <p id="msg-err" className="text-sm font-semibold text-rose-600" role="alert">{err}</p>}
              <button type="submit" className="btn btn-primary justify-self-start">Open in my email app</button>
            </fieldset>
            {!CONTACT_EMAIL && <p className="mt-3 text-sm text-slate-500">The form is available once a contact address is configured.</p>}
          </form>
        </div>
      </section>
    </>
  );
}
