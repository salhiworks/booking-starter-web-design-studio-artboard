import { useState, type CSSProperties, type FormEvent } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { measure } from '../lib/headline';
import type { Resource } from '../lib/resource';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * #book: the headline of the first screen again, with a gap in it. What the visitor types becomes the first line
 * of the booking note, and the page shows that line before anything opens. Leaving the gap empty is fine.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const [made, setMade] = useState('');
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  const thing = made.replace(/\s+/g, ' ').trim().replace(/[.!]+$/, '');
  const note = thing ? `${values['book.note']} ${thing}.` : '';
  const { row, fold } = measure([`${values['book.before']} ${values['book.example']}.`, values['book.after']]);
  const start = (event: FormEvent) => {
    event.preventDefault();
    onBook(null, note || undefined);
  };
  return (
    <section id="book" className="ask" aria-labelledby="book-title">
      <div className="ask__head">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready && values['book.intro'] && <p>{values['book.intro']}</p>}
      </div>
      {ready ? (
        <form className="ask__form" onSubmit={start}>
          <p className="ask__say" style={{ '--row': row, '--fold': fold } as CSSProperties}>
            <label htmlFor="ask-made">{values['book.before']}</label>{' '}
            <span className="ask__gap" data-text={made || values['book.example']}>
              <input id="ask-made" type="text" size={1} value={made} maxLength={40} placeholder={values['book.example']} autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" aria-describedby="ask-note" onChange={(e) => setMade(e.currentTarget.value)} />
            </span>
            <span className="ask__stop">.</span> <span className="ask__after">{values['book.after']}</span>
          </p>
          <div className="ask__go">
            <button type="submit" className="btn">
              {values['hero.cta']}
            </button>
            <p id="ask-note" className="ask__note" aria-live="polite">
              {note ? <>Your note to us will start with “{note}”</> : 'You can leave the gap empty and just pick a time.'}
            </p>
            {last && <p>{last.text}</p>}
          </div>
        </form>
      ) : (
        <BookingFallback business={business} services={services} onRetry={onRetry} />
      )}
    </section>
  );
}
