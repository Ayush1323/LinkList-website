import { useEffect } from 'react';
import { SITE_URL } from '../config';

function setTag(selector, tag, attrs, contentAttr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(contentAttr, value);
}

/** Per-route title, description, canonical and social tags (static copies are also written at build time). */
export function useSeo({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    const url = SITE_URL + path;
    document.title = title;
    setTag('meta[name="description"]', 'meta', { name: 'description' }, 'content', description);
    setTag('link[rel="canonical"]', 'link', { rel: 'canonical' }, 'href', url);
    setTag('meta[property="og:title"]', 'meta', { property: 'og:title' }, 'content', title);
    setTag('meta[property="og:description"]', 'meta', { property: 'og:description' }, 'content', description);
    setTag('meta[property="og:url"]', 'meta', { property: 'og:url' }, 'content', url);
    setTag('meta[name="twitter:title"]', 'meta', { name: 'twitter:title' }, 'content', title);
    setTag('meta[name="twitter:description"]', 'meta', { name: 'twitter:description' }, 'content', description);
    setTag('meta[name="robots"]', 'meta', { name: 'robots' }, 'content', noindex ? 'noindex,nofollow' : 'index,follow');
  }, [title, description, path, noindex]);
}
