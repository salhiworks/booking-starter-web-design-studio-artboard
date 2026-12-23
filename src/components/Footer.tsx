import type { CSSProperties } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { measure } from '../lib/headline';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';
import { Wordmark } from './Wordmark';

const YEAR = new Date().getFullYear();

/** The way back up, the small print, and the name across the whole width, its last letter still out of line. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="foot">
      <div className="foot__top">
        {values['footer.tagline'] && <p className="foot__line">{values['footer.tagline']}</p>}
        <nav aria-label="Footer">
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="#book" onClick={bookLink(onBook)}>
                {values['hero.cta']}
              </a>
            </li>
          </ul>
        </nav>
        <div className="foot__small">
          <p>
            © {YEAR} {name}
          </p>
          <a href="/admin/">Owner login</a>
          <Disclosure values={values} />
        </div>
      </div>
      <a className="foot__name" href="#top" aria-label="Back to the top" style={{ '--row': measure([values['brand.wordmark']]).row } as CSSProperties}>
        <Wordmark values={values} />
      </a>
    </footer>
  );
}
