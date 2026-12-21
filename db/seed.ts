import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import { services } from './content/services';
import {
  buildCommitDays,
  caseStudies,
  clients,
  faqs,
  plans,
  posts,
  processSteps,
  reviews,
  settings,
  stats,
  team,
  tools,
} from './content/seed-data';
import { loadEnvLocal } from './env';

loadEnvLocal();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'codeforge',
  multipleStatements: true,
});

async function main() {
  const conn = await pool.getConnection();
  try {
    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    for (const table of [
      'service_tech',
      'services',
      'case_studies',
      'clients',
      'team_members',
      'reviews',
      'plan_features',
      'pricing_plans',
      'faqs',
      'blog_posts',
      'tech_tools',
      'process_tickets',
      'process_steps',
      'site_stats',
      'commit_activity',
      'site_settings',
      'leads',
      'admin_users',
    ]) {
      await conn.query(`TRUNCATE TABLE \`${table}\``);
    }
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');
    await conn.beginTransaction();

    for (const [i, s] of services.entries()) {
      const [res] = await conn.query<mysql.ResultSetHeader>(
        `INSERT INTO services
          (slug, number, title, card_title, headline, summary, description, scope_title, scope_intro,
           features, cta_title, cta_text, cta_label, included, stages,
           metric_value, metric_label, from_price, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '', '', ?)`,
        [
          s.slug,
          s.number,
          s.title,
          s.card_title,
          s.headline,
          s.summary,
          s.description,
          s.scope_title,
          s.scope_intro,
          JSON.stringify(s.features),
          s.cta_title,
          s.cta_text,
          s.cta_label,
          JSON.stringify(s.included),
          '[]',
          i + 1,
        ],
      );
      for (const [j, tech] of s.tech.entries()) {
        await conn.query('INSERT INTO service_tech (service_id, name, sort_order) VALUES (?, ?, ?)', [
          res.insertId,
          tech,
          j + 1,
        ]);
      }
    }

    for (const [i, c] of caseStudies.entries()) {
      await conn.query(
        `INSERT INTO case_studies
          (slug, number, client, industry, type, title, metric_value, metric_label, cover_image, body, featured, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          c.slug,
          c.number,
          c.client,
          c.industry,
          c.type,
          c.title,
          c.metric_value,
          c.metric_label,
          c.cover_image,
          JSON.stringify({
            excerpt: c.excerpt,
            challenge: c.challenge,
            built: c.built,
            results: c.results,
            stack: c.stack,
            timeline: c.timeline,
            quote: c.quote,
            quote_author: c.quote_author,
          }),
          c.featured,
          i + 1,
        ],
      );
    }

    for (const [i, c] of clients.entries()) {
      await conn.query('INSERT INTO clients (name, result, sort_order) VALUES (?, ?, ?)', [
        c.name,
        c.result,
        i + 1,
      ]);
    }

    for (const [i, m] of team.entries()) {
      await conn.query(
        'INSERT INTO team_members (slug, name, role, bio, photo, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
        [m.slug, m.name, m.role, m.bio, m.photo, i + 1],
      );
    }

    for (const [i, r] of reviews.entries()) {
      await conn.query(
        `INSERT INTO reviews (client, author, author_role, avatar, initials, quote, pr_number, pr_title, filename, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [r.client, r.author, r.author_role, '', r.initials, r.quote, r.pr_number, r.pr_title, r.filename, i + 1],
      );
    }

    for (const [i, p] of plans.entries()) {
      const [res] = await conn.query<mysql.ResultSetHeader>(
        `INSERT INTO pricing_plans
          (slug, name, tagline, price, billing_label, is_popular, cta_label, base_price, engineer_price, engineers_default, designer_addon, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.slug,
          p.name,
          p.tagline,
          p.price,
          p.billing_label,
          p.is_popular,
          p.cta_label,
          p.base_price,
          p.engineer_price,
          p.engineers_default,
          p.designer_addon,
          i + 1,
        ],
      );
      for (const [j, f] of p.features.entries()) {
        await conn.query('INSERT INTO plan_features (plan_id, text, sort_order) VALUES (?, ?, ?)', [
          res.insertId,
          f,
          j + 1,
        ]);
      }
    }

    for (const [i, f] of faqs.entries()) {
      await conn.query('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)', [
        f.question,
        f.answer,
        i + 1,
      ]);
    }

    for (const [i, p] of posts.entries()) {
      await conn.query(
        `INSERT INTO blog_posts (slug, category, read_minutes, published_at, title, excerpt, body, cover_image, author, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [p.slug, p.category, p.read_minutes, p.published_at, p.title, p.excerpt, p.body, p.cover_image, p.author, i + 1],
      );
    }

    for (const [i, t] of tools.entries()) {
      await conn.query('INSERT INTO tech_tools (monogram, name, category, sort_order) VALUES (?, ?, ?, ?)', [
        t[0],
        t[1],
        t[2],
        i + 1,
      ]);
    }

    for (const [i, step] of processSteps.entries()) {
      const [res] = await conn.query<mysql.ResultSetHeader>(
        'INSERT INTO process_steps (number, title, week_range, summary, sort_order) VALUES (?, ?, ?, ?, ?)',
        [step.number, step.title, step.week_range, step.summary, i + 1],
      );
      for (const [j, t] of step.tickets.entries()) {
        await conn.query('INSERT INTO process_tickets (step_id, code, title, sort_order) VALUES (?, ?, ?, ?)', [
          res.insertId,
          t[0],
          t[1],
          j + 1,
        ]);
      }
    }

    for (const [key, value, label] of stats) {
      await conn.query('INSERT INTO site_stats (`key`, value, label) VALUES (?, ?, ?)', [key, value, label]);
    }

    for (const [key, value] of Object.entries(settings)) {
      await conn.query('INSERT INTO site_settings (`key`, value) VALUES (?, ?)', [key, value]);
    }

    const commits = buildCommitDays();
    for (const row of commits) {
      await conn.query('INSERT INTO commit_activity (day, commits) VALUES (?, ?)', [row.day, row.commits]);
    }

    const email = process.env.ADMIN_EMAIL || 'info@skorainfotech.com';
    const password = process.env.ADMIN_PASSWORD || 'change-me-now';
    const hash = await bcrypt.hash(password, 12);
    await conn.query('INSERT INTO admin_users (email, password_hash) VALUES (?, ?)', [email, hash]);

    await conn.commit();
    const [[sum]] = await conn.query<mysql.RowDataPacket[]>(
      'SELECT SUM(commits) AS total FROM commit_activity',
    );
    console.log(
      `Seeded ${services.length} services, ${caseStudies.length} case studies, ${reviews.length} reviews, ${posts.length} posts, ${faqs.length} FAQs, ${tools.length} tools, 365 days (${sum.total} commits).`,
    );
    console.log(`Admin user: ${email}`);
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

