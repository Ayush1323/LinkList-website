// Performance check against the production build: initial load, scroll smoothness and video playback,
// with a throttled CPU (4x, like a laptop on battery saver) and a throttled network.
//   npm run build && node tests/perf.mjs
import puppeteer from 'puppeteer-core';
import { findChrome, startPreview } from '../scripts/lib.mjs';

const server = await startPreview(4195);
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--hide-scrollbars', '--autoplay-policy=no-user-gesture-required'] });
const result = {};
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const cdp = await page.createCDPSession();
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  // ~10 Mbps down, 40 ms latency (ordinary home connection)
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 40, downloadThroughput: (10 * 1024 * 1024) / 8, uploadThroughput: (2 * 1024 * 1024) / 8 });
  await page.evaluateOnNewDocument(() => {
    window.__perf = { long: 0, lcp: 0 };
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__perf.long += Math.max(0, e.duration - 50); })).observe({ type: 'longtask', buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__perf.lcp = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true });
  });
  const t0 = Date.now();
  await page.goto(server.url + '/', { waitUntil: 'load' });
  result.loadMs = Date.now() - t0;
  await new Promise((r) => setTimeout(r, 2500));
  Object.assign(result, await page.evaluate(() => ({
    lcpMs: Math.round(window.__perf.lcp),
    blockingMs: Math.round(window.__perf.long),
    domNodes: document.getElementsByTagName('*').length,
    transferKB: Math.round(performance.getEntriesByType('resource').reduce((s, e) => s + (e.transferSize || 0), 0) / 1024),
  })));

  // scroll smoothness: scroll through the page at a steady speed, measure frames and jank
  Object.assign(result, await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const total = document.documentElement.scrollHeight - innerHeight;
    const frames = [];
    const start = performance.now();
    let last = start;
    await new Promise((done) => {
      const step = (now) => {
        frames.push(now - last); last = now;
        const p = Math.min(1, (now - start) / 12000);
        scrollTo(0, total * p);
        if (p < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    });
    const secs = (performance.now() - start) / 1000;
    return { scrollFps: Math.round(frames.length / secs), jankFrames: frames.filter((f) => f > 50).length, worstFrameMs: Math.round(Math.max(...frames)) };
  }));

  // video: press play and see how far it gets in 8 s, counting buffering stalls
  Object.assign(result, await page.evaluate(async () => {
    const sec = document.querySelector('#watch');
    sec.scrollIntoView();
    await new Promise((r) => setTimeout(r, 1500));
    const v = sec.querySelector('video');
    let waits = 0;
    v.addEventListener('waiting', () => { waits++; });
    const btn = sec.querySelector('button[aria-label^="Play video"]');
    if (btn) btn.click(); else await v.play().catch(() => {});
    const t = performance.now();
    await new Promise((r) => setTimeout(r, 8000));
    return { videoSrc: v.currentSrc.split('/').pop(), videoPlayedSecIn8s: +v.currentTime.toFixed(1), videoStalls: waits, videoError: v.error && v.error.message, waitedMs: Math.round(performance.now() - t) };
  }));
} finally {
  await browser.close();
  await server.close();
}
console.log(JSON.stringify(result, null, 2));
