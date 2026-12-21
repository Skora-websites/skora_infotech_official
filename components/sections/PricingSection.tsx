'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Check, Minus, Plus } from '@/components/ui/icons';
import { RollingNumber } from '@/components/ui/NumberFlow';
import { Reveal } from '@/components/ui/Reveal';
import { EASE, Words } from '@/components/ui/Motion';
import type { Plan, SiteSettings } from '@/lib/types';

function PlanCard({ plan }: { plan: Plan }) {
  const [engineers, setEngineers] = useState(plan.engineers_default || 2);
  const [designer, setDesigner] = useState(false);
  const configurable = plan.engineer_price > 0;
  const total = configurable
    ? plan.base_price + plan.engineer_price * engineers + (designer ? plan.designer_addon : 0)
    : plan.price;

  const href = `/contact?plan=${plan.slug}${configurable ? `&engineers=${engineers}` : ''}`;

  return (
    <div
      className={`group relative flex h-full flex-col border p-5 transition-[transform,border-color,background-color] duration-500 ease-out hover:-translate-y-1 ${
        plan.is_popular
          ? 'border-accent/70 bg-accent/[0.04] hover:border-accent'
          : 'border-[var(--line)] hover:border-[var(--line-strong)]'
      }`}
    >
      {plan.is_popular ? (
        <span className="absolute -top-[11px] left-5 flex items-center gap-2 bg-accent px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink">
          <span className="inline-block h-1 w-1 animate-pulse rounded-full bg-canvas" />
          Most chosen
        </span>
      ) : null}

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mono text-muted">{String(plan.sort_order).padStart(2, '0')}</p>
          <h3 className="mt-3 font-display text-[clamp(1.35rem,1.9vw,1.6rem)] font-semibold uppercase leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
            {plan.name}
          </h3>
          <p className="mt-2 text-[13px] leading-snug text-body/55">{plan.tagline}</p>
        </div>
        <span className="mono mt-1 whitespace-nowrap text-[9px] text-muted">{plan.billing_label}</span>
      </div>

      <div className="mt-6 border-t border-[var(--line)] pt-4">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(2rem,3.4vw,2.7rem)] font-semibold uppercase leading-none tracking-[-0.04em]"
        >
          <RollingNumber value={total} prefix="₹" />
        </p>
        <p className="sr-only" aria-live="polite">
          Total ₹{total.toLocaleString('en-IN')} {plan.billing_label}
          {configurable ? ` for ${engineers} engineers` : ''}
          {designer ? ', including a full-time designer' : ''}
        </p>
        <p className="mono mt-2 text-muted">
          {configurable ? `${plan.billing_label} · ${engineers} engineers` : plan.billing_label}
        </p>
      </div>

      {configurable ? (
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-3 border border-[var(--line)] px-3 py-2">
            <span className="mono text-muted">Engineers</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setEngineers((n) => Math.max(1, n - 1))}
                className="grid h-10 w-10 place-items-center border border-[var(--line)] text-body/70 transition-colors hover:border-cloud hover:text-body"
                aria-label="Remove an engineer"
              >
                <Minus />
              </button>
              <span className="mono w-5 text-center text-body" aria-live="polite">
                {engineers}
              </span>
              <button
                type="button"
                onClick={() => setEngineers((n) => Math.min(8, n + 1))}
                className="grid h-10 w-10 place-items-center border border-[var(--line)] text-body/70 transition-colors hover:border-cloud hover:text-body"
                aria-label="Add an engineer"
              >
                <Plus />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDesigner((v) => !v)}
            aria-pressed={designer}
            className="flex min-h-[44px] w-full items-center justify-between gap-3 border border-[var(--line)] px-3 py-2.5 text-left transition-colors hover:border-cloud/40"
          >
            <span className="flex items-center gap-2 text-[12.5px] text-body/75">
              <span
                className={`grid h-4 w-4 place-items-center border ${
                  designer ? 'border-accent bg-accent text-ink' : 'border-[var(--line-strong)]'
                }`}
              >
                {designer ? <Check className="h-3 w-3" /> : null}
              </span>
              Add a full-time designer
            </span>
            <span className="mono text-[10px] text-accent">+₹{plan.designer_addon.toLocaleString('en-IN')}</span>
          </button>
        </div>
      ) : null}

      <ul className="mt-5 flex-1 space-y-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-[12.5px] leading-snug text-body/65">
            <span className="mt-1 text-accent">
              <Check className="h-3 w-3" />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <Link href={href} className={`btn mt-6 w-full ${plan.is_popular ? 'btn-solid' : 'btn-ghost'}`}>
        {plan.cta_label}
        <ArrowUpRight />
      </Link>
    </div>
  );
}

export function PricingSection({
  plans,
  settings,
  showHead = true,
}: {
  plans: Plan[];
  settings: SiteSettings;
  showHead?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <section id="pricing" className="scroll-mt-24 bg-canvas py-20 md:py-28" aria-labelledby="pricing-title">
      <div className="container-x">
        {showHead ? (
          <Reveal>
            <div className="flex flex-col gap-6 border-t border-[var(--line)] pt-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="mono text-accent">[{settings.pricing_eyebrow}]</p>
                <h2 id="pricing-title" className="h2 mt-4">
                  <Words text={settings.pricing_title} />
                </h2>
              </div>
              <p className="lede max-w-[28rem]">{settings.pricing_intro}</p>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.slug}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-6% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.09, ease: EASE }}
            >
              <PlanCard plan={plan} />
            </motion.div>
          ))}
        </div>

        <p className="mono mt-6 max-w-[52rem] text-[10px] leading-relaxed text-muted">{settings.pricing_note}</p>
      </div>
    </section>
  );
}
