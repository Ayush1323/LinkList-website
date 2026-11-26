# Testing report — linklens.in website

Automated suite: `tests/smoke.mjs` (Puppeteer + the installed Chrome, against the production build served by `vite preview`).

```powershell
npm run build
npm test                         # SHOTS=1 also saves full-page screenshots to tests/screenshots/
```

## Coverage

| Area | What is checked |
|---|---|
| Routes | `/`, `/features`, `/how-it-works`, `/privacy`, `/use-cases`, `/shortcuts`, `/faq`, `/contact`, and an unknown URL (custom 404, `noindex`) |
| Viewports | 1440×900 desktop, 1024×768 laptop, 768×1024 tablet, 375×812 and 320×640 mobile (touch emulation) |
| Layout | No horizontal overflow on any route at any width (after scrolling the whole page so every animation has run) |
| Animations | After scrolling to the bottom, no element is left invisible at its entrance-animation start state (looping demo highlights excluded) |
| Console / network | No page errors, console errors, failed requests or HTTP ≥ 400 responses |
| SEO | Exactly one `<h1>` per page, title, meta description, canonical; static per-route `<title>` in the HTML without JS; `sitemap.xml` lists 8 pages; JSON-LD present (SoftwareApplication, Organization, FAQPage) |
| Accessibility | Every image has `alt`; every button/link has an accessible name; no empty links; the first Tab reaches "Skip to content"; with `prefers-reduced-motion: reduce` headings render without transforms and demos show their finished state |
| Interactions | Demo tool switching (click and arrow keys); SEO widget tabs; Text Utilities (remove spaces, capitalize words, undo, regex find & replace with `$1`); keyboard shortcut selection; nav link scrolls to `#privacy`; install CTA target; FAQ accordion; mobile menu opens and closes with Esc; video has poster, MP4 + WebM sources and the file is served |

## Result (final run)

**529 / 529 checks passed** on the production build (re-run `npm test` to reproduce).

## Issues found and fixed during testing

1. **Phone header overflow** — the custom `.btn` CSS was unlayered and overrode Tailwind's `hidden`, so "Add to Chrome" stayed visible on 375 px screens and pushed the menu button off-screen. Custom CSS moved into `@layer base/components`.
2. **Demo tool list widened the page on mobile** — the horizontally scrolling tool list stretched its grid column to ~1,600 px. Fixed with `minmax(0,1fr)` columns and `min-w-0`.
3. **Off-screen slide-in animations caused horizontal scroll** before they had played. `main` now uses `overflow-x: clip` (does not break sticky/pinned sections).
4. **Reduced motion hid the demo content** — the "final state" logic treated every step as already removed. Fixed; demos now show their final frame.
5. **Nav links sometimes stopped short** — a ScrollTrigger refresh on every hash change interrupted smooth scrolling. Refresh now runs only on page changes.
6. **Multiple `<h1>`s** — headings inside the fictional demo website counted as real page headings. They are now plain elements, so each page has one `<h1>` and a clean outline.
7. **Video render reloaded mid-way** under the dev server; recordings now use a static build of the render routes. The soundtrack step also had an ffmpeg escaping bug; audio is now generated first, so a failure costs seconds, not a 30-minute recording.
8. **Aborted video preloads** were reported as network errors by the test; the browser cancels them on page close, so the test now ignores `ERR_ABORTED` for `.mp4`/`.webm` only.

9. **Header, use-case cards and keyboard invisible in `npm run dev`** — React StrictMode mounts components twice in development; GSAP `from()` tweens re-created on the second mount read the already-hidden (or mid-CSS-transition) state as their end value and animated from 0 to 0. All entrance animations now use explicit end values (`reveal()` / `split()` in `animationConfig.js`), CSS transitions are suspended while animations are built or reverted (`useGsap`), and the test suite now fails if anything is left invisible.

10. **"The video could not be loaded"** — the frames were captured as JPEG, so both encodes were full-range colour (`yuvj420p`); Chrome's VP9 decoder rejects a full-range WebM (`PIPELINE_ERROR_DECODE`) and, being the first `<source>`, it was never replaced by the MP4. Both files were re-encoded to standard TV-range BT.709, the render script now always does this, the MP4 (H.264) is tried first, and the player falls back to the next format on *any* media error (also mid-playback), showing the poster with "Try again" only if every format fails. The tests now play both files and the player itself.

## Manual checks done

- Hero, interactive demo, SEO and Text Utils widgets inspected in the in-app browser at desktop and 375 px widths.
- Rendered images reviewed one by one for correct UI text and layout.

## Not covered / known limits

- Lighthouse / Core Web Vitals were not measured with a field tool; the build is ~150 KB JS (gzip ~43 KB) for the main chunk plus React (~54 KB gzip) and GSAP (~55 KB gzip), fonts self-hosted, images WebP and lazy below the fold.
- Safari and Firefox were not tested (only Chromium is available here).
- Full-page screenshots distort pinned sections (the horizontal feature band); this is a capture artefact, not a layout bug — the live page was checked by scrolling.
