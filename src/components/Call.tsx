import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** What a call is like: what the studio asks, and straight answers to what people ask the studio. */
export function Call({ values }: { values: SiteValues }) {
  const photo = values['call.photo'];
  return (
    <section id="call" className="call" aria-labelledby="call-title">
      {photo && <Photo className="call__photo" image={photo} sizes="100vw" />}
      <div className="call__head">
        <h2 id="call-title" className="h">
          <Emphasis text={values['call.title']} />
        </h2>
        {values['call.intro'] && <p className="lead">{values['call.intro']}</p>}
      </div>
      <div className="call__talk">
        <div className="call__asks">
          <h3>{values['call.asks.title']}</h3>
          <ul role="list">
            {values['call.asks'].map((a) => (
              <li key={a.text}>{a.text}</li>
            ))}
          </ul>
        </div>
        <div className="call__answers">
          <h3>{values['call.answers.title']}</h3>
          <dl>
            {values['call.answers'].map((a) => (
              <div key={a.q}>
                <dt>{a.q}</dt>
                <dd>{a.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
