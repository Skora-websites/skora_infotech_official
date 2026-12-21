type ClassValue = string | false | null | undefined;

export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}

/** Parse a JSON array column or settings string without throwing on empty/malformed data. */
export function parseJsonArray<T = unknown>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (typeof value !== 'string' || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

/** Escape a CSV field and neutralize spreadsheet formula prefixes. */
export function csvCell(value: unknown): string {
  const raw = value == null ? '' : String(value).replace(/\r?\n/g, ' ');
  const safe = /^[=+\-@\t]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function isPastHero(heroBottom: number | null, scrollY: number, headerHeight = 62): boolean {
  return heroBottom !== null ? heroBottom <= headerHeight : scrollY > 24;
}

/** Resolve the canonical public site URL across local dev, Vercel previews, and custom domains. */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3000');
  return raw.replace(/\/$/, '');
}
