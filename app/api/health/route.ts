import { NextResponse } from 'next/server';
import { queryOne } from '@/lib/db';
import type { RowDataPacket } from 'mysql2';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const row = await queryOne<RowDataPacket & { ok: number }>('SELECT 1 AS ok');
    return NextResponse.json({ ok: row?.ok === 1, db: 'up' });
  } catch {
    return NextResponse.json({ ok: false, db: 'down' }, { status: 503 });
  }
}
