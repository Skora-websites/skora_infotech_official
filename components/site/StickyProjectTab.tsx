'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from '@/components/ui/icons';

/**
 * Floating vertical CTA tab pinned to the right edge of the viewport on public routes.
 */
export function StickyProjectTab() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <Link
      href="/contact"
      aria-label="Start a project"
      className="group fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-3 border border-r-0 border-cloud/20 bg-ink px-2.5 py-4 text-cloud shadow-[0_12px_32px_-8px_rgba(8,17,31,0.45)] transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:px-3 sm:py-5"
    >
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
      <span className="whitespace-nowrap font-body text-[12px] font-semibold tracking-[0.04em] [writing-mode:vertical-rl] rotate-180 sm:text-[13px]">
        Start a project
      </span>
    </Link>
  );
}
