// Small helpers shared by every page and component.

let root = '';
/** Set the relative prefix ("", "../") for the page currently being rendered. */
export const setRoot = (r) => { root = r; };
/** Resolve a site-relative path for the current page so links work from file:// too. */
export const u = (path = '') => root + path;

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
/** Convert ASCII digits to Bangla digits. */
export const bn = (value) => String(value).replace(/\d/g, (d) => BN_DIGITS[d]);

/** Escape text for safe use in HTML attributes and content. */
export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Placeholder photo. Replace with your CDN / CMS image URLs. */
export const img = (seed, w = 800, h = 450) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

/** Human friendly relative time in Bangla. */
export function ago(minutes) {
  if (minutes < 60) return `${bn(minutes)} মিনিট আগে`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${bn(hours)} ঘণ্টা আগে`;
  return `${bn(Math.floor(hours / 24))} দিন আগে`;
}

const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
/** Absolute publish time, counted back from the demo "now". */
export function stamp(minutes, now = Date.UTC(2026, 9, 22, 12, 0)) {
  // Shift to Bangladesh time (UTC+6) and read UTC fields so the build machine's timezone doesn't matter.
  const d = new Date(now - minutes * 60000 + 6 * 3600000);
  const h = d.getUTCHours() % 12 || 12;
  const m = String(d.getUTCMinutes()).padStart(2, '0');
  return `${bn(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]} ${bn(d.getUTCFullYear())}, ${bn(h)}:${bn(m)}`;
}

export const html = (strings, ...values) =>
  strings.reduce((out, s, i) => out + s + (i < values.length ? [].concat(values[i] ?? '').join('') : ''), '');
