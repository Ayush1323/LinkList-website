import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import BrowserFrame from './BrowserFrame';
import { SCENES, SCENE_W, SCENE_H } from './scenes';
import { playScene, pauseWhenHidden } from '../animations/productAnimations';

/** True once the element has come within `margin` of the viewport (then stays true). */
function useNearViewport(ref, { eager = false, margin = '700px 0px' } = {}) {
  const [near, setNear] = useState(eager);
  useEffect(() => {
    if (near || !ref.current) return undefined;
    if (!('IntersectionObserver' in window)) { setNear(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near, ref, margin]);
  return near;
}

/**
 * A LinkLens demo scene inside a browser window. The animation loops while it is visible.
 * `still` shows the finished state (true) or the state at a given step (number) - used for the rendered images.
 *
 * Performance: the scene's content (hundreds of elements) is only rendered once the frame comes near the
 * viewport. Until then an empty browser frame of exactly the same size holds its place, so nothing shifts.
 */
export default function SceneView({ name, still = false, loop = true, className = '', frame = true, eager = false }) {
  const scene = SCENES[name];
  const root = useRef(null);
  const outer = useRef(null);
  const near = useNearViewport(outer, { eager: eager || still !== false });

  useLayoutEffect(() => {
    if (!near || !root.current || scene.interactive) return undefined;
    let run = { kill() {} };
    let unobserve = () => {};
    // wait one frame so the Stage has applied its scale before measuring positions
    const id = requestAnimationFrame(() => {
      run = playScene(root.current, { loop, still });
      unobserve = pauseWhenHidden(outer.current, run.tl);
    });
    return () => { cancelAnimationFrame(id); run.kill(); unobserve(); };
  }, [near, name, still, loop, scene]);

  const { Comp } = scene;
  const body = (
    <div ref={root} data-scene={scene.interactive ? undefined : name} style={{ width: SCENE_W, height: SCENE_H, background: '#fff' }}>
      {near && <Comp />}
    </div>
  );
  return (
    <figure ref={outer} className={className} aria-label={scene.label}>
      {frame ? <BrowserFrame w={SCENE_W} h={SCENE_H} url={scene.url}>{body}</BrowserFrame> : body}
      <figcaption className="sr-only">{scene.label}</figcaption>
    </figure>
  );
}
