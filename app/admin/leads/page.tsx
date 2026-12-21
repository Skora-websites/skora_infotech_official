import type { RowDataPacket } from 'mysql2';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

type LeadRow = RowDataPacket & {
  id: number;
  email: string;
  plan_slug: string | null;
  message: string | null;
  source_page: string;
  created_at: string | Date;
};

function formatWhen(value: string | Date) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toISOString().slice(0, 16).replace('T', ' ');
}

export default async function AdminLeads() {
  const rows = await query<LeadRow>(
    'SELECT id, email, plan_slug, message, source_page, created_at FROM leads ORDER BY created_at DESC LIMIT 500',
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-[22px] font-bold uppercase tracking-[-0.02em]">Leads</h1>
          <p className="mt-1 text-[12px] text-ink/50">Read-only. Every submission from the site forms.</p>
        </div>
        <a href="/admin/leads/export" className="border border-ink/25 px-3 py-1.5 text-[12px] hover:border-ink">
          Export CSV
        </a>
      </div>

      <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[820px] border-collapse bg-white text-[12px]">
        <thead>
          <tr className="border-b border-ink/15 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-ink/45">
            <th className="p-2">When</th>
            <th className="p-2">Email</th>
            <th className="p-2">Plan</th>
            <th className="p-2">Source</th>
            <th className="p-2">Message</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-6 text-center text-ink/40">
                No leads yet. Submit the form on the site to see one here.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="border-b border-ink/10 align-top">
                <td className="whitespace-nowrap p-2 font-mono text-[10.5px] text-ink/50">
                  {formatWhen(row.created_at)}
                </td>
                <td className="p-2">{row.email}</td>
                <td className="p-2 text-ink/60">{row.plan_slug || '—'}</td>
                <td className="p-2 font-mono text-[10.5px] text-ink/50">{row.source_page}</td>
                <td className="max-w-[420px] whitespace-pre-line p-2 text-ink/70">{row.message || '—'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}
