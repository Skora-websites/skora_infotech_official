import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'cf_admin';

export type AdminSession = { sub: string; email: string };

const DEV_FALLBACK = 'skora-development-session-secret-change-me';

export function getSessionSecret(): Uint8Array {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('ADMIN_SESSION_SECRET must be set in production.');
    }
    return new TextEncoder().encode(DEV_FALLBACK);
  }
  if (process.env.NODE_ENV === 'production' && value.length < 32) {
    throw new Error('ADMIN_SESSION_SECRET must be at least 32 characters in production.');
  }
  return new TextEncoder().encode(value);
}

export async function createSessionToken(userId: number, email: string) {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSessionSecret());
}

export async function verifySessionToken(token: string | undefined): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSessionSecret());
    if (!payload.sub) return null;
    return { sub: payload.sub, email: String(payload.email ?? '') };
  } catch {
    return null;
  }
}
