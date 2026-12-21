'use client';

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowUpRight, Check } from '@/components/ui/icons';
import { RollingNumber } from '@/components/ui/NumberFlow';
import { EASE, Words } from '@/components/ui/Motion';
import type { Service, SiteSettings } from '@/lib/types';

export function ServicesStepper({ services, settings }: { services: Service[]; settings: SiteSettings }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [{ index, dir }, setSlide] = useState({ index: 0, dir: 1 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const next = Math.min(services.length - 1, Math.max(0, Math.floor(value * services.length + 0.0001)));
    setSlide((prev) => (next === prev.index ? prev : { index: next, dir: next > prev.index ? 1 : -1 }));
  });

  const active = services[index];

  if (!active) return null;

  const totalLabel = String(services.length).padStart(2, '0');
  const deliverables = (active.included ?? []).slice(0, 3);
  const stack = (active.tech ?? []).slice(0, 6);
  const cleanIntro = (settings.services_intro || '').replace(/\s*—\s*/g, ': ');

  return (
    <section
      ref={ref}
      className="relative bg-canvas py-14 lg:h-[540vh] lg:py-0"
      aria-labelledby="services-title"
    >
      <div className="lg:sticky lg:top-[62px] lg:flex lg:h-[calc(100svh-62px)] lg:items-center lg:overflow-hidden">
        <div className="container-x w-full lg:py-6">
          <div className="border-t border-[var(--line)] pt-5">
            <p className="mono text-accent">[{settings.services_eyebrow}]</p>
            <h2
              id="services-title"
              className="mt-3 max-w-[46rem] font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em]"
            >
              <Words text={settings.services_title} stagger={0.04} />
            </h2>
            {cleanIntro ? (
              <p className="lede mt-2.5 max-w-[40rem] text-[14.5px]">{cleanIntro}</p>
            ) : null}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.76fr_1.24fr] lg:items-start lg:gap-10">
            <div>
              <div className="flex items-end gap-4">
                <p className="mono shrink-0 whitespace-nowrap text-[clamp(1.75rem,2.6vw,2.4rem)] leading-none text-body">
                  <RollingNumber value={index + 1} pad={2} />
                  <span className="text-muted"> / {totalLabel}</span>
                </p>
                <p className="mono pb-0.5 text-muted">
                  {active.number} · {active.card_title || active.title}
                </p>
              </div>

              <ul className="mt-4">
                {services.map((service, i) => {
                  const isActive = i === index;
                  return (
                    <li key={service.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          setSlide({ index: i, dir: i >= index ? 1 : -1 });
                          if (window.innerWidth >= 1024 && ref.current) {
                            const top = ref.current.offsetTop + (ref.current.offsetHeight / services.length) * i + 4;
                            window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
                          }
                        }}
                        className={`flex w-full items-baseline justify-between gap-4 border-t border-[var(--line)] py-2 text-left transition-colors last:border-b ${
                          isActive ? 'text-body' : 'text-muted hover:text-body/80'
                        }`}
                        aria-current={isActive ? 'step' : undefined}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className={`mono text-[10px] ${isActive ? 'text-accent' : ''}`}>{service.number}</span>
                          <span className="font-display text-[14.5px] font-semibold uppercase tracking-[-0.01em]">
                            {service.title}
                          </span>
                        </span>
                        <span className={`mono text-[10px] ${isActive ? 'text-accent' : ''}`}>
                          {isActive ? 'Active' : 'View'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={reduce ? false : { opacity: 0, y: 12 * dir }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 * dir }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="grid gap-6 md:grid-cols-[1.08fr_0.92fr] md:items-start"
                >
                  <div className="flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-[clamp(1.4rem,2.1vw,1.95rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-ink">
                        {active.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.6] text-body/75">
                        {active.description || active.summary}
                      </p>

                      {deliverables.length ? (
                        <ul className="mt-4 space-y-2 border-t border-[var(--line)] pt-4">
                          {deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug text-body/75">
                              <span className="mt-0.5 shrink-0 text-accent">
                                <Check className="h-3.5 w-3.5" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {stack.length ? (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {stack.map((tech, i) => (
                            <motion.span
                              key={tech}
                              className="chip"
                              initial={reduce ? false : { opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3, delay: 0.05 + i * 0.03, ease: EASE }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                      <span className="mono text-[10px] text-muted">{active.features?.[0]?.meta || 'Fixed scope'}</span>
                      <Link href={`/services/${active.slug}`} className="btn btn-solid whitespace-nowrap">
                        Explore service
                        <ArrowUpRight />
                      </Link>
                    </div>
                  </div>

                  <div className="order-first flex flex-col gap-3 md:order-last">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--line)] bg-ink">
                      <Image
                        src={`/images/services/${active.slug}.jpg`}
                        alt={active.headline || active.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="text-[13px] leading-snug text-body/65">
                      {active.headline}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
