'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Check } from '@/components/ui/icons';
import { EASE, Words } from '@/components/ui/Motion';
import type { SiteSettings } from '@/lib/types';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function CtaSection({
  settings,
  plan,
  compact = false,
}: {
  settings: SiteSettings;
  plan?: string;
  compact?: boolean;
}) {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const bullets = (settings.cta_bullets || '').split(';').filter(Boolean);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      setError('Enter a work email so we can reply.');
      return;
    }
    setStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), planSlug: plan || null, sourcePage: pathname }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setError(data.error || 'Something went wrong. Try again in a moment.');
        return;
      }
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setError('Network error. Try again in a moment.');
    }
  }

  return (
    <section className={`band-dark ${compact ? 'py-12' : 'py-20 md:py-28'}`} aria-labelledby="cta-title">
      <div className="container-x">
        <div className="grid gap-8 border-t border-[var(--line)] pt-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mono text-accent">[{settings.cta_eyebrow}]</p>
            <h2 id="cta-title" className="h2 mt-4 max-w-[24rem]">
              <Words text={settings.cta_title} />
            </h2>
          </div>

          <div>
            <p className="lede max-w-[28rem]">{settings.cta_intro}</p>

            <form onSubmit={onSubmit} noValidate className="mt-7">
              <label htmlFor="cta-email" className="mono text-muted">
                Work email
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  id="cta-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="you@company.com"
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'cta-error' : undefined}
                  className="field"
                  autoComplete="email"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn btn-solid shrink-0 disabled:opacity-60"
                >
                  {status === 'loading' ? 'Sending…' : status === 'success' ? 'Sent' : 'Get a quote'}
                  {status === 'success' ? <Check /> : <ArrowUpRight />}
                </button>
              </div>
              <div aria-live="polite" className="min-h-[18px] mt-3">
                <AnimatePresence mode="wait" initial={false}>
                  {status === 'error' || status === 'success' ? (
                    <motion.p
                      key={status}
                      id={status === 'error' ? 'cta-error' : undefined}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={`font-mono text-[11px] ${status === 'error' ? 'text-accent' : 'text-green'}`}
                    >
                      {status === 'error'
                        ? error
                        : 'Thanks — a senior engineer will reply within one business day.'}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>
            </form>

            <ul className="mt-5 grid gap-2">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2 text-[12.5px] text-body/60">
                  <span className="text-accent">
                    <Check className="h-3 w-3" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
