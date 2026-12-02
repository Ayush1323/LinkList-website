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
 * The LinkedIn cut (16:9, about 2 min, captions burned in): the colour struggle as the hook, then the other everyday
 * problems, "Meet LinkLens", how it works in three steps, then all ten tools, each in its own full scene (each
 * problem shown at the start gets its fix), privacy and the call to action. Rendered with
 * `npm run assets:video -- --linkedin` into linkedin-post/.
 * `lead`/`tail` override LEAD/TAIL for a scene (the hook starts talking almost at once);
 * `cap` sets where the burned-in captions break (chunks separated by |), otherwise they are split automatically.
 * Tool scenes: `kicker` is the small label above the title, `title` the big words, `keys` the shortcut.
 */
export const LINKEDIN_SCRIPT = [
  { id: 'hook', cap: 'Want to copy one colour|from a website?', min: 3, lead: 0.15, tail: 0.35, say: 'Want to copy one colour from a website?' },
  { id: 'struggle', cap: 'Right-click, inspect,|scroll through hundreds|of lines of code,|copy the wrong value,|and try again.', min: 6, lead: 0.2, tail: 0.4, say: 'Right-click, inspect, scroll through hundreds of lines of code, copy the wrong value, and try again.' },
  { id: 'wasted', min: 3, lead: 0.2, tail: 0.6, say: 'Ten minutes gone. For one colour.' },
  {
    id: 'others', min: 10, lead: 0.3, tail: 0.9,
    cap: "And it's not just colours.|Text that won't copy cleanly,|fonts you can't name,|spacing you have to guess,|SEO you can't check,|and screenshots that need three apps.",
    say: "And it's not just colours. Text that won't copy cleanly, fonts you can't name, spacing you have to guess, SEO you can't check, and screenshots that need three apps.",
  },
  { id: 'intro', min: 4.5, lead: 0.3, tail: 0.8, say: "There's a better way. Meet LinkLens." },
  { id: 'hover', tool: true, scene: 'textPicker', kicker: 'STEP 1', title: 'Hover.', keys: ['Alt', 'E'], min: 6.5, lead: 0.3, tail: 1.2, say: 'Step one: hover over anything on a page.' },
  { id: 'discover', tool: true, scene: 'inspect', kicker: 'STEP 2', title: 'Discover.', keys: ['Alt', 'I'], min: 7, lead: 0.3, tail: 1.2, say: 'Step two: LinkLens shows you the font, the colour, and the size.' },
  { id: 'copy', tool: true, scene: 'card', kicker: 'STEP 3', title: 'Copy.', keys: ['Alt', 'K'], min: 7, lead: 0.3, tail: 1.2, say: 'Step three: copy exactly what you need, in one click.' },
  { id: 'section', cap: 'Copy a whole section|with its headings, lists, and buttons,|ready to paste into a doc.', tool: true, scene: 'section', kicker: 'SECTION EXTRACTOR', title: 'Copy a section.', keys: ['Alt', 'S'], min: 7, lead: 0.3, tail: 1.2, say: 'Copy a whole section with its headings, lists, and buttons, ready to paste into a doc.' },
  { id: 'link', cap: 'Hover a link to see|where it really goes,|with every attribute|and a live preview.', tool: true, scene: 'link', kicker: 'LINK INSPECTOR', title: 'Inspect links.', keys: ['Alt', 'E'], min: 7, lead: 0.3, tail: 1.2, say: 'Hover a link to see where it really goes, with every attribute and a live preview.' },
  { id: 'selected', cap: 'Select any text,|and a copy button appears|right next to it,|even on sites|that make copying hard.', tool: true, scene: 'selected', kicker: 'SELECTED TEXT', title: 'Select & copy.', keys: ['Alt', 'T'], min: 6.5, lead: 0.3, tail: 1.2, say: 'Select any text, and a copy button appears right next to it, even on sites that make copying hard.' },
  { id: 'textUtils', cap: 'Change case,|remove extra spaces,|and find and replace,|in one small panel.', tool: true, scene: 'textUtils', kicker: 'TEXT UTILITIES', title: 'Clean up text.', keys: ['Alt', 'U'], min: 6.5, lead: 0.3, tail: 1.2, say: 'Change case, remove extra spaces, and find and replace, in one small panel.' },
  { id: 'spacing', tool: true, scene: 'dimensions', kicker: 'DIMENSIONS', title: 'Measure spacing.', keys: ['Alt', 'M'], min: 7, lead: 0.3, tail: 1.2, say: 'Measure margin, padding, and gaps, without guessing.' },
  { id: 'seo', cap: 'Get an SEO score for any page,|with a clear list|of what to fix first.', tool: true, scene: 'seo', kicker: 'SEO ANALYZER', title: 'Check any page.', keys: ['Alt', 'O'], min: 7, lead: 0.3, tail: 1.2, say: 'Get an SEO score for any page, with a clear list of what to fix first.' },
  { id: 'screenshot', cap: 'Capture a screenshot,|add arrows and notes,|blur private details,|and copy it.', tool: true, scene: 'screenshot', kicker: 'SCREENSHOT EDITOR', title: 'Mark it up.', keys: ['Alt', 'Shift', 'S'], min: 8.5, lead: 0.3, tail: 1.2, say: 'Capture a screenshot, add arrows and notes, blur private details, and copy it.' },
  { id: 'privacy', min: 5, lead: 0.3, tail: 0.8, say: 'And it all runs in your browser. No servers. No tracking.' },
  { id: 'cta', min: 6.5, lead: 0.3, tail: 1.8, say: 'Try LinkLens free, on the Chrome Web Store.' },
];

/**
 * The short LinkedIn cut: 4:5 portrait (1080×1350, fills a phone feed), about 35 s, no voice (music only,
 * every message is big on-screen text, because the feed autoplays muted). Fixed scene lengths in seconds.
 * Picture: src/pages/render/LinkedInShortComposition.jsx. Rendered by `npm run assets:video -- --short`.
 */
export const LINKEDIN_SHORT = [
  { id: 'hook', len: 3.2 },
  { id: 'struggle', len: 5 },
  { id: 'wasted', len: 2.4 },
  { id: 'intro', len: 2.6 },
  { id: 'inspect', tool: true, scene: 'inspect', kicker: 'HOVER', title: 'See the font & colour.', len: 5.6 },
  { id: 'card', tool: true, scene: 'card', kicker: 'CLICK', title: 'Copy a whole card.', len: 5.4 },
  { id: 'screenshot', tool: true, scene: 'screenshot', kicker: 'CAPTURE', title: 'Mark it up. Blur it.', len: 5.8 },
  { id: 'cta', len: 5 },
];

/** Fixed-length scenes laid end to end (same shape as layout()'s output). */
export function layoutFixed(script = LINKEDIN_SHORT) {
  let t = 0;
  const segments = script.map((s) => { const seg = { ...s, start: +t.toFixed(3), end: +(t + s.len).toFixed(3) }; t += s.len; return seg; });
  return { segments, total: +t.toFixed(2) };
}

/**
 * Lays the scenes out one after another. `durations` maps scene id -> spoken length in seconds.
 * Returns { segments: [{ ...scene, start, end, len, voiceAt, voiceLen }], total }.
 */
export function layout(durations, script = VIDEO_SCRIPT) {
  let t = 0;
  const segments = script.map((s) => {
    const lead = s.lead ?? LEAD; const tail = s.tail ?? TAIL;
    const voiceLen = durations[s.id] ?? 0;
    const len = Math.max(s.min, lead + voiceLen + tail);
    const seg = { ...s, start: +t.toFixed(3), voiceAt: +(t + lead).toFixed(3), voiceLen, len: +len.toFixed(3) };
    t += len;
    seg.end = +t.toFixed(3);
    return seg;
  });
  return { segments, total: Math.ceil(t * 10) / 10 + 0.5 };
}
