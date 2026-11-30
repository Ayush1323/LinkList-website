import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Copy, Check, Linkedin, ArrowUpRight, Send, CircleHelp, Keyboard, ShieldCheck, Bug, Lightbulb, MessageSquare, Sparkles } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { PAGES } from '../data/seo';
import { CONTACT_EMAIL, CONTACT_NOTE, LINKEDIN_URL } from '../config';
import PageHeader from '../components/Common/PageHeader';
import { Reveal } from '../components/Common';
import { copyText } from '../lib/clipboard';

const TOPICS = [
  { label: 'Question', icon: MessageSquare },
  { label: 'Bug report', icon: Bug },
  { label: 'Feature idea', icon: Lightbulb },
  { label: 'Other', icon: Sparkles },
];

const HELP = [
  { to: '/faq', icon: CircleHelp, title: 'FAQ', text: 'Quick answers to the most common questions.' },
  { to: '/shortcuts', icon: Keyboard, title: 'Keyboard shortcuts', text: 'Every shortcut and how to change it.' },
  { to: '/privacy', icon: ShieldCheck, title: 'Privacy', text: 'What LinkLens stores, and what it never does.' },
];

const field = 'w-full rounded-xl font-normal border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-slate-500 outline-none transition focus:border-indigo-400/70 focus:bg-white/[0.06] focus:ring-4 focus:ring-indigo-500/15';

/**
 * Contact page. The form opens the visitor's own mail app with the message filled in:
 * this site has no backend, so nothing is stored or sent by the site itself.
 */
export default function Contact() {
  useSeo(PAGES['/contact']);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', topic: 'Question', message: '' });
  const [err, setErr] = useState('');

  const copy = async () => { setCopied(await copyText(CONTACT_EMAIL)); setTimeout(() => setCopied(false), 1600); };

  const submit = (e) => {
    e.preventDefault();
    if (!form.message.trim()) { setErr('Please write a message first.'); return; }
    setErr('');
    const subject = encodeURIComponent(`[LinkLens] ${form.topic}${form.name ? ` - ${form.name}` : ''}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's Talk About LinkLens." lead="Questions, bug reports or ideas for a new tool - send a message and it goes straight to the developer behind LinkLens." />

      <section className="relative pb-24 sm:pb-32" aria-label="Contact details">
        <div aria-hidden="true" className="orb left-[-10%] top-[20%] h-[420px] w-[520px] bg-indigo-600/20" />
        <div className="container-x relative grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">

          {/* left: direct channels + quick help */}
          <Reveal className="grid content-start gap-6" stagger={0.06}>
            <div className="card-dark relative overflow-hidden p-6 sm:p-7">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-indigo-500/25 glow" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-lg shadow-indigo-900/50"><Mail size={22} aria-hidden="true" /></span>
              <h2 className="relative mt-5 text-xl font-bold text-white">Email</h2>
              <p className="relative mt-1.5 text-[15px] text-slate-400">{CONTACT_NOTE || 'The fastest way to reach me. Every message is read.'}</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="relative mt-5 block break-all text-[17px] font-semibold text-sky-300 transition hover:text-white">{CONTACT_EMAIL}</a>
              <div className="relative mt-5 flex flex-wrap gap-2.5">
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary btn-sm"><Send size={15} aria-hidden="true" />Send email</a>
                <button type="button" onClick={copy} className="btn btn-ghost btn-sm" aria-label="Copy email address">
                  {copied ? <Check size={15} className="text-emerald-400" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
                </button>
              </div>
            </div>

            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="card-dark group flex items-center gap-4 p-6 transition hover:border-sky-400/40 sm:p-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#0a66c2] text-white"><Linkedin size={22} aria-hidden="true" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xl font-bold text-white">LinkedIn</span>
                <span className="mt-0.5 block text-[15px] text-slate-400">Connect or send a direct message.</span>
              </span>
              <ArrowUpRight size={20} className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <div className="card-dark p-6 sm:p-7">
              <h2 className="text-sm font-semibold uppercase tracking-[.14em] text-slate-400">Maybe it is already answered</h2>
              <ul className="mt-4 grid gap-1">
                {HELP.map(({ to, icon: I, title, text }) => (
                  <li key={to}>
                    <Link to={to} className="group -mx-3 flex items-center gap-3.5 rounded-xl px-3 py-3 transition hover:bg-white/[0.05]">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-indigo-300"><I size={18} aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-white">{title}</span>
                        <span className="block text-sm text-slate-400">{text}</span>
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 rotate-45 text-slate-500 transition group-hover:text-white" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* right: message form */}
          <Reveal className="h-full">
            <form onSubmit={submit} className="card-dark relative flex h-full flex-col overflow-hidden p-6 sm:p-9" noValidate aria-describedby="form-note">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />
              <h2 className="text-2xl font-bold text-white sm:text-[28px]">Write a message</h2>
              <p id="form-note" className="mt-2 text-[15px] text-slate-400">Pressing send opens your own email app with everything filled in. This site does not store or send anything.</p>

              <fieldset className="mt-7">
                <legend className="text-sm font-semibold text-slate-200">What is it about?</legend>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {TOPICS.map(({ label, icon: I }) => {
                    const on = form.topic === label;
                    return (
                      <label key={label} className={`flex flex-1 basis-[calc(50%-0.625rem)] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-4 py-3 sm:basis-auto text-sm font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sky-400 ${on ? 'border-indigo-400/70 bg-indigo-500/15 text-white' : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'}`}>
                        <input type="radio" name="topic" value={label} checked={on} onChange={() => setForm({ ...form, topic: label })} className="sr-only" />
                        <I size={16} className={on ? 'text-sky-300' : 'text-slate-400'} aria-hidden="true" />{label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-6 flex flex-1 flex-col gap-5">
                <label className="grid gap-2 text-sm font-semibold text-slate-200"><span>Your name <span className="ml-1 font-normal text-slate-500">(optional)</span></span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} placeholder="Jane Doe" autoComplete="name" />
                </label>
                <label className="flex flex-1 flex-col gap-2 text-sm font-semibold text-slate-200">Message
                  <textarea rows={6} value={form.message} onChange={(e) => { setForm({ ...form, message: e.target.value }); if (err) setErr(''); }} aria-invalid={!!err} aria-describedby={err ? 'msg-err' : undefined}
                    className={`${field} min-h-[150px] flex-1 resize-y ${err ? 'border-rose-400/70' : ''}`} placeholder="Tell me what you need, what went wrong, or what you would like LinkLens to do." />
                </label>
                {err && <p id="msg-err" className="-mt-2 text-sm font-semibold text-rose-400" role="alert">{err}</p>}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="btn btn-primary"><Send size={17} aria-hidden="true" />Send message</button>
                  <p className="text-sm text-slate-500">Goes to {CONTACT_EMAIL}</p>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
