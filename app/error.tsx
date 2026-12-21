'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[70vh] flex-col justify-center pt-[124px] pb-16 md:pt-[136px]">
      <div className="container-x">
        <p className="mono text-accent">Something went wrong</p>
        <h1
          className="mt-6 max-w-[34rem] font-display text-[clamp(2.75rem,11vw,3.8rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] md:mt-5 md:text-[clamp(2.2rem,4.8vw,4rem)] md:leading-[0.88] md:tracking-[-0.04em]"
          style={{ fontStretch: '82%' }}
        >
          This page did not load.
        </h1>
        <p className="mt-6 max-w-[34rem] text-[17.5px] leading-[1.68] text-body/75 md:text-[clamp(1rem,1.25vw,1.15rem)] md:leading-[1.6]">
          The page failed while loading its content. Try again — if it keeps failing, send us a note and we will look
          into it.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-solid">
            Try again
            <ArrowRight />
          </button>
          <Link href="/contact" className="btn btn-ghost">
            Contact us
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
