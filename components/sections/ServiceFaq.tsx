'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from '@/components/ui/icons';
import { EASE } from '@/components/ui/Motion';
import type { ServiceFaqItem } from '@/db/content/service-faqs';

export function ServiceFaq({
  faqs,
  ctaLabel,
  serviceSlug,
}: {
  faqs: ServiceFaqItem[];
  ctaLabel: string;
  serviceSlug: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  if (!faqs.length) return null;

  return (
    <section className="band-dark bg-ink py-10 text-cloud md:py-14" aria-labelledby="service-faq-title">
      <div className="container-x">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono text-accent">[FAQ]</p>
            <h2 id="service-faq-title" className="mt-4 h3">
              Common questions
            </h2>
          </div>
          <p className="mono text-[10.5px] text-muted">{String(faqs.length).padStart(2, '0')} answers</p>
        </div>

        <div className="border-t border-[var(--line)]">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `service-faq-panel-${i}`;
            const num = `(${String(i + 1).padStart(2, '0')})`;

            return (
              <div key={item.question} className="border-b border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group flex w-full items-start gap-3 py-3.5 text-left sm:items-center sm:gap-6 md:py-4"
                >
                  <span className="mono w-9 shrink-0 pt-0.5 text-[10px] text-muted sm:w-12 sm:pt-0">
                    {num}
                  </span>

                  <span
                    className={`flex-1 font-body text-[15px] font-medium normal-case leading-[1.4] tracking-[-0.01em] transition-colors duration-300 md:text-[16.5px] ${
                      isOpen ? 'text-cloud' : 'text-cloud/80 group-hover:text-accent'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-[var(--radius)] border transition-colors duration-300 ${
                      isOpen
                        ? 'border-accent bg-accent text-ink'
                        : 'border-[var(--line-strong)] text-cloud/80 group-hover:border-accent group-hover:text-accent'
                    }`}
                  >
                    {isOpen ? <Minus /> : <Plus />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-4 pb-4 pl-12 pr-2 sm:pl-[72px] lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-8">
                        <p className="max-w-[38rem] text-[14.5px] leading-[1.65] text-cloud/75">
                          {item.answer}
                        </p>

                        <div className="flex flex-wrap gap-1.5 lg:justify-end">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[var(--radius)] border border-accent/40 bg-accent/15 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.06em] text-accent"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:mt-8">
          <Link href="/services" className="btn btn-ghost !min-h-[40px] !px-4 !text-[11px]">
            All services
            <ArrowUpRight />
          </Link>
          <Link href={`/contact?service=${serviceSlug}`} className="btn btn-solid !min-h-[40px] !px-4 !text-[11px]">
            {ctaLabel || 'Send us a brief'}
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
