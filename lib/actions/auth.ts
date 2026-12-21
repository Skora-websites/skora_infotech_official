'use server';

import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { RowDataPacket } from 'mysql2';
import { isDbUnavailable, queryOne } from '@/lib/db';
import { SESSION_COOKIE, createSessionToken } from '@/lib/auth';

export async function login(formData: FormData) {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const rawNext = String(formData.get('next') || '/admin');
  const next = rawNext.startsWith('/admin') && !rawNext.startsWith('//') ? rawNext : '/admin';
  const password = String(formData.get('password') || '');

  if (!email || !password) {
    redirect(`/admin/login?error=1&next=${encodeURIComponent(next)}`);
  }

  let user: (RowDataPacket & { id: number; email: string; password_hash: string }) | null = null;
  try {
    user = await queryOne<RowDataPacket & { id: number; email: string; password_hash: string }>(
      'SELECT id, email, password_hash FROM admin_users WHERE email = ? LIMIT 1',
      [email],
    );
  } catch (error) {
    if (isDbUnavailable(error)) {
      redirect(`/admin/login?error=db&next=${encodeURIComponent(next)}`);
    }
    throw error;
  }

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    redirect(`/admin/login?error=1&next=${encodeURIComponent(next)}`);
  }

  const token = await createSessionToken(user.id, user.email);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect(next);
}

export async function logout() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect('/admin/login');
}
