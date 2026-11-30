// CPU profile of the home page (4x throttled): load, then a slow scroll to the bottom.
// Prints where main-thread time goes, by function and by category.  npm run build && node tests/profile.mjs
import puppeteer from 'puppeteer-core';
import { findChrome, startPreview } from '../scripts/lib.mjs';

const server = await startPreview(4194);
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const cdp = await page.createCDPSession();
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await page.tracing.start({ categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'v8.execute', 'blink.user_timing'] });
await page.goto(server.url + '/', { waitUntil: 'load' });
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate(async () => {
  document.documentElement.style.scrollBehavior = 'auto';
  const total = document.documentElement.scrollHeight - innerHeight;
  for (let y = 0; y <= total; y += 120) { scrollTo(0, y); await new Promise((r) => requestAnimationFrame(() => r())); }
});
const buf = await page.tracing.stop();
await browser.close();
await server.close();

const { traceEvents } = JSON.parse(Buffer.from(buf).toString('utf8'));
// the page's main thread = the CrRendererMain thread with the most work
const mains = traceEvents.filter((e) => e.name === 'thread_name' && e.args?.name === 'CrRendererMain').map((e) => e.tid);
const work = (t) => traceEvents.filter((e) => e.tid === t && e.ph === 'X').reduce((s, e) => s + (e.dur || 0), 0);
const tid = mains.sort((a, b) => work(b) - work(a))[0];
const sums = {};
const add = (k, d) => { sums[k] = (sums[k] || 0) + d; };
for (const e of traceEvents) {
  if (e.tid !== tid || e.ph !== 'X' || !e.dur) continue;
  const ms = e.dur / 1000;
  if (['Layout', 'UpdateLayoutTree', 'Paint', 'PrePaint', 'Layerize', 'RasterTask', 'CompositeLayers', 'ParseHTML', 'ParseAuthorStyleSheet', 'HitTest', 'Decode Image', 'IntersectionObserverController::computeIntersections'].includes(e.name)) add(e.name, ms);
  if (e.name === 'FunctionCall' || e.name === 'EvaluateScript' || e.name === 'TimerFire' || e.name === 'FireAnimationFrame') add(`JS:${e.name}`, ms);
}
const top = Object.entries(sums).sort((a, b) => b[1] - a[1]).slice(0, 14);
console.log('Main-thread time by category (ms):');
top.forEach(([k, v]) => console.log(`  ${k.padEnd(48)} ${v.toFixed(0)}`));

// biggest single tasks
const tasks = traceEvents.filter((e) => e.tid === tid && e.name === 'RunTask' && e.dur > 60000).sort((a, b) => b.dur - a.dur).slice(0, 8);
console.log('\nLongest tasks (ms):', tasks.map((t) => (t.dur / 1000).toFixed(0)).join(', '));
