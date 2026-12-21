import { query, queryOne, withDbFallback } from '@/lib/db';
import { parseJsonArray } from '@/lib/utils';
import { services as seedServices } from '@/db/content/services';
import type { Service, ServiceFeature } from '@/lib/types';

type ServiceRow = Omit<Service, 'included' | 'stages' | 'tech' | 'features'> & {
  included: unknown;
  stages: unknown;
  features: unknown;
};

function parseFeatures(value: unknown): ServiceFeature[] {
  return parseJsonArray(value)
    .filter((item): item is ServiceFeature =>
      Boolean(item && typeof item === 'object' && 'title' in item),
    )
    .map((item) => ({
      title: String(item.title),
      description: String(item.description ?? ''),
      meta: String(item.meta ?? ''),
    }));
}

async function withTech(rows: ServiceRow[]): Promise<Service[]> {
  if (!rows.length) return [];
  const ids = rows.map((r) => r.id);
  const tech = await query<{ service_id: number; name: string }>(
    `SELECT service_id, name FROM service_tech WHERE service_id IN (${ids.map(() => '?').join(',')}) ORDER BY sort_order`,
    ids,
  );
  return rows.map((row) => ({
    ...row,
    included: parseJsonArray<string>(row.included),
    stages: parseJsonArray<string>(row.stages),
    features: parseFeatures(row.features),
    tech: tech.filter((t) => t.service_id === row.id).map((t) => t.name),
  }));
}

const fallbackServices = (): Service[] =>
  seedServices.map((s, i) => ({
    ...s,
    id: i + 1,
    stages: [],
  }));

export async function getServices(): Promise<Service[]> {
  return withDbFallback(async () => {
    const rows = await query<ServiceRow>('SELECT * FROM services ORDER BY sort_order');
    return withTech(rows);
  }, fallbackServices);
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return withDbFallback(
    async () => {
      const row = await queryOne<ServiceRow>('SELECT * FROM services WHERE slug = ? LIMIT 1', [slug]);
      if (!row) return null;
      const [service] = await withTech([row]);
      return service;
    },
    () => fallbackServices().find((s) => s.slug === slug) ?? null,
  );
}
