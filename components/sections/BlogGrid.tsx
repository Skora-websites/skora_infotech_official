'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight } from '@/components/ui/icons';
import { FilterTabs } from '@/components/ui/FilterTabs';
import type { BlogPost } from '@/lib/types';

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [filter, setFilter] = useState('All');
  const reduce = useReducedMotion();

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    return [{ label: 'All', count: posts.length }, ...Array.from(counts, ([label, count]) => ({ label, count }))];
  }, [posts]);

  const visible = filter === 'All' ? posts : posts.filter((post) => post.category === filter);
  const [lead, ...rest] = visible;

  return (
    <section className="bg-canvas py-14 md:py-20">
      <div className="container-x">
        <div className="border-b border-[var(--line)] pb-3">
          <FilterTabs
            options={categories}
            value={filter}
            onChange={setFilter}
            label="Filter notes by category"
          />
        </div>

        <AnimatePresence mode="wait">
          {lead ? (
            <motion.div
              key={`${filter}-lead`}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-8"
            >
              <Link href={`/blog/${lead.slug}`} className="group grid gap-5 border border-[var(--line)] lg:grid-cols-[1.1fr_0.9fr]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={lead.cover_image}
                    alt={lead.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-5">
                  <div>
                    <p className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] text-muted">
                      {filter === 'All' ? <span className="bg-accent px-1.5 py-0.5 text-ink">Latest</span> : null}
                      <span className="text-accent">{lead.category}</span>
                      <span>{lead.read_minutes} min</span>
                      <span>{formatDate(lead.published_at)}</span>
                    </p>
                    <h2 className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold uppercase leading-[1.02] tracking-[-0.03em]">
                      {lead.title}
                    </h2>
                    <p className="mt-4 max-w-[30rem] text-[14px] leading-relaxed text-body/65">{lead.excerpt}</p>
                  </div>
                  <span className="link-underline mt-8 text-body/70">
                    Read the note
                    <ArrowRight />
                  </span>
                </div>
              </Link>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((post) => (
            <article key={post.slug} className="group flex flex-col border border-[var(--line)] md:flex-row">
              <Link
                href={`/blog/${post.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden md:aspect-auto md:min-h-[180px] md:w-[42%]"
              >
                <Image
                  src={post.cover_image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 22vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <p className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] text-muted">
                  <span className="text-accent">{post.category}</span>
                  <span>{post.read_minutes} min</span>
                  <span>{formatDate(post.published_at)}</span>
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.1rem,1.5vw,1.3rem)] font-semibold uppercase leading-[1.06] tracking-[-0.02em]">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-3 flex-1 text-[12.5px] leading-relaxed text-body/65">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="link-underline mt-4 text-body/70">
                  Read the note
                  <ArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
