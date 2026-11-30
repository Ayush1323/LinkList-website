# linklens.in — LinkLens product website

Marketing site for the **LinkLens** Chrome extension (*Hover. Discover. Copy.*). It lives in its own folder and shares no
code with the extension in the parent directory.

**Stack:** React 18, Vite 6, Tailwind CSS 4, GSAP 3 (ScrollTrigger, Flip), lucide-react, self-hosted Inter + Manrope.
No analytics, no tracking, no third-party requests.

## Quick start

```powershell
npm install
npm run dev          # http://127.0.0.1:5173
npm run build        # dist/ (+ per-route HTML, sitemap.xml, robots.txt)
npm run preview      # serve dist/ at http://127.0.0.1:4173
npm test             # end-to-end + SEO checks against dist/ in real Chrome
npm run test:seo     # SEO checks only (titles, descriptions, canonical, headings, JSON-LD, sitemap...)
```

Copy `.env.example` to `.env` and fill in what you have:

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Canonical origin, used for canonical/OG URLs, sitemap and robots (default `https://linklens.in`). |
| `VITE_CHROME_STORE_URL` | The Chrome Web Store listing. **Empty until published**: every "Add to Chrome" button then goes to the install section, which says the listing is on its way. Set it and rebuild: all buttons switch to the store. |
| `VITE_CONTACT_EMAIL`, `VITE_CONTACT_NOTE` | Shown on `/contact`. Empty → the page says no address is published yet (nothing is invented). |
| `VITE_ENABLE_RENDER` | Internal: enables the `/__render/*` asset routes. Leave empty in production. |

## Pages

`/` home · `/features` · `/how-it-works` · `/privacy` · `/use-cases` · `/shortcuts` · `/faq` · `/contact` · custom 404.

The home page: hero with a live product mockup → value proposition → **interactive demo** (8 tools; Text Utilities and
SEO Analyzer are fully working) → product video → feature showcase (alternating rows, a pinned horizontal band, a
mask-reveal screenshot block, live Text Utils and SEO panels) → interactive keyboard → timeline → audiences → privacy → CTA.

## Structure

```
src/
  animations/   animationConfig (GSAP setup, reduced motion), heroAnimations, scrollAnimations, productAnimations
  components/   Navbar, Footer, Buttons, FeatureCard, VideoPlayer, Common (Logo, Keys, SectionHeading, Reveal, Faq, PageHeader)
  sections/     Hero, ValueProps, ProductShowcase, VideoSection, Features, Shortcuts, HowItWorks, UseCases, Privacy, FinalCTA
  mockups/      the LinkLens UI recreated in HTML/CSS: scenes, HeroScene, TextUtilsWidget, SeoWidget, PopupMock, Stage, BrowserFrame
  pages/        routes; pages/render/ = dev-only compositions for images and the video
  data/         tools, shortcuts, FAQ, audiences, permissions, per-page SEO — the single source of product facts
  hooks/        useGsap (gsap.context + cleanup), useSeo
  lib/          text utilities, clipboard
scripts/        postbuild (pre-renders every route + SEO files), render-images, render-video, lib
tests/          smoke.mjs (Puppeteer e2e)
docs/           video-storyboard.md
public/assets/  images/ (WebP), videos/ (MP4, WebM, VTT), icons/
```

**Product accuracy:** every claim, shortcut and permission comes from `src/data/*.js`, which mirrors the extension's own
`shortcuts.js`, `constants.js`, manifest and README. Update those files when the extension changes. No ratings, user
counts, testimonials, pricing or integrations are shown, because none exist.

## Animations

- All GSAP work runs inside `useGsap` → `gsap.context`, so tweens and ScrollTriggers are reverted on unmount.
- `prefers-reduced-motion: reduce` → no motion; product demos show their finished state.
- Only transform / opacity / clip-path are animated; product demos pause when off-screen; the horizontal pin is desktop-only (`gsap.matchMedia`).
- Mockups render at a fixed design size and scale with `transform`, and reserve space with `aspect-ratio`, so there is no layout shift.

## Images and video

All visuals are **rendered from the real HTML/CSS mockups**, not AI-generated, so interface text is always correct.

```powershell
npm run assets:images            # → public/assets/images/*.webp (16 images, incl. og-image and video poster)
npm run assets:video             # → public/assets/videos/linklens-product-demo-v2.mp4 + .webm (30–45 min)
```

Both need Chrome (or `CHROME_PATH`) and ffmpeg on `PATH`. See `docs/video-storyboard.md` for the scene-by-scene storyboard and soundtrack notes.

| File | Content |
|---|---|
| `hero-product.webp` | Browser mockup: heading outlined, toolbar, preview panel, copied toast |
| `feature-text-picker.webp` | Text Picker on a heading with the toolbar and toast |
| `feature-card-extractor.webp` | Card outlined + "Card extracted" panel |
| `feature-section-extractor.webp` | Section outlined + Markdown preview |
| `feature-link-inspector.webp` | Link attributes panel + live preview |
| `feature-seo-analyzer.webp` | SEO Analyzer: score, fix-first list, tabs, gauges, Core Web Vitals |
| `feature-dimensions.webp` | Box model (margin/padding/content), flex gap, info card |
| `feature-screenshot-editor.webp` | Area selection, annotation tools, arrow, numbered steps, pixelate |
| `feature-typography-inspector.webp` | Font, size, weight, line height, spacing, colours, contrast |
| `feature-selected-text.webp`, `feature-text-utils.webp` | Selection Copy button; Text Utils panel |
| `privacy-local-processing.webp` | Data stays inside the browser; servers/analytics/AI/tracking crossed out |
| `extension-popup-showcase.webp` | Chrome toolbar icon + the LinkLens popup |
| `product-overview.webp` | Several tools composed together |
| `og-image.webp` (1200×630), `video-poster.webp` | Social card, video poster |

The `/__render/*` routes exist only in dev (or with `VITE_ENABLE_RENDER=1`) and are compiled out of production builds.

## Deployment (linklens.in)

The build is fully static. Every route is pre-rendered to `dist/<route>.html` (e.g. `dist/features.html`) with its real
content, title, description, canonical, Open Graph tags and JSON-LD, plus `404.html`, `sitemap.xml` and `robots.txt`.
Titles and descriptions live in `src/data/seo.js`.

- **Netlify / Cloudflare Pages:** build command `npm run build`, publish directory `dist`. `public/_redirects` sends unknown paths to `404.html`.
- **Vercel:** framework "Vite", output `dist`. `vercel.json` enables clean URLs and long-term caching of `/assets/*`.
- **Any static host / Nginx:** serve `dist/`, use `try_files $uri $uri.html /404.html;` and cache `/assets/` for a year.

Point the `linklens.in` DNS at the host, set `VITE_SITE_URL=https://linklens.in` and `VITE_CHROME_STORE_URL` in the host's
environment, and rebuild whenever either changes.
