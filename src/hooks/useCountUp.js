import { useEffect, useRef, useState } from 'react';

// Animates a number from its previous value to the new one
export default function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    const from = current.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    let start;
    const tick = (time) => {
      start ??= time;
      const p = reduced ? 1 : Math.min((time - start) / duration, 1);
      current.current = from + (target - from) * (1 - Math.pow(1 - p, 3));
      setValue(current.current);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}
