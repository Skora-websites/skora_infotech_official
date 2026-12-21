'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight } from '@/components/ui/icons';
import { FilterTabs } from '@/components/ui/FilterTabs';
import type { CaseStudy } from '@/lib/types';

export function WorkGrid({ cases }: { cases: CaseStudy[] }) {
  const [filter, setFilter] = useState('All');
  const reduce = useReducedMotion();

  const industries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of cases) counts.set(item.industry, (counts.get(item.industry) ?? 0) + 1);
    return [{ label: 'All', count: cases.length }, ...Array.from(counts, ([label, count]) => ({ label, count }))];
  }, [cases]);

  const visible = filter === 'All' ? cases : cases.filter((item) => item.industry === filter);

  return (
    <section className="bg-canvas py-16 md:py-20">
      <div className="container-x">
        <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <FilterTabs
            options={industries}
            value={filter}
            onChange={setFilter}
            label="Filter case studies by industry"
          />
          <p className="mono text-muted">
            <span className="text-body">{String(visible.length).padStart(2, '0')}</span>{' '}
            {visible.length === 1 ? 'case' : 'cases'}
          </p>
        </div>

        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.article
                key={item.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="group border border-[var(--line)]"
              >
                <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5">
                  <p className="mono text-muted">
                    <span className="text-body/80">{item.client}</span> · {item.industry} · {item.type}
                  </p>
                  <span className="mono text-[9px] text-accent">{item.number}</span>
                </div>
                <Link href={`/work/${item.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={item.cover_image}
                    alt={`${item.client}: ${item.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-4">
                  <h2 className="font-display text-[clamp(1.2rem,1.9vw,1.55rem)] font-semibold uppercase leading-[1.04] tracking-[-0.03em]">
                    <Link href={`/work/${item.slug}`}>{item.title}</Link>
                  </h2>
                  <p className="mt-3 max-w-[30rem] text-[13px] leading-relaxed text-body/65">{item.body.excerpt}</p>
                  <div className="mt-5 flex items-end justify-between gap-4 border-t border-[var(--line)] pt-4">
                    <Link href={`/work/${item.slug}`} className="link-underline text-body/70">
                      Read the case
                      <ArrowRight />
                    </Link>
                    <p className="text-right">
                      <span className="block font-display text-[20px] font-semibold leading-none text-accent">
                        {item.metric_value}
                      </span>
                      <span className="mono mt-1.5 block text-[9px] text-muted">{item.metric_label}</span>
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
