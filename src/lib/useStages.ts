import { useCallback, useEffect, useRef, useState } from 'react';

export type StageId = 'sketch' | 'design' | 'live';
export const STAGES: readonly StageId[] = ['sketch', 'design', 'live'];

const HOLD_SKETCH = 650;
const HOLD_DESIGN = 3400;

/**
 * The first screen's three states. It plays once by itself (sketch, design, live) and then belongs to the
 * visitor. Anything the visitor does first, a press on the switch, a scroll, the Tab key, ends the playing:
 * the page goes straight to its finished state, so nobody waits for it. With reduced motion it starts there.
 */
export function useStages() {
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [stage, setStage] = useState<StageId>(() => (still || window.location.hash || window.scrollY > 40 ? 'live' : 'sketch'));
  const playing = useRef(stage === 'sketch');

  useEffect(() => {
    if (!playing.current) return;
    const stop = () => {
      playing.current = false;
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
    const finish = () => {
      if (!playing.current) return;
      stop();
      setStage('live');
    };
    const a = window.setTimeout(() => playing.current && setStage('design'), HOLD_SKETCH);
    const b = window.setTimeout(finish, HOLD_SKETCH + HOLD_DESIGN);
    const onScroll = () => window.scrollY > 24 && finish();
    const onKey = (e: KeyboardEvent) => e.key === 'Tab' && finish();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const choose = useCallback((next: StageId) => {
    playing.current = false;
    setStage(next);
  }, []);

  return { stage, choose };
}
