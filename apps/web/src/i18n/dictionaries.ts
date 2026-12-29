import type { Locale } from './config';
import { fr } from './dictionaries/fr';
import { en } from './dictionaries/en';

/** Widens literal types to `string` so other languages can have different text. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

/** The dictionary type is the shape of the French file: other languages must match it. */
export type Dictionary = Widen<typeof fr>;

/**
 * One dictionary per language. Pages are server components, so the dictionary stays on the
 * server; client components receive only the part they need as props.
 */
const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Fills `{name}` placeholders: format('Step {n}', { n: 2 }). */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}
