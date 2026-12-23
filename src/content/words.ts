/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the studio',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the designer',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the studio',
  /** Finishes "Times shown in Central European Time, …". */
  zone: 'the time in Berlin',
  /** One booking, singular and plural, and with its article. */
  booking: 'call',
  bookings: 'calls',
  aBooking: 'a call',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Call', title: 'Choose your call' },
    time: { label: 'Day and time', title: 'Choose a day and time' },
    details: { label: 'Your details', title: 'Who are we calling?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'By invoice afterwards, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before anything begins',
  freeNote: 'Nothing to pay, nothing to sign',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only used if the video call won’t start.',
  notesLabel: 'What do you make?',
  notesHint: 'One line is plenty. Add your website’s address if you have one, but no passwords.',

  /** Buttons. */
  confirmButton: 'Confirm my call',
  requestButton: 'Send my request',
  againButton: 'Book another call',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the studio looks at your request',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the studio',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/review|check|afternoon/i.test(serviceName)) return 'The studio emails you a link for the video call. Have your website open on a phone as well, if you can.';
  return 'The studio emails you a link for the video call. You don’t need to prepare anything.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'meet', label: 'To meet', test: /hello|project call|first call|intro/i },
  { id: 'work', label: 'To get something done', test: /review|afternoon|check|day|workshop/i },
];
export const OTHER_GROUP = 'Also';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'card',
  picker: 'rows',
};
