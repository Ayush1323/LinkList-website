// Page titles, descriptions and breadcrumb names. Read by the pages at runtime and by scripts/postbuild.mjs,
// which pre-renders every route to static HTML with these tags (plus structured data, sitemap and robots.txt).
// Keep titles under 60 characters and descriptions between 120 and 160 (tests/seo.mjs checks both).
export const PAGES = {
  '/': {
    path: '/', name: 'Home',
    title: 'LinkLens - Chrome Extension to Inspect & Copy Any Website',
    description: 'Hover any element to copy its text, find its font and colours, measure spacing, check links and run an SEO audit. A free, private Chrome extension.',
  },
  '/features': {
    path: '/features', name: 'Features',
    title: 'LinkLens Features - Copy Text, Inspect CSS, Audit SEO',
    description: 'Every LinkLens tool in detail: Text Picker, Card and Section Extractor, Link Inspector, font and colour inspector, Dimensions, Screenshots and SEO Analyzer.',
  },
  '/how-it-works': {
    path: '/how-it-works', name: 'How It Works',
    title: 'How to Use LinkLens - Install, Hover, Copy',
    description: 'Step-by-step guide to LinkLens: add the Chrome extension, pick a tool, hover any element and copy text, cards, colours, screenshots or SEO data in seconds.',
  },
  '/privacy': {
    path: '/privacy', name: 'Privacy',
    title: 'LinkLens Privacy - Local Processing, No Tracking',
    description: 'LinkLens processes everything locally in your browser: no servers, no analytics, no tracking and no AI APIs. See every permission it uses and exactly why.',
  },
  '/use-cases': {
    path: '/use-cases', name: 'Use Cases',
    title: 'LinkLens Use Cases - Designers, Developers & SEO',
    description: 'How designers, developers, SEO specialists, content writers, QA engineers and researchers use LinkLens to inspect websites and copy what they need.',
  },
  '/shortcuts': {
    path: '/shortcuts', name: 'Keyboard Shortcuts',
    title: 'LinkLens Keyboard Shortcuts - Full Reference',
    description: 'All LinkLens keyboard shortcuts: Alt+E Text Picker, Alt+O SEO Analyzer, Alt+Shift+S Screenshot, Alt+M Dimensions and more - plus how to change them in Chrome.',
  },
  '/faq': {
    path: '/faq', name: 'FAQ',
    title: 'LinkLens FAQ - Privacy, Permissions & Shortcuts',
    description: 'Answers about the LinkLens Chrome extension: privacy, permissions, keyboard shortcuts, supported pages, copy formats, fonts, screenshots and the SEO Analyzer.',
  },
  '/contact': {
    path: '/contact', name: 'Contact',
    title: 'Contact LinkLens - Talk to the Developer',
    description: 'Get in touch with Ayush Patel, the developer of LinkLens, by email or LinkedIn. Send questions, bug reports and feature ideas for the Chrome extension.',
  },
};
export const NOT_FOUND = { path: '/404', title: 'Page not found | LinkLens', description: 'This page does not exist. Go back to the LinkLens home page to find the Chrome extension tools, guides and FAQ.', noindex: true };
