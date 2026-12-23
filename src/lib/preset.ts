import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one video call for one company with one designer. Mornings are for making, so the
 * hours are afternoons: that is also why a "Design Afternoon" never starts in the morning.
 */
export const sitePreset = {
  id: 'web-design-studio',
  label: 'Web Design Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'call', bookings: 'calls' },
  previewBusiness: {
    name: 'Sample Studio',
    currency: 'EUR',
    locale: 'en-GB',
    contact: { email: 'hello@example.com', phone: '+49 30 5550 0164', address: 'Online, from Weserstrasse 58, Berlin' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 720,
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '13:00', end: '18:00' },
    { weekday: 2, start: '13:00', end: '18:00' },
    { weekday: 3, start: '13:00', end: '18:00' },
    { weekday: 4, start: '13:00', end: '18:00' },
    { weekday: 5, start: '13:00', end: '16:30' },
    { weekday: 6, start: '10:00', end: '12:30' },
  ],
  services: [
    {
      name: 'Say Hello',
      description: 'You tell us what you make, we tell you whether we’re any use to you. Good for: anyone who isn’t sure yet',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Project Call',
      description: 'What the site has to do, what you already have, and what it would take. Afterwards you get a plan and one price in writing. Good for: a new website, or an old one past saving',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Website Review',
      description: 'We go through your website together, on screen, and you leave with a list, the important things first. Good for: a site that’s nearly right',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 12000,
      priceFrom: false,
    },
    {
      name: 'Design Afternoon',
      description: 'One page, one afternoon, both of us looking at the same screen. We change things while you watch. Good for: one page that has to work harder',
      durationMinutes: 180,
      bufferAfterMinutes: 15,
      priceCents: 48000,
      priceFrom: false,
    },
    {
      name: 'Launch Check',
      description: 'Phones, forms, links, speed, spelling. We try to break it before your customers do. Good for: a site somebody else built',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 12000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
