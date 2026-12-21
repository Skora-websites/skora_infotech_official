import type { Metadata } from 'next';
import Link from 'next/link';
import { logout } from '@/lib/actions/auth';
import { AdminNav } from '@/components/admin/AdminNav';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin — SKORA',
  robots: { index: false, follow: false },
};

const LINKS = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/case-studies', label: 'Case studies' },
  { href: '/admin/blog', label: 'Blog' },
  { href: '/admin/reviews', label: 'Reviews' },
  { href: '/admin/team', label: 'Team' },
  { href: '/admin/faqs', label: 'FAQs' },
  { href: '/admin/pricing', label: 'Pricing' },
  { href: '/admin/leads', label: 'Leads' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#eef3fb] text-ink">
      <header className="border-b border-[var(--line-ink)] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3">
          <Link href="/admin" className="font-display text-[14px] font-bold uppercase tracking-[-0.02em]">
            SKORA admin
          </Link>
          <AdminNav links={LINKS} />
          <div className="ml-auto flex items-center gap-3 text-[12px]">
            <Link href="/" target="_blank" className="text-ink/50 hover:text-ink">
              View site ↗
            </Link>
            <form action={logout}>
              <button type="submit" className="border border-ink/20 px-2.5 py-1 hover:border-ink">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1200px] px-5 py-8">{children}</main>
    </div>
  );
}
