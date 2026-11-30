// End-to-end smoke test against the production build (run `npm run build` first).
// Real Chrome, every route, desktop + mobile, normal + reduced motion. Exits non-zero on any failure.
//   npm test                 -> checks only
//   SHOTS=1 npm test         -> also saves full-page screenshots to tests/screenshots/
import puppeteer from 'puppeteer-core';
import { mkdirSync, existsSync } from 'node:fs';
import { findChrome, startPreview } from '../scripts/lib.mjs';

if (!existsSync('dist/index.html')) { console.error('Run `npm run build` first.'); process.exit(1); }
const ROUTES = ['/', '/features', '/how-it-works', '/privacy', '/use-cases', '/shortcuts', '/faq', '/contact', '/this-does-not-exist'];
const VIEWPORTS = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'laptop', width: 1024, height: 768 }, { name: 'tablet', width: 768, height: 1024 }, { name: 'mobile', width: 375, height: 812, isMobile: true, hasTouch: true }, { name: 'small', width: 320, height: 640, isMobile: true, hasTouch: true }];
const SHOTS = process.env.SHOTS === '1';
if (SHOTS) mkdirSync('tests/screenshots', { recursive: true });

const failures = [];
const ok = [];
const check = (cond, msg) => (cond ? ok.push(msg) : failures.push(msg));

const server = await startPreview();
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--hide-scrollbars'] });

async function open(path, vp, { reduced = false } = {}) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  // the browser cancels media metadata preloads when a page closes: not a broken asset
  page.on('requestfailed', (r) => { const e = r.failure()?.errorText; if (!(e === 'net::ERR_ABORTED' && /\.(mp4|webm)$/.test(r.url()))) errors.push(`requestfailed: ${r.url()} ${e}`); });
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('this-does-not-exist')) errors.push(`HTTP ${r.status()}: ${r.url()}`); });
  await page.setViewport(vp);
  if (reduced) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(server.url + path, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));
  return { page, errors };
}

/** Scroll through the whole page so every ScrollTrigger / lazy image fires. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
    scrollTo(0, document.documentElement.scrollHeight); // make sure the very bottom (footer) is reached
    // Headless Chrome renders in software, so GSAP's lag smoothing stretches animations in wall-clock time:
    // wait until no entrance animation is still at its start state (max 8 s) instead of a fixed delay.
    const stuck = () => [...document.querySelectorAll('header, main *, footer *')].filter((e) => e.style.opacity === '0'
      && !e.closest('[data-scene], #mobile-menu, [data-hprogress], [data-vscene], [data-va-hl], [data-nf-hl]')).length;
    for (let t = 0; t < 8000 && stuck() > 0; t += 250) await new Promise((r) => setTimeout(r, 250));
    await new Promise((r) => setTimeout(r, 400));
  });
}

try {
  for (const vp of VIEWPORTS) {
    for (const path of ROUTES) {
      const tag = `[${vp.name} ${path}]`;
      const { page, errors } = await open(path, vp);
      await scrollThrough(page);
      const info = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        h1: document.querySelectorAll('h1').length,
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content || '',
        canonical: document.querySelector('link[rel="canonical"]')?.href || '',
        imgNoAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
        brokenImgs: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.src),
        unnamedButtons: [...document.querySelectorAll('button, a[href]')].filter((b) => !(b.getAttribute('aria-label') || b.textContent.trim() || b.querySelector('img[alt]:not([alt=""])'))).length,
        emptyHrefs: [...document.querySelectorAll('a')].filter((a) => !a.getAttribute('href') || a.getAttribute('href') === '#').length,
        robots: document.querySelector('meta[name="robots"]')?.content || '',
        // after scrolling through the page every entrance animation has run: nothing should be left invisible
        // (product-demo steps and closed menus are hidden on purpose)
        stuckHidden: [...document.querySelectorAll('header, main *, footer *')].filter((e) => e.style.opacity === '0'
          && !e.closest('[data-scene], #mobile-menu, [data-hprogress], [data-vscene], [data-va-hl], [data-nf-hl]')).map((e) => `${e.tagName}.${String(e.className).slice(0, 40)}`),
      }));
      check(info.stuckHidden.length === 0, `${tag} no element stuck invisible after its entrance animation ${info.stuckHidden.slice(0, 3).join(' | ')}`);
      check(info.overflow <= 1, `${tag} no horizontal overflow (${info.overflow}px)`);
      check(info.h1 === 1, `${tag} exactly one h1 (found ${info.h1})`);
      check(info.title.includes('LinkLens'), `${tag} title set`);
      check(info.desc.length > 20, `${tag} meta description`);
      check(info.canonical.startsWith('http'), `${tag} canonical`);
      check(info.imgNoAlt === 0, `${tag} every image has alt`);
      check(info.brokenImgs.length === 0, `${tag} no broken images ${info.brokenImgs.join(' ')}`);
      check(info.unnamedButtons === 0, `${tag} every button/link has a name (${info.unnamedButtons} missing)`);
      check(info.emptyHrefs === 0, `${tag} no empty links (${info.emptyHrefs})`);
      if (path === '/this-does-not-exist') check(info.robots.includes('noindex'), `${tag} 404 is noindex`);
      check(errors.length === 0, `${tag} no console/page/network errors ${errors.slice(0, 3).join(' | ')}`);
      if (SHOTS && (vp.name === 'desktop' || vp.name === 'mobile')) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `tests/screenshots/${vp.name}${path === '/' ? '-home' : path.replace(/\//g, '-')}.png`, fullPage: true });
      }
      await page.close();
    }
  }

  // ---- interactions (desktop)
  const desk = VIEWPORTS[0];
  {
    const { page, errors } = await open('/', desk);
    // demo tab switching
    await page.evaluate(() => document.querySelector('#demo').scrollIntoView());
    await page.click('[data-tool="seo"]');
    await new Promise((r) => setTimeout(r, 700));
    const seoSel = await page.$eval('[data-tool="seo"]', (b) => b.getAttribute('aria-selected'));
    check(seoSel === 'true', '[interaction] demo: SEO tool selected');
    check(!!(await page.$('#demo [aria-label="SEO Analyzer demo"]')), '[interaction] demo: SEO panel rendered');
    await page.$eval('#demo [aria-label="SEO tabs"] [role="tab"]:nth-child(3)', (b) => b.click()); // SEO's Status tab
    await new Promise((r) => setTimeout(r, 200));
    const tabText = await page.$eval('#demo [role="tabpanel"][aria-label]', (p) => p.getAttribute('aria-label'));
    check(tabText === 'Status', `[interaction] SEO widget tab switch (${tabText})`);
    // keyboard nav in tool list
    await page.focus('[data-tool="seo"]');
    await page.keyboard.press('ArrowUp');
    const sel = await page.$eval('#demo [role="tablist"][aria-label="LinkLens tools"] [aria-selected="true"]', (b) => b.dataset.tool);
    check(sel === 'text-utils', `[interaction] demo arrow-key navigation (${sel})`);
    await new Promise((r) => setTimeout(r, 500));
    // text utils in the demo
    await page.$eval('#demo #tu-text', (t) => t.scrollIntoView());
    const before = await page.$eval('#demo #tu-text', (t) => t.value);
    await page.evaluate(() => [...document.querySelectorAll('#demo button')].find((b) => b.textContent === 'Remove extra spaces').click());
    await page.evaluate(() => [...document.querySelectorAll('#demo button')].find((b) => b.textContent === 'Capitalize Each Word').click());
    const after = await page.$eval('#demo #tu-text', (t) => t.value);
    check(after === 'Hover Discover And Copy. The Quick Release Notes For Aster Edge Regions.', `[interaction] text utils transforms ("${after}")`);
    await page.click('#demo [aria-label="Undo"]');
    const undone = await page.$eval('#demo #tu-text', (t) => t.value);
    check(undone !== after && undone !== before, '[interaction] text utils undo');
    // find & replace with regex
    await page.type('#demo [aria-label="Find"]', '(\\w+) notes');
    await page.type('#demo [aria-label="Replace with"]', 'notes: $1');
    await page.evaluate(() => [...document.querySelectorAll('#demo [role="radio"]')].find((b) => b.textContent === 'Regex').click());
    await page.evaluate(() => [...document.querySelectorAll('#demo button')].find((b) => b.textContent === 'Replace all').click());
    const replaced = await page.$eval('#demo #tu-text', (t) => t.value);
    check(replaced.includes('notes: release'), `[interaction] regex find & replace ("${replaced}")`);
    // shortcuts keyboard
    await page.evaluate(() => document.querySelector('#shortcuts').scrollIntoView());
    await page.evaluate(() => [...document.querySelectorAll('#shortcuts [aria-pressed]')].find((b) => b.textContent.includes('SEO Analyzer')).click());
    const lit = await page.$eval('#shortcuts [aria-live="polite"]', (d) => d.textContent);
    check(lit.includes('SEO Analyzer'), '[interaction] shortcut selection updates keyboard');
    // nav links open their page, start at the top, and only that page's link is highlighted
    await page.evaluate(() => scrollTo(0, 3000));
    await Promise.all([page.waitForFunction(() => location.pathname === '/privacy'), page.click('header nav a[href="/privacy"]')]);
    await new Promise((r) => setTimeout(r, 800));
    const nav = await page.evaluate(() => ({ y: scrollY, active: [...document.querySelectorAll('header nav [aria-current="page"]')].map((a) => a.textContent) }));
    check(nav.y < 5 && nav.active.join() === 'Privacy', `[interaction] nav link opens /privacy at the top with one active link (${JSON.stringify(nav)})`);
    await page.goBack();
    await page.waitForFunction(() => location.pathname === '/');
    // in-page hash link still scrolls to its section
    await page.evaluate(() => scrollTo(0, 0));
    await page.click('a[href="/#how-it-works"]');
    await new Promise((r) => setTimeout(r, 2500));
    const hiwTop = await page.$eval('#how-it-works', (s) => Math.round(s.getBoundingClientRect().top));
    check(Math.abs(hiwTop) < 200, `[interaction] hero link scrolls to #how-it-works (top ${hiwTop})`);
    // install CTA without store URL goes to #install
    const installHref = await page.$eval('[data-install]', (a) => a.getAttribute('href'));
    check(installHref === '/#install' || installHref.startsWith('https://chromewebstore.google.com'), `[interaction] install CTA target (${installHref})`);
    // video element present with poster + sources
    const video = await page.$eval('#watch video', (v) => ({ poster: v.poster, src: v.getAttribute('src') }));
    check(video.poster.endsWith('video-poster.webp') && video.src.endsWith('.mp4'), `[interaction] video has a poster and starts with the MP4 (${video.src})`);
    // both formats must really decode and play (a full-range WebM once failed with PIPELINE_ERROR_DECODE)
    for (const f of ['mp4', 'webm']) {
      const res = await page.evaluate(async (file) => {
        const v = document.createElement('video'); v.muted = true; v.src = `/assets/videos/linklens-product-demo-v4.${file}`; document.body.appendChild(v);
        try { await v.play(); await new Promise((r) => setTimeout(r, 1500)); } catch (e) { /* reported below */ }
        const out = { t: v.currentTime, err: v.error && v.error.message }; v.pause(); v.remove(); return out;
      }, f);
      check(!res.err && res.t > 0.2, `[asset] product video .${f} decodes and plays (${res.err || `${res.t.toFixed(2)}s`})`);
    }
    // the player itself plays from its button, with no error overlay
    await page.$eval('#watch button[aria-label^="Play video"]', (b) => b.click());
    await new Promise((r) => setTimeout(r, 2000));
    const pl = await page.$eval('#watch video', (v) => ({ t: v.currentTime, err: v.error && v.error.code, overlay: !!document.querySelector('#watch [role="alert"]') }));
    check(pl.t > 0.2 && !pl.err && !pl.overlay, `[interaction] video plays from the play button (t=${pl.t.toFixed(2)}, error=${pl.err}, overlay=${pl.overlay})`);
    await page.$eval('#watch video', (v) => v.pause());
    check(errors.length === 0, `[interaction] no errors during interactions ${errors.slice(0, 3).join(' | ')}`);
    await page.close();
  }
  {
    const { page } = await open('/faq', desk);
    const first = await page.$eval('main [aria-expanded]', (b) => b.getAttribute('aria-expanded'));
    await page.click('main [aria-expanded]:nth-of-type(1)');
    const second = await page.$eval('main [aria-expanded]', (b) => b.getAttribute('aria-expanded'));
    check(first === 'true' && second === 'false', '[interaction] FAQ accordion toggles');
    const ld = await page.$eval('script[type="application/ld+json"]', (s) => s.textContent);
    check(ld.includes('FAQPage') || ld.includes('SoftwareApplication'), '[seo] structured data present');
    await page.close();
  }
  {
    const { page, errors } = await open('/', VIEWPORTS[3]);
    await new Promise((r) => setTimeout(r, 1200)); // navbar entrance animation
    await page.click('[aria-controls="mobile-menu"]');
    await new Promise((r) => setTimeout(r, 700));
    const visible = await page.$eval('#mobile-menu', (m) => getComputedStyle(m).display !== 'none');
    check(visible, '[interaction] mobile menu opens');
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));
    const hidden = await page.$eval('#mobile-menu', (m) => getComputedStyle(m).display === 'none');
    check(hidden, '[interaction] mobile menu closes with Esc');
    check(errors.length === 0, '[interaction] mobile: no errors');
    await page.close();
  }
  {
    // reduced motion: content visible without animation, no errors
    const { page, errors } = await open('/', desk, { reduced: true });
    await scrollThrough(page);
    const hidden = await page.evaluate(() => [...document.querySelectorAll('h1 .word > span, h2 .word > span')].filter((s) => getComputedStyle(s).transform !== 'none' && getComputedStyle(s).transform !== 'matrix(1, 0, 0, 1, 0, 0)').length);
    check(hidden === 0, `[a11y] reduced motion: headings rendered without transforms (${hidden})`);
    const stepsShown = await page.$$eval('#demo [data-scene] [data-step]', (els) => els.filter((e) => getComputedStyle(e).visibility === 'visible').length);
    check(stepsShown > 0, '[a11y] reduced motion: demo shows its final state');
    check(errors.length === 0, '[a11y] reduced motion: no errors');
    await page.close();
  }
  {
    // keyboard: skip link + focus visible
    const { page } = await open('/', desk);
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement.textContent);
    check(first.includes('Skip to content'), '[a11y] first Tab reaches the skip link');
    await page.close();
  }
  {
    // static SEO: per-route HTML without JS
    for (const p of ['/', '/features', '/privacy', '/faq']) {
      const html = await (await fetch(server.url + (p === '/' ? '/' : `${p}/`))).text();
      const t = html.match(/<title>(.*?)<\/title>/)?.[1] || '';
      check(t.includes('LinkLens') && (p === '/' || !t.startsWith('LinkLens - Hover')), `[seo] static <title> for ${p}: ${t}`);
    }
    const sm = await (await fetch(`${server.url}/sitemap.xml`)).text();
    check((sm.match(/<loc>/g) || []).length === 8, '[seo] sitemap lists 8 pages');
  }
} finally {
  await browser.close();
  await server.close();
}

console.log(`\n${ok.length} checks passed, ${failures.length} failed`);
failures.forEach((f) => console.log(`  ✗ ${f}`));
process.exit(failures.length ? 1 : 0);
