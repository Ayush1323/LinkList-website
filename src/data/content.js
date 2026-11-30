import { TOOLS } from './tools';

// `what`: what pressing the key does; `img`: the rendered product shot shown for it; `icon`: lucide icon name.
export const SHORTCUTS = [
  { keys: ['Alt', 'E'], tool: 'Text Picker', icon: 'MousePointer2', img: 'feature-text-picker', what: 'Hover any heading, paragraph or link and click to copy its exact text.', note: 'Chrome suggests this key by default; it works from anywhere.', default: true },
  { keys: ['Alt', 'U'], tool: 'Text Utilities', icon: 'CaseSensitive', img: 'feature-text-utils', what: 'Opens a floating panel to change case, remove extra spaces and find & replace.', note: 'Assign it in Chrome to start it from anywhere.' },
  { keys: ['Alt', 'Shift', 'S'], tool: 'Screenshot', icon: 'Camera', img: 'feature-screenshot-editor', what: 'Capture an area, the screen or the full page, then annotate, blur and copy it.', note: 'Suggested default; works from anywhere.', default: true },
  { keys: ['Alt', 'O'], tool: 'SEO Analyzer', icon: 'ScanSearch', img: 'feature-seo-analyzer', what: 'Scores the page and shows its meta, headings, links, images, schema and social tags.', note: 'Assign it in Chrome to start it from anywhere.' },
  { keys: ['Alt', 'I'], tool: 'Inspect Images & Text', icon: 'Type', img: 'feature-typography-inspector', what: 'Hover text for its font, size, weight and colours; hover images for size and source.', note: 'Assign it in Chrome to start it from anywhere.' },
  { keys: ['Alt', 'M'], tool: 'Dimensions', icon: 'Ruler', img: 'feature-dimensions', what: 'Shows margin, padding, gaps and the distance between any two elements.', note: 'Assign it in Chrome to start it from anywhere.' },
  { keys: ['Alt', 'K'], tool: 'Card Extractor', icon: 'LayoutPanelTop', img: 'feature-card-extractor', what: 'Copies a whole card: heading, description, tags, buttons and stats in order.', note: 'Assign it in Chrome to start it from anywhere.' },
  { keys: ['Alt', 'S'], tool: 'Section Extractor', icon: 'Rows3', img: 'feature-section-extractor', what: 'Copies a full section with its heading hierarchy, lists and calls to action.', note: 'Suggested default; works from anywhere.', default: true },
  { keys: ['Alt', 'T'], tool: 'Selected Text', icon: 'TextCursorInput', img: 'feature-selected-text', what: 'Puts a small Copy button next to any text you select.', note: 'Assign it in Chrome to start it from anywhere.' },
  { keys: ['Alt', 'C'], tool: 'Contextual Copy', icon: 'Copy', img: 'feature-link-inspector', what: 'While a tool is on, copies whatever you are hovering: the element, image URL or colour.', note: 'Works while any LinkLens tool is active.', default: true },
];

export const IN_TOOL_KEYS = [
  { keys: ['Alt', '↑'], keys2: ['Alt', '↓'], text: 'Select the parent / child element' },
  { keys: ['Esc'], text: 'Exit the current tool (first Esc closes an open preview)' },
  { keys: ['['], keys2: [']'], text: 'SEO Analyzer: previous / next tab' },
  { keys: ['/'], keys2: ['R'], text: 'SEO Analyzer: search the list / re-read the page' },
  { keys: ['Shift'], text: 'Dimensions: show the distance to the parent' },
];

export const STEPS = [
  { n: '01', title: 'Install LinkLens', text: 'Add the extension to Chrome and pin it to your toolbar.', icon: 'Download' },
  { n: '02', title: 'Hover over anything', text: 'Click the icon or press a shortcut to activate a tool, then explore any regular website.', icon: 'MousePointer2' },
  { n: '03', title: 'Copy what you need', text: 'Click to copy text, a card, a section, a colour, a screenshot - or read the SEO insights.', icon: 'Copy' },
];

export const AUDIENCES = [
  { id: 'designers', name: 'Designers', line: 'Inspect fonts, colours, spacing and dimensions.', tools: ['Inspect Images & Text', 'Dimensions', 'Screenshot'], detail: 'Read the exact font, size, weight, line height and colour behind any text, copy a colour as HEX, RGB or HSL, and measure margin, padding and gaps without opening DevTools.' },
  { id: 'developers', name: 'Developers', line: 'Understand DOM elements, links and page structure.', tools: ['Text Picker', 'Link Inspector', 'Section Extractor'], detail: 'See what an element is, what a link really points to (href, target, rel), and how a section is structured - then copy it as text, HTML or Markdown.' },
  { id: 'seo', name: 'SEO Specialists', line: 'Analyze headings, metadata, links, images and schema.', tools: ['SEO Analyzer', 'Link Inspector'], detail: 'Get a score and a fix-first list, the full H1-H6 outline, canonical and robots data, link and image audits, structured data, social previews, robots.txt and sitemap checks.' },
  { id: 'writers', name: 'Content Writers', line: 'Extract structured text and website content.', tools: ['Section Extractor', 'Card Extractor', 'Text Utilities'], detail: 'Copy whole sections with their heading hierarchy, pull card content in reading order, then clean it up with case changes, find & replace and extra-space removal.' },
  { id: 'qa', name: 'QA Engineers', line: 'Inspect UI elements, measurements and screenshots.', tools: ['Dimensions', 'Screenshot', 'Inspect Images & Text'], detail: 'Verify spacing and sizes, check contrast and typography, and capture annotated screenshots with arrows and numbered steps for your bug reports.' },
  { id: 'researchers', name: 'Researchers', line: 'Collect website information efficiently.', tools: ['Selected Text', 'Card Extractor', 'Text Picker'], detail: 'Collect text, cards and sections from the pages you study, keep a short local history of what you copied, and re-copy it later.' },
];

export const PRIVACY_POINTS = [
  { icon: 'Cpu', title: 'Processed locally', text: 'Everything LinkLens does happens inside your browser, on the page you are looking at.' },
  { icon: 'EyeOff', title: 'No analytics, no tracking', text: 'No analytics scripts, no tracking, no accounts.' },
  { icon: 'ServerOff', title: 'No backend', text: 'LinkLens has no servers to send your data to.' },
  { icon: 'BrainCircuit', title: 'No external AI APIs', text: 'Nothing you inspect or copy is sent to an AI service.' },
  { icon: 'HardDrive', title: 'History stays on your device', text: 'The last 25 copies live in local extension storage. Turn it off or clear it at any time.' },
  { icon: 'KeyRound', title: 'Optional permissions, asked when needed', text: 'The extra "all sites" permission is requested only if you switch on a feature that needs it.' },
];

export const PERMISSIONS = [
  { name: 'activeTab', why: 'Temporary access to the current tab only after you click the icon or use a shortcut. It also allows the screenshot capture.' },
  { name: 'scripting', why: 'Injects LinkLens into the tab you activated it on.' },
  { name: 'storage', why: 'Saves your settings and the local copy history.' },
  { name: 'clipboardWrite', why: 'Lets LinkLens copy when there is no fresh click (for example with Alt + C) and copy screenshots as images.' },
  { name: 'declarativeNetRequestWithHostAccess', why: 'Optional feature only: relaxes frame-blocking headers for LinkLens’s own preview frame so sites that forbid embedding can be previewed.' },
  { name: 'All sites (optional)', why: 'Requested only when you turn on "Preview sites that block embedding" or run the SEO link status check on other sites. Declining it leaves everything else working.' },
];

export const FAQ_CATEGORIES = ['Basics', 'Privacy', 'Shortcuts', 'Using LinkLens'];

export const FAQ = [
  { cat: 'Basics', q: 'What is LinkLens?', a: 'LinkLens is a Chrome extension that lets you hover over website content and copy or inspect it: text, cards, sections, link attributes, typography and colours, dimensions, screenshots and SEO data - without opening DevTools.' },
  { cat: 'Using LinkLens', q: 'How do I find out which font a website uses?', a: 'Turn on Inspect Images & Text (Alt+I) and hover any text. LinkLens shows the font family and fallback stack, size in px and rem, weight, line height and letter spacing - no DevTools needed.' },
  { cat: 'Using LinkLens', q: 'How do I copy a colour code from a website?', a: 'Hover the text or element with Inspect Images & Text (Alt+I). You see the text colour and the background behind it with WCAG contrast, and can copy any colour as HEX, RGB or HSL, or as a ready-to-paste CSS block.' },
  { cat: 'Using LinkLens', q: 'How do I check the SEO of a web page?', a: 'Open the SEO Analyzer (Alt+O). It scores the page from 0 to 100 and lists what to fix first: title and description length, canonical, robots, the H1-H6 outline, links, images, structured data, social previews, robots.txt and the sitemap.' },
  { cat: 'Privacy', q: 'Does LinkLens collect my data?', a: 'No. There is no backend, no analytics, no tracking and no external AI APIs. Everything is processed locally in your browser.' },
  { cat: 'Privacy', q: 'Where is my copy history stored?', a: 'In local extension storage (chrome.storage.local) on your device. It keeps the last 25 copies. You can disable it or clear it in Settings or from the popup.' },
  { cat: 'Shortcuts', q: 'Which keyboard shortcuts are there?', a: 'Alt+E Text Picker, Alt+U Text Utilities, Alt+Shift+S Screenshot, Alt+O SEO Analyzer, Alt+I Inspect Images & Text, Alt+M Dimensions, Alt+K Card Extractor, Alt+S Section Extractor, Alt+T Selected Text and Alt+C to copy the hovered item. See the shortcuts page for details.' },
  { cat: 'Shortcuts', q: 'Why do some shortcuts need setting up?', a: 'Chrome lets an extension suggest only four default global shortcuts (Alt+E, Alt+S, Alt+Shift+S and Alt+C). The other tools have a command too, so you can assign any key at chrome://extensions/shortcuts. Once any LinkLens tool is on, every in-page shortcut switches straight to that tool.' },
  { cat: 'Shortcuts', q: 'On Windows, Alt+E does nothing. Why?', a: 'On Windows Alt+E can collide with Chrome’s own menu accelerator. Rebind it at chrome://extensions/shortcuts.' },
  { cat: 'Using LinkLens', q: 'Does it work on every page?', a: 'No. Chrome blocks extensions (and screenshots) on chrome:// pages, the Chrome Web Store and some other browser pages. LinkLens also cannot see inside closed Shadow DOM.' },
  { cat: 'Privacy', q: 'Which permissions does it need?', a: 'activeTab, scripting, storage and clipboardWrite. An optional all-sites permission is requested only if you enable link previews for sites that block embedding or run the SEO link status check on other sites.' },
  { cat: 'Using LinkLens', q: 'Will clicking a card navigate away while I am copying?', a: 'No. While a picker is active, clicks are intercepted so clickable and stretched-link cards do not navigate. Normal behaviour returns when you exit the tool.' },
  { cat: 'Using LinkLens', q: 'Can it copy rich text?', a: 'Yes. You can choose Plain text, Rich HTML or Markdown. Rich HTML is sanitized (no scripts, handlers or inline styles). Some apps drop part of the styling: Google Docs keeps headings, lists and links best, and Figma pastes plain text.' },
  { cat: 'Using LinkLens', q: 'How accurate is the font information?', a: 'It shows the font stack the page asks for. Browsers do not expose which of those fonts was actually used to paint, so the first name is the declared font. Colours are computed CSS colours; opacity, blend modes and filters are not applied.' },
  { cat: 'Using LinkLens', q: 'Can I take a full-page screenshot?', a: 'Yes, when the page itself scrolls. LinkLens scrolls and stitches it. Pages that scroll inside an inner container are captured as the visible screen, and sticky or fixed elements appear only in the first screen.' },
  { cat: 'Privacy', q: 'Does the SEO Analyzer send my page anywhere?', a: 'No. It reads the page locally. The only requests are ones you start: headers, robots.txt, the sitemap and the optional link status check.' },
  { cat: 'Basics', q: 'Is LinkLens free?', a: 'Yes. LinkLens is free to install from the Chrome Web Store, with no account and no paid plans.' },
  { cat: 'Basics', q: 'Which browsers are supported?', a: 'LinkLens is a Manifest V3 extension for Chrome 111 or newer. Install it from the Chrome Web Store.' },
];

export const TOOL_NAMES = TOOLS.map((t) => t.name);
