/**
 * Locales. French is the primary language (decisions section 1). To add Swahili, Lingala or
 * Kikongo: add the code here, add `dictionaries/<code>.ts` and register it in `dictionaries.ts`.
 * Routes (`/fr/...`, `/en/...`), the language switcher and the proxy redirect follow from this list.
 */
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Short label shown in the switcher and the language's own name (read by screen readers). */
export const localeLabels: Record<Locale, { short: string; name: string }> = {
  fr: { short: 'FR', name: 'Français' },
  en: { short: 'EN', name: 'English' },
};

/** `/` -> `/fr`, `/services` -> `/fr/services`. Hash and query strings are kept as given. */
export function localizePath(locale: Locale, path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`;
}

/** Splits `/en/services/x` into `{ locale: 'en', rest: '/services/x' }`. */
export function splitLocale(pathname: string): { locale: Locale | null; rest: string } {
  const [, first = '', ...others] = pathname.split('/');
  if (isLocale(first)) return { locale: first, rest: others.length ? `/${others.join('/')}` : '/' };
  return { locale: null, rest: pathname || '/' };
}

/** The same page in another language (used by the language switcher). */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localizePath(target, splitLocale(pathname).rest);
}

/** Text that exists in every supported language. */
export type Localized = Record<Locale, string>;

export function pick(text: Localized, locale: Locale): string {
  return text[locale];
}
