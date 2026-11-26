# LinkLens product video — storyboard & production notes

**Output:** `public/assets/videos/linklens-product-demo.mp4` (H.264 + AAC, 1920×1080, 30 fps, 45 s) and
`linklens-product-demo.webm` (VP9 + Opus). Captions: `linklens-product-demo.en.vtt`. Poster: `public/assets/images/video-poster.webp`.

**How it is made:** the whole film is one seekable GSAP timeline in `src/pages/render/VideoComposition.jsx`,
built from the same HTML/CSS product mockups the website uses — so every interface detail on screen matches the
real extension (toolbar labels, panels, shortcuts). `scripts/render-video.mjs` opens it in headless Chrome, seeks the
timeline to every frame (`window.__video.seek(t)`), pipes the frames into ffmpeg and muxes a soundtrack.

No AI video generator was used: none was available in this environment, and generated footage could not show the
product interface accurately. Rendering the real UI mockups frame by frame is exact and re-renderable after any change.

**Music & sound:** synthesised by the render script with ffmpeg (`aevalsrc`): a four-chord pad (Am–F–C–G),
sub bass, soft kick and hi-hats at 120 BPM, a tense pulse under the opening, UI blips on each copy and whooshes on
scene changes. It is original to this project, so there is no third-party licence to clear. To use a licensed track
instead, replace the `makeAudio()` step with `-i your-track.mp3` (keep the fade-out at 42–45 s).

| Time | Scene | On-screen text | What happens |
|---|---|---|---|
| 0–6 s | 1 · Problem | **Too many tools. Too many clicks.** | A browser with 14 tabs, a DevTools Elements/Styles panel, a notes file of half-copied values and floating copy / search / code icons fly in and jitter; a cursor darts between them. Everything blurs and dims behind the title. |
| 6–11 s | 2 · Introduction | **Meet LinkLens.** · Hover. Discover. Copy. | The LinkLens mark scales and rotates in, a light sweep crosses it, a soft indigo glow blooms; title and tagline rise in with a blur-to-sharp reveal. |
| 11.2–14.4 s | 3a · Text Picker | Hover a heading. Copy it. | Cursor moves to the H1, the outline and `H1 HEADING` label appear, the floating toolbar (Copy Text / Copy Element / Copy Card / Copy Section / Preview) opens, "Copied" toast; then the paragraph. Slow push-in. |
| 14.4–17.2 s | 3b · Card Extractor | Extract a complete card. | The middle card is outlined as `CARD`; the "Card extracted" panel lists heading, tag, description, statistic, button; toast. |
| 17.2–20.2 s | 3c · Inspect Images & Text | Inspect typography and colour. | Heading inspected: Manrope, 40px / 2.5rem, 800, line height, colours, 18.6:1 contrast; then the image panel (rendered vs intrinsic size, file size, source). |
| 20.2–22.6 s | 3d · Dimensions | See margin, padding and gaps. | Margin (orange), padding (green), content (blue) with values, the pinned info card, and the 32px flex gap to the next card. |
| 22.6–25.2 s | 3e · SEO Analyzer | Open the SEO Analyzer. | Score ring at 82, fix-first list, Overview tab with title/description gauges and Core Web Vitals. |
| 25.2–33 s | 4 · Screenshot | **Everything you need. Right where you work.** | The page tilts in; an area is selected (510 × 322, handles), the tool column and action bar appear, a red box, arrow, numbered steps 1–2 and a "Wrong total?" note are drawn, an amount is pixelated, "Screenshot copied". The shot then shrinks back as the title lands. |
| 33–38 s | 5 · Privacy | **Private by design. Processed locally.** | The privacy illustration: data blocks orbit inside the browser boundary; Servers, Analytics, AI APIs and Tracking sit outside, crossed out. |
| 38–45 s | 6 · Final CTA | **Hover. Discover. Copy.** · Add LinkLens to Chrome · linklens.in | Logo with a second light sweep, tagline, CTA pill, URL. Music fades out over the last 3 s. |

## Re-rendering

```powershell
npm run assets:video
```

Takes 30–45 minutes (≈1,350 screenshots in headless Chrome, then H.264 and VP9 encodes). Needs Chrome (or `CHROME_PATH`) and ffmpeg on `PATH`.
To preview the film in real time in a browser: `npm run dev`, then open `http://127.0.0.1:5173/__render/video?play`.

## Editing notes

- Scene timings live in the `DEMO` array and the `master` timeline in `VideoComposition.jsx`; captions in the `.vtt` must be kept in step.
- Tool demos come from `src/mockups/scenes.jsx`. Change a mockup there and both the website and the video update.
- Keep text out of generated imagery: all UI text in this film is real HTML, so it is always spelled and labelled correctly.
