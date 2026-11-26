import { useEffect, useRef, useState } from 'react';

/**
 * Lays its children out at a fixed design size (w x h) and scales the whole thing to fit the
 * available width. Every mockup is therefore pixel-identical on desktop, tablet and phone,
 * and the box reserves its final height up front (no layout shift).
 */
export default function Stage({ w, h, children, className = '', innerRef, style }) {
  const outer = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / w);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={outer} className={`stage ${className}`} style={{ aspectRatio: `${w} / ${h}`, ...style }}>
      <div ref={innerRef} className="stage-inner" data-stage-w={w} style={{ width: w, height: h, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
