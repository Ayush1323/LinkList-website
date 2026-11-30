import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, LoaderCircle, Captions } from 'lucide-react';

const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');

/**
 * Accessible custom video player. Never autoplays.
 *
 * Loading: nothing is downloaded until the player is near the viewport; then it starts buffering (`preload=auto`)
 * so playback begins instantly and does not stall. While the network catches up a spinner is shown.
 *
 * Sources are tried in order and the player falls back to the next one on *any* media error - including a decode
 * error after playback has started, which the browser's own <source> fallback does not handle. Only when every
 * source has failed is an error shown (with the poster and a retry button, never a blank frame).
 */
export default function VideoPlayer({ sources, poster, title, captions, className = '' }) {
  const v = useRef(null);
  const wrap = useRef(null);
  const resume = useRef(null); // { time, play } to restore after switching to a fallback source
  const [srcIndex, setSrcIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState(0);
  const [d, setD] = useState(0);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [error, setError] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [preload, setPreload] = useState('none');
  const [cc, setCc] = useState(false); // narration subtitles, off by default (the video has a voice-over)

  // start buffering when the player comes close to the viewport
  useEffect(() => {
    const el = wrap.current;
    if (!el || !('IntersectionObserver' in window)) { setPreload('auto'); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPreload('auto'); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = v.current;
    if (!el) return undefined;
    const on = {
      play: () => { setPlaying(true); setStarted(true); setEnded(false); setError(false); },
      pause: () => { setPlaying(false); setBuffering(false); },
      waiting: () => setBuffering(true),
      playing: () => setBuffering(false),
      canplay: () => setBuffering(false),
      timeupdate: () => setT(el.currentTime),
      loadedmetadata: () => {
        setD(el.duration);
        const r = resume.current;
        if (r) { resume.current = null; el.currentTime = r.time; if (r.play) el.play().catch(() => {}); }
      },
      durationchange: () => setD(el.duration),
      ended: () => { setPlaying(false); setEnded(true); },
      volumechange: () => setMuted(el.muted),
      error: () => {
        if (srcIndex < sources.length - 1) {
          resume.current = { time: el.currentTime || 0, play: started };
          setSrcIndex(srcIndex + 1); // try the next format
        } else {
          setPlaying(false);
          setError(true);
        }
      },
    };
    Object.entries(on).forEach(([k, f]) => el.addEventListener(k, f));
    return () => Object.entries(on).forEach(([k, f]) => el.removeEventListener(k, f));
  }, [srcIndex, sources.length, started]);

  // show or hide the subtitles track (also re-applied when the player switches to a fallback source)
  useEffect(() => {
    const track = v.current?.textTracks?.[0];
    if (track) track.mode = cc ? 'showing' : 'hidden';
  }, [cc, srcIndex]);

  // A rejected play() is not a broken video (it is usually an interrupted request); real failures arrive as `error` events.
  const toggle = () => { const el = v.current; if (!el) return; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  const retry = () => { setError(false); resume.current = { time: 0, play: true }; if (srcIndex === 0) v.current?.load(); else setSrcIndex(0); };
  const seek = (e) => { const el = v.current; if (el && d) el.currentTime = (+e.target.value / 1000) * d; };
  const fs = () => { const el = wrap.current; if (!el) return; if (document.fullscreenElement) document.exitFullscreen(); else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el); };
  const onKey = (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
    if (e.key === 'm') v.current.muted = !v.current.muted;
    if (e.key === 'f') fs();
    if (e.key === 'c' && captions) setCc((x) => !x);
    if (e.key === 'ArrowRight') v.current.currentTime += 5;
    if (e.key === 'ArrowLeft') v.current.currentTime -= 5;
  };

  return (
    <div ref={wrap} className={`group relative overflow-hidden rounded-[22px] bg-black ring-1 ring-white/10 ${className}`} onKeyDown={onKey}>
      <video ref={v} className="block aspect-video w-full" poster={poster} preload={preload} playsInline onClick={toggle} aria-label={title}
        src={sources[srcIndex].src} data-format={sources[srcIndex].type}>
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
      </video>

      {!started && (
        <button type="button" onClick={toggle} className="absolute inset-0 grid place-items-center bg-gradient-to-t from-black/50 via-transparent to-transparent" aria-label={`Play video: ${title}`}>
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white/95 text-indigo-600 shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.4s]" aria-hidden="true" />
            <Play size={32} className="relative ml-1" fill="currentColor" />
          </span>
        </button>
      )}
      {buffering && !error && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center" role="status" aria-label="Loading video">
          <LoaderCircle size={44} className="animate-spin text-white/90 drop-shadow" aria-hidden="true" />
        </div>
      )}
      {ended && (
        <button type="button" onClick={toggle} className="absolute inset-0 grid place-items-center bg-black/40 text-white" aria-label="Replay video"><span className="flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 font-semibold backdrop-blur"><RotateCcw size={18} />Replay</span></button>
      )}
      {error && (
        <div className="absolute inset-0 grid place-items-center bg-cover bg-center" style={{ backgroundImage: `url(${poster})` }} role="alert">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-black/75 px-6 py-5 text-center backdrop-blur">
            <p className="text-sm text-slate-200">This browser could not play the video.</p>
            <button type="button" onClick={retry} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-indigo-50"><RotateCcw size={15} />Try again</button>
          </div>
        </div>
      )}

      <div className={`absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-white transition-opacity duration-300 ${started ? 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100' : 'pointer-events-none opacity-0'}`}>
        <button type="button" onClick={toggle} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/15" aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
        <span className="w-[86px] shrink-0 font-mono text-xs tabular-nums">{fmt(t)} / {fmt(d)}</span>
        <input type="range" min="0" max="1000" value={d ? Math.round((t / d) * 1000) : 0} onChange={seek} aria-label="Seek" className="h-1 flex-1 cursor-pointer accent-indigo-400" />
        <button type="button" onClick={() => { v.current.muted = !v.current.muted; }} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/15" aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
        {captions && (
          <button type="button" onClick={() => setCc((x) => !x)} aria-pressed={cc} aria-label={cc ? 'Hide subtitles' : 'Show subtitles'} title="Subtitles (c)"
            className={`grid h-10 w-10 place-items-center rounded-full hover:bg-white/15 ${cc ? 'bg-white/20 text-white' : 'text-white/80'}`}><Captions size={18} /></button>
        )}
        <button type="button" onClick={fs} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/15" aria-label="Full screen"><Maximize size={18} /></button>
      </div>
    </div>
  );
}
