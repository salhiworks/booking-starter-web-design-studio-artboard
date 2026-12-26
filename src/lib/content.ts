import { useEffect, useLayoutEffect, useState } from 'react';
import { createSiteContentStore, readSiteContentSnapshot } from '@profitstudio/booking-engine';
import type { SiteContentState } from '@profitstudio/booking-engine';
import { siteContent } from '../content/site';
import { engine } from './engine';
import { accentTones } from './accent';
import { nameLength } from './nameFit';

/** The owner's published content (or a draft for a signed-in admin with ?preview=draft). */
export const contentStore = createSiteContentStore(engine, siteContent, { snapshot: readSiteContentSnapshot() });

export type ContentState = SiteContentState<typeof siteContent>;
export type SiteValues = ContentState['values'];

/** Resolved site content: the snapshot/cache/defaults first, then the current published copy. */
export function useSiteContent(): ContentState {
  const [state, setState] = useState<ContentState>(() => contentStore.initial());

  useEffect(() => {
    let alive = true;
    void contentStore.load().then((next) => {
      if (alive) setState(next);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Brand values map onto the design's own CSS variables before paint, so a
  // returning visitor never sees the old colours flash. The accent's derived
  // tones (src/lib/accent.ts) follow it.
  const accent = state.values['brand.accent'];
  // A long name gets its own setting (site.css, [data-name]); a logo has no name to set.
  const nameFit = state.values['brand.logo'] ? undefined : nameLength(state.values['brand.wordmark']);
  const title = state.values['seo.title'];
  const description = state.values['seo.description'];
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (nameFit) root.dataset.name = nameFit;
    else delete root.dataset.name;
    const tones = accentTones(accent);
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--on-accent', tones.on);
    root.style.setProperty('--accent-ink', tones.ink);
    root.style.setProperty('--accent-light', tones.light);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [nameFit, accent, title, description]);

  return state;
}

/** True while the page still shows one of the starter's own AI-made pictures (never an owner's upload). */
export function showsBundledPictures(values: SiteValues): boolean {
  const isBundled = (v: unknown): boolean =>
    Array.isArray(v)
      ? v.some(isBundled)
      : !!v && typeof v === 'object' && ('src' in v ? String((v as { src: unknown }).src).startsWith('/photos/') : Object.values(v).some(isBundled));
  return Object.values(values).some(isBundled);
}
