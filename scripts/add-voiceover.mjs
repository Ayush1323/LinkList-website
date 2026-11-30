// Re-mixes the product video's sound (narration + music) onto the already rendered picture, without
// re-recording any frames (about a minute instead of ~40). The picture streams are copied untouched.
//   npm run assets:voice
// Only works while every line still fits the rendered scenes: scene lengths come from the narration, so if a
// line got longer or shorter, the picture must be re-rendered with `npm run assets:video`.
import { mkdirSync, readdirSync, renameSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { run } from './lib.mjs';
import { VIDEO_VERSION, speakAll, readTimings, layout, mixSoundtrack, writeCaptions, videoFile, captionsFile, exists } from './audio.mjs';

const TMP = '.render-tmp-voice';
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

const rendered = readTimings();
if (!rendered) throw new Error('No narration timings found. Run `npm run assets:video` first.');
const versions = readdirSync('public/assets/videos').map((f) => f.match(/^linklens-product-demo-(v\d+)\.mp4$/)?.[1]).filter(Boolean)
  .sort((a, b) => +b.slice(1) - +a.slice(1));
const src = versions.includes(VIDEO_VERSION) ? VIDEO_VERSION : versions[0];
if (!src) throw new Error('No rendered video found. Run `npm run assets:video` first.');

try {
  const { files, durations } = await speakAll(TMP);
  const before = layout(rendered.durations);
  const now = layout(durations);
  const moved = now.segments.filter((s, i) => Math.abs(s.start - before.segments[i].start) > 0.05 || Math.abs(s.end - before.segments[i].end) > 0.05);
  if (moved.length || Math.abs(now.total - before.total) > 0.05) {
    throw new Error(`The narration no longer fits the rendered picture (changed: ${moved.map((s) => s.id).join(', ') || 'length'}). Run \`npm run assets:video\`.`);
  }
  // place each new line where the picture expects it
  const segments = before.segments.map((s) => ({ ...s, voiceLen: durations[s.id] }));
  console.log(`Picture from ${src}, writing ${VIDEO_VERSION}`);
  const wav = await mixSoundtrack(TMP, files, segments, before.total);
  const out = { mp4: join(TMP, 'out.mp4'), webm: join(TMP, 'out.webm') };
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', videoFile(src, 'mp4'), '-i', wav, '-map', '0:v', '-map', '1:a',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out.mp4]);
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', videoFile(src, 'webm'), '-i', wav, '-map', '0:v', '-map', '1:a',
    '-c:v', 'copy', '-c:a', 'libopus', '-b:a', '128k', '-shortest', out.webm]);
  for (const ext of ['mp4', 'webm']) {
    renameSync(out[ext], videoFile(VIDEO_VERSION, ext));
    console.log(`✓ ${videoFile(VIDEO_VERSION, ext)}  ${(statSync(videoFile(VIDEO_VERSION, ext)).size / 1048576).toFixed(1)} MB`);
  }
  writeCaptions(captionsFile(VIDEO_VERSION), segments);
  console.log(`✓ ${captionsFile(VIDEO_VERSION)}`);
  if (src !== VIDEO_VERSION) {
    for (const f of [videoFile(src, 'mp4'), videoFile(src, 'webm'), captionsFile(src)]) if (exists(f)) rmSync(f);
    console.log(`  removed the ${src} files (replaced by ${VIDEO_VERSION})`);
  }
} finally {
  // KEEP=1 keeps the stems (music, ducked music, voice) in .render-tmp-voice for checking
  if (process.env.KEEP) console.log(`  kept the stems in ${TMP}`);
  else rmSync(TMP, { recursive: true, force: true });
}
