import mysql from 'mysql2/promise';

declare global {
  var __codeforgePool: mysql.Pool | undefined;
}

export const pool =
  global.__codeforgePool ??
  mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'codeforge',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
    dateStrings: ['DATE'],
  });

if (process.env.NODE_ENV !== 'production') {
  global.__codeforgePool = pool;
}

const OFFLINE_CODES = new Set([
  'ECONNREFUSED',
  'ECONNRESET',
  'ETIMEDOUT',
  'ENOTFOUND',
  'PROTOCOL_CONNECTION_LOST',
  'ER_BAD_DB_ERROR',
  'ER_NO_SUCH_TABLE',
]);
let warnedFallback = false;

export function isDbUnavailable(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const err = error as { code?: unknown; errors?: unknown[] };
  if (typeof err.code === 'string' && OFFLINE_CODES.has(err.code)) return true;
  return Array.isArray(err.errors) && err.errors.some(isDbUnavailable);
}

/** Run a public read query, falling back to static seed data when MySQL is unreachable. */
export async function withDbFallback<T>(loader: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await loader();
  } catch (error) {
    if (!isDbUnavailable(error)) throw error;
    if (!warnedFallback) {
      warnedFallback = true;
      console.warn('MySQL is unreachable; serving read-only seed data until DB comes online.');
    }
    return fallback();
  }
}

/** Typed SELECT returning the row list. */
export async function query<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  const [rows] = await pool.query(sql, params);
  return rows as T[];
}

/** Typed SELECT returning the first row or null. */
export async function queryOne<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = [],
): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}
