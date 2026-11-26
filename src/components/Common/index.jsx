import { MousePointer2, LayoutPanelTop, Rows3, Link2, Type, Ruler, Camera, CaseSensitive, ScanSearch, TextCursorInput, Download, Copy, Cpu, EyeOff, ServerOff, BrainCircuit, HardDrive, KeyRound, Sparkles } from 'lucide-react';

// Explicit map (instead of `import *`) so only the icons we use are bundled.
const Icons = { MousePointer2, LayoutPanelTop, Rows3, Link2, Type, Ruler, Camera, CaseSensitive, ScanSearch, TextCursorInput, Download, Copy, Cpu, EyeOff, ServerOff, BrainCircuit, HardDrive, KeyRound, Sparkles };
import { Fragment } from 'react';
import { useGsap } from '../../hooks/useGsap';
import { gsap, reveal } from '../../animations/animationConfig';

export function Logo({ size = 34, withWord = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo-mark shrink-0">
        <defs>
          <linearGradient id="lg-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6366F1" /><stop offset="1" stopColor="#38BDF8" /></linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#lg-a)" />
        <rect x="1" y="1" width="62" height="62" rx="15" fill="none" stroke="rgba(255,255,255,.25)" />
        <circle cx="29" cy="29" r="14" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M39.5 39.5L50 50" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path d="M24 21.5l11 5-4.4 1.6-1.6 4.4z" fill="#fff" />
      </svg>
      {withWord && <span className="font-display text-[19px] font-extrabold tracking-tight">Link<span className="grad-text">Lens</span></span>}
    </span>
  );
}

export function Icon({ name, ...props }) {
  const C = Icons[name] || Icons.Sparkles;
  return <C aria-hidden="true" {...props} />;
}

export function Keys({ keys, size = 'md', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`} aria-label={keys.join(' + ')}>
      {keys.map((k, i) => (
        <Fragment key={k + i}>
          {i > 0 && <span aria-hidden="true" className="text-xs opacity-50">+</span>}
          <kbd className="key" aria-hidden="true" style={size === 'sm' ? { height: 24, minWidth: 24, fontSize: 11, padding: '0 7px' } : undefined}>{k}</kbd>
        </Fragment>
      ))}
    </span>
  );
}

/** Section heading with a word-by-word mask reveal on scroll. */
export function SectionHeading({ id, eyebrow, title, lead, align = 'center', className = '', as: H = 'h2' }) {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    const words = root.querySelectorAll('.word > span');
    reveal(words, { yPercent: 110, duration: 0.9, stagger: 0.045, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 85%' } });
    reveal(root.querySelectorAll('[data-fade]'), { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.1, delay: 0.15, scrollTrigger: { trigger: root, start: 'top 85%' } });
  });
  return (
    <div ref={ref} className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-5" data-fade>{eyebrow}</p>}
      <H id={id} className="h-section"><SplitWords text={title} /></H>
      {lead && <p className="lead mt-5" data-fade>{lead}</p>}
    </div>
  );
}

export function SplitWords({ text }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={i}>
      <span className="word"><span>{w}</span></span>{' '}
    </Fragment>
  ));
}

/** Fades/raises its children into view when scrolled to. */
export function Reveal({ children, className = '', as: Tag = 'div', stagger = 0.08, y = 28, selector = ':scope > *', ...rest }) {
  const ref = useGsap((root, { reduced }) => {
    if (reduced) return;
    reveal(root.querySelectorAll(selector), { y, autoAlpha: 0, duration: 0.9, stagger, ease: 'power3.out', scrollTrigger: { trigger: root, start: 'top 86%' } });
  });
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>;
}
