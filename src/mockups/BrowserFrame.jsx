import { Lock } from 'lucide-react';
import Stage from './Stage';

export default function BrowserFrame({ w = 900, h = 560, url = 'aster.example/platform', children, className = '', stageRef, withExtension = true }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar">
        <div className="browser-dots" aria-hidden="true"><i /><i /><i /></div>
        <div className="browser-url"><Lock size={11} aria-hidden="true" /> {url}</div>
        {withExtension && (
          <img src="/assets/icons/linklens-32.png" alt="" width="22" height="22" className="rounded-md" style={{ boxShadow: '0 0 0 2px rgba(99,102,241,.5)' }} />
        )}
      </div>
      <Stage w={w} h={h} innerRef={stageRef}>{children}</Stage>
    </div>
  );
}
