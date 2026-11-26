const env = import.meta.env;

export const SITE_URL = (env.VITE_SITE_URL || 'https://linklens.in').replace(/\/$/, '');
/** Empty until the extension is published. Every install button reads this one value. */
export const STORE_URL = env.VITE_CHROME_STORE_URL || '';
export const HAS_STORE_URL = Boolean(STORE_URL);
export const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || '';
export const CONTACT_NOTE = env.VITE_CONTACT_NOTE || '';
