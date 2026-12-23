import { weekdayOf } from '@profitstudio/booking-engine';
import type { Business } from '@profitstudio/booking-engine';
import { weeklyRows } from '../../lib/hours';
import type { OpeningInfo } from '../../lib/useOpening';
import type { Resource } from '../../lib/resource';
import { Notice } from '../Notice';

/** "Open now · until 6:00 PM" from the real opening times, or nothing while unknown. */
export function OpenStatus({ opening }: { opening: OpeningInfo }) {
  if (!opening.status) return null;
  return (
    <p className="open-status" data-open={opening.status.open}>
      <span className="open-status__dot" aria-hidden="true" />
      {opening.status.text}
    </p>
  );
}

/** The week's hours (today marked and announced) and changes in the next two weeks. Unstyled: classes only. */
export function Hours({ business, opening, onRetry }: { business: Resource<Business>; opening: OpeningInfo; onRetry: () => void }) {
  if (business.status === 'loading') {
    return (
      <div aria-busy="true">
        <span className="skeleton skeleton--row" />
        <span className="skeleton skeleton--row" />
      </div>
    );
  }
  if (business.status === 'error') {
    if (business.error.code === 'NOT_CONFIGURED') return <p className="quiet-state">Opening hours will be listed here soon.</p>;
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>We couldn't load the hours just now.</p>
      </Notice>
    );
  }
  const b = business.data;
  const todayWeekday = opening.today ? weekdayOf(opening.today) : null;
  return (
    <>
      <dl className="hours">
        {weeklyRows(b.openingHours, b.locale).map((row) => {
          const isToday = todayWeekday !== null && row.weekdays.includes(todayWeekday);
          return (
            <div className={`hours__row${isToday ? ' is-today' : ''}`} key={row.label}>
              <dt>
                {row.label}
                {isToday && <span className="sr-only"> (today)</span>}
              </dt>
              <dd>{row.hours}</dd>
            </div>
          );
        })}
      </dl>
      {opening.changes.length > 0 && (
        <div className="hours-changes">
          <h4>Changes in the next two weeks</h4>
          <ul role="list">
            {opening.changes.map((change) => (
              <li key={change.date}>
                <span>{change.label}</span> <span>{change.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
