import { useCallback, useEffect, useRef } from 'react';

/** How a pot on a narrow foot behaves when somebody pokes it: a block rocking on its two edges. */
const PULL = 9.5; // rad/s², back towards standing
const LOSS = 0.74; // what is left of the speed after each knock on the table
const MAX = 1.9; // rad/s: a hard poke tips it about eleven degrees, and it never falls over

/**
 * Rocks an element on its own foot. `foot` is where the foot stands (fractions of the element's width and height).
 * The lid is a second element that hops a little at every knock. Transforms only; nothing runs at rest.
 */
export function useRock(foot: { left: number; right: number; bottom: number }) {
  const body = useRef<HTMLSpanElement>(null);
  const lid = useRef<HTMLSpanElement>(null);
  const s = useRef({ angle: 0, speed: 0, hop: 0, rise: 0, frame: 0, last: 0 });

  const draw = useCallback(() => {
    const el = body.current;
    if (!el) return;
    const { angle, hop } = s.current;
    const w = el.offsetWidth;
    const h = el.offsetHeight * foot.bottom;
    // Leaning right, it stands on the right edge of the foot; leaning left, on the left one.
    const px = (angle > 0 ? foot.right : foot.left) * w;
    el.style.transform = angle ? `translate(${px}px, ${h}px) rotate(${angle}rad) translate(${-px}px, ${-h}px)` : '';
    if (lid.current) lid.current.style.transform = hop || angle ? `translate(0, ${-hop * h}px) rotate(${-angle * 0.22}rad)` : '';
  }, [foot.left, foot.right, foot.bottom]);

  const tick = useCallback(
    function swing(now: number) {
      const p = s.current;
      let dt = Math.min(0.034, (now - p.last) / 1000 || 0.016);
      p.last = now;
      for (; dt > 0; dt -= 0.004) {
        const step = Math.min(dt, 0.004);
        const before = p.angle;
        if (p.angle !== 0) p.speed -= Math.sign(p.angle) * PULL * step;
        p.angle += p.speed * step;
        if (before !== 0 && Math.sign(p.angle) !== Math.sign(before)) {
          p.speed *= LOSS;
          p.rise = Math.max(p.rise, Math.abs(p.speed) * 0.115);
          if (Math.abs(p.speed) < 0.12) {
            p.speed = 0;
            p.angle = 0;
          }
        }
        p.rise -= 1.7 * step;
        p.hop = Math.max(0, p.hop + p.rise * step);
        if (p.hop === 0 && p.rise < 0) p.rise = 0;
      }
      draw();
      p.frame = p.angle || p.speed || p.hop ? requestAnimationFrame(swing) : 0;
    },
    [draw],
  );

  /** One poke: `towards` -1 (from the right) or 1 (from the left), `force` 0 to 1. */
  const poke = useCallback(
    (towards: -1 | 1, force = 0.6) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const p = s.current;
      p.speed = Math.max(-MAX, Math.min(MAX, p.speed + towards * (0.55 + force)));
      if (p.angle === 0) p.angle = towards * 0.0005;
      if (!p.frame) {
        p.last = performance.now();
        p.frame = requestAnimationFrame(tick);
      }
    },
    [tick],
  );

  useEffect(() => {
    const state = s.current;
    return () => {
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    };
  }, []);

  return { body, lid, poke };
}
