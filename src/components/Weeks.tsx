import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

/** A project as a plan: one row per week, five days each, the studio's days in its colour and the client's in white. */
export function Weeks({ values }: { values: SiteValues }) {
  const weeks = values['weeks.items'];
  const n = weeks.length;
  if (!n) return null;
  return (
    <section id="weeks" className="weeks" aria-labelledby="weeks-title" style={{ '--n': n } as CSSProperties}>
      <div className="weeks__head">
        <h2 id="weeks-title" className="h">
          <Emphasis text={values['weeks.title']} />
        </h2>
        <p className="weeks__key">
          <span className="weeks__us">{values['weeks.us']}</span> <span className="weeks__you">{values['weeks.you']}</span>
        </p>
      </div>
      <ol role="list" className="weeks__plan">
        {weeks.map((w, i) => {
          const days = new Set((w.days.match(/[1-5]/g) ?? []).map(Number));
          return (
            <li key={`${i}-${w.name}`} className={`week${i + 1 > n * 0.6 ? ' week--late' : ''}`} style={{ '--i': i + 1 } as CSSProperties}>
              <div className="week__bar" aria-hidden="true">
                {DAYS.map((d, k) => (
                  <span key={d} className={days.has(k + 1) ? 'is-you' : undefined}>
                    {i === 0 && <small>{d}</small>}
                  </span>
                ))}
              </div>
              <div className="week__text">
                <h3>
                  <span className="sr-only">Week {i + 1}: </span>
                  {w.name}
                </h3>
                <p className="week__us">
                  <span className="sr-only">{values['weeks.us']}: </span>
                  {w.us}
                </p>
                <p className="week__you">
                  <span className="sr-only">{values['weeks.you']}: </span>
                  {w.you}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      {values['weeks.note'] && <p className="weeks__note">{values['weeks.note']}</p>}
    </section>
  );
}
