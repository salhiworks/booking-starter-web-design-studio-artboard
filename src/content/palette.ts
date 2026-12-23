/**
 * The three surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time):
 * the darkest PALE surface that carries small accent text, the DARK surface that carries it, and the two
 * text colours a filled accent button may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#e6e6e3',
  dark: '#101010',
  onAccent: ['#101010', '#ffffff'],
} as const;
