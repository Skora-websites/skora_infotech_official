import Link from 'next/link';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [cases, posts, reviews, leads, team] = await Promise.all([
    query<{ c: number }>('SELECT COUNT(*) AS c FROM case_studies'),
    query<{ c: number }>('SELECT COUNT(*) AS c FROM blog_posts'),
    query<{ c: number }>('SELECT COUNT(*) AS c FROM reviews'),
    query<{ c: number }>('SELECT COUNT(*) AS c FROM leads'),
    query<{ c: number }>('SELECT COUNT(*) AS c FROM team_members'),
  ]);

  const cards = [
    { label: 'Case studies', value: cases[0]?.c ?? 0, href: '/admin/case-studies' },
    { label: 'Blog posts', value: posts[0]?.c ?? 0, href: '/admin/blog' },
    { label: 'Reviews', value: reviews[0]?.c ?? 0, href: '/admin/reviews' },
    { label: 'Team', value: team[0]?.c ?? 0, href: '/admin/team' },
    { label: 'Leads', value: leads[0]?.c ?? 0, href: '/admin/leads' },
  ];

  return (
    <div>
      <h1 className="font-display text-[24px] font-bold uppercase tracking-[-0.02em]">Dashboard</h1>
      <p className="mt-1 text-[12.5px] text-ink/50">Content in MySQL. Save any form to revalidate the live pages.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="border border-[var(--line-ink)] bg-white p-4 hover:border-ink/40"
          >
            <p className="font-display text-[30px] font-semibold leading-none">{card.value}</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/45">{card.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
