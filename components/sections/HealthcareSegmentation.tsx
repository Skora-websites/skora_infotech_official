import { Hub } from '@lucasmarkes/hairline/react';
import {
  Activity,
  Building2,
  Eye,
  HeartPulse,
  Microscope,
  Pill,
  Stethoscope,
  Video,
  type LucideIcon,
} from 'lucide-react';
import type { CSSProperties } from 'react';

const CENTER_HUB_THEME = {
  '--hairline-plate': '#0d224f',
  '--hairline-hi': '#edf2f9',
  '--hairline-edge': '#93c5fd',
  '--hairline-mid': '#60a5fa',
  '--hairline-lo': '#2563eb',
  '--hairline-stroke': '1.05',
} as CSSProperties;

type Segment = {
  label: string;
  Icon: LucideIcon;
  posClass: string;
};

const SEGMENTS: Segment[] = [
  {
    label: 'Clinics',
    Icon: Stethoscope,
    posClass: 'sm:left-[6%] sm:top-[7%]',
  },
  {
    label: 'Hospitals',
    Icon: Building2,
    posClass: 'sm:left-1/2 sm:top-0 sm:-translate-x-1/2',
  },
  {
    label: 'Diagnostics',
    Icon: Microscope,
    posClass: 'sm:right-[6%] sm:top-[7%]',
  },
  {
    label: 'Cardiology',
    Icon: HeartPulse,
    posClass: 'sm:left-0 sm:top-1/2 sm:-translate-y-1/2',
  },
  {
    label: 'Telehealth',
    Icon: Video,
    posClass: 'sm:right-0 sm:top-1/2 sm:-translate-y-1/2',
  },
  {
    label: 'Dental & Eye',
    Icon: Eye,
    posClass: 'sm:bottom-[7%] sm:left-[6%]',
  },
  {
    label: 'Specialists',
    Icon: Activity,
    posClass: 'sm:bottom-0 sm:left-1/2 sm:-translate-x-1/2',
  },
  {
    label: 'Pharmacies',
    Icon: Pill,
    posClass: 'sm:bottom-[7%] sm:right-[6%]',
  },
];

export function HealthcareSegmentation() {
  return (
    <section
      aria-labelledby="healthcare-segments-title"
      className="relative overflow-hidden border-b border-[var(--line)] bg-canvas py-16 md:py-24"
    >
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          {/* Left editorial column */}
          <div>
            <span className="inline-flex items-center rounded-[var(--radius)] border border-dashed border-[var(--line-strong)] bg-card px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              Who it&apos;s for
            </span>

            <h2
              id="healthcare-segments-title"
              className="mt-6 max-w-[34rem] font-display text-[clamp(2.65rem,9.8vw,3.8rem)] font-bold uppercase leading-[0.92] tracking-[-0.035em] text-ink md:text-[clamp(2.75rem,5vw,4.7rem)] md:leading-[0.86] md:tracking-[-0.042em]"
              style={{ fontStretch: '82%' }}
            >
              Every practice.
              <br />
              One clear goal.
            </h2>

            <p className="mt-5 max-w-[30rem] text-[15.5px] leading-[1.68] text-body/70 md:text-[16px]">
              Whether you run a single-doctor clinic, a multi-specialty hospital, or a diagnostic center, patients
              judge your care by how easy it is to find doctors, check timings, and book an appointment from their
              phone.
            </p>
          </div>

          {/* Right segmented ring diagram */}
          <div>
            {/* Mobile compact 2x4 dashed grid */}
            <div className="sm:hidden">
              <div className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[#cfdbee] p-4">
                <div
                  className="mb-3 flex items-center justify-between rounded-[var(--radius)] border border-cloud/35 px-4 py-3 text-cloud"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 6px), linear-gradient(145deg, #2563eb 0%, #14367b 55%, #08111f 100%)',
                  }}
                >
                  <span className="mono text-[10px] tracking-[0.12em] text-cloud/85">Healthcare Practices</span>
                  <Stethoscope className="h-4 w-4 text-cloud" strokeWidth={1.65} aria-hidden="true" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {SEGMENTS.map(({ label, Icon }) => (
                    <div
                      key={label}
                      className="flex flex-col justify-between gap-4 rounded-[var(--radius)] border border-dashed border-[#475569]/55 bg-card p-3.5"
                    >
                      <Icon className="h-4 w-4 text-accent" strokeWidth={1.65} aria-hidden="true" />
                      <span className="font-body text-[13px] font-medium text-ink">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tablet & desktop orbital ring */}
            <div className="relative mx-auto hidden aspect-square w-full max-w-[540px] sm:block">
              {/* Soft radial check/grid halo strictly around the orbital figure */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[30%]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(10,21,38,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,21,38,0.065) 1px, transparent 1px)',
                  backgroundSize: '42px 42px',
                  maskImage: 'radial-gradient(closest-side, #000 55%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(closest-side, #000 55%, transparent 100%)',
                }}
              />

              {/* Textured square ring behind cards */}
              <div
                aria-hidden="true"
                className="absolute inset-[13.5%] border border-dashed border-[#475569]/40 bg-[#c9d6e8]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cg fill='none' stroke='%2308111f' stroke-opacity='0.11' stroke-width='0.7'%3E%3Cpath d='M0 20 20 0'/%3E%3Ccircle cx='10' cy='10' r='0.9' fill='%2308111f' fill-opacity='0.16' stroke='none'/%3E%3C/g%3E%3C/svg%3E")`,
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Center care-hub hairline plate */}
              <div
                style={CENTER_HUB_THEME}
                className="absolute inset-[27.5%] z-10 flex flex-col items-center justify-center bg-[#0d224f] p-3 shadow-[0_12px_32px_-12px_rgba(8,17,31,0.35)]"
              >
                <Hub theme="dark" intensity={0.75} label="Connected care hub" className="w-full max-w-[175px]" />
                <p className="mono mt-1.5 text-[9px] tracking-[0.14em] text-cloud/70">Connected care</p>
              </div>

              {/* 8 orbital dashed cards */}
              {SEGMENTS.map(({ label, Icon, posClass }) => (
                <div
                  key={label}
                  className={`absolute flex h-[21.5%] w-[21.5%] flex-col justify-between rounded-[var(--radius)] border border-dashed border-[#475569]/60 bg-card p-3 shadow-[0_6px_18px_-10px_rgba(8,17,31,0.22)] transition-colors duration-300 hover:border-accent md:p-3.5 ${posClass}`}
                >
                  <Icon className="h-4 w-4 text-accent" strokeWidth={1.65} aria-hidden="true" />
                  <span className="font-body text-[12px] font-medium leading-tight text-ink md:text-[13px]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
