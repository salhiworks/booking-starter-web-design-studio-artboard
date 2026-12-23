import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';
import { Wordmark } from './Wordmark';

/** The name, the sections and Book, at the top of every screen; on phones the sections open under it. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader(24);
  const book = bookLink(onBook);
  return (
    <header className={`top${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="bar">
        <a className="bar__name" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`} onClick={() => setOpen(false)}>
          <Wordmark values={values} />
        </a>
        <nav className="bar__nav" aria-label="Sections">
          <ul role="list">
            {NAV.filter((item) => item.header !== false).map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className="bar__book"
          href="#book"
          onClick={(e) => {
            setOpen(false);
            book(e);
          }}
        >
          {values['hero.cta']}
        </a>
        <button type="button" className="bar__menu" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
          <span className="bar__lines" aria-hidden="true" />
          <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
        </button>
      </div>
      <nav id="phone-menu" className="menu" aria-label="Sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/** The same bar drawn inside the artboard while it is a sketch or a design. A picture of the header, nothing to press. */
export function DrawnHeader({ values }: { values: SiteValues }) {
  return (
    <div className="bar bar--drawn" aria-hidden="true">
      <span className="bar__name">
        <Wordmark values={values} />
      </span>
      <span className="bar__nav">
        <span className="bar__items">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <span key={item.href}>{item.label}</span>
          ))}
        </span>
      </span>
      <span className="bar__book">{values['hero.cta']}</span>
      <span className="bar__menu">
        <span className="bar__lines" />
      </span>
    </div>
  );
}
