// Records a product video frame by frame from a GSAP composition (src/pages/render/).
// Every frame is rendered by seeking one timeline, so the output is frame-exact and repeatable.
// The soundtrack (synthesised music + narration, see scripts/audio.mjs) is original: no licensing questions.
//   npm run assets:video                -> website video (16:9, MP4 + WebM + VTT) into public/assets/videos/
//   npm run assets:video -- --linkedin  -> LinkedIn cut (16:9, captions burned in, MP4 + SRT) into linkedin-post/
//   npm run assets:video -- --short     -> short LinkedIn cut (4:5 portrait, ~35 s, music only, MP4) into linkedin-post/
// To change only the website video's sound, use `npm run assets:voice`: it skips the frame recording.
import puppeteer from 'puppeteer-core';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { findChrome, startRenderServer, run } from './lib.mjs';
import { VIDEO_VERSION, TIMINGS_FILE, speakAll, writeTimings, layout, mixSoundtrack, writeCaptions, writeSrt, captionsFile } from './audio.mjs';
import { VIDEO_SCRIPT, LINKEDIN_SCRIPT, LINKEDIN_SHORT, layoutFixed } from '../src/data/videoScript.js';
import { makeMusic } from './audio.mjs';

const SHORT = process.argv.includes('--short');
const LINKEDIN = SHORT || process.argv.includes('--linkedin');
const PROFILE = SHORT
  ? { route: 'linkedin-short', W: 1080, H: 1350, mp4: 'linkedin-post/LinkLens-LinkedIn-short.mp4', tmp: '.render-tmp-short' }
  : LINKEDIN
  ? {
    route: 'linkedin', W: 1920, H: 1080, script: LINKEDIN_SCRIPT, rate: 1.0, timings: 'src/pages/render/linkedin-timings.json',
    mp4: 'linkedin-post/LinkLens-LinkedIn.mp4', srt: 'linkedin-post/LinkLens-LinkedIn.en_US.srt', tmp: '.render-tmp-linkedin',
  }
  : {
    route: 'video', W: 1920, H: 1080, script: VIDEO_SCRIPT, rate: undefined, timings: TIMINGS_FILE,
    mp4: join('public/assets/videos', `linklens-product-demo-${VIDEO_VERSION}.mp4`), // bump VIDEO_VERSION in audio.mjs when it changes
    webm: join('public/assets/videos', `linklens-product-demo-${VIDEO_VERSION}.webm`), vtt: captionsFile(VIDEO_VERSION), tmp: '.render-tmp',
  };
const FPS = 30;
const { W, H } = PROFILE;
const TMP = PROFILE.tmp;
const COLOR = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
mkdirSync(TMP, { recursive: true });

const AUDIO_ONLY = process.argv.includes('--audio-only');
// 1. speak the narration first: its length sets every scene's length (src/data/videoScript.js)
// (the short cut has no voice: fixed scene lengths and music only)
let segments; let total; let wav;
if (SHORT) {
  ({ segments, total } = layoutFixed(LINKEDIN_SHORT));
  console.log(`Short cut: ${segments.length} scenes, film ${total}s (${W}×${H}), music only`);
  wav = await makeMusic(TMP, segments, total);
} else {
  const { files, durations } = await speakAll(TMP, PROFILE.script, PROFILE.rate);
  writeTimings(durations, PROFILE.timings, PROFILE.rate); // read by the composition when the render build below is made
  ({ segments, total } = layout(durations, PROFILE.script));
  console.log(`Narration spoken: ${segments.length} lines, film ${total}s (${W}×${H})`);
  wav = await mixSoundtrack(TMP, files, segments, total); // fail fast, before the long recording
}
if (AUDIO_ONLY) { console.log(`✓ ${wav}`); process.exit(0); }
const dev = await startRenderServer();
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, protocolTimeout: 0, args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.goto(`${dev.url}/__render/${PROFILE.route}`, { waitUntil: 'networkidle0' });
  await page.waitForFunction(() => window.__video && window.__video.ready, { timeout: 30000 });
  await new Promise((r) => setTimeout(r, 2500)); // let the SEO widget's own count-up finish
  const duration = await page.evaluate(() => window.__video.duration);
  const frames = Math.round(duration * FPS);
  console.log(`Recording ${frames} frames (${duration}s @ ${FPS} fps)…`);

  const silent = join(TMP, 'video-silent.mp4');
  let written = 0;
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    // JPEG frames are full-range (yuvj420p). Convert to standard TV-range BT.709: Chrome's VP9 decoder rejects
    // full-range WebM with PIPELINE_ERROR_DECODE, and some players show washed-out colours for full-range H.264.
    '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=lanczos,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-level', '4.1', ...COLOR, '-r', String(FPS), silent], {
    input: async (stdin) => {
      for (let i = 0; i < frames; i++) {
        await page.evaluate((t) => new Promise((res) => { window.__video.seek(t); requestAnimationFrame(() => requestAnimationFrame(res)); }), i / FPS);
        const buf = await page.screenshot({ type: 'jpeg', quality: 92, optimizeForSpeed: true, clip: { x: 0, y: 0, width: W, height: H } });
        if (!stdin.write(buf)) await new Promise((r) => stdin.once('drain', r));
        written++;
        if (i % 150 === 0) console.log(`  frame ${i}/${frames}`);
      }
      stdin.end();
    },
  });
  console.log(`  ${written} frames encoded`);
  if (Math.abs(duration - total) > 0.01) throw new Error(`Picture is ${duration}s but the narration needs ${total}s`);

  if (LINKEDIN) {
    // Social upload: LinkedIn re-encodes anyway, so give it a high-quality H.264 file (well under its 5 GB limit).
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-i', wav, '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '19',
      '-profile:v', 'high', '-level', '4.1', ...COLOR, '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', PROFILE.mp4]);
    console.log(`✓ ${PROFILE.mp4}  ${(statSync(PROFILE.mp4).size / 1048576).toFixed(1)} MB`);
    if (PROFILE.srt) { writeSrt(PROFILE.srt, segments); console.log(`✓ ${PROFILE.srt}`); }
  } else {
    // Web encodes from the high-quality master. Flat UI graphics compress very well (`-tune animation`), and a
    // capped bitrate (~1 Mbps average, 1.6 Mbps peak) keeps playback smooth on slow connections.
    const WEB_RATE = ['-maxrate', '1600k', '-bufsize', '3200k', '-g', '60'];
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-i', wav, '-c:v', 'libx264', '-preset', 'veryslow', '-tune', 'animation', '-crf', '23', ...WEB_RATE,
      '-profile:v', 'high', '-level', '4.1', ...COLOR, '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', PROFILE.mp4]);
    console.log(`✓ ${PROFILE.mp4}  ${(statSync(PROFILE.mp4).size / 1048576).toFixed(1)} MB`);
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-i', wav, '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuv420p', '-crf', '36', '-b:v', '1300k', ...WEB_RATE,
      '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', ...COLOR, '-c:a', 'libopus', '-b:a', '96k', '-shortest', PROFILE.webm]);
    console.log(`✓ ${PROFILE.webm}  ${(statSync(PROFILE.webm).size / 1048576).toFixed(1)} MB`);
    writeCaptions(PROFILE.vtt, segments);
  }
  rmSync(TMP, { recursive: true, force: true }); // only on success: a failed run keeps the recorded frames
} finally {
  await browser.close();
  await dev.close();
}
