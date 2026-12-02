// Sound for the product video: a narrated voice-over plus synthesised music that dips under the voice.
// The scenes, their narration and the timing rules live in src/data/videoScript.js. The voice is spoken first;
// its measured lengths decide how long each scene lasts (layout()), and are saved to
// src/pages/render/narration-timings.json so the picture (VideoComposition.jsx) is built on the same timeline.
// Used by render-video.mjs (full render) and add-voiceover.mjs (re-mix onto the existing picture).
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { run } from './lib.mjs';
import { VIDEO_SCRIPT, layout } from '../src/data/videoScript.js';

/** Bump whenever the video or its sound changes: /assets/ is cached, so a new file name reaches every visitor. */
export const VIDEO_VERSION = 'v4';
export const TIMINGS_FILE = 'src/pages/render/narration-timings.json';

/** Windows voice for the narration (offline). `powershell -File scripts/tts.ps1 -List` shows the installed ones. */
const VOICE = 'Microsoft David';
/** Speaking speed: a little slower than default, so every line is easy to follow. */
const RATE = 0.96;
/** Music level relative to its own -18 LUFS master (the voice sits at -16 LUFS on top). */
const MUSIC_GAIN_DB = -5;

function capture(cmd, args) {
  return new Promise((res, rej) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = ''; let err = '';
    p.stdout.on('data', (d) => { out += d; });
    p.stderr.on('data', (d) => { err += d; });
    p.on('error', rej);
    p.on('close', (c) => (c === 0 ? res(out) : rej(new Error(`${cmd} exited ${c}\n${err.slice(-1500)}`))));
  });
}
const durationOf = async (f) => parseFloat(await capture('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));

/** Fails loudly if a track is silent, clipped or just a DC offset instead of real sound. */
export async function assertSound(file, label) {
  const s = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', 'astats=measure_overall=DC_offset+RMS_level+Peak_level:measure_perchannel=none', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const num = (k) => { const m = [...String(s).matchAll(new RegExp(`${k}: (-?[0-9.]+|-?inf)`, 'g'))].pop(); return m ? parseFloat(m[1]) : NaN; };
  const dc = Math.abs(num('DC offset')); const rms = num('RMS level dB'); const peak = num('Peak level dB');
  if (!(dc < 0.02) || !(rms > -60) || !(peak < -0.1) || peak - rms < 3) {
    throw new Error(`${label} track looks broken (DC ${dc}, RMS ${rms} dB, peak ${peak} dB): ${file}`);
  }
  return { rms, peak };
}
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ------------------------------------------------------------ timings */
export const readTimings = (file = TIMINGS_FILE) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null);
export function writeTimings(durations, file = TIMINGS_FILE, rate = RATE) {
  writeFileSync(file, `${JSON.stringify({ voice: VOICE, rate, durations }, null, 2)}\n`);
}

/* ------------------------------------------------------------ voice */
async function speak(text, out, rate = RATE) {
  const ssml = `${out}.ssml`;
  writeFileSync(ssml, `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><voice name="${VOICE}"><prosody rate="${rate}">${xml(text)}</prosody></voice></speak>`);
  const raw = `${out}.raw.wav`;
  await run('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', resolve('scripts/tts.ps1'), '-SsmlFile', ssml, '-Out', raw]);
  // trim the silence the voice adds at both ends, then a warm, clear broadcast tone
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-af',
    'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,' +
    'aresample=48000:resampler=soxr,highpass=f=80,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=2.5,deesser,acompressor=threshold=-20dB:ratio=3:attack=5:release=120',
    '-ac', '1', out]);
  return durationOf(out);
}

/** Speaks every scene's line. Returns { files: {id: wav}, durations: {id: seconds} }. */
export async function speakAll(tmp, script = VIDEO_SCRIPT, rate = RATE) {
  const files = {}; const durations = {};
  for (const s of script) {
    files[s.id] = join(tmp, `vo-${s.id}.wav`);
    durations[s.id] = +(await speak(s.say, files[s.id], rate)).toFixed(3);
  }
  return { files, durations };
}

/* ------------------------------------------------------------ music */
function musicExpr(segments, total) {
  const at = (id) => segments.find((s) => s.id === id);
  const intro = at('intro').start; const cta = at('cta');
  const c = 'floor(mod(t/4,4))';
  const pick = (a, b, d, e) => `if(eq(${c},0),${a},if(eq(${c},1),${b},if(eq(${c},2),${d},${e})))`;
  const f1 = pick(220, 174.61, 261.63, 196), f2 = pick(261.63, 220, 329.63, 246.94), f3 = pick(329.63, 261.63, 392, 293.66);
  const chordEnv = 'min(1,min(mod(t,4)*3,(4-mod(t,4))*3))';
  const pad = `0.055*${chordEnv}*(sin(2*PI*${f1}*t)+sin(2*PI*${f2}*t)+0.8*sin(2*PI*${f3}*t)+0.35*sin(2*PI*${f1}*2.003*t))`;
  const b = 'mod(t,0.25)';
  const end = (total - 2).toFixed(2);
  const bass = `0.14*between(t,${intro},${end})*sin(2*PI*(${f1}/2)*t)*exp(-${b}*7)`;
  const k = 'mod(t,0.5)';
  const kick = `0.42*between(t,${(intro + 0.2).toFixed(2)},${(total - 3).toFixed(2)})*sin(2*PI*52*${k}*(1+2.6*exp(-${k}*28)))*exp(-${k}*9)`;
  const firstTool = segments.find((s) => s.tool).start;
  const hat = `0.04*between(t,${firstTool},${cta.start})*(random(0)*2-1)*exp(-mod(t+0.25,0.5)*70)`;
  const pulse = `0.07*lt(t,${intro})*sin(2*PI*110*t)*(0.5+0.5*sin(2*PI*4*t))`; // tense pulse under the opening
  // UI sounds: a soft blip when each tool copies, a whoosh at every scene change
  // (clamped: exp() of a large positive number overflows to infinity, and 0*infinity = NaN would poison the whole track)
  const blipTimes = segments.filter((s) => s.tool).map((s) => +(s.start + Math.min(3.2, s.len * 0.5)).toFixed(2));
  const blips = blipTimes.map((T) => `gte(t,${T})*exp(-max(t-${T},0)*55)`).join('+');
  const sfx = `0.16*sin(2*PI*1320*t)*(${blips})`;
  const whooshes = segments.slice(1).map((s) => `exp(-pow((t-${(s.start - 0.3).toFixed(2)})*3.2,2))`).join('+');
  const whoosh = `0.08*(random(1)*2-1)*(${whooshes})`;
  return `${pad}+${bass}+${kick}+${hat}+${pulse}+${sfx}+${whoosh}`;
}

export async function makeMusic(tmp, segments, total) {
  const wav = join(tmp, 'music.wav');
  // The expression is full of commas, which lavfi reads as filter separators: it must be single-quoted.
  // (Backslash-escaping them silently turned the whole expression into a constant, i.e. a silent DC signal.)
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', `aevalsrc=exprs='${musicExpr(segments, total)}':s=48000:d=${total}`,
    '-af', `lowpass=f=9500,highpass=f=30,afade=t=in:st=0:d=1.2,afade=t=out:st=${total - 3}:d=3,loudnorm=I=-18:TP=-2:linear=true`, '-ac', '2', wav]);
  await assertSound(wav, 'music');
  return wav;
}

/* ------------------------------------------------------------ mix */
/**
 * Places every spoken line at its scene's voiceAt time and mixes it over the music, which dips ~8 dB under
 * the voice (sidechain ducking) and comes back between lines. Returns the stereo WAV.
 */
export async function mixSoundtrack(tmp, files, segments, total) {
  const music = await makeMusic(tmp, segments, total);
  const voice = join(tmp, 'voice.wav');
  const inputs = segments.flatMap((s) => ['-i', files[s.id]]);
  const delays = segments.map((s, i) => `[${i}]adelay=${Math.round(s.voiceAt * 1000)}:all=1[v${i}]`).join(';');
  const mix = `${segments.map((_, i) => `[v${i}]`).join('')}amix=inputs=${segments.length}:normalize=0,apad=whole_dur=${total},atrim=0:${total}[out]`;
  await run('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', `${delays};${mix}`, '-map', '[out]', '-ac', '1', voice]);

  const wav = join(tmp, 'soundtrack.wav');
  const graph = '[1]loudnorm=I=-16:TP=-2:LRA=7,asplit=3[vo][key][vstem];' +
    `[0]volume=${MUSIC_GAIN_DB}dB,asplit=2[m][mraw];[m][key]sidechaincompress=threshold=0.06:ratio=3:attack=30:release=450:knee=6[duck];` +
    '[duck]asplit=2[d1][mstem];[vo]pan=stereo|c0=c0|c1=c0[vs];[d1][vs]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false[out]';
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', music, '-i', voice, '-filter_complex', graph,
    '-map', '[out]', '-ar', '48000', '-ac', '2', wav,
    '-map', '[vstem]', join(tmp, 'stem-voice.wav'), '-map', '[mstem]', join(tmp, 'stem-music-ducked.wav'), '-map', '[mraw]', join(tmp, 'stem-music.wav')]);
  await assertSound(join(tmp, 'stem-voice.wav'), 'voice');
  await assertSound(wav, 'soundtrack');
  return wav;
}

/** WebVTT captions: exactly what is said, timed to when it is said. */
export function writeCaptions(file, segments) {
  const ts = (s) => { const m = Math.floor(s / 60); return `${String(m).padStart(2, '0')}:${(s - m * 60).toFixed(3).padStart(6, '0')}`; };
  const cues = segments.map((s) => `${ts(s.voiceAt)} --> ${ts(Math.min(s.end - 0.05, s.voiceAt + s.voiceLen + 0.5))}\n${s.say}`);
  writeFileSync(file, `WEBVTT\n\n${cues.join('\n\n')}\n`);
}

/** SubRip captions (the format LinkedIn accepts for video subtitles). */
export function writeSrt(file, segments) {
  const ts = (x) => {
    const ms = Math.round(x * 1000); const p = (n, w = 2) => String(n).padStart(w, '0');
    return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
  };
  const cues = segments.map((s, i) => `${i + 1}\n${ts(s.voiceAt)} --> ${ts(Math.min(s.end - 0.05, s.voiceAt + s.voiceLen + 0.4))}\n${s.say}`);
  writeFileSync(file, `${cues.join('\n\n')}\n`);
}

export { layout };
export const videoFile = (version, ext) => join('public/assets/videos', `linklens-product-demo-${version}.${ext}`);
export const captionsFile = (version) => join('public/assets/videos', `linklens-product-demo-${version}.en.vtt`);
export const exists = existsSync;
