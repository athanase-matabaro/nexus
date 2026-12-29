/**
 * Breakpoints (mobile first: styles are written for a phone, then widened with min-width).
 * CSS cannot read variables in media queries, so these values are repeated in the CSS files
 * and `tokens.test.ts` fails if a stylesheet uses a width that is not listed here.
 */
export const breakpoints = {
  /** Tablet and up (768px at the default 16px root size). */
  md: '48em',
  /** Desktop and up (1024px). */
  lg: '64em',
  /** Wide desktop (1280px). */
  xl: '80em',
} as const;
