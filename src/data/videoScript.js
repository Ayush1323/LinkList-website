// The product video, scene by scene: what is shown, what is said, and the minimum time each scene gets.
// The narration is spoken first (scripts/audio.mjs); its measured length then sets how long each scene lasts
// (layout() below), so the voice is never rushed or cut off and the picture always waits for it.
// Used by src/pages/render/VideoComposition.jsx (picture) and scripts/audio.mjs (voice, music, captions).

export const VIDEO_SCRIPT = [
  {
    id: 'problem', min: 7.5,
    say: 'Ever tried to copy a heading, a colour, or a font from a website? It means DevTools, extra tabs, and lots of clicks.',
  },
  {
    id: 'intro', min: 6.5,
    say: 'Meet LinkLens, the Chrome extension that makes it simple. Hover, discover, and copy.',
  },
  {
    id: 'textPicker', tool: true, min: 7, name: 'Text Picker', keys: ['Alt', 'E'], tagline: 'Hover any text. Copy it exactly.',
    say: 'With the Text Picker, hover over any heading or paragraph, and copy its exact text in one click.',
  },
  {
    id: 'card', tool: true, min: 7, name: 'Card Extractor', keys: ['Alt', 'K'], tagline: 'Grab a whole card in one go.',
    say: 'The Card Extractor grabs a whole card at once: the title, text, tags, and button.',
  },
  {
    id: 'inspect', tool: true, min: 7.5, name: 'Inspect Images & Text', keys: ['Alt', 'I'], tagline: 'Fonts, sizes, colours and contrast.',
    say: "Want to know a site's font or colours? Just hover the text to see the font, size, colours, and contrast.",
  },
  {
    id: 'dimensions', tool: true, min: 6.5, name: 'Dimensions', keys: ['Alt', 'M'], tagline: 'Margin, padding and gaps, measured.',
    say: 'Dimensions shows margin, padding, and gaps, so you can measure any layout.',
  },
  {
    id: 'seo', tool: true, min: 6.5, name: 'SEO Analyzer', keys: ['Alt', 'O'], tagline: 'A score, and what to fix first.',
    say: 'And the SEO Analyzer gives any page a score, with a clear list of what to fix first.',
  },
  {
    id: 'screenshot', tool: true, min: 9, name: 'Screenshot Editor', keys: ['Alt', 'Shift', 'S'], tagline: 'Capture, mark up, blur and copy.',
    say: 'Need to share something? Select an area, add arrows and notes, blur private details, and copy the screenshot.',
  },
  {
    id: 'everything', min: 4,
    say: 'Everything you need, right where you work.',
  },
  {
    id: 'privacy', min: 7,
    say: 'And your data stays yours. Everything runs locally, in your browser. No servers. No tracking.',
  },
  {
    id: 'cta', min: 8,
    say: 'LinkLens. Hover, discover, copy. Add it to Chrome, for free.',
  },
];

export const TOOL_SCENES = VIDEO_SCRIPT.filter((s) => s.tool);

/** Seconds of picture before a scene's line starts, and after it ends before the next scene. */
export const LEAD = 0.6;
export const TAIL = 1.0;

/**
 * Lays the scenes out one after another. `durations` maps scene id -> spoken length in seconds.
 * Returns { segments: [{ ...scene, start, end, len, voiceAt, voiceLen }], total }.
 */
export function layout(durations) {
  let t = 0;
  const segments = VIDEO_SCRIPT.map((s) => {
    const voiceLen = durations[s.id] ?? 0;
    const len = Math.max(s.min, LEAD + voiceLen + TAIL);
    const seg = { ...s, start: +t.toFixed(3), voiceAt: +(t + LEAD).toFixed(3), voiceLen, len: +len.toFixed(3) };
    t += len;
    seg.end = +t.toFixed(3);
    return seg;
  });
  return { segments, total: Math.ceil(t * 10) / 10 + 0.5 };
}
