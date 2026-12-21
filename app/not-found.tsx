import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { getSettings } from '@/lib/queries/site';

export default async function NotFound() {
  const settings = await getSettings();

  return (
    <section className="flex min-h-[78vh] flex-col justify-center pt-[124px] pb-16 md:pt-[136px]">
      <div className="container-x">
        <p className="mono text-accent">Error 404</p>
        <p
          aria-hidden="true"
          className="mt-6 select-none font-display font-black uppercase leading-[0.8] tracking-[-0.05em] text-body/15"
          style={{ fontSize: 'clamp(5rem, 22vw, 18rem)', fontStretch: '70%' }}
        >
          4 0 4
        </p>
        <h1
          className="mt-4 font-display text-[clamp(2.6rem,10.5vw,3.6rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] md:text-[clamp(2.2rem,4.5vw,3.8rem)] md:leading-[0.88] md:tracking-[-0.04em]"
          style={{ fontStretch: '82%' }}
        >
          {settings.not_found_title}
        </h1>
        <p className="mt-5 max-w-[34rem] text-[17.5px] leading-[1.68] text-body/75 md:text-[clamp(1rem,1.25vw,1.15rem)] md:leading-[1.6]">
          {settings.not_found_intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">
            Back to home
            <ArrowRight />
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Contact us
            <ArrowUpRight />
          </Link>
        </div>

        <p className="mt-10 inline-flex items-center gap-2 border border-[var(--line)] px-3 py-2 font-mono text-[11px] text-green">
          <span className="text-muted">$</span> git checkout main
          <span className="ml-1 inline-block h-[12px] w-[6px] animate-blink bg-accent" />
        </p>
      </div>
    </section>
  );
}
