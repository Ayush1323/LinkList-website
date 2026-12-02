// Renders public/favicon.svg into the full favicon set (PNG sizes + multi-size favicon.ico).
// Google Search needs a square favicon that is a multiple of 48px, so 48/96/192 are included.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { findChrome } from './lib.mjs';

const svg = readFileSync('public/favicon.svg', 'utf8');
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
const page = await browser.newPage();

async function render(size) {
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`,
  );
  return page.screenshot({ type: 'png', omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
}

const out = {};
for (const s of [16, 32, 48, 96, 128, 180, 192, 512]) out[s] = await render(s);
await browser.close();

mkdirSync('public/assets/icons', { recursive: true });
writeFileSync('public/favicon-48x48.png', out[48]);
writeFileSync('public/favicon-96x96.png', out[96]);
writeFileSync('public/apple-touch-icon.png', out[180]);
writeFileSync('public/android-chrome-192x192.png', out[192]);
writeFileSync('public/android-chrome-512x512.png', out[512]);
for (const s of [32, 48, 128]) writeFileSync(`public/assets/icons/linklens-${s}.png`, out[s]);

// favicon.ico with PNG-encoded 16, 32 and 48 entries.
const sizes = [16, 32, 48];
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(out[s].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += out[s].length;
  return e;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...entries, ...sizes.map((s) => out[s])]));
console.log('Favicons written.');
