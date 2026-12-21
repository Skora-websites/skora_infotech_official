'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { useIsDesktop } from '@/components/ui/Motion';

const PATH_MOTION = {
  initial: { pathLength: 0.3, opacity: 0.6 },
  animate: {
    pathLength: 1,
    opacity: [0.25, 0.65, 0.25],
    pathOffset: [0, 1, 0],
  },
} as Record<string, unknown>;

function FloatingPaths({
  position,
  animatePaths,
  isMobile,
  preserveAspectRatio = 'xMidYMid slice',
}: {
  position: number;
  animatePaths: boolean;
  isMobile: boolean;
  preserveAspectRatio?: string;
}) {
  // Mobile uses a taller viewBox centered on x=152 (where both curve fans weave)
  // and non-scaling hairline strokes so all 36 concentric strands read crisply.
  const viewBox = isMobile ? '-240 -220 784 780' : '0 0 696 316';

  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: isMobile ? 0.35 + i * 0.015 : 0.5 + i * 0.03,
    opacity: isMobile ? 0.065 + i * 0.016 : 0.04 + i * 0.015,
    duration: 20 + ((i * 7) % 10),
  }));

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg
        className="h-full w-full text-accent"
        viewBox={viewBox}
        fill="none"
        preserveAspectRatio={preserveAspectRatio}
      >
        <title>Background Paths</title>
        {paths.map((path) =>
          animatePaths && (!isMobile || path.id % 2 === 0) ? (
            <motion.path
              key={path.id}
              d={path.d}
              stroke="currentColor"
              strokeWidth={path.width}
              strokeOpacity={path.opacity}
              vectorEffect={isMobile ? 'non-scaling-stroke' : undefined}
              {...PATH_MOTION}
              transition={{
                duration: path.duration,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'linear',
              }}
            />
          ) : (
            <path
              key={path.id}
              d={path.d}
              stroke="currentColor"
              strokeWidth={path.width}
              strokeOpacity={path.opacity}
              vectorEffect={isMobile ? 'non-scaling-stroke' : undefined}
            />
          ),
        )}
      </svg>
    </div>
  );
}

export function BackgroundPathsLayer() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const inView = useInView(ref, { amount: 0.05 });
  const isDesktop = useIsDesktop();
  const animatePaths = !reduce && inView;
  const isMobile = !isDesktop;

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <FloatingPaths position={1} animatePaths={animatePaths} isMobile={isMobile} />
      <FloatingPaths position={-1} animatePaths={animatePaths} isMobile={isMobile} />
    </div>
  );
}
