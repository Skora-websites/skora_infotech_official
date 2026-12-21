'use client';

import { Reveal } from '@/components/ui/Reveal';
import { Words } from '@/components/ui/Motion';
import type { Client, SiteSettings } from '@/lib/types';

export function ClientsMarquee({ clients, settings }: { clients: Client[]; settings: SiteSettings }) {
  return (
    <section className="light relative overflow-hidden py-14 md:py-16" aria-labelledby="clients-title">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-[var(--line-ink)] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono text-muted">{settings.clients_eyebrow}</p>
              <h2 id="clients-title" className="mt-3 max-w-[26rem] font-display text-[clamp(1.35rem,2.1vw,1.8rem)] font-semibold uppercase leading-[1.05] tracking-[-0.025em]">
                <Words text={settings.clients_title} />
              </h2>
            </div>
            <p className="max-w-[24rem] text-[13.5px] leading-relaxed text-ink/60">{settings.clients_intro}</p>
          </div>
        </Reveal>
      </div>

      <div className="group marquee-fade relative mt-8" role="list" aria-label="Selected clients">
        <div className="flex w-max animate-marquee gap-0 group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex" aria-hidden={copy === 1}>
              {clients.map((client, i) => (
                <div
                  key={`${copy}-${client.name}`}
                  role={copy === 0 ? 'listitem' : undefined}
                  className="group/item flex w-[220px] shrink-0 flex-col justify-between border-l border-[var(--line-ink)] px-5 py-2 transition-colors duration-500 hover:bg-ink/[0.035] sm:w-[260px]"
                >
                  <span className="mono text-muted transition-colors duration-300 group-hover/item:text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-6 block font-display text-[clamp(1.5rem,2.2vw,1.9rem)] font-semibold lowercase leading-none tracking-[-0.03em] transition-transform duration-500 ease-out [font-stretch:115%] group-hover/item:-translate-y-1">
                    {client.name}
                  </span>
                  <span className="mono mt-3 text-[10px] leading-relaxed text-ink/65 transition-colors duration-500 group-hover/item:text-ink/85">
                    {client.result}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
