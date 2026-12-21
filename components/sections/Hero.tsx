'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { BackgroundPathsLayer } from '@/components/ui/background-paths';
import { ArrowRight } from '@/components/ui/icons';
import { EASE, MaskText } from '@/components/ui/Motion';
import type { SiteSettings } from '@/lib/types';

export function Hero({ settings }: { settings: SiteSettings }) {
  const reduce = useReducedMotion();
  const ctaLabel = settings.hero_cta_label || 'Start a project';

  return (
    <section
      aria-labelledby="hero-title"
      className="band-dark relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-ink pt-[62px] text-cloud"
    >
      <BackgroundPathsLayer />

      {/* Soft ink vignette around center so typography remains high-contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(62% 52% at 50% 50%, rgba(8,17,31,0.82) 0%, rgba(8,17,31,0.34) 58%, rgba(8,17,31,0) 100%)',
        }}
      />

      <div className="container-x relative z-10 py-16 text-center">
        <div className="mx-auto max-w-[54rem]">
          <h1
            id="hero-title"
            className="font-display text-[clamp(3.25rem,13vw,4.35rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-cloud sm:text-[clamp(3.5rem,7.2vw,6.6rem)] sm:leading-[0.9] sm:tracking-[-0.045em]"
            style={{ fontStretch: '80%' }}
          >
            <MaskText
              immediate
              lines={[
                <span key="open">Built in the open.</span>,
                <span key="time" className="mt-1.5 block text-accent sm:mt-0">
                  Shipped on time.
                </span>,
              ]}
            />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE }}
            className="mx-auto mt-8 max-w-[32rem] text-[17.5px] leading-[1.7] text-cloud/75 sm:mt-6 sm:leading-[1.6]"
          >
            Websites, custom software, and mobile apps delivered on fixed timelines.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: EASE }}
            className="mt-10 flex justify-center sm:mt-9"
          >
            <Link href="/contact" className="btn btn-solid">
              {ctaLabel}
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
