import type { Localized } from '@/i18n/config';

/** A text that is either typed by a user (one language) or a localized sample string. */
export type TextValue = string | Localized;

export function textOf(value: TextValue, locale: 'fr' | 'en'): string {
  return typeof value === 'string' ? value : value[locale];
}
