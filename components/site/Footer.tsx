'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { COMPANY_LINKS } from '@/lib/nav';
import { ArrowUp, ArrowUpRight } from '@/components/ui/icons';
import { EASE } from '@/components/ui/Motion';
import type { Service, SiteSettings } from '@/lib/types';

const SOCIAL_KEYS = [
  { key: 'social_x', label: 'X' },
  { key: 'social_linkedin', label: 'LinkedIn' },
];

function MobileAccordion({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="border-t border-[var(--line)] last:border-b">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-3.5 text-left"
      >
        <span className="mono text-[11px] text-body/85">{label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-accent transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pb-4 pt-1">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Footer({ settings, services }: { settings: SiteSettings; services: Service[] }) {
  const [time, setTime] = useState('--:--');
  const [mobileOpen, setMobileOpen] = useState<'services' | 'company' | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const zone = settings.timezone || 'Asia/Kolkata';
    const format = () =>
      new Intl.DateTimeFormat('en-US', {
        timeZone: zone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
    const frame = requestAnimationFrame(() => setTime(format()));
    const id = setInterval(() => setTime(format()), 1000 * 15);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(id);
    };
  }, [settings.timezone]);

  if (pathname?.startsWith('/admin')) return null;

  const primary = services.slice(0, 5);
  const more = services.slice(5);
  const toggleMobile = (key: 'services' | 'company') =>
    setMobileOpen((prev) => (prev === key ? null : key));

  return (
    <footer className="band-dark border-t border-[var(--line)]">
      <div className="container-x pt-10 pb-6 sm:pt-16 sm:pb-8">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-10 lg:grid-cols-5 lg:gap-7">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/skora-wordmark-light.png" alt="SKORA" className="h-[20px] w-auto sm:h-[22px]" />
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="btn btn-ghost !min-h-[34px] !px-2.5 !text-[10px] sm:hidden"
              >
                Top
                <ArrowUp />
              </button>
            </div>
            <a
              href={`mailto:${settings.email}`}
              className="mt-4 block text-[14.5px] text-body transition-colors hover:text-accent sm:mt-5"
            >
              {settings.email}
            </a>
            <p className="mono mt-3 text-accent sm:mt-4">{settings.booking_banner}</p>
            <p className="mono mt-2 text-muted">
              Local time · {settings.city} <span className="tnum text-body/80">{time}</span>
            </p>
            <ul className="mt-4 flex gap-4 sm:mt-5">
              {SOCIAL_KEYS.map((social) => (
                <li key={social.key}>
                  <a
                    href={settings[social.key] || '#'}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[32px] items-center gap-1 text-[12.5px] text-body/65 transition-colors hover:text-accent"
                  >
                    {social.label}
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile cascading accordions */}
          <div className="sm:hidden">
            <div>
              <MobileAccordion
                label="01 · Services"
                open={mobileOpen === 'services'}
                onToggle={() => toggleMobile('services')}
              >
                <ul className="grid grid-cols-1 gap-1">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex min-h-[34px] items-center text-[13.5px] text-body/75 transition-colors hover:text-body"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </MobileAccordion>

              <MobileAccordion
                label="02 · Company"
                open={mobileOpen === 'company'}
                onToggle={() => toggleMobile('company')}
              >
                <ul className="space-y-1">
                  {COMPANY_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[34px] items-center text-[13.5px] text-body/75 transition-colors hover:text-body"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </MobileAccordion>
            </div>

            <div className="pt-5">
              <p className="mono text-muted">Contact</p>
              <address className="mt-3 not-italic">
                <p className="text-[13px] leading-relaxed text-body/65">{settings.address}</p>
                <p className="mono mt-3 text-muted">{settings.hours}</p>
                <div className="mt-3 flex flex-col gap-1.5 text-[13.5px]">
                  <a href={`tel:${settings.phone?.replace(/\s/g, '')}`} className="text-body/75 hover:text-accent">
                    {settings.phone}
                  </a>
                  {settings.phone_alt ? (
                    <a
                      href={`tel:${settings.phone_alt.replace(/\s/g, '')}`}
                      className="text-body/60 hover:text-accent"
                    >
                      {settings.phone_alt} (calls only)
                    </a>
                  ) : null}
                </div>
              </address>
              <Link href="/contact" className="btn btn-ghost mt-4 !min-h-[36px] !px-3 !text-[11px]">
                Start a brief
                <ArrowUpRight />
              </Link>
            </div>
          </div>

          {/* Desktop & tablet columns */}
          <div className="hidden sm:contents">
            <div>
              <p className="mono text-muted">01 · Services</p>
              <ul className="mt-4 space-y-1">
                {primary.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[32px] items-center text-[13.5px] text-body/70 transition-colors hover:text-body"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono text-muted">02 · More services</p>
              <ul className="mt-4 space-y-1">
                {more.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[32px] items-center text-[13.5px] text-body/70 transition-colors hover:text-body"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono text-muted">03 · Company</p>
              <ul className="mt-4 space-y-1">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[32px] items-center text-[13.5px] text-body/70 transition-colors hover:text-body"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono text-muted">Contact</p>
              <address className="mt-4 not-italic">
                <p className="max-w-[16rem] text-[13px] leading-relaxed text-body/65">{settings.address}</p>
                <p className="mono mt-4 text-muted">{settings.hours}</p>
                <div className="mt-4 flex flex-col gap-2 text-[13.5px]">
                  <a
                    href={`tel:${settings.phone?.replace(/\s/g, '')}`}
                    className="text-body/70 hover:text-accent"
                  >
                    {settings.phone}
                  </a>
                  {settings.phone_alt ? (
                    <a
                      href={`tel:${settings.phone_alt.replace(/\s/g, '')}`}
                      className="text-body/60 hover:text-accent"
                    >
                      {settings.phone_alt} (calls only)
                    </a>
                  ) : null}
                </div>
              </address>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-ghost !min-h-[38px] !px-3 !text-[11px]">
                  Start a brief
                  <ArrowUpRight />
                </Link>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="btn btn-ghost !min-h-[38px] !px-3 !text-[11px]"
                >
                  Top
                  <ArrowUp />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 select-none overflow-hidden border-t border-[var(--line)] pt-5 sm:mt-14 sm:pt-8">
          <p
            aria-hidden="true"
            className="font-display font-black uppercase leading-[0.72] tracking-[-0.05em] text-body/90"
            style={{ fontSize: 'clamp(3.2rem, 17.5vw, 16rem)', fontStretch: '78%' }}
          >
            SKORA
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4 text-[12px] text-muted sm:mt-8 sm:pt-5">
          <p>© 2026 SKORA</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="inline-flex min-h-[32px] items-center hover:text-body">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-[32px] items-center hover:text-body">
              Terms
            </Link>
          </div>
          <p className="hidden sm:block">Digital studio · Web · Software · Marketing</p>
        </div>
      </div>
    </footer>
  );
}
