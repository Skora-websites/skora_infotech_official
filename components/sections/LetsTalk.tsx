'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import Link from 'next/link';
import { Fragment, useRef, type ReactNode } from 'react';
import { ArrowRight } from '@/components/ui/icons';
import { useIsDesktop } from '@/components/ui/Motion';
import type { SiteSettings } from '@/lib/types';

type PillTone = 'filled' | 'glass';

type PillDef = {
  label: string;
  tone: PillTone;
  angle: number;
  offsetClass: string;
  floatDuration: number;
  floatDelay: number;
  icon: ReactNode;
};

type Token =
  | { type: 'word'; text: string; index: number }
  | {
    type: 'target';
    words: { text: string; index: number }[];
    pill: PillDef;
    triggerIndex: number;
  };

const PILL_STYLES: Record<PillTone, string> = {
  filled:
    'border border-[#2563eb] bg-[#2563eb] text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.65)]',
  glass:
    'border border-white/60 bg-white/20 text-white backdrop-blur-md shadow-[0_12px_28px_-6px_rgba(8,17,31,0.65)] [text-shadow:0_1px_3px_rgba(8,17,31,0.85)]',
};

const PILLS = {
  idea: {
    label: 'True partners',
    tone: 'filled' as const,
    angle: -6,
    offsetClass: '-top-[0.55em] -left-[0.05em] md:-top-[0.55em] md:-left-[0.9em]',
    floatDuration: 4.1,
    floatDelay: 0.15,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <circle cx="5.7" cy="5.5" r="2.2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="10.7" cy="6.2" r="1.8" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2.2 13c.4-2.1 1.8-3.2 3.5-3.2s3.1 1.1 3.5 3.2M9.8 10.2c1.5.2 2.7 1.1 3 2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  website: {
    label: 'Websites',
    tone: 'glass' as const,
    angle: 5,
    offsetClass: '-top-[0.58em] -right-[0.45em] md:-top-[0.55em] md:-right-[0.55em]',
    floatDuration: 3.8,
    floatDelay: 0,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.35" />
        <ellipse cx="8" cy="8" rx="2.7" ry="6.2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M2 8h12" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  customers: {
    label: 'Built for people',
    tone: 'filled' as const,
    angle: -5,
    offsetClass: '-top-[0.46em] -left-[0.05em] md:-top-[0.58em] md:-left-[0.35em]',
    floatDuration: 4.4,
    floatDelay: 0.5,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <path
          d="M8 13.4s-5-3.1-5-6.9A3.1 3.1 0 0 1 8 4.4a3.1 3.1 0 0 1 5 2.1c0 3.8-5 6.9-5 6.9Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  software: {
    label: 'Software',
    tone: 'glass' as const,
    angle: 6,
    offsetClass: '-top-[0.55em] -right-[0.1em] md:-top-[0.55em] md:-right-[0.45em]',
    floatDuration: 4.3,
    floatDelay: 0.4,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <path
          d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5M9 3.5 7 12.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  app: {
    label: 'Apps',
    tone: 'filled' as const,
    angle: -4,
    offsetClass: '-top-[0.58em] -right-[0.15em] md:-top-[0.58em] md:-right-[0.75em]',
    floatDuration: 3.6,
    floatDelay: 0.8,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <rect x="4.5" y="1.8" width="7" height="12.4" rx="1.5" stroke="currentColor" strokeWidth="1.35" />
        <path d="M7.2 11.8h1.6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    ),
  },
  everyDay: {
    label: 'Real care',
    tone: 'glass' as const,
    angle: -6,
    offsetClass: '-top-[0.55em] -left-[0.05em] md:-top-[0.58em] md:-left-[0.45em]',
    floatDuration: 4.2,
    floatDelay: 0.3,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <path d="M8 1.8 13 3.9v3.9c0 3.3-2.1 5.5-5 6.5-2.9-1-5-3.2-5-6.5V3.9L8 1.8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M5.7 8.1 7.3 9.7 10.5 6.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  marketing: {
    label: 'Marketing',
    tone: 'filled' as const,
    angle: 7,
    offsetClass: '-top-[0.55em] -right-[0.1em] md:-top-[0.52em] md:-right-[0.35em]',
    floatDuration: 4.5,
    floatDelay: 0.25,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <path d="M3.5 12.5 12.5 3.5M5.5 3.5h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  youFound: {
    label: 'Real talk',
    tone: 'glass' as const,
    angle: -5,
    offsetClass: '-top-[0.52em] -left-[0.05em] md:-top-[0.56em] md:-left-[0.55em]',
    floatDuration: 3.9,
    floatDelay: 0.7,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <path
          d="M2.5 4.2A1.7 1.7 0 0 1 4.2 2.5h7.6a1.7 1.7 0 0 1 1.7 1.7v5.3a1.7 1.7 0 0 1-1.7 1.7H6.6L3.2 13.7v-2.5h1"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  onTime: {
    label: 'On time',
    tone: 'filled' as const,
    angle: -4,
    offsetClass: '-top-[0.55em] -right-[0.15em] md:-top-[0.52em] md:-right-[0.55em]',
    floatDuration: 4.0,
    floatDelay: 0.6,
    icon: (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-[1em] w-[1em] shrink-0">
        <circle cx="8" cy="8.8" r="5.4" stroke="currentColor" strokeWidth="1.35" />
        <path d="M8 6v3l2 1.2M6.2 1.8h3.6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
} satisfies Record<string, PillDef>;

const STATEMENT_PARTS = [
  'Got', 'an',
  { pill: PILLS.idea, words: ['idea'] },
  'worth', 'building?', 'Whether', "it's", 'a',
  { pill: PILLS.website, words: ['website'] },
  'that', 'wins',
  { pill: PILLS.customers, words: ['customers,'] },
  { pill: PILLS.software, words: ['software'] },
  'that', 'runs', 'your', 'business,', 'an',
  { pill: PILLS.app, words: ['app'] },
  'people', 'open',
  { pill: PILLS.everyDay, words: ['every', 'day,'] },
  'or',
  { pill: PILLS.marketing, words: ['marketing'] },
  'that', 'gets', 'you', 'found,', 'tell', 'us', 'what', 'you', 'need.',
  { pill: PILLS.youFound, words: ["We'll"] },
  'build', 'it', 'in', 'the', 'open', 'and', 'ship', 'it',
  { pill: PILLS.onTime, words: ['on', 'time.'] },
] as const;

const { tokens: TOKENS, totalWords: TOTAL_WORDS } = (() => {
  let cursor = 0;
  const built: Token[] = [];
  for (const part of STATEMENT_PARTS) {
    if (typeof part === 'string') {
      built.push({ type: 'word', text: part, index: cursor++ });
    } else {
      const words = part.words.map((text) => ({ text, index: cursor++ }));
      built.push({
        type: 'target',
        words,
        pill: part.pill,
        triggerIndex: words[words.length - 1].index,
      });
    }
  }
  return { tokens: built, totalWords: cursor };
})();

function wordRange(index: number): [number, number] {
  const start = 0.04 + (index / TOTAL_WORDS) * 0.64;
  return [start, start + 0.08];
}

function PillSticker({ pill, reduce }: { pill: PillDef; reduce: boolean }) {
  return (
    <motion.span
      animate={reduce ? undefined : { y: [-4, 4, -4] }}
      transition={
        reduce
          ? undefined
          : { duration: pill.floatDuration, delay: pill.floatDelay, repeat: Infinity, ease: 'easeInOut' }
      }
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[var(--radius)] px-1.5 py-[2px] font-mono text-[7.5px] font-medium leading-none tracking-[0.03em] sm:text-[8.5px] md:gap-1.5 md:px-3 md:py-1 md:text-[clamp(0.7rem,1vw,0.95rem)] md:tracking-[0.04em] ${PILL_STYLES[pill.tone]}`}
    >
      {pill.icon}
      <span>{pill.label}</span>
    </motion.span>
  );
}

function ScrubWord({
  text,
  index,
  progress,
}: {
  text: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const range = wordRange(index);
  const opacity = useTransform(progress, range, [0.15, 1]);
  const filter = useTransform(progress, range, ['blur(8px)', 'blur(0px)']);

  return (
    <motion.span style={{ opacity, filter }} className="inline-block">
      {text}
    </motion.span>
  );
}

function ScrubSticker({
  pill,
  triggerIndex,
  progress,
}: {
  pill: PillDef;
  triggerIndex: number;
  progress: MotionValue<number>;
}) {
  const [, wordDone] = wordRange(triggerIndex);
  const start = wordDone;
  const end = Math.min(0.84, start + 0.09);
  const mid = start + (end - start) * 0.6;

  const opacity = useTransform(progress, [start, start + 0.025], [0, 1]);
  const scale = useTransform(progress, [start, mid, end], [0, 1.14, 1]);
  const rotate = useTransform(progress, [start, end], [0, pill.angle]);

  return (
    <motion.span
      aria-hidden="true"
      style={{ opacity, scale, rotate }}
      className={`pointer-events-none absolute z-10 origin-bottom-left ${pill.offsetClass}`}
    >
      <PillSticker pill={pill} reduce={false} />
    </motion.span>
  );
}

function EnterWord({ text, index, reduce }: { text: string; index: number; reduce: boolean }) {
  if (reduce) {
    return <span className="inline-block">{text}</span>;
  }

  return (
    <motion.span
      initial={{ opacity: 0.15, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.014, 0.5), ease: [0.2, 0.8, 0.2, 1] }}
      className="inline-block"
    >
      {text}
    </motion.span>
  );
}

function EnterSticker({
  pill,
  triggerIndex,
  reduce,
}: {
  pill: PillDef;
  triggerIndex: number;
  reduce: boolean;
}) {
  if (reduce) {
    return (
      <span
        aria-hidden="true"
        style={{ transform: `rotate(${pill.angle}deg)` }}
        className={`pointer-events-none absolute z-10 origin-bottom-left ${pill.offsetClass}`}
      >
        <PillSticker pill={pill} reduce />
      </span>
    );
  }

  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      whileInView={{ opacity: 1, scale: 1, rotate: pill.angle }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: Math.min(triggerIndex * 0.014 + 0.25, 0.72),
        ease: [0.34, 1.56, 0.64, 1],
      }}
      className={`pointer-events-none absolute z-10 origin-bottom-left ${pill.offsetClass}`}
    >
      <PillSticker pill={pill} reduce={false} />
    </motion.span>
  );
}

function Backdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-[0.28] [mask-image:radial-gradient(ellipse_at_center,#000_18%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute left-1/2 top-1/2 h-[min(32rem,100%)] w-[min(32rem,100%)] -translate-x-1/2 -translate-y-1/2 opacity-45"
      />
    </>
  );
}

function PinnedFooter({ progress, email }: { progress: MotionValue<number>; email: string }) {
  const opacity = useTransform(progress, [0.78, 0.94], [0, 1]);
  const y = useTransform(progress, [0.78, 0.94], [24, 0]);

  return (
    <motion.div style={{ opacity, y }} className="mt-10 flex flex-col items-center">
      <FooterLinks email={email} />
    </motion.div>
  );
}

function StatementContent({
  email,
  progress,
  reduce,
}: {
  email: string;
  progress: MotionValue<number> | null;
  reduce: boolean;
}) {
  return (
    <div className="container-x relative z-10 flex flex-col items-center text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#bfdbfe]/80 sm:text-[12px]">
        LET&apos;S TALK
      </p>

      <h2
        id="lets-talk-title"
        className="mx-auto mt-7 w-full max-w-[1100px] px-4 pt-4 font-display sm:px-6 md:px-0 text-[clamp(1.38rem,5.8vw,1.95rem)] font-extrabold uppercase leading-[1.72] tracking-[-0.025em] text-cloud [word-spacing:0.05em] md:text-[clamp(1.5rem,3.3vw,3.25rem)] md:leading-[1.52] md:tracking-[-0.045em] md:[word-spacing:0.03em]"
        style={{ fontStretch: '80%' }}
      >
        {TOKENS.map((token, idx) => (
          <Fragment key={idx}>
            {idx > 0 ? ' ' : null}
            {token.type === 'word' ? (
              <>
                {progress ? (
                  <ScrubWord text={token.text} index={token.index} progress={progress} />
                ) : (
                  <EnterWord text={token.text} index={token.index} reduce={reduce} />
                )}
                {idx < TOKENS.length - 1 && /[?.]$/.test(token.text) ? <br /> : null}
              </>
            ) : (
              <span className="relative inline-block">
                {token.words.map((w, wIdx) => (
                  <Fragment key={w.index}>
                    {wIdx > 0 ? ' ' : null}
                    {progress ? (
                      <ScrubWord text={w.text} index={w.index} progress={progress} />
                    ) : (
                      <EnterWord text={w.text} index={w.index} reduce={reduce} />
                    )}
                  </Fragment>
                ))}
                {progress ? (
                  <ScrubSticker pill={token.pill} triggerIndex={token.triggerIndex} progress={progress} />
                ) : (
                  <EnterSticker pill={token.pill} triggerIndex={token.triggerIndex} reduce={reduce} />
                )}
              </span>
            )}
          </Fragment>
        ))}
      </h2>

      {progress ? (
        <PinnedFooter progress={progress} email={email} />
      ) : (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-10 flex flex-col items-center"
        >
          <FooterLinks email={email} />
        </motion.div>
      )}
    </div>
  );
}

function FooterLinks({ email }: { email: string }) {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#bfdbfe]/80 sm:text-[12px]">
        Free discovery call · Reply within 24h · Fixed timelines
      </p>
      <Link href="/contact" className="btn btn-solid mt-6">
        Start a project
        <ArrowRight />
      </Link>
      <a
        href={`mailto:${email}`}
        className="mt-4 font-mono text-[12px] tracking-[0.04em] text-[#bfdbfe]/75 transition-colors hover:text-white"
      >
        {email}
      </a>
    </>
  );
}

function PinnedSection({ email }: { email: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section
      ref={ref}
      aria-labelledby="lets-talk-title"
      className="band-dark relative overflow-x-clip bg-ink text-cloud md:h-[200vh]"
    >
      <div className="sticky top-0 flex min-h-[100svh] items-center py-8 md:py-10">
        <Backdrop />
        <StatementContent email={email} progress={scrollYProgress} reduce={false} />
      </div>
    </section>
  );
}

export function LetsTalk({ settings }: { settings: SiteSettings }) {
  const reduce = Boolean(useReducedMotion());
  const isDesktop = useIsDesktop();
  const email = settings.email || 'hello@skorainfotech.com';

  if (isDesktop && !reduce) {
    return <PinnedSection email={email} />;
  }

  return (
    <section
      aria-labelledby="lets-talk-title"
      className="band-dark relative flex min-h-[100svh] items-center overflow-x-clip bg-ink py-10 text-cloud md:py-12"
    >
      <Backdrop />
      <StatementContent email={email} progress={null} reduce={reduce} />
    </section>
  );
}
