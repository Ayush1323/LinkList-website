// After `vite build`: writes dist/<route>/index.html for every page with its own title, description,
// canonical and social tags (so crawlers and link previews see them without running JS),
// a 404.html, sitemap.xml and robots.txt using VITE_SITE_URL.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadEnv } from 'vite';
import { PAGES, NOT_FOUND } from '../src/data/seo.js';

const env = loadEnv('production', process.cwd(), 'VITE_');
const SITE = (env.VITE_SITE_URL || 'https://linklens.in').replace(/\/$/, '');
const DIST = 'dist';
const base = readFileSync(join(DIST, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function pageHtml({ path, title, description, noindex }) {
  const url = SITE + path;
  let h = base
    .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replaceAll('https://linklens.in/', `${SITE}/`);
  if (noindex) h = h.replace('</head>', '    <meta name="robots" content="noindex,nofollow" />\n  </head>');
  return h;
}

for (const p of Object.values(PAGES)) {
  const dir = p.path === '/' ? DIST : join(DIST, p.path.slice(1));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), pageHtml(p));
}
writeFileSync(join(DIST, '404.html'), pageHtml({ ...NOT_FOUND, path: '/404' }));

const today = new Date().toISOString().slice(0, 10);
const urls = Object.values(PAGES).map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /__render/\n\nSitemap: ${SITE}/sitemap.xml\n`);

const missing = ['assets/images/og-image.webp', 'assets/videos/linklens-product-demo.mp4'].filter((f) => !existsSync(join(DIST, f)));
if (missing.length) console.warn(`! missing assets (run npm run assets:images / assets:video): ${missing.join(', ')}`);
console.log(`postbuild: ${Object.keys(PAGES).length} pages + 404.html, sitemap.xml, robots.txt for ${SITE}`);
