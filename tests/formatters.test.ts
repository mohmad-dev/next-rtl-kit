import { describe, expect, it } from 'vitest';
import {
  formatArabicCurrency,
  formatArabicDate,
  formatHijriDate,
  getDirection,
  isRtlLocale,
  rtlLogicalClass,
} from '../src/index.js';

describe('direction helpers', () => {
  it('detects RTL and LTR locales accurately', () => {
    expect(getDirection('ar')).toBe('rtl');
    expect(getDirection('ar-EG')).toBe('rtl');
    expect(getDirection('ar_SA')).toBe('rtl');
    expect(getDirection('fa-IR')).toBe('rtl');
    expect(getDirection('ur')).toBe('rtl');
    expect(getDirection('en-US')).toBe('ltr');
    expect(getDirection('fr')).toBe('ltr');
    expect(isRtlLocale('ar-AE')).toBe(true);
    expect(isRtlLocale('en')).toBe(false);
  });

  it.each(['dv', 'dv-MV', 'ckb', 'ckb-IQ', 'he'])('defaults %s to RTL', (locale) => {
    expect(getDirection(locale)).toBe('rtl');
  });

  it.each([
    ['az-Arab', 'rtl'],
    ['en-Hebr-US', 'rtl'],
    ['und-Thaa', 'rtl'],
    ['nqo-Nkoo', 'rtl'],
    ['ar-Latn', 'ltr'],
    ['ku-Cyrl', 'ltr'],
    [' AR_lAtN_EG ', 'ltr'],
    ['en-u-nu-arab', 'ltr'],
    ['ar-x-latn', 'rtl'],
    ['x-Arab', 'ltr'],
  ])('uses the script position in %s', (locale, direction) => {
    expect(getDirection(locale)).toBe(direction);
    expect(isRtlLocale(locale)).toBe(direction === 'rtl');
  });

  it('generates logical spacing/alignment utility classes', () => {
    expect(rtlLogicalClass({ start: 'ps-4', end: 'pe-2', text: 'text-start' })).toBe(
      'ps-4 pe-2 text-start',
    );
  });
});

describe('Arabic currency and date formatters', () => {
  it('formats Arab currencies with western or eastern digits', () => {
    const western = formatArabicCurrency(1250.5, 'EGP', { locale: 'ar-EG', easternDigits: false });
    const eastern = formatArabicCurrency(1250.5, 'SAR', { locale: 'ar-SA', easternDigits: true });

    expect(western).toContain('1,250.50');
    expect(eastern).toMatch(/[٠-٩]/);
  });

  it('formats Gregorian and Hijri Arabic dates', () => {
    const date = new Date('2026-12-24T12:00:00Z');
    const gregorian = formatArabicDate(date, { locale: 'ar-EG', easternDigits: false });
    const hijri = formatHijriDate(date, { easternDigits: false });

    expect(gregorian).toContain('2026');
    expect(hijri.length).toBeGreaterThan(4);
  });
});
