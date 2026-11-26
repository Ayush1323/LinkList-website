// The same text transformations as the LinkLens Text Utils panel, implemented for the website demo.

export const upper = (s) => s.toUpperCase();
export const lower = (s) => s.toLowerCase();
/** Capitalize the first letter of every sentence, lower-case the rest. */
export const sentence = (s) => s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, p, c) => p + c.toUpperCase());
export const eachWord = (s) => s.toLowerCase().replace(/(^|[\s\-_/(["'])(\p{L})/gu, (_, p, c) => p + c.toUpperCase());
export const tidy = (s) => s.replace(/[^\S\n]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
export const dashes = (s) => s.trim().replace(/\s+/g, '-');
export const underscores = (s) => s.trim().replace(/\s+/g, '_');

/** Find & replace. mode: 'plain' | 'case' | 'regex'. Returns { text, count, error }. */
export function findReplace(s, find, repl, mode = 'plain') {
  if (!find) return { text: s, count: 0 };
  try {
    const flags = mode === 'case' ? 'g' : mode === 'regex' ? 'g' : 'gi';
    const src = mode === 'regex' ? find : find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(src, flags);
    const count = (s.match(re) || []).length;
    const replacement = mode === 'regex' ? repl : repl.replace(/\$/g, '$$$$');
    return { text: s.replace(re, replacement), count };
  } catch (e) {
    return { text: s, count: 0, error: 'Invalid regular expression' };
  }
}

export const countWords = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);

export const ACTIONS = [
  { id: 'upper', label: 'UPPER CASE', fn: upper },
  { id: 'lower', label: 'lower case', fn: lower },
  { id: 'sentence', label: 'Capitalize first letter', fn: sentence },
  { id: 'words', label: 'Capitalize Each Word', fn: eachWord },
  { id: 'tidy', label: 'Remove extra spaces', fn: tidy },
  { id: 'dash', label: 'Space → "-"', fn: dashes },
  { id: 'underscore', label: 'Space → "_"', fn: underscores },
];
