import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'web-design-studio-artboard',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@studionudge.example',
  referencePrefix: 'SN',
  sampleNotes: [
    'We make guitar straps. The website still says we open at nine. We do not.',
    'We make jam, about forty jars at a time. holzloeffel-jam.example',
    'I will be calling from the van, so I may have to switch the camera off.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Jule Petersen', email: 'jule.petersen@example.com', phone: '030 555 0111' },
    { name: 'Emre Yildiz', email: 'emre.yildiz@example.com', phone: '030 555 0118' },
    { name: 'Marta Nowak', email: 'marta.nowak@example.com', phone: '030 555 0124' },
    { name: 'Tobias Reuter', email: 'tobias.reuter@example.com', phone: '030 555 0129' },
    { name: 'Aylin Demir', email: 'aylin.demir@example.com', phone: '030 555 0135' },
    { name: 'Greta Lindholm', email: 'greta.lindholm@example.com', phone: '030 555 0142' },
    { name: 'Kofi Asante', email: 'kofi.asante@example.com', phone: '030 555 0147' },
    { name: 'Hanne Brandt', email: 'hanne.brandt@example.com', phone: '030 555 0153' },
    { name: 'Luca Ferri', email: 'luca.ferri@example.com', phone: '030 555 0166' },
    { name: 'Nina Vogel', email: 'nina.vogel@example.com', phone: '030 555 0171' },
  ],
};
