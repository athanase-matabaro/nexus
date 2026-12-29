import { readFileSync } from 'node:fs';
import path from 'node:path';

/**
 * WCAG 2.x contrast computation straight from `tokens.css` (used by tests and by the doc table).
 * Supports the value forms the tokens use: #rgb, #rrggbb, white, black, var(--x) and
 * color-mix(in srgb, A p%, B). Anything else throws, so a new syntax is never silently skipped.
 */

type Rgb = [number, number, number];

const TOKENS_PATH = path.join(__dirname, 'tokens.css');

export function readTokensCss(): string {
  return readFileSync(TOKENS_PATH, 'utf8');
}

/** Custom properties declared in blocks whose selector matches, in file order. */
export function parseBlock(css: string, selector: string): Map<string, string> {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const vars = new Map<string, string>();
  const blockRe = /([^{}]+)\{([^{}]*)\}/g;
  for (const block of stripped.matchAll(blockRe)) {
    if (block[1]?.trim() !== selector) continue;
    for (const decl of (block[2] ?? '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      vars.set(decl[1] as string, (decl[2] as string).trim());
    }
  }
  return vars;
}

function splitTopLevel(args: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of args) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  parts.push(current.trim());
  return parts;
}

function parseHex(hex: string): Rgb {
  const h = hex.slice(1);
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function resolveColor(value: string, vars: Map<string, string>): Rgb {
  const v = value.trim();
  const ref = /^var\((--[\w-]+)\)$/.exec(v);
  if (ref) {
    const next = vars.get(ref[1] as string);
    if (next === undefined) throw new Error(`Unknown token ${ref[1]}`);
    return resolveColor(next, vars);
  }
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) return parseHex(v);
  if (v === 'white') return [255, 255, 255];
  if (v === 'black') return [0, 0, 0];
  const mix = /^color-mix\((.*)\)$/.exec(v);
  if (mix) {
    const [space, a, b] = splitTopLevel(mix[1] as string);
    if (space !== 'in srgb' || a === undefined || b === undefined) {
      throw new Error(`Unsupported color-mix: ${v}`);
    }
    const aMatch = /^(.*?)(?:\s+(\d+(?:\.\d+)?)%)?$/.exec(a) as RegExpExecArray;
    const share = aMatch[2] === undefined ? 0.5 : Number(aMatch[2]) / 100;
    const ca = resolveColor(aMatch[1] as string, vars);
    const cb = resolveColor(b, vars);
    return ca.map((c, i) => c * share + (cb[i] as number) * (1 - share)) as Rgb;
  }
  throw new Error(`Unsupported color value: ${v}`);
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function luminance([r, g, b]: Rgb): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

export function toHex([r, g, b]: Rgb): string {
  return '#' + [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');
}

/** A checked pair: `min` is 4.5 for text, 3 for UI components and focus indicators. */
export interface PairSpec {
  fg: string;
  bg: string;
  min: number;
  use: string;
}

const tones = ['neutral', 'info', 'warning', 'success', 'danger', 'brand'] as const;

export const pairs: PairSpec[] = [
  { fg: '--color-text', bg: '--color-bg', min: 4.5, use: 'Body text on white' },
  { fg: '--color-text', bg: '--color-surface', min: 4.5, use: 'Body text on off-white surface' },
  {
    fg: '--color-text',
    bg: '--color-surface-brand',
    min: 4.5,
    use: 'Body text on light-blue tint',
  },
  { fg: '--color-text', bg: '--brand-light', min: 4.5, use: 'Dark text on light blue' },
  {
    fg: '--color-text-muted',
    bg: '--color-bg',
    min: 4.5,
    use: 'Secondary text, placeholders, hints',
  },
  { fg: '--color-text-muted', bg: '--color-surface', min: 4.5, use: 'Secondary text on surface' },
  {
    fg: '--color-text-muted',
    bg: '--color-surface-brand',
    min: 4.5,
    use: 'Secondary text on tint',
  },
  { fg: '--color-text-muted', bg: '--brand-light', min: 4.5, use: 'Secondary text on light blue' },
  { fg: '--color-link', bg: '--color-bg', min: 4.5, use: 'Links on white' },
  { fg: '--color-link', bg: '--color-surface', min: 4.5, use: 'Links on surface' },
  { fg: '--color-link', bg: '--color-surface-brand', min: 4.5, use: 'Links on light-blue tint' },
  { fg: '--color-link-hover', bg: '--color-bg', min: 4.5, use: 'Link hover on white' },
  { fg: '--color-primary-fg', bg: '--color-primary-bg', min: 4.5, use: 'Primary button text' },
  {
    fg: '--color-primary-fg',
    bg: '--color-primary-hover-bg',
    min: 4.5,
    use: 'Primary button hover',
  },
  {
    fg: '--color-secondary-fg',
    bg: '--color-secondary-bg',
    min: 4.5,
    use: 'Secondary button text',
  },
  {
    fg: '--color-secondary-fg',
    bg: '--color-secondary-hover-bg',
    min: 4.5,
    use: 'Secondary hover',
  },
  { fg: '--color-header-fg', bg: '--color-header-bg', min: 4.5, use: 'Header text and links' },
  { fg: '--color-header-fg', bg: '--color-header-hover-bg', min: 4.5, use: 'Header link hover' },
  { fg: '--color-footer-fg', bg: '--color-footer-bg', min: 4.5, use: 'Footer text and links' },
  ...tones.map((t) => ({
    fg: `--tone-${t}-fg`,
    bg: `--tone-${t}-bg`,
    min: 4.5,
    use: `Status and feedback tone: ${t}`,
  })),
  { fg: '--tone-danger-fg', bg: '--color-bg', min: 4.5, use: 'Field error text on white' },
  { fg: '--color-border-input', bg: '--color-bg', min: 3, use: 'Input border on white (UI)' },
  {
    fg: '--color-border-input',
    bg: '--color-surface',
    min: 3,
    use: 'Input border on surface (UI)',
  },
  { fg: '--color-focus', bg: '--color-bg', min: 3, use: 'Focus ring on white (UI)' },
  { fg: '--color-focus', bg: '--color-surface', min: 3, use: 'Focus ring on surface (UI)' },
  { fg: '--color-focus', bg: '--color-surface-brand', min: 3, use: 'Focus ring on tint (UI)' },
  { fg: '--color-header-focus', bg: '--color-header-bg', min: 3, use: 'Focus ring in header (UI)' },
  { fg: '--color-footer-focus', bg: '--color-footer-bg', min: 3, use: 'Focus ring in footer (UI)' },
];

/** Combinations that look tempting but fail; reported so the docs can name them. */
export const forbiddenPairs: PairSpec[] = [
  {
    fg: '--brand-light',
    bg: '--color-bg',
    min: 4.5,
    use: 'Light blue as text, icon or border on white',
  },
  { fg: '--brand-light', bg: '--color-surface', min: 4.5, use: 'Light blue as text on off-white' },
  { fg: '--color-border', bg: '--color-bg', min: 3, use: 'Decorative border as an input border' },
  { fg: '--color-text', bg: '--color-primary-bg', min: 4.5, use: 'Dark text on burgundy' },
  { fg: '--brand-light', bg: '--color-surface-brand', min: 4.5, use: 'Light blue on its own tint' },
];

export interface PairResult extends PairSpec {
  ratio: number;
  pass: boolean;
}

export function evaluate(
  specs: PairSpec[],
  direction: 'default' | 'deep' = 'default',
): PairResult[] {
  const css = readTokensCss();
  const vars = parseBlock(css, ':root');
  if (direction === 'deep') {
    for (const [k, v] of parseBlock(css, "[data-direction='deep']")) vars.set(k, v);
  }
  return specs.map((spec) => {
    const ratio = contrastRatio(
      resolveColor(`var(${spec.fg})`, vars),
      resolveColor(`var(${spec.bg})`, vars),
    );
    return { ...spec, ratio, pass: ratio >= spec.min };
  });
}

export function resolveToken(name: string, direction: 'default' | 'deep' = 'default'): string {
  const css = readTokensCss();
  const vars = parseBlock(css, ':root');
  if (direction === 'deep') {
    for (const [k, v] of parseBlock(css, "[data-direction='deep']")) vars.set(k, v);
  }
  return toHex(resolveColor(`var(${name})`, vars));
}
