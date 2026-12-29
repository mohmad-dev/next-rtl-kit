export type Direction = 'rtl' | 'ltr';

const RTL_LANG_CODES = new Set(['ar', 'he', 'fa', 'ur', 'ps', 'sd', 'ku', 'yi', 'dv', 'ckb']);
const RTL_SCRIPTS = new Set(['arab', 'hebr', 'thaa', 'nkoo']);
const LTR_SCRIPTS = new Set(['latn', 'cyrl']);

/**
 * Determine text direction ('rtl' | 'ltr') from a BCP-47 locale tag.
 */
export function getDirection(locale: string): Direction {
  // An extension value such as "arab" in en-u-nu-arab is not a script.
  const [base = '', script] = locale.trim().toLowerCase().split(/[-_]/, 2);
  if (base.length >= 2 && script) {
    if (RTL_SCRIPTS.has(script)) return 'rtl';
    if (LTR_SCRIPTS.has(script)) return 'ltr';
  }
  return RTL_LANG_CODES.has(base) ? 'rtl' : 'ltr';
}

export function isRtlLocale(locale: string): boolean {
  return getDirection(locale) === 'rtl';
}

export interface LogicalClassOptions {
  start?: string;
  end?: string;
  text?: string;
  extra?: string;
}

/**
 * Join CSS logical property classes cleanly for RTL/LTR parity.
 */
export function rtlLogicalClass(options: LogicalClassOptions): string {
  return [options.start, options.end, options.text, options.extra]
    .filter((item): item is string => Boolean(item && item.trim() !== ''))
    .join(' ');
}
