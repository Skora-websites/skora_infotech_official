'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type AdminLink = { href: string; label: string };

export function AdminNav({ links }: { links: AdminLink[] }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
      {links.map((link) => {
        const current = link.href === '/admin' ? pathname === '/admin' : pathname?.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? 'page' : undefined}
            className={`inline-flex min-h-[32px] items-center border-b ${
              current ? 'border-ink text-ink' : 'border-transparent text-ink/60 hover:text-ink'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
