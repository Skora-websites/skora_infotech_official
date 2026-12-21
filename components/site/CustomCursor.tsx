'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useSyncExternalStore } from 'react';

type CursorState = {
  hidden: boolean;
  caption: string | null;
};

const IMPORTANT_SECTIONS: Array<[selector: string, caption: string]> = [
  ['section[aria-labelledby="lets-talk-title"]', 'Got an idea?'],
  ['section[aria-labelledby="work-title"]', 'Shipped work'],
  ['section[aria-labelledby="pricing-title"]', 'Clear pricing'],
  ['section[aria-labelledby="cta-title"]', 'Reply within 24h'],
];

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function useHasFinePointer() {
  return useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia('(pointer: fine) and (hover: hover)').matches,
    () => false,
  );
}

function resolveCursorState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return { hidden: false, caption: null };
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return { hidden: true, caption: null };
  }

  const tagged = target.closest<HTMLElement>('[data-cursor]');
  if (tagged?.dataset.cursor) {
    return { hidden: false, caption: tagged.dataset.cursor };
  }

  const action = target.closest('a, button, [role="button"]');
  if (action) {
    const href = action.getAttribute('href') ?? '';
    const text = action.textContent?.toLowerCase() ?? '';
    if (
      href.startsWith('/contact') ||
      action.getAttribute('type') === 'submit' ||
      text.includes('start a project')
    ) {
      return { hidden: false, caption: "Let's build it →" };
    }
    if (href.startsWith('/work/')) {
      return { hidden: false, caption: 'View case study →' };
    }
    if (href.startsWith('/services/')) {
      return { hidden: false, caption: 'Explore service →' };
    }
  }

  for (const [selector, caption] of IMPORTANT_SECTIONS) {
    if (target.closest(selector)) {
      return { hidden: false, caption };
    }
  }

  return { hidden: false, caption: null };
}

/**
 * Custom navy-themed pointer arrow with a hero-styled comment caption that
 * only appears inside important showcase/conversion sections and key CTAs.
 */
export function CustomCursor() {
  const pathname = usePathname();
  const finePointer = useHasFinePointer();
  const reduce = Boolean(useReducedMotion());
  const disabled = !finePointer || reduce || Boolean(pathname?.startsWith('/admin'));

  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [state, setState] = useState<CursorState>({ hidden: false, caption: null });

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const bubbleX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.35 });
  const bubbleY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (disabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      const next = resolveCursorState(e.target);
      setState((prev) =>
        prev.hidden === next.hidden && prev.caption === next.caption ? prev : next,
      );
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('blur', onLeave);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', onLeave);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [disabled, rawX, rawY]);

  if (disabled) return null;

  const showPointer = visible && !state.hidden;
  const showBubble = showPointer && Boolean(state.caption);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[110] overflow-hidden"
    >
      {/* Pointer arrow locked cleanly to the cursor hotspot */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{ opacity: showPointer ? 1 : 0, scale: pressed ? 0.86 : 1 }}
        transition={{ opacity: { duration: 0.14 }, scale: { duration: 0.12 } }}
        className="fixed left-0 top-0 -ml-1 -mt-1 origin-top-left"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow-[0_4px_10px_rgba(8,17,31,0.55)]"
        >
          <path
            d="M4.5 3.5 19 10.6l-6.2 2-2 6.2L4.5 3.5Z"
            fill="#08111f"
            stroke="#60a5fa"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Spring-trailed navy comment bubble shown only in important sections */}
      <motion.div
        style={{ x: bubbleX, y: bubbleY }}
        animate={{ opacity: showBubble ? 1 : 0, scale: showBubble ? (pressed ? 0.96 : 1) : 0.88 }}
        transition={{ opacity: { duration: 0.16 }, scale: { duration: 0.18 } }}
        className="fixed left-[18px] top-[18px] origin-top-left"
      >
        <div className="rounded-xl rounded-tl-[2px] border border-[#60a5fa]/35 bg-[#08111f]/95 px-3 py-1.5 shadow-[0_14px_30px_-8px_rgba(8,17,31,0.75)] backdrop-blur-md">
          <p className="font-mono text-[10.5px] font-medium leading-tight tracking-[0.04em] text-[#60a5fa]">
            @skora
          </p>
          <p className="mt-0.5 whitespace-nowrap font-body text-[12px] font-medium leading-tight text-cloud">
            {state.caption ?? ''}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
