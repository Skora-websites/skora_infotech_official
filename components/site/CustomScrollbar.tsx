'use client';

import { motion, useMotionValue } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useIsDesktop } from '@/components/ui/Motion';

const TRACK_INSET_PX = 8;
const MIN_THUMB_PX = 40;

export function CustomScrollbar() {
  const pathname = usePathname();
  const isDesktop = useIsDesktop();
  const isAdminRoute = pathname?.startsWith('/admin') ?? false;
  const enabled = isDesktop && !isAdminRoute;

  const thumbY = useMotionValue(0);
  const thumbHeight = useMotionValue(0);
  const thumbOpacity = useMotionValue(0);

  const metricsRef = useRef({
    maxScroll: 0,
    trackH: 0,
    thumbH: 0,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove('has-custom-scrollbar');
      thumbOpacity.set(0);
      return;
    }

    root.classList.add('has-custom-scrollbar');

    const updateMetrics = () => {
      const viewH = window.innerHeight;
      const docH = root.scrollHeight;
      const maxScroll = Math.max(0, docH - viewH);
      const trackH = Math.max(0, viewH - TRACK_INSET_PX * 2);

      if (maxScroll <= 1 || trackH <= 0) {
        metricsRef.current = { maxScroll: 0, trackH, thumbH: 0 };
        thumbHeight.set(0);
        thumbOpacity.set(0);
        return;
      }

      const ratio = viewH / docH;
      const tH = Math.max(MIN_THUMB_PX, Math.min(trackH, Math.round(trackH * ratio)));
      const travel = Math.max(1, trackH - tH);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      metricsRef.current = { maxScroll, trackH, thumbH: tH };
      thumbHeight.set(tH);
      thumbY.set(progress * travel);
      thumbOpacity.set(1);
    };

    updateMetrics();

    window.addEventListener('scroll', updateMetrics, { passive: true });
    window.addEventListener('resize', updateMetrics, { passive: true });

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(root);
    if (document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      root.classList.remove('has-custom-scrollbar');
      window.removeEventListener('scroll', updateMetrics);
      window.removeEventListener('resize', updateMetrics);
      resizeObserver.disconnect();
    };
  }, [enabled, pathname, thumbHeight, thumbOpacity, thumbY]);

  if (!enabled) {
    return null;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();

    const startClientY = e.clientY;
    const startScrollY = window.scrollY;

    const onMove = (moveEvent: PointerEvent) => {
      const { maxScroll, trackH, thumbH } = metricsRef.current;
      const travel = Math.max(1, trackH - thumbH);
      if (maxScroll <= 0) return;

      const deltaY = moveEvent.clientY - startClientY;
      const nextScroll = startScrollY + (deltaY / travel) * maxScroll;
      const clamped = Math.min(maxScroll, Math.max(0, nextScroll));
      window.dispatchEvent(new CustomEvent('cf:restore', { detail: clamped }));
      window.scrollTo({ top: clamped, behavior: 'instant' as ScrollBehavior });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  return (
    <div
      aria-hidden="true"
      className="custom-scrollbar pointer-events-none fixed right-[3px] top-2 bottom-2 z-[95] w-[6px] bg-transparent"
    >
      <motion.div
        style={{
          y: thumbY,
          height: thumbHeight,
          opacity: thumbOpacity,
        }}
        onPointerDown={handlePointerDown}
        className="pointer-events-auto relative w-full touch-none select-none rounded-[1px] bg-[#2563eb]/80 ring-1 ring-[#93c5fd]/35 transition-colors duration-150 hover:bg-[#2563eb] active:bg-[#1d4ed8] before:absolute before:inset-y-0 before:-left-1.5 before:right-0 before:content-['']"
      />
    </div>
  );
}
