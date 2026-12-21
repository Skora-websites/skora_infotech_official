'use client';

import { useInView, useReducedMotion } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import { CountUp } from '@/components/ui/NumberFlow';
import { Reveal } from '@/components/ui/Reveal';
import { Words } from '@/components/ui/Motion';
import type { CommitDay, SiteSettings, Stat } from '@/lib/types';

type Parsed = { prefix: string; value: number; suffix: string; decimals: number };

function parseStat(raw: string): Parsed {
  const match = raw.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!match) return { prefix: '', value: 0, suffix: raw, decimals: 0 };
  const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;
  return {
    prefix: match[1],
    value: Number(match[2].replace(/,/g, '')),
    suffix: match[3],
    decimals,
  };
}

function squareBg(commits: number) {
  if (commits <= 0) return 'rgba(8, 17, 31, 0.08)';
  if (commits <= 2) return 'rgba(37, 99, 235, 0.24)';
  if (commits <= 5) return 'rgba(37, 99, 235, 0.45)';
  if (commits <= 8) return 'rgba(37, 99, 235, 0.68)';
  if (commits <= 12) return 'rgba(37, 99, 235, 0.85)';
  return '#2563eb';
}

export function Impact({
  settings,
  stats,
  commits,
  total,
}: {
  settings: SiteSettings;
  stats: Record<string, Stat>;
  commits: CommitDay[];
  total: number;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(gridRef, { once: true, margin: '-10% 0px' });
  const [hovered, setHovered] = useState<CommitDay | null>(null);

  const { weekCols, rows } = useMemo(() => {
    // Pad the start so the first column begins on a Sunday.
    const firstDay = commits.length ? new Date(`${commits[0].day}T00:00:00Z`).getUTCDay() : 0;
    const cells: (CommitDay | null)[] = [...Array(firstDay).fill(null), ...commits];
    while (cells.length % 7 !== 0) cells.push(null);
    return {
      weekCols: Math.max(1, cells.length / 7),
      rows: [0, 1, 2, 3, 4, 5, 6].map((r) => cells.filter((_, i) => i % 7 === r)),
    };
  }, [commits]);

  const rowLabels: Record<number, string> = { 1: 'Mon', 3: 'Wed', 5: 'Fri' };

  return (
    <section className="bg-canvas py-12 md:py-16" aria-labelledby="impact-title">
      <div className="container-x">
        <Reveal>
          <div className="border-t border-[var(--line)] pt-6">
            <p className="mono text-accent">{settings.impact_eyebrow}</p>
            <h2 id="impact-title" className="h2 mt-3 max-w-[54rem]">
              <Words text={settings.impact_title} />
            </h2>
            <p className="lede mt-3 max-w-[38rem]">{settings.impact_intro}</p>
          </div>
        </Reveal>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-[var(--line)] py-6 lg:mt-10 lg:grid-cols-4 lg:gap-8">
          {[
            { key: 'products_shipped', raw: stats.products_shipped?.value },
            { key: 'uptime', raw: stats.uptime?.value },
            { key: 'first_release', raw: stats.first_release?.value },
            { key: 'rating', raw: stats.rating?.value },
          ].map(({ key, raw }) => {
            const parsed = parseStat(raw ?? '');
            return (
              <div key={key} className="lg:border-l lg:border-[var(--line)] lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                <dd className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold uppercase leading-none tracking-[-0.04em] text-ink">
                  <CountUp
                    value={parsed.value}
                    decimals={parsed.decimals}
                    prefix={parsed.prefix}
                    suffix={parsed.suffix}
                  />
                </dd>
                <dt className="mono mt-2.5 text-muted">{stats[key]?.label}</dt>
              </div>
            );
          })}
        </dl>

        <div className="mt-6 border border-[var(--line)] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="mono text-body/80">
              <span className="font-medium text-accent">{total.toLocaleString('en-US')}</span> commits shipped in the
              last 12 months
            </p>
            <div className="flex items-center gap-4">
              {hovered ? (
                <span className="mono hidden text-[10px] text-accent sm:inline">
                  {hovered.day}: {hovered.commits} commits
                </span>
              ) : null}
              <div className="mono flex items-center gap-1.5 text-[9px] text-muted">
                <span>Less</span>
                {[0, 1, 4, 7, 13].map((count) => (
                  <span
                    key={count}
                    className="h-[10px] w-[10px] rounded-[1px]"
                    style={{ background: squareBg(count) }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>

          <div className="min-w-0 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              ref={gridRef}
              onMouseLeave={() => setHovered(null)}
              className="flex min-w-max items-stretch gap-2.5 lg:min-w-0 lg:w-full"
            >
              <div className="grid shrink-0 grid-rows-7 gap-[3px] pr-1">
                {rows.map((_, rowIdx) => (
                  <span key={rowIdx} className="mono flex items-center text-[9px] leading-none text-muted">
                    {rowLabels[rowIdx] ?? ''}
                  </span>
                ))}
              </div>

              <div className="grid flex-1 grid-rows-7 gap-[3px]">
                {rows.map((rowCells, rowIdx) => (
                  <div
                    key={rowIdx}
                    className="grid gap-[3px]"
                    style={{ gridTemplateColumns: `repeat(${weekCols}, minmax(11px, 1fr))` }}
                  >
                    {rowCells.map((cell, col) => {
                      const commitCount = cell?.commits ?? 0;
                      return (
                        <span
                          key={`${rowIdx}-${col}`}
                          title={cell ? `${cell.day}: ${commitCount} commits` : undefined}
                          onMouseEnter={cell ? () => setHovered(cell) : undefined}
                          className="aspect-square min-h-[11px] min-w-[11px] rounded-[1px] border border-ink/[0.06] transition-[filter,transform] duration-200 hover:scale-110 hover:brightness-110"
                          style={{
                            background: squareBg(commitCount),
                            opacity: reduce || inView ? 1 : 0,
                            transform: reduce || inView ? 'scale(1)' : 'scale(0.65)',
                            transition: `opacity 0.45s ease ${col * 0.005}s, transform 0.45s cubic-bezier(0.2,0.8,0.2,1) ${col * 0.005}s`,
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
