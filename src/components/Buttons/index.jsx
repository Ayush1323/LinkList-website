import { Link } from 'react-router-dom';
import { Chrome, ArrowRight } from 'lucide-react';
import { STORE_URL, HAS_STORE_URL } from '../../config';

/**
 * Every "Add to Chrome" button: opens the Chrome Web Store listing (STORE_URL) in a new tab.
 * Without a store URL it falls back to /#install.
 */
export function InstallButton({ children = 'Add to Chrome - It’s Free', size = '', className = '', icon = true }) {
  const cls = `btn btn-primary ${size} ${className}`;
  const content = (<>{icon && <Chrome size={18} aria-hidden="true" />}<span>{children}</span></>);
  if (HAS_STORE_URL) {
    return <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className={cls} data-install>{content}<span className="sr-only"> (Chrome Web Store, opens in a new tab)</span></a>;
  }
  return <Link to="/#install" className={cls} data-install>{content}</Link>;
}

export function GhostLink({ to, children, size = '', className = '', arrow = true }) {
  const cls = `btn btn-ghost group ${size} ${className}`;
  const inner = (<>{children}{arrow && <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />}</>);
  if (to.startsWith('#') || to.startsWith('/#')) return <Link to={to} className={cls}>{inner}</Link>;
  return <Link to={to} className={cls}>{inner}</Link>;
}
