import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { query, queryOne } from '@/lib/db';
import type { RowDataPacket } from 'mysql2';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MINUTES = 60;
const MAX_PER_WINDOW = 5;

function clientIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'local';
}

function hashIp(ip: string) {
  const salt = process.env.ADMIN_SESSION_SECRET || 'skora-dev-ip-salt';
  return createHash('sha256').update(`${ip}:${salt}`).digest('hex');
}

function clean(value: unknown, max: number) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

// Single-line fields never carry newlines, so a submitted name cannot forge
// extra "Service:" rows in the stored brief.
function cleanLine(value: unknown, max: number) {
  return clean(value, max).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ');
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const email = clean(body.email, 255).toLowerCase();
  const planSlug = cleanLine(body.planSlug, 80) || null;
  const sourcePage = cleanLine(body.sourcePage, 160) || '/';
  const name = cleanLine(body.name, 120);
  const company = cleanLine(body.company, 120);
  const phone = cleanLine(body.phone, 40);
  const project = cleanLine(body.project, 80);
  const service = cleanLine(body.service, 120);
  const budget = cleanLine(body.budget, 40);
  const timeline = cleanLine(body.timeline, 60);
  const note = clean(body.message, 4000);
  const engineers = cleanLine(body.engineers, 4);

  if (!EMAIL.test(email)) {
    return NextResponse.json({ ok: false, error: 'Enter a valid work email address.' }, { status: 400 });
  }

  if (phone) {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15 || !/^[+\d][\d\s().-]{5,20}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, error: 'Enter a phone number we can reach you on, including the country code.' },
        { status: 400 },
      );
    }
  }

  const ipHash = hashIp(clientIp(request));

  try {
    const recent = await queryOne<RowDataPacket & { count: number }>(
      `SELECT COUNT(*) AS count FROM leads
       WHERE ip_hash = ? AND created_at > (NOW() - INTERVAL ? MINUTE)`,
      [ipHash, WINDOW_MINUTES],
    );
    if (Number(recent?.count ?? 0) >= MAX_PER_WINDOW) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Try again later or email us directly.' },
        { status: 429 },
      );
    }

    const details = [
      name && `Name: ${name}`,
      phone && `Phone: ${phone}`,
      company && `Company: ${company}`,
      project && `Building: ${project}`,
      service && `Service: ${service}`,
      budget && `Budget: ${budget}`,
      timeline && `Timeline: ${timeline}`,
      engineers && `Engineers: ${engineers}`,
      note && `Brief: ${note}`,
    ]
      .filter(Boolean)
      .join('\n');

    await query(
      'INSERT INTO leads (email, plan_slug, message, source_page, ip_hash) VALUES (?, ?, ?, ?, ?)',
      [email, planSlug, details || null, sourcePage, ipHash],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('POST /api/leads failed', error);
    return NextResponse.json(
      { ok: false, error: 'We could not save your message. Email us directly and we will pick it up.' },
      { status: 500 },
    );
  }
}
