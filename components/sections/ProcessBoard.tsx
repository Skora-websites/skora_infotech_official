'use client';

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { RollingNumber } from '@/components/ui/NumberFlow';
import { EASE, Words } from '@/components/ui/Motion';
import type { ProcessStep, SiteSettings } from '@/lib/types';

export function ProcessBoard({
  steps,
  settings,
}: {
  steps: ProcessStep[];
  settings: SiteSettings;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [week, setWeek] = useState(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    setWeek(Math.min(8, Math.max(1, Math.ceil(value * 8))));
  });

  const activeIndex = Math.min(steps.length - 1, Math.floor((week - 1) / 2));

  return (
    <section
      ref={ref}
      className="light relative py-14 lg:h-[300vh] lg:py-0"
      aria-labelledby="process-title"
    >
      <div className="lg:sticky lg:top-[62px] lg:flex lg:h-[calc(100svh-62px)] lg:items-center lg:overflow-hidden">
        <div className="container-x w-full py-6">
          <div className="flex flex-col gap-4 border-b border-[var(--line-ink)] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono text-muted">{settings.process_eyebrow}</p>
              <h2 id="process-title" className="mt-2 font-display text-[clamp(1.5rem,2.8vw,2.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em]">
                <Words text={settings.process_title} stagger={0.04} />
              </h2>
            </div>
            <div className="flex items-end gap-3">
              <p className="mono pb-1.5 text-muted">Week</p>
              <p className="mono text-[clamp(1.8rem,3vw,2.6rem)] leading-none">
                <RollingNumber value={week} pad={2} />
                <span className="text-muted"> / 08</span>
              </p>
            </div>
          </div>

          <p className="mt-3 max-w-[44rem] text-[13px] text-ink/55">{settings.process_intro}</p>

          <div className="mt-4 h-px w-full bg-[var(--line-ink)]">
            <motion.div
              className="h-px origin-left bg-accent"
              animate={{ scaleX: week / 8 }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const active = i === activeIndex;
              return (
                <div
                  key={step.id}
                  onClick={() => setWeek(i * 2 + 1)}
                  className={`border p-3 transition-colors duration-500 ${
                    active ? 'border-ink/40 bg-ink/[0.04]' : 'border-[var(--line-ink)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`mono text-[10px] ${active ? 'text-accent' : 'text-muted'}`}>
                        {step.number} {step.title}
                      </p>
                      <p className="mt-1 font-display text-[13px] font-semibold italic tracking-[-0.01em] text-ink/65">
                        {step.week_range}
                      </p>
                    </div>
                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-colors ${
                        active ? 'bg-accent' : 'bg-ink/20'
                      }`}
                    />
                  </div>

                  <p className="mt-2 text-[11.5px] leading-snug text-ink/55">{step.summary}</p>

                  <ul className="mt-3 space-y-1.5">
                    {step.tickets.map((ticket, t) => (
                      <motion.li
                        key={ticket.id}
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: t * 0.07, ease: EASE }}
                        className="flex items-baseline gap-2 border border-[var(--line-ink)] bg-cloud px-2 py-1.5 transition-colors duration-300 hover:border-ink/30"
                      >
                        <span className="mono text-[9px] text-muted">{ticket.code}</span>
                        <span className="text-[11px] leading-tight text-ink/80">{ticket.title}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {active ? (
                    <motion.div
                      layoutId={reduce ? undefined : 'cf-ticket'}
                      className="mt-2 border border-accent bg-accent px-2 py-2 text-ink"
                      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="mono text-[9px]">CF-107</span>
                        <span className="mono text-[9px]">{step.title.toUpperCase()}</span>
                      </div>
                      <p className="mt-1 text-[11.5px] font-semibold leading-tight">Your product</p>
                      <p className="mono mt-0.5 text-[9px] opacity-70">MVP · v1.0</p>
                    </motion.div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
