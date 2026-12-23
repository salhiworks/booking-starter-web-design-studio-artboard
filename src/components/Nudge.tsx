import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

type Knob = 'size' | 'space' | 'width';
type Settings = Record<Knob, number>;

/** Where it stops bothering you, and what each side of that feels like, from far too little to far too much. */
const KNOBS: { id: Knob; label: string; at: number; words: [string, string, string, string, string] }[] = [
  { id: 'size', label: 'Size', at: 56, words: ['mumbling', 'a bit shy', 'just right', 'a bit loud', 'shouting'] },
  { id: 'space', label: 'Space', at: 44, words: ['holding its breath', 'a bit tight', 'just right', 'a bit loose', 'drifting apart'] },
  { id: 'width', label: 'Width', at: 58, words: ['a bus ticket', 'a bit narrow', 'just right', 'a bit wide', 'a motorway'] },
];
const NEAR = 9;
const HURRY: Settings = { size: 12, space: 6, width: 100 };
const RIGHT = Object.fromEntries(KNOBS.map((k) => [k.id, k.at])) as Settings;

const feel = (value: number, at: number): number => {
  const off = value - at;
  if (Math.abs(off) <= NEAR) return 2;
  if (off < 0) return off < -NEAR * 2.6 ? 0 : 1;
  return off > NEAR * 2.6 ? 4 : 3;
};
const between = (from: number, to: number) => Math.round(from + Math.random() * (to - from));

interface NudgeProps {
  values: SiteValues;
  services: Resource<Service[]>;
  onBook: StartBooking;
}

/** The studio's work in one minute: a notice made in a hurry, and three sliders to put it right. */
export function Nudge({ values, services, onBook }: NudgeProps) {
  const [set, setSet] = useState<Settings>(HURRY);
  const [held, setHeld] = useState<Knob | null>(null);
  const frame = useRef(0);
  const paper = useRef<HTMLDivElement>(null);
  const right = KNOBS.every((k) => feel(set[k.id], k.at) === 2);
  const service = services.status === 'ready' ? serviceFor(services.data, values['try.service']) : null;

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  /** Moves all three at once, or sets them down directly when motion is not wanted. */
  const slideTo = (to: Settings) => {
    cancelAnimationFrame(frame.current);
    setHeld(null);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setSet(to);
    const from = set;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      const e = 1 - (1 - t) ** 3;
      setSet({ size: from.size + (to.size - from.size) * e, space: from.space + (to.space - from.space) * e, width: from.width + (to.width - from.width) * e });
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  const worse = () =>
    slideTo({
      size: Math.random() < 0.5 ? between(0, 18) : between(88, 100),
      space: Math.random() < 0.5 ? between(0, 10) : between(84, 100),
      width: Math.random() < 0.4 ? between(4, 22) : between(92, 100),
    });

  // The measurement next to the thing being moved is read from the notice itself.
  useLayoutEffect(() => {
    const el = paper.current;
    if (!el || !held) return;
    const box = el.querySelector<HTMLElement>('.sheet-of-paper__block');
    const title = el.querySelector<HTMLElement>('.sheet-of-paper__title');
    const text = el.querySelector<HTMLElement>('.sheet-of-paper__text');
    const mark = el.querySelector<HTMLElement>('.sheet-of-paper__mark .dim');
    if (!box || !title || !text || !mark) return;
    const n = held === 'size' ? parseFloat(getComputedStyle(title).fontSize) : held === 'width' ? box.offsetWidth : text.offsetTop - title.offsetTop - title.offsetHeight;
    mark.dataset.n = String(Math.round(n));
  }, [set, held]);

  return (
    <section id="nudge" className="try" aria-labelledby="try-title">
      <h2 id="try-title" className="h">
        <Emphasis text={values['try.title']} />
      </h2>
      <div className="try__side">
        <p className="lead">{values['try.intro']}</p>
        <div className="knobs">
          {KNOBS.map((k) => {
            const f = feel(set[k.id], k.at);
            return (
              <div className="knob" key={k.id}>
                <label htmlFor={`knob-${k.id}`}>{k.label}</label>
                <span className={`knob__feel${f === 2 ? ' is-right' : ''}`} aria-hidden="true">
                  {k.words[f]}
                </span>
                <input
                  id={`knob-${k.id}`}
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(set[k.id])}
                  aria-valuetext={k.words[f]}
                  onPointerDown={() => setHeld(k.id)}
                  onKeyDown={() => setHeld(k.id)}
                  onChange={(e) => {
                    cancelAnimationFrame(frame.current);
                    setHeld(k.id);
                    const value = Number(e.currentTarget.value);
                    setSet((s) => ({ ...s, [k.id]: value }));
                  }}
                />
              </div>
            );
          })}
        </div>
        <p className="try__buttons">
          <button type="button" onClick={() => slideTo(RIGHT)}>
            Show me
          </button>
          <button type="button" onClick={worse}>
            Make it worse
          </button>
        </p>
        <div className="try__done" data-on={right || undefined} role="status">
          {right && (
            <>
              <p>{values['try.done']}</p>
              {service && (
                <a className="btn" href="#book" onClick={bookLink(onBook, service.id)}>
                  Book {/^[aeiou]/i.test(service.name) ? 'an' : 'a'} {service.name}
                </a>
              )}
            </>
          )}
        </div>
      </div>
      <div className="try__table">
        <div
          className="sheet-of-paper"
          ref={paper}
          data-held={held ?? undefined}
          style={{ '--size': set.size / 100, '--space': set.space / 100, '--width': set.width / 100 } as CSSProperties}
        >
          <div className="sheet-of-paper__block">
            <p className="sheet-of-paper__title">{values['try.notice.title']}</p>
            <p className="sheet-of-paper__text">{values['try.notice.text']}</p>
            {values['try.notice.foot'] && <p className="sheet-of-paper__foot">{values['try.notice.foot']}</p>}
            <span className="sheet-of-paper__mark" aria-hidden="true">
              <b className="dim" />
            </span>
          </div>
        </div>
      </div>
      {values['try.photo'] && <Photo className="try__photo" image={values['try.photo']} sizes="100vw" />}
    </section>
  );
}
