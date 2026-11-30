/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(import.meta.dirname, '..', 'tokens.css'), 'utf8');

type Rgb = [number, number, number];

function block(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  const end = css.indexOf('}', start);
  return css.slice(start, end);
}

function parse(blockText: string): Record<string, Rgb> {
  const out: Record<string, Rgb> = {};
  for (const m of blockText.matchAll(/--color-([\w-]+):\s*(\d+)\s+(\d+)\s+(\d+);/g)) {
    out[m[1] as string] = [Number(m[2]), Number(m[3]), Number(m[4])];
  }
  return out;
}

function luminance([r, g, b]: Rgb): number {
  const lin = (v: number): number => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const tailwindConfig = readFileSync(
  join(import.meta.dirname, '..', '..', '..', 'tailwind.config.ts'),
  'utf8',
);

function configAlpha(pattern: RegExp): number {
  const match = pattern.exec(tailwindConfig);
  if (!match?.[1]) throw new Error(`alpha not found for ${String(pattern)}`);
  return Number(match[1]);
}

function blend(fg: Rgb, bg: Rgb, alpha: number): Rgb {
  return [0, 1, 2].map((i) =>
    Math.round((fg[i] as number) * alpha + (bg[i] as number) * (1 - alpha)),
  ) as Rgb;
}

const AUTH_GLOW_ALPHA = configAlpha(/'gradient-glow':\s*'[^']*color-glow\) \/ ([\d.]+)\)/);
const HERO_GLOW_ALPHA = configAlpha(/'gradient-hero':\s*'[^']*color-glow\) \/ ([\d.]+)\)/);
const TINT_ALPHA = configAlpha(/'accent-tint':\s*'rgb\(var\(--color-accent\) \/ ([\d.]+)\)'/);

const dark = parse(block(':root'));
const light = { ...dark, ...parse(block(':root:not(.dark)')) };

const TEXT_TOKENS = [
  'text-primary',
  'text-secondary',
  'accent',
  'danger',
  'success',
  'warning',
  'pr-gold',
];
const SURFACES = ['bg', 'surface', 'surface-2', 'surface-3'];

describe.each([
  ['dark', dark],
  ['light', light],
])('%s theme contrast', (name, theme) => {
  for (const token of TEXT_TOKENS) {
    for (const surface of SURFACES) {
      it(`${token} on ${surface} is at least 4.5:1`, () => {
        const fg = theme[token];
        const bg = theme[surface];
        expect(fg).toBeDefined();
        expect(bg).toBeDefined();
        expect(ratio(fg as Rgb, bg as Rgb)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  for (const fill of ['accent', 'accent-2']) {
    it(`on-accent on ${fill} is at least 4.5:1`, () => {
      expect(ratio(theme['on-accent'] as Rgb, theme[fill] as Rgb)).toBeGreaterThanOrEqual(4.5);
    });
  }

  it('accent-2 is defined and differs from accent', () => {
    expect(theme['accent-2']).toBeDefined();
    expect(theme['accent-2']).not.toEqual(theme['accent']);
  });

  it('glow token is defined', () => {
    expect(theme['glow']).toBeDefined();
  });

  it('surfaces step in elevation order', () => {
    const lum = (key: string): number => luminance(theme[key] as Rgb);
    if (name === 'dark') {
      expect(lum('bg')).toBeLessThan(lum('surface'));
      expect(lum('surface')).toBeLessThan(lum('surface-2'));
      expect(lum('surface-2')).toBeLessThan(lum('surface-3'));
    } else {
      expect(lum('bg')).toBeLessThanOrEqual(lum('surface'));
      expect(lum('surface')).toBeGreaterThan(lum('surface-2'));
      expect(lum('surface-2')).toBeGreaterThan(lum('surface-3'));
    }
  });

  for (const text of ['text-primary', 'text-secondary']) {
    it(`${text} over the hero glow on surface is at least 4.5:1`, () => {
      const bg = blend(theme['glow'] as Rgb, theme['surface'] as Rgb, HERO_GLOW_ALPHA);
      expect(ratio(theme[text] as Rgb, bg)).toBeGreaterThanOrEqual(4.5);
    });

    it(`${text} over the auth glow on bg is at least 4.5:1`, () => {
      const bg = blend(theme['glow'] as Rgb, theme['bg'] as Rgb, AUTH_GLOW_ALPHA);
      expect(ratio(theme[text] as Rgb, bg)).toBeGreaterThanOrEqual(4.5);
    });
  }

  for (const text of ['text-primary', 'accent']) {
    for (const surface of ['surface', 'surface-2']) {
      it(`${text} over accent-tint on ${surface} is at least 4.5:1`, () => {
        const bg = blend(theme['accent'] as Rgb, theme[surface] as Rgb, TINT_ALPHA);
        expect(ratio(theme[text] as Rgb, bg)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  it('pr-gold stays distinct from accent', () => {
    expect(theme['pr-gold']).not.toEqual(theme['accent']);
  });
});
