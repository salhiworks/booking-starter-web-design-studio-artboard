import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** Where the studio sits and when it answers: the week, the address, the phone and the email, all from the dashboard. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="where" aria-labelledby="visit-title">
      {photo && <Photo className="where__photo" image={photo} sizes="(max-width: 899px) 100vw, 46vw" />}
      <div className="where__text">
        <h2 id="visit-title" className="h">
          <Emphasis text={values['visit.title']} />
        </h2>
        <div className="where__facts">
          <div>
            <OpenStatus opening={opening} />
            <Hours business={business} opening={opening} onRetry={onRetry} />
          </div>
          <div>
            <Contact business={business} directions={false} />
            {values['visit.note'] && <p className="where__note">{values['visit.note']}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
