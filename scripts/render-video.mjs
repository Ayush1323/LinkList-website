// Records the product video from src/pages/render/VideoComposition.jsx.
// Every frame is rendered by seeking one GSAP timeline, so the output is frame-exact and repeatable.
// The soundtrack is synthesised here with ffmpeg (original, no third-party audio, so no licensing questions).
//   npm run assets:video
import puppeteer from 'puppeteer-core';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { findChrome, startRenderServer, run } from './lib.mjs';

const FPS = 30;
const W = 1920, H = 1080;
const OUT = 'public/assets/videos';
const TMP = '.render-tmp';
const MP4 = join(OUT, 'linklens-product-demo.mp4');
const WEBM = join(OUT, 'linklens-product-demo.webm');
const COLOR = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

/* ------------------------------------------------------------ soundtrack */
function soundtrackExpr(duration) {
  const c = 'floor(mod(t/4,4))';
  const pick = (a, b, d, e) => `if(eq(${c},0),${a},if(eq(${c},1),${b},if(eq(${c},2),${d},${e})))`;
  const f1 = pick(220, 174.61, 261.63, 196), f2 = pick(261.63, 220, 329.63, 246.94), f3 = pick(329.63, 261.63, 392, 293.66);
  const chordEnv = 'min(1,min(mod(t,4)*3,(4-mod(t,4))*3))';
  const pad = `0.055*${chordEnv}*(sin(2*PI*${f1}*t)+sin(2*PI*${f2}*t)+0.8*sin(2*PI*${f3}*t)+0.35*sin(2*PI*${f1}*2.003*t))`;
  const b = 'mod(t,0.25)';
  const bass = `0.16*between(t,6,43.5)*sin(2*PI*(${f1}/2)*t)*exp(-${b}*7)`;
  const k = 'mod(t,0.5)';
  const kick = `0.5*between(t,6.2,42.5)*sin(2*PI*52*${k}*(1+2.6*exp(-${k}*28)))*exp(-${k}*9)`;
  const hat = `0.045*between(t,11,42)*(random(0)*2-1)*exp(-mod(t+0.25,0.5)*70)`;
  const pulse = `0.07*lt(t,6)*sin(2*PI*110*t)*(0.5+0.5*sin(2*PI*4*t))`; // tense pulse under "Too many tools"
  // UI sounds: soft blips at copy moments, whooshes at scene changes
  const blips = [12.7, 15.6, 18.6, 21.3, 27.4, 29.6].map((T) => `gte(t,${T})*exp(-(t-${T})*55)`).join('+');
  const sfx = `0.22*sin(2*PI*1320*t)*(${blips})`;
  const whooshes = [5.6, 10.6, 25.1, 32.8, 38.0].map((T) => `exp(-pow((t-${T})*3.2,2))`).join('+');
  const whoosh = `0.10*(random(1)*2-1)*(${whooshes})`;
  return { expr: `${pad}+${bass}+${kick}+${hat}+${pulse}+${sfx}+${whoosh}`, duration };
}

async function makeAudio(duration) {
  const wav = join(TMP, 'soundtrack.wav');
  const { expr } = soundtrackExpr(duration);
  // commas separate filters in a lavfi graph, so the ones inside the expression must be escaped
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', `aevalsrc=${expr.replace(/,/g, '\\,')}:s=44100:d=${duration}`,
    '-af', `lowpass=f=9500,highpass=f=30,afade=t=in:st=0:d=1.2,afade=t=out:st=${duration - 3}:d=3,loudnorm=I=-18:TP=-2`, '-ac', '2', wav]);
  return wav;
}

/* ------------------------------------------------------------ frames */
const AUDIO_ONLY = process.argv.includes('--audio-only');
const wavFirst = await makeAudio(45); // fail fast, before the long recording
if (AUDIO_ONLY) { console.log(`✓ ${wavFirst}`); process.exit(0); }
const dev = await startRenderServer();
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, protocolTimeout: 0, args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.goto(`${dev.url}/__render/video`, { waitUntil: 'networkidle0' });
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

  const wav = duration === 45 ? wavFirst : await makeAudio(duration);
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', MP4]);
  console.log(`✓ ${MP4}  ${(statSync(MP4).size / 1048576).toFixed(1)} MB`);
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', MP4, '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuv420p', '-b:v', '0', '-crf', '34', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', ...COLOR, '-c:a', 'libopus', '-b:a', '96k', WEBM]);
  console.log(`✓ ${WEBM}  ${(statSync(WEBM).size / 1048576).toFixed(1)} MB`);
  rmSync(TMP, { recursive: true, force: true }); // only on success: a failed run keeps the recorded frames in .render-tmp
} finally {
  await browser.close();
  await dev.close();
}
