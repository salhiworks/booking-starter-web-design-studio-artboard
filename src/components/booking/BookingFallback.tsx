import type { Business, Service } from '@profitstudio/booking-engine';
import { WORDS } from '../../content/words';
import type { Resource } from '../../lib/resource';
import { engine } from '../../lib/engine';
import { Notice } from '../Notice';
import { ContactInstead } from './ContactInstead';

interface BookingFallbackProps {
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
}

/**
 * What #book shows while online booking is NOT possible (still loading, switched off, nothing to book, not set
 * up, a load problem): the reason and how to book instead. Every Book button on the page lands on #book then.
 * Renders nothing once booking is open (bookingReady in src/lib/booking.ts).
 */
export function BookingFallback({ business, services, onRetry }: BookingFallbackProps) {
  const notConfigured =
    engine.mode === 'unconfigured' ||
    (business.status === 'error' && business.error.code === 'NOT_CONFIGURED') ||
    (services.status === 'error' && services.error.code === 'NOT_CONFIGURED');
  if (notConfigured) {
    return (
      <ContactInstead
        business={business.status === 'ready' ? business.data : null}
        title="Online booking is not available yet"
        text={`We’re setting up online booking. In the meantime, please call or email ${WORDS.contact} to book ${WORDS.aBooking}.`}
      />
    );
  }

  if (business.status === 'loading' || services.status === 'loading') {
    return (
      <div className="book__loading" aria-busy="true">
        <p className="sr-only" role="status">
          Loading…
        </p>
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
        <span className="skeleton skeleton--row" aria-hidden="true" />
      </div>
    );
  }

  const failed = business.status === 'error' ? business.error : services.status === 'error' ? services.error : null;
  if (failed) {
    if (failed.code === 'SCHEMA_MISSING' || failed.code === 'SCHEMA_INCOMPATIBLE') {
      return (
        <ContactInstead
          business={business.status === 'ready' ? business.data : null}
          title="Online booking is temporarily unavailable"
          text={`Please call or email ${WORDS.contact} and we’ll find you a time.`}
        />
      );
    }
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>{failed.code === 'NETWORK' ? "We couldn’t reach the booking system. Please check your connection." : "We couldn’t load the booking calendar just now."}</p>
      </Notice>
    );
  }

  if (business.status !== 'ready' || services.status !== 'ready') return null;

  if (!business.data.policies.onlineBookingEnabled) {
    return (
      <ContactInstead
        business={business.data}
        title="Book by phone or email for now"
        text={`Online booking is switched off at the moment. Call or email ${WORDS.contact} and we’ll find you a time.`}
      />
    );
  }

  if (services.data.length === 0) {
    return (
      <ContactInstead
        business={business.data}
        title="Online booking opens soon"
        text={`Nothing is listed for online booking yet. Call or email ${WORDS.contact} and we’ll find you a time.`}
      />
    );
  }

  return null;
}
