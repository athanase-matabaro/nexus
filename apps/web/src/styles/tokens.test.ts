import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { breakpoints } from './breakpoints';
import { evaluate, forbiddenPairs, pairs, parseBlock, readTokensCss } from './contrast';

describe('design tokens: WCAG contrast', () => {
  for (const direction of ['default', 'deep'] as const) {
    it(`every text and UI pair meets its minimum (${direction} direction)`, () => {
      const failures = evaluate(pairs, direction)
        .filter((r) => !r.pass)
        .map((r) => `${r.fg} on ${r.bg}: ${r.ratio.toFixed(2)} < ${r.min} (${r.use})`);
      expect(failures).toEqual([]);
    });
  }

  it('documents combinations that must not be used (they really fail)', () => {
    const unexpectedlyPassing = evaluate(forbiddenPairs)
      .filter((r) => r.pass)
      .map((r) => `${r.fg} on ${r.bg}: ${r.ratio.toFixed(2)}`);
    expect(unexpectedlyPassing).toEqual([]);
  });

  it('keeps the brand colors in one place with the owner values', () => {
    const vars = parseBlock(readTokensCss(), ':root');
    expect(vars.get('--brand-light')).toBe('#a8d8ff');
    expect(vars.get('--brand-deep')).toBe('#5c0a24');
  });
});

describe('stylesheets', () => {
  const dir = __dirname;
  const files = readdirSync(dir).filter((f) => f.endsWith('.css'));

  it('only use the declared breakpoints', () => {
    const allowed = new Set<string>(Object.values(breakpoints));
    const used: string[] = [];
    for (const file of files) {
      const css = readFileSync(path.join(dir, file), 'utf8');
      for (const m of css.matchAll(/@media[^{]*\((?:min|max)-width:\s*([\d.]+em)\)/g)) {
        used.push(m[1] as string);
      }
    }
    expect(used.length).toBeGreaterThan(0);
    expect(used.filter((w) => !allowed.has(w))).toEqual([]);
  });

  it('keep raw hex colors out of component and base styles', () => {
    for (const file of files.filter((f) => f !== 'tokens.css')) {
      const css = readFileSync(path.join(dir, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      expect(css.match(/#[0-9a-f]{3,8}\b/gi) ?? [], file).toEqual([]);
    }
  });
});
