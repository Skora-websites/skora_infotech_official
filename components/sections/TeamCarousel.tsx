'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { EASE, Words } from '@/components/ui/Motion';
import type { SiteSettings, TeamMember } from '@/lib/types';

export function TeamCarousel({ team, settings }: { team: TeamMember[]; settings: SiteSettings }) {
  const [{ index, dir }, setSlide] = useState({ index: 0, dir: 1 });
  const reduce = useReducedMotion();
  const member = team[index];

  if (!member) return null;

  const go = (step: -1 | 1) => {
    setSlide((s) => ({ index: (s.index + step + team.length) % team.length, dir: step }));
  };

  const pick = (next: number) => {
    setSlide((s) => ({ index: next, dir: next > s.index ? 1 : -1 }));
  };

  return (
    <section className="bg-canvas py-10 md:py-12" aria-labelledby="team-title">
      <div className="container-x">
        <Reveal>
          <div className="border-t border-[var(--line)] pt-5">
            <p className="mono text-accent">{settings.team_eyebrow}</p>
            <h2 id="team-title" className="h2 mt-3 max-w-[48rem]">
              <Words text={settings.team_title} />
            </h2>
            <p className="lede mt-2.5 max-w-[38rem] text-[14.5px]">{settings.team_intro}</p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-8 lg:grid-cols-[0.68fr_1.32fr] lg:items-stretch lg:gap-12">
          <div className="group relative overflow-hidden border border-[var(--line)] bg-ink">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={member.slug}
                initial={reduce ? false : { opacity: 0, x: 24 * dir, scale: 1.03 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, x: -24 * dir, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative aspect-[3/4] w-full lg:h-full"
              >
                <Image
                  src={member.photo}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="object-cover object-top transition-transform duration-[1000ms] ease-out group-hover:scale-[1.03]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between py-1">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                <p className="mono text-muted">
                  <span className="font-medium text-ink">{String(index + 1).padStart(2, '0')}</span> /{' '}
                  {String(team.length).padStart(2, '0')}
                  <span className="ml-3 text-accent">{member.role}</span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="btn btn-ghost !min-h-[34px] !px-2.5"
                    aria-label="Previous founder"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="btn btn-ghost !min-h-[34px] !px-2.5"
                    aria-label="Next founder"
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={member.slug}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="mt-7 max-w-[34rem] font-display text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-[1.26] tracking-[-0.02em] text-ink"
                >
                  “{member.bio}”
                </motion.blockquote>
              </AnimatePresence>

              <div className="mt-7 border-t border-[var(--line)] pt-4">
                <p className="font-display text-[19px] font-semibold uppercase tracking-[-0.01em] text-ink">
                  {member.name}
                </p>
                <p className="mono mt-1 text-muted">{member.role}</p>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap gap-2">
                {team.map((person, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={person.slug}
                      type="button"
                      onClick={() => pick(i)}
                      aria-pressed={active}
                      className={`relative overflow-hidden border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors duration-300 ${
                        active
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-[var(--line)] text-muted hover:border-ink/40 hover:text-ink'
                      }`}
                    >
                      {person.name}
                    </button>
                  );
                })}
              </div>
              <Link href="/about" className="link-underline mt-5 text-ink/75 hover:text-accent">
                About our leadership
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
