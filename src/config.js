const env = import.meta.env;

export const SITE_URL = (env.VITE_SITE_URL || 'https://linklens.in').replace(/\/$/, '');
/** The live Chrome Web Store listing. Every install button reads this one value. */
export const STORE_URL = env.VITE_CHROME_STORE_URL || 'https://chromewebstore.google.com/detail/hedglnhegbfojoichhjapgdinpafcjjd';
export const HAS_STORE_URL = Boolean(STORE_URL);
export const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || 'ayush21222122@gmail.com';
export const LINKEDIN_URL = env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/ayush-patel-364868226/';
export const CONTACT_NOTE = env.VITE_CONTACT_NOTE || '';
