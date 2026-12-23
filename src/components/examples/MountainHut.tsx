import { useState } from 'react';
import { Photo } from '../Photo';

const TEXT = {
  en: {
    say: ['The hut is open.', 'The soup is barley.'],
    facts: ['31 beds, six free tonight', 'Path dry to the saddle, snow above it', 'Dogs sleep in the woodshed, with a blanket'],
  },
  de: {
    say: ['Die Hütte ist offen.', 'Die Suppe ist Gerste.'],
    facts: ['31 Betten, sechs heute noch frei', 'Weg trocken bis zum Sattel, darüber Schnee', 'Hunde schlafen im Holzschuppen, mit Decke'],
  },
} as const;

/** Example two, a mountain hut that answers the two questions people ring about. Both languages really work. */
export function MountainHut() {
  const [lang, setLang] = useState<keyof typeof TEXT>('en');
  const t = TEXT[lang];
  return (
    <div className="hut">
      <Photo
        className="hut__photo"
        image={{ src: '/photos/hut-1500.webp', alt: 'A stone and timber mountain hut at dusk, two windows lit, smoke from the chimney, cloud coming down the rock face', width: 1500, height: 844 }}
        sizes="100vw"
        small={{ key: '/photos/hut-tall-800.webp', media: '(max-width: 767px)', sizes: '100vw' }}
      />
      <p className="hut__name">
        Krähenjoch Hut <span>2,140 m</span>
      </p>
      <div className="hut__lang" role="group" aria-label="Language of this example">
        {(['de', 'en'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr-only">{l === 'de' ? 'Deutsch' : 'English'}</span>
          </button>
        ))}
      </div>
      <div className="hut__text" lang={lang}>
        <p className="hut__say">
          <span>{t.say[0]}</span> <span>{t.say[1]}</span>
        </p>
        <ul className="hut__facts" role="list">
          {t.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
