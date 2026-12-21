'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { EASE } from '@/components/ui/Motion';

type ChartId = 'website' | 'crm';

type GanttTask = {
  code: string;
  phase: string;
  owner: string;
  title: string;
  summary: string;
  start: number;
  span: number;
  weeks: string;
  barTag: string;
  deliverable: string;
  clinicInput: string;
  checkpoint: string;
};

type ChartMeta = {
  label: string;
  value: string;
};

type ChartSpec = {
  id: ChartId;
  tabLabel: string;
  title: string;
  duration: string;
  summary: string;
  meta: ChartMeta[];
  weeks: string[];
  tasks: GanttTask[];
};

const CHARTS: Record<ChartId, ChartSpec> = {
  website: {
    id: 'website',
    tabLabel: 'Website',
    title: 'Clinic & hospital website',
    duration: '2–4 weeks',
    summary:
      'Patient-first medical website built around department pages, doctor trust, mobile booking, and local search visibility.',
    meta: [
      { label: 'Timeline', value: '4 weekly sprints' },
      { label: 'Scope', value: '5 milestones' },
      { label: 'Reviews', value: '2 staging drops' },
      { label: 'Handover', value: 'CMS + guide video' },
    ],
    weeks: ['W01', 'W02', 'W03', 'W04'],
    tasks: [
      {
        code: '01',
        phase: 'Discovery',
        owner: 'Product',
        title: 'Practice audit, sitemap & clinical copy',
        summary: 'Departments, doctor roster, and patient-ready copy',
        start: 1,
        span: 1,
        weeks: 'Week 01',
        barTag: 'Sitemap + Copy',
        deliverable:
          'Page architecture for specialties, doctors, fees/FAQs, and jargon-free copy written around patient concerns.',
        clinicInput: 'Doctor list, degrees, OPD timings, and priority treatments.',
        checkpoint: 'Sitemap & copy locked',
      },
      {
        code: '02',
        phase: 'Build',
        owner: 'Design & Eng',
        title: 'Mobile-first UI & editable CMS',
        summary: 'Fast Next.js pages with editable doctor schedules',
        start: 1,
        span: 2,
        weeks: 'Weeks 01–02',
        barTag: 'UI + Staging',
        deliverable:
          'Responsive staging site with structured CMS collections so your staff can update doctors, hours, or camps in minutes.',
        clinicInput: 'Clinic photos, branding assets, and staging walkthrough.',
        checkpoint: 'Staging build v1',
      },
      {
        code: '03',
        phase: 'Intake',
        owner: 'Engineering',
        title: 'Appointment forms & WhatsApp routing',
        summary: 'Branch-wise alerts straight to reception desk',
        start: 2,
        span: 2,
        weeks: 'Weeks 02–03',
        barTag: 'Booking flow',
        deliverable:
          'Callback forms, slot request widgets, and click-to-WhatsApp routing tagged by treatment and clinic branch.',
        clinicInput: 'Front-desk WhatsApp numbers and email recipients.',
        checkpoint: 'Test leads verified',
      },
      {
        code: '04',
        phase: 'Local SEO',
        owner: 'Growth',
        title: 'Google Business, schema & analytics',
        summary: 'MedicalClinic schema, city pages & GA4 events',
        start: 3,
        span: 2,
        weeks: 'Weeks 03–04',
        barTag: 'Local SEO',
        deliverable:
          'Physician and MedicalClinic JSON-LD markup, local search pages, Google Business link sync, and call/form tracking.',
        clinicInput: 'Google Business Profile manager access.',
        checkpoint: 'Search Console live',
      },
      {
        code: '05',
        phase: 'Launch',
        owner: 'QA & Team',
        title: 'Speed QA, DNS cutover & handover',
        summary: '95+ speed tuning, SSL switch + recorded training',
        start: 4,
        span: 1,
        weeks: 'Week 04',
        barTag: 'Go-live',
        deliverable:
          'Core Web Vitals tuning, zero-downtime DNS cutover, 301 redirects, and a recorded CMS handbook for clinic staff.',
        clinicInput: 'Domain registrar DNS access during cutover window.',
        checkpoint: 'Live in production',
      },
    ],
  },
  crm: {
    id: 'crm',
    tabLabel: 'Clinic management system',
    title: 'Clinic management & CRM system',
    duration: '6–8 weeks',
    summary:
      'End-to-end clinic software covering OPD scheduling, digital case sheets, billing, lab/pharmacy sync, and automated patient recalls.',
    meta: [
      { label: 'Timeline', value: '6–8 weeks' },
      { label: 'Scope', value: '7 modules' },
      { label: 'Access', value: 'Multi-branch RBAC' },
      { label: 'Rollout', value: 'Dry run + cutover' },
    ],
    weeks: ['W01', 'W02', 'W03', 'W04', 'W05', 'W06', 'W07', 'W08'],
    tasks: [
      {
        code: '01',
        phase: 'Setup & Data',
        owner: 'Product & Eng',
        title: 'Role matrix & patient CSV migration',
        summary: 'Desk permissions + deduplicated UHID import',
        start: 1,
        span: 2,
        weeks: 'Weeks 01–02',
        barTag: 'Spec + Import',
        deliverable:
          'Access roles across doctors, reception, billing, and lab plus cleaned, phone-deduplicated migration from Excel or legacy tools.',
        clinicInput: 'Sample forms, staff list, and exported patient spreadsheets.',
        checkpoint: 'Workflow & data check',
      },
      {
        code: '02',
        phase: 'OPD Desk',
        owner: 'Engineering',
        title: 'Appointment slots, walk-ins & token queue',
        summary: 'Live reception board with doctor availability',
        start: 2,
        span: 3,
        weeks: 'Weeks 02–04',
        barTag: 'OPD + Queue',
        deliverable:
          'Multi-doctor calendar with slot locking, walk-in registration, no-show flags, and waiting-room queue screen.',
        clinicInput: 'Consultation slot durations and break schedules.',
        checkpoint: 'Reception desk demo',
      },
      {
        code: '03',
        phase: 'Clinical',
        owner: 'Engineering',
        title: 'Case sheets, vitals & e-prescription PDF',
        summary: 'Fast doctor screen with reusable Rx templates',
        start: 3,
        span: 3,
        weeks: 'Weeks 03–05',
        barTag: 'EMR + E-Rx',
        deliverable:
          'Vitals log, chief complaints, clinical notes, saved medicine protocols, and clinic-branded A4/A5 PDF printouts.',
        clinicInput: 'Common diagnosis templates and letterhead header/footer.',
        checkpoint: 'Doctor UAT sign-off',
      },
      {
        code: '04',
        phase: 'Billing',
        owner: 'Engineering',
        title: 'Invoices, packages & day-end tally',
        summary: 'Consultation, procedures, GST, and UPI/cash split',
        start: 4,
        span: 2,
        weeks: 'Weeks 04–05',
        barTag: 'Billing + Tally',
        deliverable:
          'Itemized receipts, treatment package installments, discount approval logs, and automated shift-closing reports.',
        clinicInput: 'Service rate card, tax rules, and receipt numbering.',
        checkpoint: 'Accounts check passed',
      },
      {
        code: '05',
        phase: 'Connect',
        owner: 'Engineering',
        title: 'In-house lab orders & pharmacy handoff',
        summary: 'Rx push to dispensary and sample status tracking',
        start: 5,
        span: 2,
        weeks: 'Weeks 05–06',
        barTag: 'Lab + Pharmacy',
        deliverable:
          'Paperless prescription queue for pharmacy billing plus lab test requisition and PDF report attachment to visits.',
        clinicInput: 'Lab test catalog and dispensary SKU list.',
        checkpoint: 'Cross-desk flow tested',
      },
      {
        code: '06',
        phase: 'Recall & ROI',
        owner: 'Automation',
        title: 'WhatsApp recalls & branch revenue dashboard',
        summary: 'Booking/follow-up reminders + OPD & ad tracking',
        start: 5,
        span: 3,
        weeks: 'Weeks 05–07',
        barTag: 'WhatsApp + ROI',
        deliverable:
          'Automated WhatsApp confirmations, lab-ready alerts, and overdue follow-up nudges paired with branch collection & source ROI reports.',
        clinicInput: 'Meta Business Manager access and weekly KPI preferences.',
        checkpoint: 'Webhooks & reports live',
      },
      {
        code: '07',
        phase: 'Launch',
        owner: 'QA & Team',
        title: 'Security checks, training & live cutover',
        summary: 'Encrypted backups, desk dry run & OPD hypercare',
        start: 7,
        span: 2,
        weeks: 'Weeks 07–08',
        barTag: 'Train + Go-live',
        deliverable:
          'Role audit, daily encrypted backups, hands-on reception/doctor training, final data sync, and first-week OPD support.',
        clinicInput: 'Two 45-minute staff training slots and branch coordinator.',
        checkpoint: 'Live across all desks',
      },
    ],
  },
};

const GRID_COLS: Record<number, string> = {
  4: 'grid-cols-4',
  8: 'grid-cols-8',
};

const COL_START: Record<number, string> = {
  1: 'col-start-1',
  2: 'col-start-2',
  3: 'col-start-3',
  4: 'col-start-4',
  5: 'col-start-5',
  6: 'col-start-6',
  7: 'col-start-7',
  8: 'col-start-8',
};

const COL_SPAN: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  7: 'col-span-7',
  8: 'col-span-8',
};

export function HealthcareGantt() {
  const [selectedId, setSelectedId] = useState<ChartId>('website');
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();

  const chart = CHARTS[selectedId];
  const colCount = chart.weeks.length;
  const gridClass = GRID_COLS[colCount] ?? 'grid-cols-4';
  const activeTask = chart.tasks[activeIndex] ?? chart.tasks[0];

  return (
    <section
      className="band-dark bg-ink py-14 text-cloud md:py-20"
      aria-labelledby="healthcare-gantt-title"
    >
      <div className="container-x">
        {/* Top editorial header + service switcher */}
        <div className="flex flex-col gap-6 border-b border-[var(--line)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono text-accent">[Delivery timeline]</p>
            <h2 id="healthcare-gantt-title" className="mt-4 h3 max-w-[34rem]">
              From clinic brief to live launch
            </h2>
            <p className="mt-3 max-w-[38rem] text-[14.5px] leading-[1.65] text-cloud/70">
              {chart.summary}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap self-start rounded-[var(--radius)] border border-[var(--line)] bg-cloud/[0.03] p-1 lg:self-end"
            role="tablist"
            aria-label="Select healthcare service timeline"
          >
            {(Object.keys(CHARTS) as ChartId[]).map((key) => {
              const selected = selectedId === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSelectedId(key);
                    setActiveIndex(0);
                  }}
                  className={`rounded-[var(--radius)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-200 ${
                    selected ? 'bg-accent font-medium text-ink' : 'text-cloud/70 hover:text-cloud'
                  }`}
                >
                  {CHARTS[key].tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single interactive Gantt board */}
        <div className="mt-8 border border-[var(--line)] bg-[#0b1526]">
          {/* Scope summary strip */}
          <div className="grid grid-cols-2 divide-x divide-y divide-[var(--line)] border-b border-[var(--line)] bg-cloud/[0.02] sm:grid-cols-4 sm:divide-y-0">
            {chart.meta.map((item) => (
              <div key={item.label} className="px-4 py-3 md:px-5">
                <p className="mono text-[9.5px] text-muted">{item.label}</p>
                <p className="mt-1 font-body text-[13px] font-medium text-cloud/90">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Desktop column headers */}
          <div className="hidden border-b border-[var(--line)] bg-cloud/[0.03] lg:grid lg:grid-cols-[360px_1fr]">
            <div className="flex items-center justify-between border-r border-[var(--line)] px-5 py-3">
              <span className="mono text-[10px] text-muted">{chart.title}</span>
              <span className="mono text-[10px] text-accent">{chart.duration}</span>
            </div>
            <div className={`grid ${gridClass} divide-x divide-[var(--line)]`}>
              {chart.weeks.map((week) => (
                <div key={week} className="px-2 py-3 text-center">
                  <span className="mono text-[10px] text-muted">{week}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile / tablet compact header */}
          <div className="flex items-center justify-between border-b border-[var(--line)] bg-cloud/[0.03] px-4 py-3 lg:hidden">
            <span className="mono text-[10px] text-muted">{chart.title}</span>
            <span className="mono text-[10px] text-accent">{chart.duration}</span>
          </div>

          {/* Task rows */}
          <div className="divide-y divide-[var(--line)]">
            {chart.tasks.map((task, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={`${chart.id}-${task.code}`}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  aria-pressed={isActive}
                  className={`group grid w-full text-left transition-colors duration-200 lg:grid-cols-[360px_1fr] ${
                    isActive ? 'bg-cloud/[0.045]' : 'hover:bg-cloud/[0.02]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 px-4 pt-3 pb-1.5 lg:border-r lg:border-[var(--line)] lg:px-5 lg:py-2.5">
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className={`mono mt-0.5 shrink-0 text-[10px] transition-colors ${
                          isActive ? 'text-accent' : 'text-muted'
                        }`}
                      >
                        {task.code}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-body text-[13.5px] font-medium leading-snug transition-colors ${
                              isActive ? 'text-cloud' : 'text-cloud/85 group-hover:text-cloud'
                            }`}
                          >
                            {task.title}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12px] leading-snug text-cloud/55">
                          <span className="mono mr-2 text-[9.5px] text-accent/80">{task.phase}</span>
                          {task.summary}
                        </p>
                      </div>
                    </div>

                    <span className="mono mt-0.5 shrink-0 text-[9.5px] text-muted lg:hidden">
                      {task.weeks}
                    </span>
                  </div>

                  <div
                    className={`relative grid ${gridClass} items-center px-4 pb-3.5 pt-1 lg:px-0 lg:py-0`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 mx-4 grid ${gridClass} divide-x divide-[var(--line)] lg:mx-0`}
                    >
                      {chart.weeks.map((w) => (
                        <div key={w} />
                      ))}
                    </div>

                    <div className={`relative z-10 grid ${gridClass} ${COL_SPAN[colCount]} items-center`}>
                      <motion.div
                        key={`${chart.id}-${task.code}`}
                        initial={reduce ? false : { scaleX: 0.25, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.36, delay: Math.min(i * 0.03, 0.24), ease: EASE }}
                        style={{ transformOrigin: 'left center' }}
                        className={`${COL_START[task.start]} ${COL_SPAN[task.span]} px-1 py-1 lg:px-1.5 lg:py-1.5`}
                      >
                        <div
                          className={`flex h-6 items-center justify-between gap-2 rounded-[var(--radius)] border px-2 transition-colors duration-200 lg:h-7 lg:px-2.5 ${
                            isActive
                              ? 'border-accent bg-accent text-ink'
                              : 'border-accent/40 bg-accent/20 text-cloud/90 group-hover:border-accent/70 group-hover:bg-accent/30'
                          }`}
                        >
                          <span className="mono truncate text-[9px] font-medium lg:text-[9.5px]">
                            {task.span >= 2 ? task.barTag : task.weeks.replace('Week ', 'W')}
                          </span>
                          <span
                            className={`hidden h-1.5 w-1.5 shrink-0 rotate-45 sm:inline-block ${
                              isActive ? 'bg-ink' : 'bg-accent'
                            }`}
                          />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active task detail readout */}
          <div className="grid divide-y divide-[var(--line)] border-t border-[var(--line)] bg-cloud/[0.03] md:grid-cols-12 md:divide-x md:divide-y-0">
            <div className="px-4 py-4 md:col-span-6 md:px-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mono text-[10px] text-accent">
                  Stage {activeTask.code} · {activeTask.phase}
                </span>
                <span className="mono text-[10px] text-muted">· {activeTask.weeks}</span>
                <span className="mono text-[10px] text-muted">· {activeTask.owner}</span>
              </div>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-cloud/85">
                {activeTask.deliverable}
              </p>
            </div>

            <div className="px-4 py-4 md:col-span-4 md:px-5">
              <p className="mono text-[9.5px] text-muted">What we need from the clinic</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-cloud/75">
                {activeTask.clinicInput}
              </p>
            </div>

            <div className="flex flex-col justify-between px-4 py-4 md:col-span-2 md:px-5">
              <p className="mono text-[9.5px] text-muted">Exit checkpoint</p>
              <span className="mono mt-2 inline-flex w-fit rounded-[var(--radius)] border border-accent/40 bg-ink px-2.5 py-1.5 text-[10px] text-accent">
                {activeTask.checkpoint}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
