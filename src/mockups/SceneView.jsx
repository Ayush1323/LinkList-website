import { useLayoutEffect, useRef } from 'react';
import BrowserFrame from './BrowserFrame';
import { SCENES, SCENE_W, SCENE_H } from './scenes';
import { playScene, pauseWhenHidden } from '../animations/productAnimations';

/**
 * A LinkLens demo scene inside a browser window. The animation loops while it is visible.
 * `still` shows the finished state (used for the rendered images).
 */
export default function SceneView({ name, still = false, loop = true, className = '', frame = true }) {
  const scene = SCENES[name];
  const root = useRef(null);
  const outer = useRef(null);
  useLayoutEffect(() => {
    if (!root.current || scene.interactive) return undefined;
    let run = { kill() {} };
    let unobserve = () => {};
    // wait one frame so the Stage has applied its scale before measuring positions
    const id = requestAnimationFrame(() => {
      run = playScene(root.current, { loop, still });
      unobserve = pauseWhenHidden(outer.current, run.tl);
    });
    return () => { cancelAnimationFrame(id); run.kill(); unobserve(); };
  }, [name, still, loop, scene]);
  // `still` may be true (final state) or a step number (the state at that step, with the cursor)

  const { Comp } = scene;
  const body = <div ref={root} data-scene={scene.interactive ? undefined : name} style={{ width: SCENE_W, height: SCENE_H }}><Comp /></div>;
  return (
    <figure ref={outer} className={className} aria-label={scene.label}>
      {frame ? <BrowserFrame w={SCENE_W} h={SCENE_H} url={scene.url}>{body}</BrowserFrame> : body}
      <figcaption className="sr-only">{scene.label}</figcaption>
    </figure>
  );
}
