'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { Words } from '@/components/ui/Motion';
import type { SiteSettings, Tool } from '@/lib/types';

const FILTERS = ['All', 'Web', 'Mobile', 'AI', 'Cloud'];

export function TechStack({ tools, settings }: { tools: Tool[]; settings: SiteSettings }) {
  const [filter, setFilter] = useState('All');
  const reduce = useReducedMotion();

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: tools.length };
    for (const tool of tools) map[tool.category] = (map[tool.category] ?? 0) + 1;
    return map;
  }, [tools]);

  const visible = filter === 'All' ? tools : tools.filter((t) => t.category === filter);

  return (
    <section className="light py-20 md:py-28" aria-labelledby="tech-title">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-[var(--line-ink)] pt-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono text-muted">{settings.tech_eyebrow}</p>
              <h2 id="tech-title" className="h2 mt-4">
                <Words text={settings.tech_title} />
              </h2>
              <p className="mono mt-4 text-muted">
                <span className="text-ink">{String(tools.length).padStart(2, '0')}</span> tools in production
              </p>
            </div>
            <p className="lede max-w-[28rem]">{settings.tech_intro}</p>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter tools by category">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                  active
                    ? 'border-ink bg-canvas text-body'
                    : 'border-[var(--line-ink-strong)] text-ink/70 hover:border-ink hover:text-ink'
                }`}
              >
                {item}
                <span className={active ? 'text-accent' : 'text-muted'}>
                  {String(counts[item] ?? 0).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <motion.ul
          layout={!reduce}
          className="mt-8 grid grid-cols-2 gap-px border border-[var(--line-ink)] bg-[var(--line-ink)] sm:grid-cols-3 lg:grid-cols-6"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((tool) => (
              <motion.li
                key={tool.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                className="group flex min-h-[104px] flex-col justify-between bg-card p-3.5 transition-[background-color,color,transform] duration-500 hover:-translate-y-0.5 hover:bg-ink hover:text-cloud"
              >
                <span className="font-display text-[22px] font-bold leading-none tracking-[-0.03em] text-ink/25 transition-[color,transform] duration-500 group-hover:-rotate-6 group-hover:text-accent">
                  {tool.monogram}
                </span>
                <span>
                  <span className="block text-[13px] font-medium leading-tight">{tool.name}</span>
                  <span className="mono mt-1 block text-[9px] text-muted">{tool.category}</span>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
