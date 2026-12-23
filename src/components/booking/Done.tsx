import type { RefObject } from 'react';
import { WORDS, afterBooking } from '../../content/words';
import { formatClockTime, formatDate, timeZoneLabel } from '@profitstudio/booking-engine';
import type { BookingConfirmation, Business } from '@profitstudio/booking-engine';
import { ContactInstead } from './ContactInstead';
import { INACTIVE_TITLE, answerOf, inactiveNext } from '../../lib/bookingStatus';

export type Outcome =
  | { kind: 'booked'; confirmation: BookingConfirmation; email: string }
  | { kind: 'preview' }
  | { kind: 'limit' };

interface DoneProps {
  outcome: Outcome;
  business: Business;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onAgain: () => void;
}

/** Shown only after verifyBooking answered ok: true — or, honestly, after PREVIEW_MODE. */
export function Done({ outcome, business, headingRef, onAgain }: DoneProps) {
  if (outcome.kind === 'preview') {
    return (
      <div className="done done--preview">
        <h2 className="step-title" tabIndex={-1} ref={headingRef} data-step-heading="">
          Preview: nothing was saved
        </h2>
        <p>
          This site is running on sample data, so no email was sent and nothing was booked. Once the booking system is connected, visitors see
          their confirmation here.
        </p>
        <button type="button" className="button button--quiet" onClick={onAgain}>
          Start again
        </button>
      </div>
    );
  }

  if (outcome.kind === 'limit') {
    return (
      <div className="done">
        <h2 className="step-title" tabIndex={-1} ref={headingRef} data-step-heading="">
          You already have {WORDS.bookings} booked with us
        </h2>
        <ContactInstead
          business={business}
          title="Let’s find a time together"
          text={`This email address already has as many upcoming ${WORDS.bookings} as we can hold online, so we couldn’t add another and the time was released. Call or email ${WORDS.contact} and we’ll gladly help.`}
        />
      </div>
    );
  }

  const { confirmation, email } = outcome;
  // Only 'confirmed' is booked and only 'pending' is a request; the flow never brings anything else here.
  const answer = answerOf(confirmation);
  if (answer === 'inactive') {
    return (
      <div className="done">
        <h2 className="step-title" tabIndex={-1} ref={headingRef} data-step-heading="">
          {INACTIVE_TITLE}
        </h2>
        <ContactInstead business={business} title="Contact us" text={inactiveNext(confirmation.reference)} />
        <button type="button" className="button button--quiet" onClick={onAgain}>
          Choose a new time
        </button>
      </div>
    );
  }
  const pending = answer === 'pending';
  const { locale } = business;
  const note = afterBooking(confirmation.serviceName, pending);
  return (
    <div className="done">
      <p className="done__mark" aria-hidden="true" />
      <h2 className="step-title" tabIndex={-1} ref={headingRef} data-step-heading="">
        {pending ? 'Request received. We’ll check the calendar and confirm the time shortly.' : `Your ${WORDS.booking} is booked.`}
      </h2>
      <p>
        {__BOOKING_DEMO__ ? (
          // Live Demo build only: no email exists to promise.
          <>
            This is a demo, so no email is sent.{' '}
            {pending ? `Your request is waiting in the demo dashboard. Confirm it there as ${WORDS.demoRole}.` : `Your ${WORDS.booking} is in the demo dashboard.`}{' '}
            <a href="/admin/#bookings">Open the demo dashboard</a>
          </>
        ) : pending ? (
          `We’re holding the time for you ${WORDS.requestReview}. We’ll email ${email} as soon as it’s confirmed.`
        ) : (
          `A confirmation is on its way to ${email}.`
        )}
      </p>
      {note && <p className="done__note">{note}</p>}
      <dl className="done__details">
        <div>
          <dt>{WORDS.steps.service.label}</dt>
          <dd>{confirmation.serviceName}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{formatDate(confirmation.date, locale, { weekday: 'long', month: 'long', day: 'numeric' })}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>
            {formatClockTime(confirmation.time, locale)}{' '}
            <span className="summary__zone">{timeZoneLabel(confirmation.timezone, locale)}</span>
          </dd>
        </div>
        <div>
          <dt>Reference</dt>
          <dd className="done__reference">{confirmation.reference}</dd>
        </div>
      </dl>
      <button type="button" className="button button--quiet" onClick={onAgain}>
        {WORDS.againButton}
      </button>
    </div>
  );
}
