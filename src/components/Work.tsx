import type { ReactNode } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Bakery } from './examples/Bakery';
import { MountainHut } from './examples/MountainHut';
import { TeaShop } from './examples/TeaShop';
import { Photo } from './Photo';

/**
 * Three example websites, built as real pages inside this one, for companies that do not exist: each says so
 * next to its name. The owner's own project picture replaces an example, and its label goes with it.
 */
export function Work({ values }: { values: SiteValues }) {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="work__head">
        <h2 id="work-title" className="h">
          <Emphasis text={values['work.title']} />
        </h2>
        {values['work.intro'] && <p className="lead">{values['work.intro']}</p>}
      </div>
      <Example kind="tea" name={values['work.a.name']} note={values['work.a.note']} tag={values['work.tag']} own={values['work.a.picture']}>
        <TeaShop />
      </Example>
      <Example kind="hut" name={values['work.b.name']} note={values['work.b.note']} tag={values['work.tag']} own={values['work.b.picture']}>
        <MountainHut />
      </Example>
      <Example kind="bakery" name={values['work.c.name']} note={values['work.c.note']} tag={values['work.tag']} own={values['work.c.picture']}>
        <Bakery />
      </Example>
    </section>
  );
}

function Example({ kind, name, note, tag, own, children }: { kind: string; name: string; note: string; tag: string; own: SiteImage | null; children: ReactNode }) {
  return (
    <article className={`ex ex--${kind}`}>
      <div className="ex__head">
        <h3>{name}</h3>
        {!own && tag && <p className="ex__tag">{tag}</p>}
      </div>
      <div className="ex__page">{own ? <Photo className="ex__own" image={own} sizes="96vw" /> : children}</div>
      {note && <p className="ex__note">{note}</p>}
    </article>
  );
}
