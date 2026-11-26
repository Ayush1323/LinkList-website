// Page titles and descriptions. Read by the pages at runtime and by scripts/postbuild.mjs,
// which writes a static index.html per route so crawlers and link previews see the right tags.
export const PAGES = {
  '/': { path: '/', title: 'LinkLens — Hover. Discover. Copy. | Chrome extension', description: 'LinkLens is a privacy-first Chrome extension. Hover any website element to discover its text, design, dimensions and SEO data, then copy exactly what you need — without opening DevTools.' },
  '/features': { path: '/features', title: 'Features — Text Picker, SEO Analyzer, Screenshot & more | LinkLens', description: 'Every LinkLens tool: Text Picker, Card and Section Extractor, Link Inspector, Inspect Images & Text, Dimensions, Screenshot Editor, Text Utilities, SEO Analyzer and Selected Text.' },
  '/how-it-works': { path: '/how-it-works', title: 'How LinkLens Works — Install, hover, copy | LinkLens', description: 'A step-by-step guide to LinkLens: install the Chrome extension, activate a tool, hover any element and copy text, cards, sections, colours, screenshots or SEO insights.' },
  '/privacy': { path: '/privacy', title: 'Privacy & Permissions | LinkLens', description: 'LinkLens processes everything locally in your browser: no backend, no analytics, no tracking, no external AI APIs. See exactly which permissions it uses and why.' },
  '/use-cases': { path: '/use-cases', title: 'Use Cases — Designers, Developers, SEO, Writers, QA | LinkLens', description: 'How designers, developers, SEO specialists, content writers, QA engineers and researchers use LinkLens to inspect and copy website information.' },
  '/shortcuts': { path: '/shortcuts', title: 'Keyboard Shortcuts Reference | LinkLens', description: 'Every LinkLens keyboard shortcut: Alt+E Text Picker, Alt+U Text Utilities, Alt+Shift+S Screenshot, Alt+O SEO Analyzer, Alt+I, Alt+M, Alt+K, Alt+S, Alt+T and Alt+C — and how to customise them.' },
  '/faq': { path: '/faq', title: 'FAQ | LinkLens', description: 'Answers about LinkLens: privacy, permissions, shortcuts, supported pages, copy formats, screenshots and the SEO Analyzer.' },
  '/contact': { path: '/contact', title: 'Contact | LinkLens', description: 'Get in touch with the LinkLens team.' },
};
export const NOT_FOUND = { path: '/404', title: 'Page not found | LinkLens', description: 'This page does not exist.', noindex: true };
