'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { Words } from '@/components/ui/Motion';
import type { Faq, SiteSettings } from '@/lib/types';

export function FaqTerminal({
  faqs,
  settings,
  eyebrow,
  title,
}: {
  faqs: Faq[];
  settings: SiteSettings;
  eyebrow?: string;
  title?: string;
}) {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState({ key: '', count: 0 });
  const reduce = useReducedMotion();
  const faq = faqs[active];

  const prompt = `$ skora faq --q ${String(active + 1).padStart(2, '0')}`;
  const full = useMemo(() => `${prompt}\n${faq?.question ?? ''}\n\n${faq?.answer ?? ''}`, [prompt, faq]);

  useEffect(() => {
    if (reduce) return;
    let current = 0;
    const id = setInterval(() => {
      current = Math.min(full.length, current + 3);
      setTyped({ key: full, count: current });
      if (current >= full.length) clearInterval(id);
    }, 12);
    return () => clearInterval(id);
  }, [full, reduce]);

  if (!faq) return null;

  const chars = reduce ? full.length : typed.key === full ? typed.count : 0;

  const promptText = full.slice(0, Math.min(chars, prompt.length));
  const questionText = full.slice(prompt.length + 1, Math.max(0, Math.min(chars, prompt.length + 1 + faq.question.length)));
  const answerText = full.slice(prompt.length + 2 + faq.question.length, chars);
  const done = chars >= full.length;

  return (
    <section className="bg-canvas pb-20 pt-8 md:pb-28" aria-labelledby="faq-title">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-[var(--line)] pt-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono text-accent">[{eyebrow ?? settings.faq_eyebrow}]</p>
              <h2 id="faq-title" className="h2 mt-4">
                <Words text={title ?? settings.faq_title} />
              </h2>
            </div>
            <p className="lede max-w-[26rem]">{settings.faq_intro}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
          <ol className="order-2 lg:order-1">
            {faqs.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`group flex w-full items-baseline gap-3 border-t border-[var(--line)] py-3 text-left transition-[color,padding] duration-300 last:border-b hover:pl-1.5 ${
                    i === active ? 'text-body' : 'text-body/60 hover:text-body/80'
                  }`}
                >
                  <span className={`mono text-[10px] ${i === active ? 'text-accent' : 'text-muted'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[13.5px] leading-snug">{item.question}</span>
                </button>
              </li>
            ))}
          </ol>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="band-dark order-1 self-start border border-[var(--line)] bg-[#070d1a] lg:order-2 lg:sticky lg:top-[86px]"
          >
            <div className="flex items-center gap-2 border-b border-[var(--line)] px-3.5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="h-2 w-2 rounded-full bg-cloud/15" />
              <span className="h-2 w-2 rounded-full bg-cloud/15" />
              <span className="mono-sm ml-2 text-muted">skora — zsh</span>
              <span className="mono-sm ml-auto text-muted/60">{String(active + 1).padStart(2, '0')}/08</span>
            </div>

            <div
              className="min-h-[300px] px-4 py-4 font-mono text-[12.5px] leading-[1.75] text-body/80"
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="text-green">
                {promptText}
                {!done && promptText.length < prompt.length ? (
                  <span className="ml-0.5 inline-block h-[13px] w-[7px] animate-blink bg-accent align-middle" />
                ) : null}
              </p>
              {questionText ? <p className="mt-2 text-body">{questionText}</p> : null}
              {answerText ? (
                <p className="mt-3 border-l border-accent/40 pl-3 text-body/65">{answerText}</p>
              ) : null}
              {done ? (
                <p className="mt-4 text-green">
                  ✓ resolved <span className="text-muted">· exit 0</span>
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-3.5 py-3">
              <p className="mono text-[10px] text-muted">{settings.faq_stuck}</p>
              <Link href="/contact" className="link-underline text-[11px] text-body">
                Ask a question
                <ArrowUpRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
