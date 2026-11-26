import { Check } from 'lucide-react';

/**
 * Parts of the LinkLens on-page UI, shared by every scene.
 * `step` marks an element the scene timeline reveals; `until` hides it again when that step starts.
 */

export function Cursor() {
  return (
    <>
      <div className="ll-ripple" data-ripple />
      <svg className="ll-cursor" data-cursor viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <path d="M4 2.5l17 8.2-7.4 2.3-2.6 7.6z" fill="#0b1226" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </>
  );
}

/** Wraps a target element; draws the outline + label over it when its step is revealed. */
export function Hl({ step, until, label, children, className = '', style, tag: Tag = 'div', inset }) {
  return (
    <Tag className={`relative ${className}`} style={style} data-cursor-to={step}>
      {children}
      <span className="ll-hl" data-step={step} data-until={until} style={inset ? { inset } : undefined} />
      {label && <span className="ll-label" data-step={step} data-until={until}>{label}</span>}
    </Tag>
  );
}

export function Toast({ step, until, children = 'Copied to clipboard', style }) {
  return (
    <div className="ll-toast" data-step={step} data-until={until} style={style} role="presentation">
      <Check size={15} aria-hidden="true" /> {children}
    </div>
  );
}

export function Row({ k, v }) {
  return <div className="ll-row"><span>{k}</span><b>{v}</b></div>;
}

export function Panel({ title, badge, step, until, style, children, className = '' }) {
  return (
    <div className={`ll-panel ${className}`} data-step={step} data-until={until} style={style}>
      <div className="ll-panel-h"><span>{title}</span>{badge && <span className="ll-chip">{badge}</span>}</div>
      {children}
    </div>
  );
}
