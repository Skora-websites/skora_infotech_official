# SKORA — Skora Infotech

Official website and lead-capture platform for **SKORA**, built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Public pages load live content from **MySQL** when configured and automatically fall back to curated TypeScript seed data (`db/content/*`) when no database is connected — so the site builds and runs cleanly both locally and in preview environments.

---

## Tech stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v3 with custom CSS role tokens (`#08111f` ink, `#edf2f9` cloud, `#2563eb` / `#60a5fa` cobalt accents) and self-hosted `Archivo`, `Instrument Sans`, and `JetBrains Mono` fonts
- **Motion & visuals:** Framer Motion, Lenis smooth scroll, Lucide icons, and `@lucasmarkes/hairline` interactive isometric figures
- **Database & admin:** `mysql2/promise` + `jose` JWT cookies + `bcryptjs` for `/admin` CMS and lead export

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure environment variables
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **No MySQL locally?** You do not need MySQL running just to preview or build the public website. Public pages automatically serve read-only seed content until MySQL is configured.

### Enabling MySQL & `/admin` (optional)

1. Fill in `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `ADMIN_SESSION_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `.env.local`.
2. Create tables and seed initial content + admin user:

```bash
npm run db:migrate
npm run db:seed
```

3. Sign in at `/admin/login`. Health status is available at `GET /api/health`.

---

## Deploying to Vercel

1. Import this GitHub repository in **Vercel** (`Framework Preset: Next.js`, default `npm run build`).
2. Add environment variables in **Project Settings -> Environment Variables**:

   | Variable | Required | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | Recommended | Your production domain, e.g. `https://skorainfotech.com` (automatically falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`) |
   | `ADMIN_SESSION_SECRET` | Required in prod | Random string of at least 32 characters (`openssl rand -hex 32`) |
   | `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Needed for `/api/leads` & `/admin` | Managed MySQL credentials; public routes still render using fallback seed content if omitted |

3. Deploy — `next build` pre-renders all static and dynamic slug routes (`/services/[slug]`, `/work/[slug]`, `/blog/[slug]`) cleanly.

---

## Useful scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Build production bundle |
| `npm run start` | Serve production build |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the repo |
| `npm test` | Run Node built-in test suite (`tsx --test tests/*.test.ts`) |
| `npm run db:migrate` | Apply `db/schema.sql` to MySQL |
| `npm run db:seed` | Populate initial content and admin account |

---

## Project structure

```
app/
  page.tsx                 Home page
  services/                All services overview + [slug] detail pages
  healthcare/              Healthcare solutions, segmentation & delivery Gantt charts
  work/                    Case studies archive + [slug] pages
  process/ pricing/ about/ insights/ contact/ privacy/ terms/
  admin/                   Protected CMS dashboard & lead CSV export
  api/leads/               Rate-limited lead submission endpoint
  api/health/              Database health endpoint
components/
  sections/                Page sections (Hero, LetsTalk, HealthcareGantt, etc.)
  site/                    Header, Footer, PivotMenu, CustomCursor, CustomScrollbar
  ui/                      Shared UI primitives & interactive figures
db/                        MySQL schema, migrations, seed scripts & fallback content
lib/                       DB pool, queries, auth helpers & shared utilities
public/                    Self-hosted fonts and static images
tests/                     API, fallback, security, SEO & utility tests
```
