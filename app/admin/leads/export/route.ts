import type { RowDataPacket } from 'mysql2';
import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { query } from '@/lib/db';
import { csvCell } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const rows = await query<
    RowDataPacket & {
      id: number;
      email: string;
      plan_slug: string | null;
      message: string | null;
      source_page: string;
      created_at: string;
    }
  >('SELECT id, email, plan_slug, message, source_page, created_at FROM leads ORDER BY created_at DESC');

  const header = ['id', 'email', 'plan_slug', 'message', 'source_page', 'created_at'];
  const body = rows.map((row) =>
    [row.id, row.email, row.plan_slug, row.message, row.source_page, row.created_at].map(csvCell).join(','),
  );
  const csv = `\uFEFF${header.join(',')}\n${body.join('\n')}\n`;

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="skora-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
