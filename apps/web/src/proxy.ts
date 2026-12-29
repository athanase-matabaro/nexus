import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { defaultLocale, isLocale, locales } from '@/i18n/config';

/**
 * Locale routing. Every public URL lives under /fr or /en. A URL without a locale is redirected
 * to the visitor's last chosen language (cookie set by the language switcher), else French.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const saved = request.cookies.get('lk-locale')?.value;
  const locale = isLocale(saved) ? saved : defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next.js internals, the API, the internal /design reference and files.
  matcher: ['/((?!_next|api|design|.*\\..*).*)'],
};
