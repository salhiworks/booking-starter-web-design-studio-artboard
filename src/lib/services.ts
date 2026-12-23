import { formatMoney } from '@profitstudio/booking-engine';
import type { Service } from '@profitstudio/booking-engine';
import { GROUPS, OTHER_GROUP, WORDS } from '../content/words';

/**
 * The business's services, exactly as the engine lists them. The engine has no categories and no
 * per-service metadata, and a service's id is a database UUID this site cannot know when it is built, so
 * everything is read from the service's own data: its group from its NAME (GROUPS in src/content/words.ts),
 * who it suits from "Good for:" in its description, its length and its price. The site never invents one.
 */
const norm = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

export interface Group {
  id: string;
  label: string;
  services: Service[];
}

export const groupOf = (service: Pick<Service, 'name'>): string => GROUPS.find((g) => g.test.test(service.name))?.id ?? 'other';

/** The services in groups, page order; the owner's order within each. One unnamed group when nothing is configured. */
export function groups(services: readonly Service[]): Group[] {
  const out: Group[] = [];
  for (const g of GROUPS) {
    const list = services.filter((s) => groupOf(s) === g.id);
    if (list.length) out.push({ id: g.id, label: g.label, services: list });
  }
  const other = services.filter((s) => groupOf(s) === 'other');
  if (other.length) out.push({ id: 'other', label: out.length ? OTHER_GROUP : '', services: other });
  return out;
}

/** The same services as one list, in page order. */
export const ordered = (services: readonly Service[]): Service[] => groups(services).flatMap((g) => g.services);

/**
 * The service an owner's words point at: exactly that name, else a name containing those words from the
 * start of a word. Null when nothing matches — then the page shows no Book button for it.
 */
export function serviceFor(services: readonly Service[], words: string): Service | null {
  const want = norm(words);
  if (!want) return null;
  const list = ordered(services);
  const exact = list.find((s) => norm(s.name) === want);
  if (exact) return exact;
  const startOfWord = new RegExp(`(^| )${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
  return list.find((s) => startOfWord.test(norm(s.name))) ?? null;
}

export interface Described {
  lead: string;
  /** The part after "Good for:", or null. */
  goodFor: string | null;
}

const GOOD_FOR = /(?:^|[\s.])(?:good for|best for|ideal for)\s*:\s*/i;

/** "A calm first look. Good for: a first visit" → { lead: "A calm first look.", goodFor: "A first visit" }. */
export function splitDescription(description: string | null | undefined): Described {
  const text = (description ?? '').trim();
  const m = GOOD_FOR.exec(text);
  if (!m) return { lead: text, goodFor: null };
  const raw = text.slice(m.index + m[0].length).trim().replace(/\.$/, '');
  return {
    lead: text.slice(0, m.index + (m[0].startsWith('.') ? 1 : 0)).trim(),
    goodFor: raw ? raw[0].toUpperCase() + raw.slice(1) : null,
  };
}

/** "45 min", "1 h 30 min", "2 h" — straight from the engine. */
export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** The same, for screen readers. */
export function durationSpoken(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${minutes} minutes`;
  const hours = `${h} hour${h > 1 ? 's' : ''}`;
  return m ? `${hours} ${m} minutes` : hours;
}

type PriceInput = Pick<Service, 'priceCents' | 'priceFrom' | 'currency'>;

/** Whole amounts print without ".00" — "$65", not "$65.00". */
export const money = (cents: number, currency: string, locale: string) => formatMoney(cents, currency, locale).replace(/([.,])00(?!\d)/, '');

export interface PriceTerms {
  kind: 'free' | 'from' | 'fixed' | 'request';
  amount: string;
}

/** What the engine's price means: free (0), a starting price, a fixed price, or not shown (empty). */
export function priceTerms(service: PriceInput, locale: string): PriceTerms {
  if (service.priceCents === null) return { kind: 'request', amount: WORDS.askPrice };
  if (service.priceCents === 0) return { kind: 'free', amount: 'Free' };
  return { kind: service.priceFrom ? 'from' : 'fixed', amount: money(service.priceCents, service.currency, locale) };
}

/** One line: "$40", "from $65", "Free", "Ask us". */
export function priceLabel(service: PriceInput, locale: string): string {
  const t = priceTerms(service, locale);
  return t.kind === 'from' ? `from ${t.amount}` : t.amount;
}

/** The lowest priced service in a list, or null. */
export function cheapest(services: readonly Service[]): Service | null {
  const priced = services.filter((s) => s.priceCents !== null && s.priceCents > 0);
  priced.sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
  return priced[0] ?? null;
}
