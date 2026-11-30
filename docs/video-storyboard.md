# LinkLens product video - storyboard & production notes

**Output:** `public/assets/videos/linklens-product-demo-v4.mp4` (H.264 + AAC, 1920×1080, 30 fps, about 1 min 27 s) and
`linklens-product-demo-v4.webm` (VP9 + Opus). Captions (the narration, timed): `linklens-product-demo-v4.en.vtt`.
Poster: `public/assets/images/video-poster.webp`.

**How it is made:** the whole film is one seekable GSAP timeline in `src/pages/render/VideoComposition.jsx`,
built from the same HTML/CSS product mockups the website uses - so every interface detail on screen matches the
real extension (toolbar labels, panels, shortcuts). `scripts/render-video.mjs` opens it in headless Chrome, seeks the
timeline to every frame (`window.__video.seek(t)`), pipes the frames into ffmpeg and muxes the soundtrack.

No AI video generator was used: none was available in this environment, and generated footage could not show the
product interface accurately. Rendering the real UI mockups frame by frame is exact and re-renderable after any change.

**Pacing - the voice leads:** every scene, its narration line and its on-screen text are written in
`src/data/videoScript.js`. The narration is spoken first; each scene then lasts as long as its line needs
(0.6 s before the line, 1 s after it) or its minimum length, whichever is longer (`layout()`). The measured lengths are
saved to `src/pages/render/narration-timings.json` and the picture is built on that timeline, so the voice is never
rushed or cut off and the tool demos play at their natural speed.

**Narration (voice-over):** spoken offline by the built-in Windows voice *Microsoft David* (via `scripts/tts.ps1`),
at 0.96× speed for clarity, trimmed, EQ'd and compressed. Captions are generated from the same lines.
To use a recorded human voice instead, replace `speak()` in `scripts/audio.mjs` with one WAV per line.

**Music & sound:** synthesised with ffmpeg (`aevalsrc`): a four-chord pad (Am–F–C–G), sub bass, soft kick and
hi-hats at 120 BPM, a tense pulse under the opening, a soft blip as each tool copies and a whoosh at every scene change
(all timed from the scene layout). It is original to this project, so there is no third-party licence to clear. The
music dips under the voice (sidechain ducking, ~12 dB below the narration) and comes back between lines; the mix is
limited to -1 dBTP at about -14 LUFS. Every track is checked for silence, clipping and DC offset before it is used.

## Scenes

| # | Scene | What is said | On screen |
|---|---|---|---|
| 1 | Problem | "Ever tried to copy a heading, a colour, or a font from a website? It means DevTools, extra tabs, and lots of clicks." | A browser with 14 tabs, DevTools, a notes file of half-copied values and floating icons jitter while a cursor darts between them; everything blurs behind **Too many tools. Too many clicks.** |
| 2 | Meet LinkLens | "Meet LinkLens, the Chrome extension that makes it simple. Hover, discover, and copy." | The logo scales in with a light sweep and glow; **Meet LinkLens.**; the words Hover. Discover. Copy. land one by one with the voice. |
| 3–8 | The six tools | One line each (see `videoScript.js`) | For each tool: a title block (**1 / 6 Text Picker**, its shortcut keys and a one-line summary), the demo sliding in and playing at natural speed with a slow push-in, and a chapter strip at the bottom: the current tool lights up, finished ones get a tick, a progress bar fills. Order: Text Picker, Card Extractor, Inspect Images & Text, Dimensions, SEO Analyzer, Screenshot Editor. |
| 9 | Everything you need | "Everything you need, right where you work." | The annotated screenshot steps back under the title. |
| 10 | Privacy | "And your data stays yours. Everything runs locally, in your browser. No servers. No tracking." | The privacy illustration; **Private by design. Processed locally.**; No servers / No tracking / No AI APIs chips appear with the voice. |
| 11 | Call to action | "LinkLens. Hover, discover, copy. Add it to Chrome, for free." | Logo with a light sweep, **Hover. Discover. Copy.**, a gently pulsing *Add LinkLens to Chrome* button, "Free on the Chrome Web Store · linklens.in". Music fades out over the last 3 s. |

## Re-rendering

Re-record the whole film (after changing a scene, a narration line or the voice):

```powershell
npm run assets:video
```

It speaks the narration first, then records every frame: about an hour for ~2,600 frames, plus the H.264 and VP9
encodes. Needs Chrome (or `CHROME_PATH`) and ffmpeg on `PATH`.

Change only the sound while every line still fits its scene (about a minute; the picture is copied, not re-recorded):

```powershell
npm run assets:voice
```

It stops with a message if the narration no longer fits the rendered picture.
To preview the film in real time in a browser: `npm run dev`, then open `http://127.0.0.1:5173/__render/video?play`.

## Editing notes

- Scenes, narration, tool titles and minimum lengths: `src/data/videoScript.js`. Animation details: `VideoComposition.jsx`.
- Bump `VIDEO_VERSION` in `scripts/audio.mjs` (and the paths in `src/sections/VideoSection/VideoSection.jsx`) whenever the video changes, so cached copies are replaced.
- Tool demos come from `src/mockups/scenes.jsx`. Change a mockup there and both the website and the video update.
- Keep text out of generated imagery: all UI text in this film is real HTML, so it is always spelled and labelled correctly.
