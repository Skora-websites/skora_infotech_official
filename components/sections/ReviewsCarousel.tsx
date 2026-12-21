'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { EASE, Words } from '@/components/ui/Motion';
import type { Review, SiteSettings } from '@/lib/types';

export function ReviewsCarousel({ reviews, settings }: { reviews: Review[]; settings: SiteSettings }) {
  const [{ index, dir }, setSlide] = useState({ index: 0, dir: 1 });
  const reduce = useReducedMotion();
  const review = reviews[index];

  if (!review) return null;

  const go = (step: -1 | 1) => {
    setSlide((s) => ({ index: (s.index + step + reviews.length) % reviews.length, dir: step }));
  };

  const pick = (next: number) => {
    setSlide((s) => ({ index: next, dir: next > s.index ? 1 : -1 }));
  };

  return (
    <section className="light py-20 md:py-28" aria-labelledby="reviews-title">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-[var(--line-ink)] pt-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono text-muted">{settings.reviews_eyebrow}</p>
              <h2 id="reviews-title" className="h2 mt-4 max-w-[26rem]">
                <Words text={settings.reviews_title} />
              </h2>
            </div>
            <p className="lede max-w-[26rem]">{settings.reviews_intro}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="mono text-muted">
                <span className="text-ink">{String(index + 1).padStart(2, '0')}</span> /{' '}
                {String(reviews.length).padStart(2, '0')}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="btn btn-ghost !min-h-[34px] !px-2.5"
                  aria-label="Previous review"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="btn btn-ghost !min-h-[34px] !px-2.5"
                  aria-label="Next review"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>

            <ul className="mt-6 space-y-1">
              {reviews.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={i === index}
                    className={`group/tab relative flex w-full items-center gap-3 border-t border-[var(--line-ink)] py-2.5 pl-2 text-left transition-[color,padding] duration-300 last:border-b ${
                      i === index ? 'text-ink' : 'text-ink/60 hover:text-ink/85'
                    }`}
                  >
                    {i === index ? (
                      <motion.span
                        layoutId="review-tab"
                        className="absolute inset-y-0 left-0 w-[2px] bg-accent"
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    ) : null}
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full border font-mono text-[9px] transition-transform duration-300 group-hover/tab:scale-110 ${
                        i === index ? 'border-accent bg-accent text-ink' : 'border-[var(--line-ink-strong)]'
                      }`}
                    >
                      {item.initials}
                    </span>
                    <span className="text-[13px]">{item.author}</span>
                    <span className="mono ml-auto text-[9px]">{item.client}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={review.id}
            initial={reduce ? false : { opacity: 0, x: 30 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -30 * dir }}
            transition={{ duration: 0.45, ease: EASE }}
            className="border border-[var(--line-ink-strong)] bg-card"
          >
            <div className="flex items-center gap-2 border-b border-[var(--line-ink)] bg-ink/[0.03] px-4 py-2.5">
              <span className="font-mono text-[11px] text-ink/60">▤</span>
              <span className="mono text-[10px] text-ink/60">{review.filename}</span>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#2563eb]/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#2563eb]">
                <Check className="h-2.5 w-2.5" />
                Merged
              </span>
            </div>

            <div className="border-b border-[var(--line-ink)] px-4 py-3.5">
              <p className="text-[15px] font-semibold leading-snug text-ink">
                {review.pr_title}{' '}
                <span className="font-normal text-ink/45">#{review.pr_number}</span>
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-canvas font-mono text-[8px] text-body">
                  {review.initials}
                </span>
                <span className="text-[11px] font-medium text-ink/75">{review.author}</span>
                <span className="text-[11px] text-ink/60">{review.author_role} · {review.client}</span>
                <span className="text-[11px] text-ink/55">just now</span>
              </div>
            </div>

            <div className="border-b border-[var(--line-ink)] bg-[#eef3fb] px-4 py-3 font-mono text-[11px] leading-[1.9]">
              <p className="text-ink/55">
                @@ +1,3 @@ <span className="text-ink/50">reviews/{review.client.toLowerCase()}.md</span>
              </p>
              <p className="text-[#0e7a4a]">+client: {review.client}</p>
              <p className="text-[#0e7a4a]">+scope: {review.author_role} · product build</p>
              <p className="text-[#0e7a4a]">+status: merged</p>
            </div>

            <div className="px-4 py-5">
              <blockquote className="border-l-2 border-accent pl-4 text-[clamp(1.05rem,1.6vw,1.25rem)] leading-[1.45] text-ink/85">
                {review.quote}
              </blockquote>
            </div>

            <div className="flex items-center gap-2 border-t border-[var(--line-ink)] px-4 py-3">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0e7a4a]/10 text-[#0e7a4a]">
                <Check className="h-3 w-3" />
              </span>
              <span className="text-[11px] font-medium text-ink/70">Approved these changes</span>
              <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.08em] text-ink/55">
                {review.client}
              </span>
            </div>
          </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
