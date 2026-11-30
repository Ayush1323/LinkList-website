// SEO test suite against the production build (run `npm run build` first).
//  1. Static checks on the raw HTML each route ships, i.e. what a crawler sees without running JavaScript:
//     title, description, canonical, robots, social tags, headings, crawlable text, images, links, JSON-LD.
//  2. Site files: sitemap.xml, robots.txt, 404.html, share image.
//  3. Real Chrome: pages hydrate without errors, head tags are not duplicated, client-side navigation
//     updates title/description/canonical, every link has an accessible name.
// Exits non-zero on any failure.
import puppeteer from 'puppeteer-core';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadEnv } from 'vite';
import { findChrome, startPreview } from '../scripts/lib.mjs';
import { PAGES } from '../src/data/seo.js';

if (!existsSync('dist/index.html')) { console.error('Run `npm run build` first.'); process.exit(1); }
const env = loadEnv('production', process.cwd(), 'VITE_');
const SITE = (env.VITE_SITE_URL || 'https://linklens.in').replace(/\/$/, '');
const ROUTES = Object.keys(PAGES);
const fileOf = (path) => join('dist', path === '/' ? 'index.html' : `${path.slice(1)}.html`);
const urlOf = (path) => SITE + (path === '/' ? '/' : path);

const failures = [];
let passed = 0;
const check = (cond, msg) => { if (cond) passed++; else failures.push(msg); };

// ---------- tiny HTML helpers (the build output is our own, predictable markup) ----------
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const metaName = (h, n) => attr((h.match(new RegExp(`<meta name="${n}"[^>]*>`)) || [''])[0], 'content');
const metaProp = (h, n) => attr((h.match(new RegExp(`<meta property="${n}"[^>]*>`)) || [''])[0], 'content');
const decode = (s = '') => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const body = (h) => (h.match(/<div id="root"[^>]*>([\s\S]*)<\/div>\s*<noscript>/) || [, ''])[1];

const titles = new Map();
const descriptions = new Map();

// ---------- 1. every route's static HTML ----------
for (const route of ROUTES) {
  const p = PAGES[route];
  const tag = `[${route}]`;
  const h = readFileSync(fileOf(route), 'utf8');
  const b = body(h);
  const title = decode((h.match(/<title>([^<]*)<\/title>/) || [])[1]);
  const desc = decode(metaName(h, 'description'));

  // basics
  check(/<html lang="en">/.test(h), `${tag} <html lang="en">`);
  check(/<meta charset="UTF-8"/i.test(h), `${tag} charset meta`);
  check(/<meta name="viewport" content="width=device-width, initial-scale=1"/.test(h), `${tag} responsive viewport meta`);
  check((h.match(/<title>/g) || []).length === 1, `${tag} exactly one <title>`);

  // title + description
  check(title === p.title, `${tag} title matches seo.js ("${title}")`);
  check(title.length >= 30 && title.length <= 60, `${tag} title 30-60 chars (${title.length})`);
  check(/LinkLens/.test(title), `${tag} title contains the brand`);
  check(!titles.has(title), `${tag} title is unique (also on ${titles.get(title)})`);
  titles.set(title, route);
  check(desc === p.description, `${tag} meta description matches seo.js`);
  check(desc.length >= 120 && desc.length <= 160, `${tag} description 120-160 chars (${desc.length})`);
  check(!descriptions.has(desc), `${tag} description is unique`);
  descriptions.set(desc, route);
  check(!/[–—]/.test(title + desc), `${tag} no long dashes in title/description`);

  // indexing
  check((h.match(/<link rel="canonical"/g) || []).length === 1, `${tag} exactly one canonical`);
  check(attr((h.match(/<link rel="canonical"[^>]*>/) || [''])[0], 'href') === urlOf(route), `${tag} canonical is ${urlOf(route)}`);
  check(/^index,follow/.test(metaName(h, 'robots') || ''), `${tag} robots allows indexing`);
  check(!/noindex/.test(h), `${tag} no noindex anywhere`);

  // social
  check(decode(metaProp(h, 'og:title')) === p.title, `${tag} og:title`);
  check(decode(metaProp(h, 'og:description')) === p.description, `${tag} og:description`);
  check(metaProp(h, 'og:url') === urlOf(route), `${tag} og:url equals canonical`);
  check(metaProp(h, 'og:type') === 'website' && metaProp(h, 'og:site_name') === 'LinkLens', `${tag} og:type / og:site_name`);
  check(metaProp(h, 'og:image') === `${SITE}/assets/images/og-image.jpg`, `${tag} og:image is the JPEG share image`);
  check(metaProp(h, 'og:image:width') === '1200' && metaProp(h, 'og:image:height') === '630' && !!metaProp(h, 'og:image:alt'), `${tag} og:image size + alt`);
  check(metaName(h, 'twitter:card') === 'summary_large_image' && decode(metaName(h, 'twitter:title')) === p.title && !!metaName(h, 'twitter:image'), `${tag} twitter card`);

  // content a crawler can read without JavaScript
  check(b.length > 2000, `${tag} page content is pre-rendered into the HTML`);
  check(attr((h.match(/<div id="root"[^>]*>/) || [''])[0], 'data-route') === route, `${tag} pre-rendered for this route`);
  const words = text(b).split(' ').filter((w) => /[a-z]/i.test(w)).length;
  const minWords = route === '/contact' ? 150 : 250; // a contact page is short by nature
  check(words >= minWords, `${tag} at least ${minWords} words of crawlable text (${words})`);
  const h1s = b.match(/<h1[^>]*>[\s\S]*?<\/h1>/g) || [];
  check(h1s.length === 1, `${tag} exactly one <h1> (${h1s.length})`);
  const h1 = text(h1s[0] || '');
  check(h1.length >= 10, `${tag} h1 has text ("${h1}")`);
  // heading outline: never jumps down more than one level (h2 -> h4)
  const levels = [...b.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  const jump = levels.findIndex((l, i) => i > 0 && l > levels[i - 1] + 1);
  check(jump === -1, `${tag} heading levels do not skip (h${levels[jump - 1]} -> h${levels[jump]})`);
  check(levels.filter((l) => l === 2).length >= 2, `${tag} has section headings (h2)`);

  // images
  for (const img of b.match(/<img\b[^>]*>/g) || []) {
    const src = attr(img, 'src');
    check(attr(img, 'alt') !== undefined, `${tag} <img ${src}> has an alt attribute`);
    check(!!attr(img, 'width') && !!attr(img, 'height'), `${tag} <img ${src}> has width/height (no layout shift)`);
    if (src?.startsWith('/')) check(existsSync(join('dist', src)), `${tag} image exists: ${src}`);
  }

  // links
  for (const a of b.match(/<a\b[^>]*>/g) || []) {
    const href = attr(a, 'href') || '';
    if (href.startsWith('/') && !href.startsWith('//')) {
      const [path] = href.split('#');
      check(path === '' || ROUTES.includes(path.replace(/\/$/, '') || '/') || existsSync(join('dist', path)), `${tag} internal link resolves: ${href}`);
      check(!/[A-Z]/.test(path) && (path === '/' || !path.endsWith('/')), `${tag} internal link uses the canonical form: ${href}`);
    }
    if (attr(a, 'target') === '_blank') check(/noopener/.test(attr(a, 'rel') || ''), `${tag} target=_blank link has rel=noopener: ${href}`);
  }
  // every install button goes to the live Chrome Web Store listing
  const installs = (b.match(/<a [^>]*data-install[^>]*>/g) || []).map((a) => attr(a, 'href'));
  check(installs.length >= 1 && installs.every((u) => /^https:\/\/chromewebstore\.google\.com\/detail\/[a-z]{32}$/.test(u)), `${tag} Add to Chrome buttons link to the Web Store (${installs.length})`);
  // every page links to every other main page (header/footer), so nothing is orphaned
  for (const other of ROUTES) check(b.includes(`href="${other}"`), `${tag} links to ${other}`);

  // structured data
  const blocks = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let json = [];
  try { json = blocks.map((s) => JSON.parse(s)); check(true, ''); } catch (e) { check(false, `${tag} JSON-LD parses (${e.message})`); }
  const nodes = json.flatMap((j) => j['@graph'] || [j]);
  const types = nodes.flatMap((n) => [].concat(n['@type']));
  for (const t of ['WebSite', 'Organization', 'Person', 'SoftwareApplication']) check(types.includes(t), `${tag} JSON-LD has ${t}`);
  check(types.includes(route === '/contact' ? 'ContactPage' : 'WebPage'), `${tag} JSON-LD has the page node`);
  const pageNode = nodes.find((n) => n['@id'] === `${urlOf(route)}#webpage`);
  check(pageNode?.url === urlOf(route) && pageNode?.name === p.title, `${tag} JSON-LD page url/name match`);
  if (route !== '/') {
    const bc = nodes.find((n) => n['@type'] === 'BreadcrumbList');
    check(bc?.itemListElement?.length === 2 && bc.itemListElement[1].item === urlOf(route), `${tag} BreadcrumbList Home > ${p.name}`);
  } else {
    const app = nodes.find((n) => n['@type'] === 'SoftwareApplication');
    check(app?.offers?.price === '0' && app?.applicationCategory && app?.operatingSystem && app?.featureList?.length >= 8, `[/] SoftwareApplication has offers, category, OS, features`);
    check(/^https:\/\/chromewebstore\.google\.com\/detail\//.test(app?.installUrl || ''), `[/] SoftwareApplication has the Web Store installUrl`);
    const vid = nodes.find((n) => n['@type'] === 'VideoObject');
    check(vid && vid.thumbnailUrl && vid.uploadDate && /^PT(\d+M)?\d+S$/.test(vid.duration) && vid.transcript?.length > 200, `[/] VideoObject with thumbnail, date, duration and transcript`);
    check(vid && existsSync(join('dist', new URL(vid.contentUrl).pathname)), `[/] VideoObject contentUrl exists in the build`);
    check(b.includes(new URL(vid?.contentUrl || 'http://x/none').pathname), `[/] the page plays the same video file the schema names`);
  }
  if (route === '/faq') {
    const faq = nodes.find((n) => n['@type'] === 'FAQPage');
    const visibleQs = (b.match(/role="region"/g) || []).length;
    check(visibleQs >= 10 && faq?.mainEntity?.length === visibleQs, `[/faq] FAQPage lists all ${visibleQs} visible questions (${faq?.mainEntity?.length})`);
    check(faq?.mainEntity?.every((q) => b.includes(q.name.replace(/&/g, '&amp;').replace(/'/g, '&#x27;'))), `[/faq] every FAQPage question is visible on the page`);
  }
}

// ---------- 2. site files ----------
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check(sitemap.startsWith('<?xml') && sitemap.includes('http://www.sitemaps.org/schemas/sitemap/0.9'), 'sitemap.xml is a valid urlset');
check(locs.length === ROUTES.length && ROUTES.every((r) => locs.includes(urlOf(r))), `sitemap lists exactly the ${ROUTES.length} canonical URLs`);
check(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap), 'sitemap has lastmod dates');
const robots = readFileSync('dist/robots.txt', 'utf8');
check(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt points to the sitemap');
check(!/^Disallow:\s*\/\s*$/m.test(robots), 'robots.txt does not block the site');
const nf = readFileSync('dist/404.html', 'utf8');
check(/<meta name="robots" content="noindex/.test(nf), '404.html is noindex');
check(!/rel="canonical"/.test(nf), '404.html has no canonical');
check(/<h1[^>]*>[^<]*could not be found/i.test(nf), '404.html renders the not-found page');
const og = readFileSync('dist/assets/images/og-image.jpg');
check(og[0] === 0xff && og[1] === 0xd8, 'og-image.jpg is a JPEG');
let w = 0; let hgt = 0;
for (let i = 2; i < og.length;) { const m = og[i + 1]; const len = og.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc3) { hgt = og.readUInt16BE(i + 5); w = og.readUInt16BE(i + 7); break; } i += 2 + len; }
check(w === 1200 && hgt === 630, `og-image.jpg is 1200x630 (${w}x${hgt})`);
check(og.length < 300 * 1024, 'og-image.jpg is under 300 KB');
check(existsSync('dist/favicon.ico') && existsSync('dist/favicon.svg'), 'favicons exist');

// ---------- 3. in the browser ----------
const server = await startPreview(4198);
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
try {
  for (const route of ROUTES) {
    const tag = `[browser ${route}]`;
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(server.url + route, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 400));
    check(!errors.length, `${tag} hydrates without errors ${errors.join(' | ').slice(0, 200)}`);
    const r = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelectorAll('meta[name="description"]').length,
      canon: [...document.querySelectorAll('link[rel="canonical"]')].map((l) => l.href),
      robots: document.querySelectorAll('meta[name="robots"]').length,
      h1: document.querySelectorAll('h1').length,
      unnamed: [...document.querySelectorAll('a[href], button')].filter((el) => el.getClientRects().length && !(el.getAttribute('aria-label') || el.textContent.trim() || el.querySelector('img[alt]:not([alt=""])'))).map((el) => el.outerHTML.slice(0, 80)),
      noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.src),
      ldBlocks: document.querySelectorAll('script[type="application/ld+json"]').length,
    }));
    check(r.title === PAGES[route].title, `${tag} title after hydration`);
    check(r.desc === 1 && r.robots === 1 && r.canon.length === 1, `${tag} no duplicated head tags (desc ${r.desc}, robots ${r.robots}, canonical ${r.canon.length})`);
    check(r.canon[0] === urlOf(route), `${tag} canonical after hydration`);
    check(r.h1 === 1, `${tag} one h1 after hydration`);
    check(!r.unnamed.length, `${tag} every link/button has an accessible name ${r.unnamed.join(' ')}`);
    check(!r.noAlt.length, `${tag} every image has alt ${r.noAlt.join(' ')}`);
    check(r.ldBlocks >= 1, `${tag} structured data still present after hydration`);
    await page.close();
  }

  // client-side navigation keeps tags in sync
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(server.url + '/', { waitUntil: 'networkidle0' });
  for (const route of ['/features', '/faq', '/contact']) {
    await page.evaluate((r) => document.querySelector(`header a[href="${r}"]`)?.click(), route);
    await page.waitForFunction((t) => document.title === t, { timeout: 4000 }, PAGES[route].title).catch(() => {});
    const r = await page.evaluate(() => ({ title: document.title, desc: document.querySelector('meta[name="description"]')?.content, canon: document.querySelector('link[rel="canonical"]')?.href, og: document.querySelector('meta[property="og:url"]')?.content }));
    check(r.title === PAGES[route].title && r.desc === PAGES[route].description, `[nav -> ${route}] title + description update`);
    check(r.canon === urlOf(route) && r.og === urlOf(route), `[nav -> ${route}] canonical + og:url update`);
  }
  await page.close();
} finally {
  await browser.close();
  await server.close();
}

console.log(`\nSEO: ${passed} checks passed, ${failures.length} failed`);
if (failures.length) { for (const f of failures) console.log(`  ✗ ${f}`); process.exit(1); }
