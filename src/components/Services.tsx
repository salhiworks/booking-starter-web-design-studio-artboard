import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groups, priceTerms, splitDescription } from '../lib/services';
import { Corners } from './Corners';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The engine's services: the calls for getting to know each other on the studio's colour, the paid ones as a list. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-GB';
  return (
    <section id="services" className="offers" aria-labelledby="services-title">
      <div className="offers__head">
        <h2 id="services-title" className="h">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.note'] && <p className="lead">{values['services.note']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load this list just now.</p>
        </Notice>
      )}
      {services.status === 'ready' && (
        <div className="offers__groups">
          {groups(services.data).map((g) => (
            <div key={g.id} className={`offers__group offers__group--${g.id}`}>
              {g.label && <h3>{g.label}</h3>}
              <ul role="list">
                {g.services.map((s) => (
                  <Offer key={s.id} service={s} locale={locale} onBook={onBook} named={Boolean(g.label)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function Offer({ service, locale, onBook, named }: { service: Service; locale: string; onBook: StartBooking; named: boolean }) {
  const { lead, goodFor } = splitDescription(service.description);
  const price = priceTerms(service, locale);
  const Name = named ? 'h4' : 'h3';
  return (
    <li className="offer">
      <Corners label={durationLabel(service.durationMinutes)} />
      <Name className="offer__name">{service.name}</Name>
      <p className="offer__terms">
        <span className="offer__price">
          {price.kind === 'from' && <small>from </small>}
          {price.amount}
        </span>{' '}
        <span className="offer__time">
          <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
          <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
        </span>
      </p>
      <div className="offer__text">
        {lead && <p>{lead}</p>}
        {goodFor && <p className="offer__for">For {goodFor[0].toLowerCase() + goodFor.slice(1)}.</p>}
      </div>
      <a className="btn offer__book" href="#book" onClick={bookLink(onBook, service.id)}>
        Book<span className="sr-only"> {service.name}</span>
      </a>
    </li>
  );
}
