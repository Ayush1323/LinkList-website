// Single source of truth for every LinkLens tool shown on the website.
// Everything here is taken from the real extension (src/shared/shortcuts.js and README of the extension).

export const TOOLS = [
  {
    id: 'text-picker',
    scene: 'textPicker',
    name: 'Text Picker',
    short: 'Hover, highlight, copy exact text.',
    keys: ['Alt', 'E'],
    startsFromAnywhere: true,
    icon: 'MousePointer2',
    audience: ['Everyone'],
    headline: 'Copy exactly the text you point at.',
    description:
      'Hover any heading, paragraph or label and LinkLens outlines it and names it. One click copies it - without navigating away, even when the whole card is a link.',
    benefits: [
      'Exact text-node detection, never "just the parent link"',
      'Floating toolbar: Copy Text, Copy Element, Copy Card, Copy Section, Preview',
      'Plain text, Rich HTML or Markdown output',
      'Clickable cards never navigate while the picker is on',
    ],
  },
  {
    id: 'card-extractor',
    scene: 'card',
    name: 'Card Extractor',
    short: 'Grab a complete card, structured.',
    keys: ['Alt', 'K'],
    icon: 'LayoutPanelTop',
    headline: 'A whole card, in reading order.',
    description:
      'LinkLens finds the card from the structure of the page - repeated siblings, boxes, semantic tags, text density - and extracts the heading, description, tags, buttons, stats and lists.',
    benefits: [
      'No site-specific selectors: it reads the DOM structure',
      'Heading, description, tags, buttons, statistics and lists',
      'Hover empty card space and the complete card is selected',
      'Per-part copy in the preview panel',
    ],
  },
  {
    id: 'section-extractor',
    scene: 'section',
    name: 'Section Extractor',
    short: 'Capture a section with its hierarchy.',
    keys: ['Alt', 'S'],
    startsFromAnywhere: true,
    icon: 'Rows3',
    headline: 'Whole sections, with the heading hierarchy kept.',
    description:
      'Highlight a section of a page and copy it with its heading levels, paragraphs, lists and calls to action - de-duplicated, ready to paste into a doc or a brief.',
    benefits: [
      'Keeps the heading hierarchy (plain or Markdown headings)',
      'Paragraphs, lists and CTAs in order',
      'De-duplicated, so repeated labels do not clutter the result',
      'Move to the parent or child element with Alt + ↑ / ↓',
    ],
  },
  {
    id: 'link-inspector',
    scene: 'link',
    name: 'Link Inspector',
    short: 'See every attribute of a link.',
    keys: ['Alt', 'E'],
    icon: 'Link2',
    headline: 'Know exactly where a link goes.',
    description:
      'Hover a link in the Text Picker to see its resolved URL and every attribute that matters - and, if you like, a small live preview of the destination.',
    benefits: [
      'Resolved href, target, every rel value, title, download and aria-label',
      'Copy the URL, the rel values or the link HTML',
      'Optional live preview of the destination page',
      'Links that look like actions (log out, delete…) are never loaded',
    ],
  },
  {
    id: 'inspect',
    scene: 'inspect',
    name: 'Inspect Images & Text',
    short: 'Fonts, colours and image details.',
    keys: ['Alt', 'I'],
    icon: 'Type',
    headline: 'Typography and colour, straight from the page.',
    description:
      'Hover text to read its font, size, weight, line height, letter spacing and colours with WCAG contrast. Hover an image to see rendered and intrinsic size, ratio, file size and source.',
    benefits: [
      'Font family and fallback stack, size in px and rem, weight, style',
      'Text colour and the background behind it, with WCAG contrast',
      'Copy any colour as HEX, RGB or HSL - or a ready-to-paste CSS block',
      'Image rendered size, intrinsic size, aspect ratio, file size and source',
    ],
  },
  {
    id: 'dimensions',
    scene: 'dimensions',
    name: 'Dimensions',
    short: 'Box model, gaps and distances.',
    keys: ['Alt', 'M'],
    icon: 'Ruler',
    headline: 'The box model, drawn like DevTools - without DevTools.',
    description:
      'Hover any element to see margin, border, padding and content with their numbers, plus flex and grid gaps. Click to pin one, hover another, and read the distance between them.',
    benefits: [
      'Margin, border, padding and content, each with its value',
      'Flex and grid gaps drawn between items',
      'Pin an element and measure the distance to another',
      'Alt + C copies the measurements as CSS',
    ],
  },
  {
    id: 'screenshot',
    scene: 'screenshot',
    name: 'Screenshot Editor',
    short: 'Capture, annotate, export.',
    keys: ['Alt', 'Shift', 'S'],
    startsFromAnywhere: true,
    icon: 'Camera',
    headline: 'Capture and annotate on the page itself.',
    description:
      'Select an area, the visible screen or a stitched full page, then annotate it right where you are: no new tab, no separate editor. Copy it to the clipboard or download it.',
    benefits: [
      'Area, visible screen or full-page capture',
      'Pencil, arrow, line, rectangle, ellipse, highlighter, text, numbered steps',
      'Blur / pixelate for anything sensitive, plus undo and redo',
      'Copy to clipboard, download PNG, or save as PNG / JPEG',
    ],
  },
  {
    id: 'text-utils',
    scene: 'textUtils',
    name: 'Text Utilities',
    short: 'Transform and clean text.',
    keys: ['Alt', 'U'],
    icon: 'CaseSensitive',
    headline: 'Clean up text without leaving the page.',
    description:
      'A small floating panel you can drag anywhere. Change case, remove extra spaces, replace spaces with dashes or underscores, and find & replace - with regex if you want it.',
    benefits: [
      'Upper, lower, capitalize sentences or each word',
      'Remove extra spaces, replace spaces with "-" or "_"',
      'Find & replace: plain, match case, or regex with $1 groups',
      'Undo, redo, live word and character count, one-click copy',
    ],
  },
  {
    id: 'seo',
    scene: 'seo',
    name: 'SEO Analyzer',
    short: 'A 0-100 score and eight tabs.',
    keys: ['Alt', 'O'],
    icon: 'ScanSearch',
    headline: 'A full SEO read of any page.',
    description:
      'A draggable panel scores the page and tells you what to fix first. Overview, headings, status, links, images, schema, social previews and resources - all read locally from the page.',
    benefits: [
      'Title and description gauges, canonical, robots, hreflang, Core Web Vitals',
      'Full H1-H6 outline with problems flagged, copy as Markdown',
      'Links, images, JSON-LD / microdata / RDFa and social previews',
      'robots.txt and sitemap checks; click any row to find it on the page',
    ],
  },
  {
    id: 'selected-text',
    scene: 'selected',
    name: 'Selected Text',
    short: 'A Copy button next to your selection.',
    keys: ['Alt', 'T'],
    icon: 'TextCursorInput',
    headline: 'Select. Copy. Done.',
    description:
      'Select any text on a page and a small Copy button appears right next to it - handy on sites that disable the context menu or make copying awkward.',
    benefits: [
      'A small Copy button next to any text selection',
      'Uses your chosen format: plain, rich or Markdown',
      'Shows up in your local copy history, which you can turn off',
      'Nothing is sent anywhere',
    ],
  },
];

export const toolById = (id) => TOOLS.find((t) => t.id === id);

/** Tools shown in the interactive demo (the eight named in the product brief). */
export const DEMO_TOOLS = ['text-picker', 'card-extractor', 'section-extractor', 'inspect', 'dimensions', 'screenshot', 'text-utils', 'seo'].map(toolById);
