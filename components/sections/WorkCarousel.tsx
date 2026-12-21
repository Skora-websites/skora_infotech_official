'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { RollingNumber } from '@/components/ui/NumberFlow';
import { Words } from '@/components/ui/Motion';
import type { CaseStudy, SiteSettings } from '@/lib/types';

export function WorkCarousel({
  cases,
  settings,
}: {
  cases: CaseStudy[];
  settings: SiteSettings;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: 0 });

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const width = el.clientWidth * 0.86;
    setIndex(Math.min(cases.length - 1, Math.round(el.scrollLeft / width)));
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, el.scrollLeft / max) : 0);
  }, [cases.length]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = scroller.current;
    if (!el || event.pointerType === 'touch') return;
    drag.current = { down: true, startX: event.clientX, startLeft: el.scrollLeft, moved: 0 };
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = scroller.current;
    if (!el || !drag.current.down) return;
    const delta = event.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(delta));
    el.scrollLeft = drag.current.startLeft - delta;
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = scroller.current;
    if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
    drag.current.down = false;
  };

  const go = (dir: -1 | 1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: 'smooth' });
  };

  return (
    <section className="band-dark py-20 md:py-28" aria-labelledby="work-title">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-[var(--line)] pt-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono text-accent">[{settings.work_eyebrow}]</p>
              <h2 id="work-title" className="h2 mt-4">
                <Words text={settings.work_title} />
              </h2>
            </div>
            <p className="lede max-w-[28rem]">{settings.work_intro}</p>
          </div>
        </Reveal>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="mono flex items-baseline gap-1 text-muted">
            <span className="text-body"><RollingNumber value={index + 1} pad={2} /></span> /{' '}
            {String(cases.length).padStart(2, '0')}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="btn btn-ghost !min-h-[36px] !px-3"
              aria-label="Previous case study"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="btn btn-ghost !min-h-[36px] !px-3"
              aria-label="Next case study"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        onScroll={sync}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(event) => {
          if (drag.current.moved > 6) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        className="mt-5 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--pad)] pb-6 [scrollbar-width:none] select-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label="Case studies carousel"
      >
        {cases.map((item) => (
          <article
            key={item.slug}
            className="group w-[86vw] shrink-0 snap-start border border-[var(--line)] transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-[var(--line-strong)] sm:w-[520px] lg:w-[640px]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-4 py-3">
              <p className="mono text-muted">
                {item.client} · {item.industry} · {item.type}
              </p>
              <span className="mono text-[10px] text-accent">{item.number}</span>
            </div>
            <Link href={`/work/${item.slug}`} className="group relative block aspect-[16/10] w-full overflow-hidden">
              <Image
                src={item.cover_image}
                alt={`${item.client}: ${item.title}`}
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 520px, 640px"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
              />
            </Link>
            <div className="flex flex-col justify-between gap-6 p-4 md:flex-row md:items-end">
              <div>
                <h3 className="max-w-[22rem] font-display text-[clamp(1.25rem,1.9vw,1.6rem)] font-semibold uppercase leading-[1.02] tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                  {item.title}
                </h3>
                <Link href={`/work/${item.slug}`} className="link-underline mt-4 text-body/70">
                  Read the case
                  <ArrowRight />
                </Link>
              </div>
              <div className="shrink-0 md:text-right">
                <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold uppercase leading-none tracking-[-0.03em] text-accent">
                  {item.metric_value}
                </p>
                <p className="mono mt-2 text-muted">{item.metric_label}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="container-x mt-2">
        <div className="h-px w-full bg-[var(--line)]">
          <div
            className="h-px origin-left bg-accent transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${progress || 0.02})` }}
          />
        </div>
      </div>

      <div className="container-x mt-6">
        <Link href="/work" className="btn btn-ghost">
          All case studies
          <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
