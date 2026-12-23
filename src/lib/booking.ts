import type { Business, Service } from '@profitstudio/booking-engine';
import { WORDS } from '../content/words';
import { engine } from './engine';
import type { Resource } from './resource';

/** Online booking is open: configured, loaded, switched on and with something to book. */
export function bookingReady(business: Resource<Business>, services: Resource<Service[]>): boolean {
  return (
    engine.mode !== 'unconfigured' &&
    business.status === 'ready' &&
    services.status === 'ready' &&
    business.data.policies.onlineBookingEnabled &&
    services.data.length > 0
  );
}

/** How the booking ends, in words that are always true: a request the owner confirms, or a confirmed booking. */
export function lastStep(autoConfirm: boolean): { title: string; text: string } {
  if (autoConfirm) {
    return {
      title: 'Confirm it’s you',
      text: __BOOKING_DEMO__ ? 'In this demo no email is sent: any 6 digits confirm it.' : 'We email you a 6-digit code. No account, no password.',
    };
  }
  return {
    title: 'Send your request',
    text: __BOOKING_DEMO__
      ? 'In this demo no email is sent: any 6 digits send it, and you confirm it yourself in the dashboard.'
      : `A 6-digit email code sends it, no account needed. ${WORDS.provider[0].toUpperCase()}${WORDS.provider.slice(1)} confirms by email.`,
  };
}
