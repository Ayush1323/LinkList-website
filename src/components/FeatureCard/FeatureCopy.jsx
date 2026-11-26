import { CheckCircle2 } from 'lucide-react';
import { Icon, Keys } from '../Common';

/** Heading, description, benefits and shortcut for one tool. `tone` = 'dark' | 'light'. */
export default function FeatureCopy({ tool, tone = 'dark', headingLevel: H = 'h3', className = '' }) {
  const light = tone === 'light';
  return (
    <div className={className} data-fc>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold ${light ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100' : 'bg-white/5 text-indigo-200 ring-1 ring-white/10'}`}>
          <Icon name={tool.icon} size={15} /> {tool.name}
        </span>
        {tool.keys && <Keys keys={tool.keys} size="sm" />}
      </div>
      <H className={`mt-5 text-[clamp(1.7rem,3vw,2.5rem)] font-extrabold leading-[1.1] ${light ? 'text-slate-900' : 'text-white'}`}>{tool.headline}</H>
      <p className={`mt-4 text-[16.5px] leading-relaxed ${light ? 'text-slate-600' : 'text-slate-400'}`}>{tool.description}</p>
      <ul className="mt-6 space-y-3">
        {tool.benefits.map((b) => (
          <li key={b} className={`flex gap-3 text-[15px] ${light ? 'text-slate-700' : 'text-slate-300'}`}>
            <CheckCircle2 size={19} className={`mt-0.5 shrink-0 ${light ? 'text-indigo-600' : 'text-sky-400'}`} aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
