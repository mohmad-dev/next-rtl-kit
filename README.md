# @mohmad-dev/next-rtl-kit

[![CI](https://img.shields.io/github/actions/workflow/status/mohmad-dev/next-rtl-kit/ci.yml?branch=main&label=tests&style=flat-square)](https://github.com/mohmad-dev/next-rtl-kit/actions)
[![License](https://img.shields.io/github/license/mohmad-dev/next-rtl-kit?style=flat-square)](LICENSE)

Lightweight RTL/LTR direction provider, Arabic currency & Hijri date formatters, and logical styling helpers built for **Next.js App Router** and **React 18/19**.

## Installation

```bash
npm install @mohmad-dev/next-rtl-kit
```

> React is an optional peer dependency: the root entry (`DirectionProvider`, `useDirection`) needs React 18/19, while `@mohmad-dev/next-rtl-kit/server` works without React (for example in route handlers or plain Node).

## Usage

### 1. Direction Provider & `useDirection`

```tsx
import { DirectionProvider, useDirection } from '@mohmad-dev/next-rtl-kit';

export function Layout({ children }: { children: React.ReactNode }) {
  return <DirectionProvider initialLocale="ar-EG">{children}</DirectionProvider>;
}

function LanguageSwitch() {
  const { dir, isRtl, locale, toggleDirection } = useDirection();
  return (
    <button onClick={toggleDirection}>
      {isRtl ? 'Switch to English' : 'التبديل للعربية'} ({dir} · {locale})
    </button>
  );
}
```

### 2. Server-Safe Helpers (Next.js Server Components)

```ts
import {
  getDirection,
  formatArabicCurrency,
  formatArabicDate,
  formatHijriDate,
} from '@mohmad-dev/next-rtl-kit/server';

getDirection('ar-EG'); // "rtl"
getDirection('en-US'); // "ltr"
getDirection('ckb'); // "rtl"
getDirection('dv'); // "rtl"
getDirection('az-Arab'); // "rtl"
getDirection('ar-Latn'); // "ltr"

formatArabicCurrency(1250.5, 'EGP'); // "١٬٢٥٠٫٥٠ ج.م.‏" or "1,250.50 ج.م."
formatArabicCurrency(1250.5, 'SAR', { locale: 'ar-SA', easternDigits: true });
formatHijriDate(new Date('2026-12-24'));
formatArabicDate(new Date('2026-12-24'));
```

## Scripts

```bash
npm run typecheck
npm test
npm run build
```

## License

MIT © [mohmad-dev](https://github.com/mohmad-dev)
