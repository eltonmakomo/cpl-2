import { useEffect, useRef, useState } from 'react';

/** A short, once-per-mount reveal; assistive technology reads the final value. */
export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const element = useRef<HTMLElement>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let started = false;
    let observer: IntersectionObserver | undefined;
    const finish = () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      setCount(value);
    };
    const onMotionChange = () => { if (motion.matches) finish(); };
    motion.addEventListener('change', onMotionChange);

    if (motion.matches || !('IntersectionObserver' in window)) {
      finish();
    } else {
      observer = new IntersectionObserver((entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer?.disconnect();
        let start: number | undefined;
        const tick = (now: number) => {
          start ??= now;
          const progress = Math.min((now - start) / 1600, 1);
          setCount(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }, { threshold: 0.35 });
      if (element.current) observer.observe(element.current);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      motion.removeEventListener('change', onMotionChange);
    };
  }, [value]);

  return <strong ref={element} aria-label={`${value.toLocaleString('en-US')}${suffix}`} style={{ display: 'inline-block', fontVariantNumeric: 'tabular-nums' }}>{count.toLocaleString('en-US')}{suffix && <span aria-hidden="true">{suffix}</span>}</strong>;
}