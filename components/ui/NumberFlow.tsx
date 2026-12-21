'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/** One rolling odometer digit column. */
function Digit({ value, className }: { value: number; className?: string }) {
  return (
    <span
      className={`relative inline-flex h-[1em] w-[0.58em] shrink-0 overflow-hidden align-middle leading-none ${className ?? ''}`}
      aria-hidden="true"
    >
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        animate={{ y: `-${value * 10}%` }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="flex h-[1em] w-full items-center justify-center leading-none">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Digits roll vertically whenever `value` changes. */
export function RollingNumber({
  value,
  prefix = '',
  suffix = '',
  className,
  pad = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  pad?: number;
}) {
  const formatted =
    pad > 0
      ? String(Math.round(value)).padStart(pad, '0')
      : Math.round(value).toLocaleString('en-US');
  return (
    <span className={`tnum inline-flex items-center leading-none ${className ?? ''}`}>
      {prefix ? (
        <span aria-hidden="true" className="inline-flex h-[1em] items-center whitespace-pre leading-none">
          {prefix}
        </span>
      ) : null}
      <span className="inline-flex items-center leading-none">
        {formatted.split('').map((char, i) =>
          /\d/.test(char) ? (
            <Digit key={`${i}-${formatted.length}`} value={Number(char)} />
          ) : (
            <span
              key={`${i}-sep`}
              aria-hidden="true"
              className="inline-flex h-[1em] items-center leading-none"
            >
              {char}
            </span>
          ),
        )}
      </span>
      <span className="sr-only">
        {prefix}
        {formatted}
        {suffix}
      </span>
      {suffix ? (
        <span aria-hidden="true" className="inline-flex h-[1em] items-center whitespace-pre leading-none">
          {suffix}
        </span>
      ) : null}
    </span>
  );
}

/** Counts up from zero once the element scrolls into view. */
export function CountUp({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
  duration = 1.6,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value, duration]);

  const shown = reduce ? value : display;

  if (decimals > 0) {
    const [whole, fraction] = shown.toFixed(decimals).split('.');
    return (
      <span ref={ref} className={`tnum inline-flex items-center leading-none ${className ?? ''}`}>
        {prefix ? (
          <span aria-hidden="true" className="inline-flex h-[1em] items-center whitespace-pre leading-none">
            {prefix}
          </span>
        ) : null}
        <RollingNumber value={Number(whole)} />
        <span aria-hidden="true" className="inline-flex h-[1em] items-center leading-none">
          .
        </span>
        {fraction.split('').map((d, i) => (
          <Digit key={`frac-${i}`} value={Number(d)} />
        ))}
        {suffix ? (
          <span aria-hidden="true" className="inline-flex h-[1em] items-center whitespace-pre leading-none">
            {suffix}
          </span>
        ) : null}
        <span className="sr-only">
          {prefix}
          {value.toFixed(decimals)}
          {suffix}
        </span>
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      <RollingNumber value={shown} prefix={prefix} suffix={suffix} />
    </span>
  );
}
