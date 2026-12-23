import { Fragment } from 'react';

/** The owner's text with *asterisks* turned into this design's emphasis (CSS: `.em`). Text only, never HTML. */
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*([^*]+)\*/g).map((part, i) =>
        i % 2 === 1 ? (
          <em className="em" key={i}>
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
