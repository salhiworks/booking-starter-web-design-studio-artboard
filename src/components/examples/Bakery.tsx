import { useState } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import { Photo } from '../Photo';

const alt = (what: string) => `Three wooden shelves against old cream tiles: ${what}`;
const HOURS: { at: string; image: SiteImage; left: string[]; say: string }[] = [
  {
    at: '7:00',
    image: { src: '/photos/shelf-full-800.webp', alt: alt('full of dark rye, seeded loaves and a heap of rolls'), width: 800, height: 1067 },
    left: ['Rye, plenty', 'Seeded, plenty', 'Rolls, still warm'],
    say: 'Come as you are.',
  },
  {
    at: '9:40',
    image: { src: '/photos/shelf-half-800.webp', alt: alt('three rye loaves, four seeded ones and nine rolls are left'), width: 800, height: 1067 },
    left: ['Rye, three', 'Seeded, four', 'Rolls, nine'],
    say: 'Finish your coffee later.',
  },
  {
    at: '12:10',
    image: { src: '/photos/shelf-empty-800.webp', alt: alt('empty, with crumbs, flour and a small brush'), width: 800, height: 1067 },
    left: ['Rye, gone', 'Seeded, gone', 'Rolls, gone'],
    say: 'We start again at half past six.',
  },
];

/** Example three, a bakery whose page is its shelf, at three times of one morning. On phones the clock turns it. */
export function Bakery() {
  const [now, setNow] = useState(0);
  return (
    <div className="bakery">
      <div className="bakery__clock" role="radiogroup" aria-label="Time of day in this example">
        {HOURS.map((h, i) => (
          <label key={h.at}>
            <input type="radio" name="bakery" checked={now === i} onChange={() => setNow(i)} />
            <span>{h.at}</span>
          </label>
        ))}
      </div>
      <div className="bakery__pages">
        {HOURS.map((h, i) => (
          <div className={`loaf${now === i ? ' is-now' : ''}`} key={h.at}>
            <p className="loaf__top">
              <span>Halb Sieben</span> <span>{h.at}</span>
            </p>
            <div className="loaf__shelf">
              <Photo image={h.image} sizes="(max-width: 767px) 92vw, 24vw" />
              <ul role="list">
                {h.left.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <p className="loaf__say">{h.say}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
