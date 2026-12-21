'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { EASE, Words } from '@/components/ui/Motion';
import type { SiteSettings, Stat } from '@/lib/types';

export function StudioIntro({
  settings,
  stats,
}: {
  settings: SiteSettings;
  stats: Record<string, Stat>;
}) {
  const reduce = useReducedMotion();

  const meta = [
    { label: settings.studio_meta_founded, value: stats.founded?.value ?? '2016' },
    { label: settings.studio_meta_location, value: settings.city },
    { label: settings.studio_meta_team, value: `${stats.people?.value ?? '38'} engineers and designers` },
  ];

  return (
    <section className="light py-20 md:py-28" aria-labelledby="studio-title">
      <div className="container-x">
        <Reveal>
          <p className="mono text-muted">{settings.studio_eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="studio-title"
            className="mt-6 max-w-[58rem] font-display font-bold uppercase leading-[0.88] tracking-[-0.045em]"
            style={{ fontSize: 'clamp(2.2rem, 5.4vw, 4.6rem)', fontStretch: '84%' }}
          >
            <Words text={settings.studio_title} />
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-[var(--line-ink)] pt-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <ul className="space-y-3">
              {meta.map((row, i) => (
                <motion.li
                  key={row.label}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-8% 0px' }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.09, ease: EASE }}
                  className="group flex items-baseline justify-between gap-6 border-b border-[var(--line-ink)] pb-3"
                >
                  <span className="mono text-muted transition-colors duration-300 group-hover:text-ink">
                    {row.label}
                  </span>
                  <span className="font-display text-[15px] font-semibold uppercase tracking-[-0.01em] transition-transform duration-500 ease-out group-hover:-translate-x-1">
                    {row.value}
                  </span>
                </motion.li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-[36rem] text-[16px] leading-[1.65] text-ink/75 md:text-[17px]">
              {settings.studio_paragraph}
            </p>
            <Link href="/about" className="btn btn-ghost mt-7">
              About the studio
              <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
