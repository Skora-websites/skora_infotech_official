import { query, queryOne, withDbFallback } from '@/lib/db';
import { caseStudies as seedCaseStudies } from '@/db/content/seed-data';
import type { CaseBody, CaseStudy } from '@/lib/types';

type Row = Omit<CaseStudy, 'body'> & { body: unknown };

export function parseCaseBody(value: unknown): CaseBody {
  const empty: CaseBody = {
    excerpt: '',
    challenge: '',
    built: '',
    results: [],
    stack: [],
    timeline: '',
    quote: '',
    quote_author: '',
  };
  if (!value) return empty;
  if (typeof value === 'string') {
    if (!value.trim()) return empty;
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? { ...empty, ...(parsed as Partial<CaseBody>) }
        : empty;
    } catch {
      return empty;
    }
  }
  return typeof value === 'object' && !Array.isArray(value)
    ? { ...empty, ...(value as Partial<CaseBody>) }
    : empty;
}

const map = (row: Row): CaseStudy => ({ ...row, body: parseCaseBody(row.body) });

const fallbackCases = (): CaseStudy[] =>
  seedCaseStudies.map((c, i) => ({
    id: i + 1,
    slug: c.slug,
    number: c.number,
    client: c.client,
    industry: c.industry,
    type: c.type,
    title: c.title,
    metric_value: c.metric_value,
    metric_label: c.metric_label,
    cover_image: c.cover_image,
    featured: c.featured,
    sort_order: i + 1,
    body: {
      excerpt: c.excerpt,
      challenge: c.challenge,
      built: c.built,
      results: c.results,
      stack: c.stack,
      timeline: c.timeline,
      quote: c.quote,
      quote_author: c.quote_author,
    },
  }));

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return withDbFallback(
    async () => {
      const rows = await query<Row>('SELECT * FROM case_studies ORDER BY sort_order');
      return rows.map(map);
    },
    fallbackCases,
  );
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  return withDbFallback(
    async () => {
      const row = await queryOne<Row>('SELECT * FROM case_studies WHERE slug = ? LIMIT 1', [slug]);
      return row ? map(row) : null;
    },
    () => fallbackCases().find((c) => c.slug === slug) ?? null,
  );
}

export async function getNextCase(slug: string): Promise<CaseStudy | null> {
  return withDbFallback(
    async () => {
      const rows = await query<Row>('SELECT * FROM case_studies ORDER BY sort_order');
      if (!rows.length) return null;
      const index = rows.findIndex((r) => r.slug === slug);
      return map(rows[(index + 1) % rows.length]);
    },
    () => {
      const cases = fallbackCases();
      if (!cases.length) return null;
      const index = cases.findIndex((c) => c.slug === slug);
      return cases[(index + 1) % cases.length];
    },
  );
}
