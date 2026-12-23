/**
 * This website's identity — the ONE place for its name, time zone and the placeholder contact details shown in
 * preview mode (`npm run dev` without Supabase). Everything the owner manages (services, prices, hours, real
 * contact details, text and pictures) lives in the dashboard at /admin/.
 */
export const SITE = {
  /** The business name. The dashboard's Business page overrides it once connected. */
  name: 'Studio Nudge',
  /** IANA time zone of the business. */
  timezone: 'Europe/Berlin',
  /** Fictional contact details for preview mode only. */
  previewContact: {
    email: 'hello@studionudge.example',
    phone: '+49 30 5550 0164',
    address: 'Online, from Weserstrasse 58, Berlin',
  },
};
