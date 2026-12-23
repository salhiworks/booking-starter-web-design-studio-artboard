import type { Business } from '@profitstudio/booking-engine';
import { telHref } from '../../lib/contact';
import { SAMPLE_BUSINESS } from '../../lib/sample';
import type { Resource } from '../../lib/resource';

/** The business's address, phone, email and directions, from the dashboard. Unstyled: classes only. */
export function Contact({ business, directions = true }: { business: Resource<Business>; directions?: boolean }) {
  if (business.status === 'loading') return <span className="skeleton skeleton--row" />;
  if (business.status !== 'ready') return null;
  const { address, phone, email } = business.data.contact;
  return (
    <div className="contact">
      <address className="contact__lines">
        {address && <span className="contact__address">{address}</span>}
        {phone && (
          <a href={telHref(phone)}>
            <span className="sr-only">Phone: </span>
            {phone}
          </a>
        )}
        {email && (
          <a href={`mailto:${email}`}>
            <span className="sr-only">Email: </span>
            {email.split('@')[0]}@<wbr />
            {email.split('@')[1]}
          </a>
        )}
      </address>
      {directions && address && (
        <a
          className="contact__directions"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions<span className="sr-only"> (opens a map in a new tab)</span>
        </a>
      )}
      {SAMPLE_BUSINESS && <p className="contact__sample">Example details: this business is fictional.</p>}
    </div>
  );
}
