import { plainText } from './text';

/**
 * The headline is two lines with the object between them: the first sentence above, the rest below. A headline
 * of one sentence is divided at the word nearest its middle.
 */
export function twoLines(title: string): [string, string] {
  const t = title.trim();
  const m = /^(.+?[.!?…])\s+(\S.*)$/.exec(t);
  let pair: [string, string];
  if (m) pair = [m[1], m[2]];
  else {
    const words = t.split(/\s+/);
    let best = 1;
    for (let i = 1; i < words.length; i++) {
      const at = (n: number) => Math.abs(words.slice(0, n).join(' ').length - t.length / 2);
      if (at(i) < at(best)) best = i;
    }
    pair = words.length > 1 ? [words.slice(0, best).join(' '), words.slice(best).join(' ')] : [t, ''];
  }
  // An *emphasis* that the division cut in two is dropped rather than printed as an asterisk.
  return pair.map((s) => ((s.match(/\*/g)?.length ?? 0) % 2 ? s.replace(/\*/g, '') : s)) as [string, string];
}

/** Advance widths of the headline's typeface (Geist, weight 640), in hundredths of the type size. */
const ADVANCE: Record<string, number> = {};
for (const [w, chars] of Object.entries({
  20: "'", 23: ' ,.·', 24: '’', 25: '!', 27: 'i', 29: 'I', 30: 'l', 31: '():;', 32: 'j', 38: '"', 42: '-r', 43: 't', 44: '1f“”', 51: '/',
  54: '7', 56: 's', 57: '+z', 58: '?Zy', 59: 'LTacvàäç–', 60: 'Fehnuéèüñ', 61: 'oö', 62: '69EJY', 63: 'bdgpq', 64: '3kxß', 65: '248', 66: '5',
  67: 'PSX…', 68: 'K', 69: '&0R', 70: 'BUÜ', 71: 'D', 72: 'AHVÄ', 73: 'CG', 75: 'N', 76: 'Q', 77: 'OÖ', 82: '%', 84: 'w', 90: 'm', 91: 'M', 100: 'W',
}))
  for (const c of chars) ADVANCE[c] = Number(w);

/** The headline's typeface and letter spacing (site.css, .say). */
export const HEADLINE_FONT = "640 100px 'Geist Variable'";
const TRACKING = -6.2;

let pen: CanvasRenderingContext2D | null | undefined;
/** A line's width in hundredths of the type size: measured once the typeface is there, from the table until then. */
function advance(text: string): number {
  if (typeof document !== 'undefined' && document.fonts?.check(HEADLINE_FONT)) {
    pen ??= document.createElement('canvas').getContext('2d');
    if (pen) {
      pen.font = HEADLINE_FONT;
      return pen.measureText(text).width;
    }
  }
  return [...text].reduce((sum, c) => sum + (ADVANCE[c] ?? 66), 0);
}
const width = (text: string) => (advance(text) + text.length * TRACKING) / 100;

/**
 * How wide the headline is, in units of its own type size: the longer line on one row (wide screens), and the
 * longer row once each line is folded in two (phones). The stylesheet divides the space by it, so the type
 * always fills the width exactly, whatever the owner writes.
 */
export function measure(lines: readonly string[]): { row: number; fold: number } {
  const plain = lines.map(plainText).filter(Boolean);
  const folded = plain.map((line) => {
    const words = line.split(/\s+/);
    let best = Infinity;
    for (let i = 1; i < words.length; i++) best = Math.min(best, Math.max(width(words.slice(0, i).join(' ')), width(words.slice(i).join(' '))));
    return words.length > 1 ? best : width(line);
  });
  const safe = (em: number) => Math.round(em * 1004) / 1000; // a hair of air, so a rounding never wraps a word
  return { row: safe(Math.max(4, ...plain.map(width))), fold: safe(Math.max(2.5, ...folded)) };
}

const BEARING: Record<string, number> = {};
for (const [b, chars] of Object.entries({ 1: 'TX', 2: 'AÄVvwy7', 3: 'Z4', 4: 'CGOÖQWacdegoqst189', 5: 'JSfxz036', 6: 'UÜ25', 7: 'bhiklmnpru', 8: 'BDEFHIKLMNPR' }))
  for (const c of chars) BEARING[c] = Number(b);

/** The white space inside a line's first letter, in em: taken away so that both lines start exactly on the margin. */
export const bearing = (line: string): number => (BEARING[plainText(line)[0]] ?? 0) / 100;
