'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useSyncExternalStore, type ReactNode } from 'react';

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia('(min-width: 768px)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

/** Matches Tailwind's `md:` breakpoint (`>= 768px`), defaulting to `false` on SSR. */
export function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia('(min-width: 768px)').matches,
    () => false,
  );
}


/** Shared easing: long, settling, no bounce. */
export const EASE = [0.16, 1, 0.3, 1] as const;

function Line({
  children,
  index,
  delay,
  stagger,
  shown,
  immediate,
}: {
  children: ReactNode;
  index: number;
  delay: number;
  stagger: number;
  shown: boolean;
  immediate: boolean;
}) {
  return (
    <span className="block overflow-hidden pb-[0.12em] [margin-bottom:-0.12em]">
      <motion.span
        className="block will-change-transform"
        initial={{ y: '115%' }}
        animate={immediate || shown ? { y: '0%' } : { y: '115%' }}
        transition={{ duration: 1, delay: delay + index * stagger, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Heading lines that rise out of a mask. Pass one entry per deliberate line.
 */
export function MaskText({
  lines,
  className,
  delay = 0,
  stagger = 0.1,
  immediate = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  // Observe the un-clipped wrapper. Watching the translated lines themselves
  // never intersects: their own overflow-hidden mask clips them to nothing.
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useInView(ref, { once: true, margin: '-6% 0px -6% 0px' });

  if (reduce) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {lines.map((line, i) => (
        <Line key={i} index={i} delay={delay} stagger={stagger} shown={shown} immediate={immediate}>
          {line}
        </Line>
      ))}
    </span>
  );
}

/**
 * Word-by-word mask reveal for headings that wrap to unknown line counts.
 */
export function Words({
  text,
  className,
  delay = 0,
  stagger = 0.035,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  // Observe the wrapper, not the words: each word starts translated below its
  // own overflow-hidden mask, so the word itself never intersects the viewport
  // and whileInView would never fire.
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useInView(ref, { once: true, margin: '-6% 0px -6% 0px' });

  if (reduce) return <span className={className}>{text}</span>;

  return (
    <span ref={ref} className={className}>
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em] [margin-bottom:-0.08em]">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '110%' }}
            animate={shown ? { y: '0%' } : { y: '110%' }}
            transition={{ duration: 0.95, delay: delay + i * stagger, ease: EASE }}
          >
            {word}
            {i < text.split(' ').length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
