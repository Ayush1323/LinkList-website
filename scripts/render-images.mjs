// Renders the product images from the real HTML/CSS mockups (src/pages/render/RenderPage.jsx)
// into public/assets/images/*.webp using headless Chrome + ffmpeg (libwebp).
//   npm run assets:images            -> all images
//   npm run assets:images -- hero    -> just one
import puppeteer from 'puppeteer-core';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { findChrome, startRenderServer, run } from './lib.mjs';

const OUT = 'public/assets/images';
const TMP = '.render-tmp';
// name -> [width, height, output file name, webp quality]
const SHOTS = {
  hero: [1920, 1200, 'hero-product', 86],
  'text-picker': [1600, 1000, 'feature-text-picker', 84],
  'card-extractor': [1600, 1000, 'feature-card-extractor', 84],
  'section-extractor': [1600, 1000, 'feature-section-extractor', 84],
  'link-inspector': [1600, 1000, 'feature-link-inspector', 84],
  'seo-analyzer': [1600, 1000, 'feature-seo-analyzer', 84],
  dimensions: [1600, 1000, 'feature-dimensions', 84],
  'screenshot-editor': [1600, 1000, 'feature-screenshot-editor', 84],
  typography: [1600, 1000, 'feature-typography-inspector', 84],
  'selected-text': [1600, 1000, 'feature-selected-text', 84],
  'text-utils': [1600, 1000, 'feature-text-utils', 84],
  privacy: [1600, 1000, 'privacy-local-processing', 84],
  extension: [1600, 1000, 'extension-popup-showcase', 84],
  overview: [1920, 1200, 'product-overview', 84],
  'og-image': [1200, 630, 'og-image', 88],
  'video-poster': [1920, 1080, 'video-poster', 84],
};

const only = process.argv.slice(2);
const names = only.length ? only : Object.keys(SHOTS);
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

const dev = await startRenderServer();
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
try {
  for (const name of names) {
    const [w, h, file, q] = SHOTS[name];
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await page.goto(`${dev.url}/__render/${name}`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 2600)); // stills applied + SEO score count-up finished
    const el = await page.$('#shot');
    const png = join(TMP, `${file}.png`);
    await el.screenshot({ path: png });
    await page.close();
    const webp = join(OUT, `${file}.webp`);
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', webp]);
    console.log(`✓ ${webp}  ${Math.round(statSync(webp).size / 1024)} KB`);
    // social previews: LinkedIn and some chat apps ignore WebP, so the share image also ships as JPEG
    if (name === 'og-image') await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '3', join(OUT, `${file}.jpg`)]);
  }
} finally {
  await browser.close();
  await dev.close();
  rmSync(TMP, { recursive: true, force: true });
}
