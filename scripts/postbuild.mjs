// After `vite build` (client) and `vite build --ssr src/entry-server.jsx` (server renderer):
//  - pre-renders every route to dist/<route>.html with its real content (headings, text, links), so
//    crawlers, AI search and link previews see the page without running JavaScript; the browser then hydrates it
//  - writes per-page title, description, canonical, social tags and structured data (JSON-LD)
//  - writes 404.html, sitemap.xml and robots.txt using VITE_SITE_URL.
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';
import { PAGES, NOT_FOUND } from '../src/data/seo.js';
import { TOOLS } from '../src/data/tools.js';
import { VIDEO_VERSION, readTimings, layout } from './audio.mjs';
import { VIDEO_SCRIPT } from '../src/data/videoScript.js';

const env = loadEnv('production', process.cwd(), 'VITE_');
const SITE = (env.VITE_SITE_URL || 'https://linklens.in').replace(/\/$/, '');
const STORE_URL = env.VITE_CHROME_STORE_URL || 'https://chromewebstore.google.com/detail/hedglnhegbfojoichhjapgdinpafcjjd';
const LINKEDIN = env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/ayush-patel-364868226/';
const DIST = 'dist';
const SSR_DIR = 'dist-ssr';
const base = readFileSync(join(DIST, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// server renderer (React prints harmless "useLayoutEffect does nothing on the server" warnings: silence them)
const { render } = await import(pathToFileURL(resolve(SSR_DIR, 'entry-server.js')).href);
const quietRender = (url) => {
  const err = console.error;
  console.error = () => {};
  try { return render(url); } finally { console.error = err; }
};

// ---- structured data ----
const ids = { site: `${SITE}/#website`, org: `${SITE}/#organization`, person: `${SITE}/#author`, app: `${SITE}/#app` };
const person = { '@type': 'Person', '@id': ids.person, name: 'Ayush Patel', url: `${SITE}/contact`, sameAs: [LINKEDIN], jobTitle: 'Developer of LinkLens' };
const org = { '@type': 'Organization', '@id': ids.org, name: 'LinkLens', url: `${SITE}/`, logo: { '@type': 'ImageObject', url: `${SITE}/assets/icons/linklens-128.png`, width: 128, height: 128 }, founder: { '@id': ids.person }, sameAs: [LINKEDIN] };
const website = { '@type': 'WebSite', '@id': ids.site, name: 'LinkLens', url: `${SITE}/`, inLanguage: 'en', publisher: { '@id': ids.org } };
const app = {
  '@type': 'SoftwareApplication', '@id': ids.app, name: 'LinkLens', url: `${SITE}/`,
  applicationCategory: 'BrowserApplication', applicationSubCategory: 'Chrome extension', operatingSystem: 'Google Chrome 111+',
  description: PAGES['/'].description,
  featureList: TOOLS.map((t) => `${t.name}: ${t.short}`),
  screenshot: `${SITE}/assets/images/product-overview.webp`,
  image: `${SITE}/assets/images/og-image.jpg`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@id': ids.person }, publisher: { '@id': ids.org },
  ...(STORE_URL ? { downloadUrl: STORE_URL, installUrl: STORE_URL, sameAs: [STORE_URL] } : {}),
  softwareVersion: '1.0.0',
};

// the narrated product video on the home page (#watch); its length comes from the narration timings
const videoTotal = Math.round(layout(readTimings().durations).total);
const video = {
  '@type': 'VideoObject', '@id': `${SITE}/#video`, name: 'LinkLens product demo',
  description: 'A narrated tour of the LinkLens Chrome extension: copy text and cards, inspect fonts, colours and spacing, run an SEO audit, annotate screenshots - all processed locally.',
  thumbnailUrl: `${SITE}/assets/images/video-poster.webp`,
  uploadDate: '2026-11-30',
  duration: `PT${Math.floor(videoTotal / 60)}M${videoTotal % 60}S`,
  contentUrl: `${SITE}/assets/videos/linklens-product-demo-${VIDEO_VERSION}.mp4`,
  embedUrl: `${SITE}/#watch`,
  inLanguage: 'en',
  transcript: VIDEO_SCRIPT.map((s) => s.say).join(' '),
  publisher: { '@id': ids.org },
};

function structuredData(p) {
  const url = SITE + (p.path === '/' ? '/' : p.path);
  const crumbs = p.path === '/' ? null : {
    '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: p.name, item: url },
    ],
  };
  const page = {
    '@type': p.path === '/contact' ? 'ContactPage' : 'WebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.description,
    inLanguage: 'en', isPartOf: { '@id': ids.site }, about: { '@id': ids.app },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}/assets/images/og-image.jpg`, width: 1200, height: 630 },
    ...(crumbs ? { breadcrumb: { '@id': crumbs['@id'] } } : {}),
  };
  // the FAQ page renders its own FAQPage JSON-LD (from the same data as the visible questions)
  // the full SoftwareApplication lives on the home page; other pages point to it by @id
  const appRef = p.path === '/' ? app : { '@type': 'SoftwareApplication', '@id': ids.app, name: 'LinkLens', url: `${SITE}/` };
  const graph = [page, ...(crumbs ? [crumbs] : []), website, org, person, appRef, ...(p.path === '/' ? [video] : [])];
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

function pageHtml(p, { noindex = false } = {}) {
  const url = SITE + (p.path === '/' ? '/' : p.path);
  const body = quietRender(p.path === '/404' ? '/__not-found__' : p.path);
  let h = base
    .replace(/<title>.*?<\/title>/s, `<title>${esc(p.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(p.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(p.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(p.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(p.title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(p.description)}$2`)
    .replaceAll('https://linklens.in/', `${SITE}/`)
    .replace('<div id="root"></div>', () => `<div id="root" data-route="${p.path === '/404' ? '' : p.path}">${body}</div>`);
  if (noindex) {
    h = h.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex,follow" />')
      .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
      .replace('<!--structured-data-->', '');
  } else {
    h = h.replace('<!--structured-data-->', () => structuredData(p));
  }
  return h;
}

// /features -> dist/features.html: served at the clean URL by Vercel (cleanUrls), Netlify, Cloudflare Pages and vite preview
for (const p of Object.values(PAGES)) writeFileSync(join(DIST, p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`), pageHtml(p));
writeFileSync(join(DIST, '404.html'), pageHtml({ ...NOT_FOUND, path: '/404' }, { noindex: true }));
rmSync(SSR_DIR, { recursive: true, force: true });

const today = new Date().toISOString().slice(0, 10);
const urls = Object.values(PAGES).map((p) => `  <url><loc>${SITE}${p.path === '/' ? '/' : p.path}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${p.path === '/' ? '1.0' : p.path === '/features' ? '0.9' : '0.8'}</priority></url>`).join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /__render/\n\nSitemap: ${SITE}/sitemap.xml\n`);

const missing = ['assets/images/og-image.jpg', 'assets/images/og-image.webp', 'assets/videos/linklens-product-demo-v4.mp4', 'assets/videos/linklens-product-demo-v4.en.vtt'].filter((f) => !existsSync(join(DIST, f)));
if (missing.length) console.warn(`! missing assets (run npm run assets:images / assets:video): ${missing.join(', ')}`);
console.log(`postbuild: pre-rendered ${Object.keys(PAGES).length} pages + 404.html, sitemap.xml, robots.txt for ${SITE}`);
