# PROJECT_RULES.md — SKORA (Skora Infotech)

Persistent engineering constitution for `skora-infotech`. Every task must inspect relevant sections here and follow existing codebase conventions.

---

## 1. Project Overview, Objectives & Scope
- **Product:** Corporate marketing site and lightweight CMS/admin portal for **SKORA (Skora Infotech)**, a Noida-based digital marketing and technology studio.
- **Target audience:** Prospective business clients (startups, clinics/healthcare, education, logistics, publishing, growth teams) browsing services, case studies, pricing, process, and insights; internal SKORA editors/admins managing content and leads.
- **Core workflows:**
  1. Public marketing pages rendered from MySQL (`site_settings`, `services`, `case_studies`, `blog_posts`, `reviews`, `team_members`, `pricing_plans`, `faqs`, `process_steps`, `tech_tools`, `commit_activity`, `site_stats`).
  2. Interactive pricing estimator (`components/sections/PricingSection.tsx`) linking to `/contact?plan=...&engineers=...`.
  3. Lead capture (`components/sections/CtaSection.tsx`, `components/sections/ContactForm.tsx` -> `POST /api/leads`) with validation, IP hashing, and hourly rate limiting.
  4. Admin portal (`/admin`, `/admin/login`, CRUD for blog, case studies, FAQs, pricing, reviews, team; read-only leads view + CSV export at `/admin/leads/export`).
- **Out of scope unless explicitly requested:** E-commerce checkout/payments, multi-tenant user accounts, public user registration, external CRM webhooks.

---

## 2. Technology Stack & Approved Dependencies
- **Runtime & Framework:** Node.js `v24.x`, Next.js `15.5.x` (App Router, `next.config.ts`), React `19.0.0`, TypeScript `5.7+` (`strict: true`).
- **Styling & Motion:** Tailwind CSS `3.4.x`, PostCSS `8.5.x`, Autoprefixer, `framer-motion` `11.x`, `lenis` `1.x`.
- **Database & Auth:** MySQL 8 (`utf8mb4`, `mysql2/promise` pool in `lib/db.ts`), `jose` (HS256 JWT sessions), `bcryptjs` (password hashing, cost 12).
- **Tooling:** `eslint` `9.x` + `eslint-config-next` (`eslint.config.mjs`), `tsx` (`db:migrate`, `db:seed`, `node:test` runner).
- **Policy:** Do not add new npm dependencies when Node stdlib, browser APIs, or an already-installed package solves the problem. Never upgrade major dependency versions (e.g., Next 15 -> 16) without compatibility assessment and full test/build verification.

---

## 3. Architecture, Folder Structure & Coding Conventions
- **Directory layout:**
  - `app/`: App Router pages, route handlers (`app/api/health/route.ts`, `app/api/leads/route.ts`, `app/admin/leads/export/route.ts`), error/loading boundaries (`app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx`, `app/loading.tsx`, `app/template.tsx`), `app/admin/*`.
  - `components/site/`: Global shell (`Header.tsx`, `Footer.tsx`, `Loader.tsx`, `PivotMenu.tsx`, `SmoothScroll.tsx`).
  - `components/sections/`: Page sections and interactive forms/carousels.
  - `components/ui/`: Reusable primitives (`Reveal.tsx`, `Motion.tsx`, `NumberFlow.tsx`, `PageIntro.tsx`, `FilterTabs.tsx`, `ShareButton.tsx`, `icons.tsx`, hero canvases).
  - `components/admin/`: Admin nav, form fields (`fields.tsx`), `ConfirmSubmit.tsx`.
  - `lib/`: `db.ts` (pool + `query`/`queryOne`), `auth-token.ts` (Edge-safe JWT), `auth.ts` (`getAdminSession`, `requireAdmin`), `actions/auth.ts`, `queries/*` (read functions per domain), `nav.ts`, `types.ts`, `utils.ts`.
  - `db/`: `schema.sql`, `env.ts`, `migrate.ts`, `seed.ts`, `content/services.ts`, `content/seed-data.ts`.
  - `public/`: Self-hosted `fonts/` and `images/`.
  - `tests/`: Automated `node:test` suites (`*.test.ts`).
- **Conventions:**
  - Server Components by default; add `'use client'` only where browser APIs, state, or Framer Motion/Lenis require it.
  - Dynamic rendering (`export const dynamic = 'force-dynamic'` in `app/layout.tsx`) so live MySQL content is served and builds do not depend on a running database.
  - All marketing copy and content live in MySQL (`site_settings` and domain tables), not hardcoded in JSX. Public read queries (`lib/queries/*`) use `withDbFallback()` (`lib/db.ts`) to serve read-only canonical data from `db/content/*` when MySQL is unreachable (`ECONNREFUSED`), while `/api/health`, `/admin/*`, `login()`, and `POST /api/leads` always require live MySQL.
  - Reuse shared helpers (`lib/utils.ts`: `cn`, `parseJsonArray`, `csvCell`; `lib/queries/*`; `db/env.ts`: `loadEnvLocal`).

---

## 4. Naming Conventions & Reusable Component Rules
- **Files:** PascalCase for React components (`ContactForm.tsx`, `FaqTerminal.tsx`), camelCase for utilities/modules (`auth-token.ts` / `site.ts`), lowercase App Router segments (`page.tsx`, `route.ts`, `layout.tsx`).
- **Symbols:** PascalCase for components and TS `type`s (`CaseStudy`, `SiteSettings`), camelCase for functions/variables, `SCREAMING_SNAKE_CASE` for constants/env vars (`SESSION_COOKIE`, `MAX_PER_WINDOW`).
- **Component reuse:** Build new pages with existing primitives (`PageIntro`, `CtaSection`, `Reveal`, `Words`, `icons.tsx`, `AdminNav`, `Field`/`Area`/`Toggle`/`SaveRow`) before creating new components. Keep components single-purpose.

---

## 5. UI/UX, Branding, Typography, Spacing & Responsive Design
- **Design tokens (`app/globals.css`, `tailwind.config.ts`):**
  - Light canvas `--canvas: #edf2f9`, dark band `.band-dark` `--canvas: #08111f`, accent `#2563eb` (light) / `#60a5fa` (dark), status `--green` / `--danger`.
  - Brand ink `#08111f`, cloud `#edf2f9`, card `#f8fbff`, panel `#e3eaf4`, hairline `--line`.
- **Typography:** Self-hosted in `public/fonts/`: `Archivo` (`font-display`), `Instrument Sans` (`font-body`), `JetBrains Mono` (`font-mono`). No external font CDNs.
- **Layout:** Container max-width `1440px` (`--max`), fluid horizontal padding `clamp(20px, 4vw, 56px)` (`--pad`). Mobile-first grids (`sm:`, `md:`, `lg:`).
- **Motion:** Respect `prefers-reduced-motion` across all animations (`useReducedMotion()` in `Loader`, `FaqTerminal`, `NumberFlow`, `PricingSection`, `ReviewsCarousel`, `ServicesStepper`, `TeamCarousel`, `Template`, `SmoothScroll`).
- **Currency:** Display prices in INR (`₹`, `en-IN` formatting).

---

## 6. Accessibility Requirements (WCAG 2.2 AA)
- Maintain semantic landmarks (`<header>`, `<main id="main">`, `<footer>`, `<nav aria-label="...">`) and skip-to-content link in `app/layout.tsx`.
- Every form control must have an associated `<label htmlFor>` (or `fieldset`/`legend`), `aria-required`, `aria-invalid`, and `aria-describedby` for inline errors (`ContactForm.tsx`, `CtaSection.tsx`).
- Status updates and errors must use `role="alert"` or `aria-live="polite|assertive"`.
- Dialogs/menus (`Loader.tsx`, `PivotMenu.tsx`) must support `Escape` to close, focus management/`inert` when closed, and visible keyboard focus states.
- Minimum touch target ~`38px–44px` on interactive controls; meaningful `alt` text on content images (`alt=""` on decorative slices).

---

## 7. Performance & Core Web Vitals Targets
- **Targets (mobile & desktop):** LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
- Preload critical self-hosted WOFF2 fonts (`archivo-var.woff2`, `instrument-sans-400.woff2`) with immutable 1-year `Cache-Control` on `/fonts/*` (`next.config.ts`).
- Keep `next/image` formats `['image/avif', 'image/webp']` enabled; avoid adding heavy client-side JS libraries or unnecessary `'use client'` boundaries on data-fetching components.
- Guard `generateStaticParams()` against offline DB during build; execute independent DB queries in `Promise.all(...)`.

---

## 8. SEO, Metadata, Structured Data & Crawler Policies
- Define `metadataBase` and `alternates.canonical` in `app/layout.tsx`; emit `Organization` JSON-LD (`<script type="application/ld+json">` with `<` escaped as `\u003c`); set per-page `title`, `description`, and `openGraph`/`twitter` metadata on all public pages and `generateMetadata()` on `[slug]` routes.
- Keep `/admin` and `/admin/login` marked `robots: { index: false, follow: false }`.
- Maintain `app/robots.ts` (allowing `/`, disallowing `/admin` and `/api/`, linking `/sitemap.xml`) and `app/sitemap.ts` (static public routes + dynamic `/services/[slug]`, `/work/[slug]`, `/blog/[slug]`).

---

## 9. AI Crawling & Agent Compatibility
- Keep public content server-rendered as clean semantic HTML without client-only hydration gates (ensure `noscript` fallback stays intact in `app/layout.tsx`).
- Maintain explicit AI crawler directives (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) in `app/robots.ts` and the studio summary in `public/llms.txt`.

---

## 10. Security, Authentication, Authorization & Data Protection
- **Session management:** HS256 JWT (`cf_admin` cookie, `httpOnly`, `sameSite: 'lax'`, `secure: NODE_ENV === 'production'`, 7d expiry) via `lib/auth-token.ts`.
  - Production **requires** `ADMIN_SESSION_SECRET` (>= 32 chars); never fall back to a hardcoded secret in production.
- **Authorization (defense in depth):**
  - `middleware.ts` protects `/admin/:path*` (except `/admin/login`).
  - Every admin Route Handler (`app/admin/leads/export/route.ts`) must call `getAdminSession()` and return `401` if unauthenticated.
  - Every admin Server Action must call `await requireAdmin()`.
- **Passwords & PII:** Hash passwords with `bcryptjs` (cost >= 12). Hash lead IPs with SHA-256 + secret salt (`ip_hash`); never store raw IPs. Neutralize CSV formula prefixes (`= + - @ \t`) in `csvCell()`.
- **HTTP headers (`next.config.ts`):** `poweredByHeader: false`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`.
- **CORS / Payment webhooks:** N/A (same-origin APIs only; no payment processor integrated).

---

## 11. Backend, API, Database & Data-Integrity Rules
- **Single pool:** Use `pool`, `query()`, and `queryOne()` in `lib/db.ts`; never create ad-hoc pools inside request handlers.
- **SQL safety:** Always use parameterized `?` placeholders; never interpolate untrusted input into SQL strings.
- **Rate limiting:** `POST /api/leads` limits submissions to `5` per `60` minutes per `ip_hash` (`429` when exceeded). Note: `x-forwarded-for` assumes a trusted reverse proxy strips/sets client IP headers.
- **Schema & migrations:** Additive changes in `db/schema.sql` + idempotent `ALTER` checks in `db/migrate.ts` (note: `npm run db:seed` `TRUNCATE`s all tables and is for fresh/dev databases only).
- **Transactions:** Wrap multi-table seed/write operations in `beginTransaction()` / `commit()` / `rollback()`.
- **Background workers / scheduled jobs:** N/A.

---

## 12. Error Handling, Validation & Application States
- **API routes:** Validate request JSON shape (`typeof payload === 'object' && !Array.isArray(payload)`), email format, phone digits (7–15), and field lengths (`cleanLine()` strips `\r\n\t`). Return `400` on invalid input, `429` on rate limit, `500` on unexpected DB error without leaking stack traces.
- **Admin actions:** Validate required fields (`slug`, `title`, `client`, `name`, `question`) and positive integer IDs before mutating DB; revalidate affected public paths (`revalidatePath`).
- **UI states:** Every interactive form handles `idle`, `loading` (`disabled` + `aria-busy`), `success`, and `error`; parse fetch responses defensively (`res.json().catch(() => ({}))`). Handle empty states (e.g., `/insights`, `/admin/leads`).
- **Global recovery:** `app/error.tsx` handles route errors; `app/global-error.tsx` handles `RootLayout` / DB-unavailable failures; `app/not-found.tsx` handles missing slugs (`notFound()`).

---

## 13. Testing Strategy & Acceptance Criteria
- **Runner:** `npm test` (`tsx --test tests/*.test.ts`), `npm run typecheck` (`tsc --noEmit`), `npm run lint` (`eslint .`), `npm run build` (`next build`).
- **Required coverage:**
  - Unit tests: JWT signing/verification & production secret enforcement, `middleware.ts` auth redirects, `parseJsonArray`/`parseCaseBody`, `csvCell` injection escaping.
  - Route/API tests: `GET /api/health` (200/503), `POST /api/leads` (400/429/200 + IP hashing/sanitization) with `pool.query` mocked.
- **Release gate:** `lint`, `typecheck`, `test`, and `build` must all exit 0; `GET /api/health` must return `200` against migrated/seeded MySQL; critical user journeys (`/`, `/services/[slug]`, `/work/[slug]`, `/blog/[slug]`, `/contact`, `/admin/login` + CRUD + CSV export) must be verified against live DB before release.

---

## 14. Logging, Monitoring & Debugging
- Log server-side failures via `console.error('<METHOD /route> failed', error)` without printing passwords, tokens, or full PII payloads.
- Remove temporary debug logs (`console.log`, `.dev.log`, ad-hoc screenshots) before committing.
- Use `GET /api/health` (`{ ok: true, db: "up" }` / `503`) for uptime/readiness probes.

---

## 15. Environment Variables, Secrets & Configuration Rules
- **Required variables (see `.env.example`):**
  - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
  - `ADMIN_SESSION_SECRET` (>= 32 random chars in production; e.g., `openssl rand -hex 32`)
  - `NEXT_PUBLIC_SITE_URL` (canonical public origin)
  - `ADMIN_EMAIL`, `ADMIN_PASSWORD` (used only by `npm run db:seed`)
- Never commit `.env.local`, `.env*.local`, real credentials, or production dumps. Never reference server-only secrets (`DB_*`, `ADMIN_*`) in `'use client'` modules.

---

## 16. Git, Deployment, Backup & Rollback Conventions
- **Repository note:** Initialize Git (`.git` is currently absent) before production workflows; verify `.gitignore` excludes `node_modules`, `.next`, `.env*.local`, `*.tsbuildinfo`, `next-env.d.ts`, logs.
- **Build & start:** `npm ci` -> `npm run db:migrate` -> `npm run build` -> `npm run start`.
- **Backups & rollback:** Take a `mysqldump` snapshot before applying schema/data changes in production. Never run `npm run db:seed` on production. Roll back by restoring the DB snapshot (if schema changed) and redeploying the previous build artifact.

---

## 17. Dependency Management & Third-Party Integration Policies
- Commit `package-lock.json` for reproducible installs (`npm ci`).
- Run `npm audit --omit=dev` before releases and triage advisories by actual exploitability (e.g., build-time-only CSS tooling vs. runtime request paths).
- Third-party integrations: Currently none in runtime code (external links only to social URLs / `mailto:` / `tel:`; GA4 is referenced in privacy copy only). Any future analytics/email/CRM integration requires updating Section 15 and privacy disclosures.

---

## 18. Legal, Privacy & Licensing Requirements
- **Software licenses:** Direct dependencies are `MIT` (and `typescript` `Apache-2.0`); no GPL/AGPL runtime dependencies. Preserve license notices and verify licenses before adding packages.
- **Privacy & compliance:** Adhere to India's **DPDP Act 2023** commitments stated in `/privacy` (`privacy_body`), NDA confidentiality, and minimal data collection (hashed IPs, essential `cf_admin` cookie only, no third-party data resale or tracking cookies unless consented analytics is explicitly added).

---

## 19. File Management & Documentation Conventions
- Keep `README.md`, `.env.example`, and `PROJECT_RULES.md` aligned whenever setup commands, env vars, or architecture change.
- Place tests in `tests/` (never inside `app/` or `public/`).
- Do not leave unused assets, temp logs, or backup files in the workspace.

---

## 20. Prohibited Practices & Project-Specific Exceptions
- **Prohibited:**
  - Hardcoding secrets or weakening production `ADMIN_SESSION_SECRET` validation.
  - Adding admin mutations/exports without `requireAdmin()` / `getAdminSession()`.
  - Building raw SQL with string interpolation or returning raw stack traces to clients.
  - Using `npm run db:seed` against non-empty/production databases.
  - Silencing lint/type errors with `@ts-ignore` or blanket rule disables without justification.
- **Project-specific exceptions:**
  - `eslint-disable-next-line @next/next/no-img-element` is permitted on `<img>` tags in custom 3D/cover layouts (`tilted-grid-hero.tsx`, `Header.tsx`, `Footer.tsx`, `PivotMenu.tsx`, `work/[slug]`, `blog/[slug]`) where CSS sizing/transforms require raw `<img>`; optimize image dimensions at source.
  - `db/migrate.ts` and `db/seed.ts` use `multipleStatements: true` for `schema.sql` / truncate setup only — never enable `multipleStatements` on `lib/db.ts`.
