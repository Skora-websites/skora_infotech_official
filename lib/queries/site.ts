import { query, queryOne, withDbFallback } from '@/lib/db';
import {
  buildCommitDays,
  clients as seedClients,
  faqs as seedFaqs,
  plans as seedPlans,
  processSteps as seedProcessSteps,
  reviews as seedReviews,
  settings as seedSettings,
  stats as seedStats,
  team as seedTeam,
  tools as seedTools,
} from '@/db/content/seed-data';
import type {
  Client,
  CommitDay,
  Faq,
  Plan,
  ProcessStep,
  Review,
  SiteSettings,
  Stat,
  TeamMember,
  Tool,
} from '@/lib/types';

export async function getClients(): Promise<Client[]> {
  return withDbFallback(
    () => query<Client>('SELECT id, name, result FROM clients ORDER BY sort_order'),
    () => seedClients.map((c, i) => ({ id: i + 1, ...c })),
  );
}

export async function getTeam(): Promise<TeamMember[]> {
  return withDbFallback(
    () => query<TeamMember>('SELECT id, slug, name, role, bio, photo FROM team_members ORDER BY sort_order'),
    () => seedTeam.map((m, i) => ({ id: i + 1, ...m })),
  );
}

export async function getReviews(): Promise<Review[]> {
  return withDbFallback(
    () => query<Review>('SELECT * FROM reviews ORDER BY sort_order'),
    () => seedReviews.map((r, i) => ({ id: i + 1, avatar: '', ...r })),
  );
}

export async function getPlans(): Promise<Plan[]> {
  return withDbFallback(
    async () => {
      const plans = await query<Omit<Plan, 'features'>>('SELECT * FROM pricing_plans ORDER BY sort_order');
      const features = await query<{ plan_id: number; text: string }>(
        'SELECT plan_id, text FROM plan_features ORDER BY sort_order',
      );
      return plans.map((plan) => ({
        ...plan,
        features: features.filter((f) => f.plan_id === plan.id).map((f) => f.text),
      }));
    },
    () => seedPlans.map((p, i) => ({ id: i + 1, sort_order: i + 1, ...p })),
  );
}

export async function getFaqs(): Promise<Faq[]> {
  return withDbFallback(
    () => query<Faq>('SELECT id, question, answer FROM faqs ORDER BY sort_order'),
    () => seedFaqs.map((f, i) => ({ id: i + 1, ...f })),
  );
}

export async function getTools(): Promise<Tool[]> {
  return withDbFallback(
    () => query<Tool>('SELECT id, monogram, name, category FROM tech_tools ORDER BY sort_order'),
    () => seedTools.map(([monogram, name, category], i) => ({ id: i + 1, monogram, name, category })),
  );
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return withDbFallback(
    async () => {
      const steps = await query<Omit<ProcessStep, 'tickets'>>(
        'SELECT id, number, title, week_range, summary FROM process_steps ORDER BY sort_order',
      );
      const tickets = await query<{ id: number; step_id: number; code: string; title: string }>(
        'SELECT id, step_id, code, title FROM process_tickets ORDER BY sort_order',
      );
      return steps.map((step) => ({
        ...step,
        tickets: tickets
          .filter((t) => t.step_id === step.id)
          .map(({ id, code, title }) => ({ id, code, title })),
      }));
    },
    () =>
      seedProcessSteps.map((step, i) => ({
        id: i + 1,
        number: step.number,
        title: step.title,
        week_range: step.week_range,
        summary: step.summary,
        tickets: step.tickets.map(([code, title], j) => ({ id: i * 10 + j + 1, code, title })),
      })),
  );
}

export async function getStats(): Promise<Stat[]> {
  return withDbFallback(
    () => query<Stat>('SELECT `key`, value, label FROM site_stats'),
    () => seedStats.map(([key, value, label]) => ({ key, value, label })),
  );
}

export async function getStat(key: string): Promise<Stat | null> {
  return withDbFallback(
    () => queryOne<Stat>('SELECT `key`, value, label FROM site_stats WHERE `key` = ? LIMIT 1', [key]),
    () => {
      const found = seedStats.find(([k]) => k === key);
      return found ? { key: found[0], value: found[1], label: found[2] } : null;
    },
  );
}

export async function getSettings(): Promise<SiteSettings> {
  return withDbFallback(
    async () => {
      const rows = await query<{ key: string; value: string }>('SELECT `key`, value FROM site_settings');
      return Object.fromEntries(rows.map((r) => [r.key, r.value]));
    },
    () => ({ ...seedSettings }),
  );
}

export async function getCommitActivity(): Promise<CommitDay[]> {
  return withDbFallback(
    () => query<CommitDay>('SELECT day, commits FROM commit_activity ORDER BY day'),
    () => buildCommitDays(),
  );
}

export async function getCommitTotal(): Promise<number> {
  return withDbFallback(
    async () => {
      const row = await queryOne<{ total: number }>('SELECT COALESCE(SUM(commits), 0) AS total FROM commit_activity');
      return Number(row?.total ?? 0);
    },
    () => buildCommitDays().reduce((sum, day) => sum + day.commits, 0),
  );
}
