'use client';

import { useEffect } from 'react';

/** The Framer original runs a smooth-scroll layer; this mirrors it with Lenis. */
export function SmoothScroll() {
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    let lenis: {
      raf: (time: number) => void;
      destroy: () => void;
      stop: () => void;
      start: () => void;
      scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void;
    } | null = null;
    let frame = 0;
    let cancelled = false;

    const lock = () => lenis?.stop();
    const unlock = () => lenis?.start();
    const restore = (event: Event) => {
      const y = (event as CustomEvent<number>).detail;
      lenis?.scrollTo(y, { immediate: true, force: true });
    };
    window.addEventListener('cf:lock', lock);
    window.addEventListener('cf:unlock', unlock);
    window.addEventListener('cf:restore', restore);

    import('lenis')
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, touchMultiplier: 1.6 });
        const raf = (time: number) => {
          lenis?.raf(time);
          frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);
      })
      .catch(() => {
        /* Smooth scrolling is progressive enhancement. */
      });

    return () => {
      cancelled = true;
      window.removeEventListener('cf:lock', lock);
      window.removeEventListener('cf:unlock', unlock);
      window.removeEventListener('cf:restore', restore);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
