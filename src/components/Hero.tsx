import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { Business, Service, SiteImage } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { bearing, HEADLINE_FONT, measure, twoLines } from '../lib/headline';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { useRock } from '../lib/useRock';
import { STAGES, useStages } from '../lib/useStages';
import { Emphasis } from './Emphasis';
import { DrawnHeader } from './Header';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** Where the pot's foot is in its picture, as fractions of the width and the height. */
const FOOT = { left: 0.332, right: 0.632, bottom: 0.984 };
const OBJECT_SIZES = '(max-width: 599px) 88vw, (max-width: 899px) 86vw, 50vw';

/** The object, as phrasing content so it can be drawn twice (the pot, and its lid on top). */
function Cutout({ image }: { image: SiteImage }) {
  const v = PHOTO_VARIANTS[image.src];
  const img = <img src={image.src} alt="" width={v?.width ?? image.width ?? 800} height={v?.height ?? image.height ?? 538} decoding="async" fetchPriority="high" draggable={false} />;
  if (!v) return img;
  return (
    <picture>
      <source type="image/avif" srcSet={v.avif} sizes={OBJECT_SIZES} />
      <source type="image/webp" srcSet={v.webp} sizes={OBJECT_SIZES} />
      {img}
    </picture>
  );
}

/**
 * The first screen: one page that is a sketch, then a design, then live. The page itself is always the same
 * markup at the size of the window; as a sketch and a design it lies smaller on the drawing table, and going
 * live it grows until it is the window (transform only). See useStages for how it plays.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const { stage, choose } = useStages();
  const { body, lid, poke } = useRock(FOOT);
  const object = values['hero.object'];
  const ownObject = Boolean(object && !PHOTO_VARIANTS[object.src]);
  const [a, b] = twoLines(values['hero.title']);
  const { row, fold } = measure([a, b]);
  // Letters that hang below the last line get their room, so they never touch the switch.
  const drop = /[gjpqyQç,;]/.test(b || a) ? 0.17 : 0;
  const locale = business?.locale ?? 'en-GB';
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const board = useRef<HTMLDivElement>(null);
  const pot = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0, pw: 0, ph: 0, gap: 0 });

  // Measured again once the typeface has arrived.
  const [, setFontReady] = useState(false);
  useEffect(() => {
    let alive = true;
    void document.fonts?.load(HEADLINE_FONT).then(() => alive && setFontReady(true));
    return () => {
      alive = false;
    };
  }, []);

  // The numbers on the drawing are real: the window's, the object's and the margin's.
  useEffect(() => {
    const read = () => {
      const el = board.current;
      const o = pot.current;
      if (!el || !o) return;
      const page = el.querySelector<HTMLElement>('.page');
      setSize({ w: el.offsetWidth, h: el.offsetHeight, pw: o.offsetWidth, ph: o.offsetHeight, gap: page ? Math.round(parseFloat(getComputedStyle(page).paddingLeft)) : 0 });
    };
    read();
    const ro = new ResizeObserver(read);
    if (board.current) ro.observe(board.current);
    if (pot.current) ro.observe(pot.current);
    return () => ro.disconnect();
  }, []);

  // Going live, the pot gets its first poke.
  const seen = useRef(stage);
  useEffect(() => {
    if (seen.current === stage) return;
    seen.current = stage;
    if (stage !== 'live') return;
    const t = window.setTimeout(() => poke(1, 0.75), 640);
    return () => window.clearTimeout(t);
  }, [stage, poke]);

  const pokeFrom = (e: PointerEvent<HTMLSpanElement>, force: number) => {
    if (stage !== 'live') return;
    const box = e.currentTarget.getBoundingClientRect();
    poke(e.clientX < box.left + box.width / 2 ? 1 : -1, force);
  };

  // Drawn inside the headline so that it stands on the letters of the second line, whatever the size and
  // however the line breaks. It holds no text: the measurements are printed by the stylesheet (data-n).
  const seat = object && (
    <span
      className="seat"
      ref={pot}
      aria-hidden="true"
      onPointerEnter={(e) => e.pointerType === 'mouse' && pokeFrom(e, 0.25)}
      onPointerDown={(e) => pokeFrom(e, 0.9)}
    >
      <span className={`pot${ownObject ? ' pot--plain' : ''}`} ref={body}>
        <span className="pot__body">
          <Cutout image={object} />
        </span>
        {!ownObject && (
          <span className="pot__lid" ref={lid}>
            <Cutout image={object} />
          </span>
        )}
      </span>
      <span className="seat__box">
        <i />
        <i />
        <i />
        <i />
        <b className="dim" data-n={`${size.pw} × ${size.ph}`} />
      </span>
      <span className="seat__floor" />
    </span>
  );

  const stages = values['hero.stages'];
  const at = STAGES.indexOf(stage);
  return (
    <section id="top" className="stage" data-stage={stage} aria-labelledby="hero-title" style={{ '--row': row, '--fold': fold, '--drop': drop } as CSSProperties}>
      <p className="stage__title" aria-hidden="true">
        <span>First screen</span>
        {size.w > 0 && (
          <span>
            {size.w} × {size.h}
          </span>
        )}
      </p>

      <div className="board" ref={board}>
        <div className="board__colour" />
        <DrawnHeader values={values} />
        <div className="page">
          <h1 id="hero-title" className="say">
            <span className="say__line" style={{ marginLeft: `${-bearing(a)}em` }}>
              <Emphasis text={a} />
              {!b && seat}
            </span>{' '}
            {b && (
              <span className="say__line say__line--b" style={{ marginLeft: `${-bearing(b)}em` }}>
                {seat}
                <Emphasis text={b} />
              </span>
            )}
          </h1>
          <p className="page__intro">{values['hero.intro']}</p>
          <div className="page__book">
            <a className="btn" href="#book" onClick={bookLink(onBook, service?.id)}>
              {values['hero.cta']}
            </a>
            {service && (
              <p>
                {service.name}
                <br />
                <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale).toLowerCase()}
              </p>
            )}
          </div>
          <div className="guides" aria-hidden="true">
            <span className="guides__left">
              <b className="dim" data-n={size.gap} />
            </span>
            <span className="guides__right">
              <b className="dim" data-n={size.gap} />
            </span>
          </div>
        </div>
        <span className="board__corners" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="stage__foot">
        <fieldset className="switch">
          <legend className="sr-only">See this page as a sketch, as a design, or live</legend>
          {STAGES.map((id, i) => (
            <label key={id} className="switch__stop">
              <input type="radio" name="stage" value={id} checked={stage === id} onChange={() => choose(id)} onClick={() => choose(id)} />
              <span>{stages[i]?.name ?? id}</span>
            </label>
          ))}
        </fieldset>
        <p className="stage__line">{stages[at]?.line}</p>
        <button type="button" className="stage__poke" onClick={() => poke(Math.random() < 0.5 ? 1 : -1, 0.8)} disabled={stage !== 'live'}>
          Nudge the pot
        </button>
      </div>
    </section>
  );
}
