import { useState } from 'react';
import { Photo } from '../Photo';

const POTS = [
  { n: '1', who: 'just you', line: '300 ml. One good cup, and the rest of the chapter.' },
  { n: '2', who: 'you two', line: '600 ml. A cup each, then the argument about the rest.' },
  { n: '4', who: 'the table', line: '1.2 litres. Four cups, and nobody has to get up twice.' },
  { n: '8', who: 'the street', line: '2.4 litres. Lift it with both hands. Sit down first.' },
];

/** Example one, a teapot shop that sells by the number of people. The four sizes really work. */
export function TeaShop() {
  const [pick, setPick] = useState(3);
  return (
    <div className="tea" data-pick={pick}>
      <Photo
        className="tea__photo"
        image={{ src: '/photos/pots-row-1400.webp', alt: 'Four handmade teapots on a shelf in order of size: white, yellow, green and red', width: 1400, height: 788 }}
        sizes="(max-width: 767px) 210vw, 96vw"
      />
      <p className="tea__name">Kessel &amp; Kind</p>
      <p className="tea__menu" aria-hidden="true">
        <span>Teapots</span> <span>Cups</span> <span>Repairs</span>
      </p>
      <p className="tea__say" id="tea-say">
        How many are coming?
      </p>
      <p className="tea__line" aria-live="polite">
        {POTS[pick].line}
      </p>
      <div className="tea__pick" role="radiogroup" aria-labelledby="tea-say">
        {POTS.map((p, i) => (
          <label key={p.n}>
            <input type="radio" name="tea" checked={pick === i} onChange={() => setPick(i)} />
            <span>
              <b>{p.n}</b> {p.who}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
