'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from '@/components/ui/icons';

type ServiceOption = { slug: string; title: string };
type PlanContext = { slug: string; name: string; engineers: number | null };

type Status = 'idle' | 'loading' | 'success' | 'error';

const FIELD_ORDER = ['name', 'email', 'service', 'phone', 'message'] as const;

export function ContactForm({
  services,
  budgets,
  title,
  initialService = '',
  plan = null,
}: {
  services: ServiceOption[];
  budgets: string[];
  title: string;
  initialService?: string;
  plan?: PlanContext | null;
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: initialService,
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid work email.';
    if (!form.service) next.service = 'Pick the service you need.';
    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) next.phone = 'Enter a number we can reach you on.';
    }
    if (!form.message.trim()) next.message = 'A sentence about the project is enough.';

    if (Object.keys(next).length) {
      setErrors(next);
      setStatus('error');
      const first = FIELD_ORDER.find((key) => next[key]);
      if (first) document.getElementById(first)?.focus();
      return;
    }

    setStatus('loading');
    setServerError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          planSlug: plan?.slug ?? (form.service || null),
          sourcePage: '/contact',
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setServerError(data.error || 'Something went wrong. Try again in a moment.');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setServerError('Network error. Try again in a moment.');
    }
  }

  if (status === 'success') {
    return (
      <div className="surface p-8">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-ink">
          <Check className="h-5 w-5" />
        </span>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-6 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold uppercase leading-none tracking-[-0.03em] outline-none"
        >
          Brief received
        </h2>
        <p className="mt-3 max-w-[30rem] text-[14px] leading-relaxed text-body/65">
          A senior member of the team will read it and reply within 4 business hours. If it is urgent, message us on
          WhatsApp and we will pick it up the same day.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/services" className="btn btn-ghost">
            See our services
            <ArrowUpRight />
          </Link>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setForm({
                name: '',
                email: '',
                phone: '',
                company: '',
                service: initialService,
                budget: '',
                message: '',
              });
            }}
            className="btn btn-solid"
          >
            Send another brief
            <ArrowUpRight />
          </button>
        </div>
      </div>
    );
  }

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 font-mono text-[10.5px] text-danger">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={status === 'loading'}>
      <p className="pill">{title}</p>

      {plan ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border border-accent/40 bg-accent/10 px-4 py-3">
          <p className="text-[12.5px] text-body/80">
            <span className="mono mr-2 text-accent">Selected plan</span>
            {plan.name}
            {plan.engineers ? ` · ${plan.engineers} engineers` : ''}
          </p>
          <Link href="/#pricing" className="link-underline text-[11px] text-body/70">
            Change
          </Link>
        </div>
      ) : null}

      <p className="mt-4 text-[12px] text-body/60">
        Fields marked <span className="text-accent">*</span> are required. We reply within 4 business hours.
      </p>

      <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mono text-muted">
            Full name *
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
            className="field"
            autoComplete="name"
            maxLength={120}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="email" className="mono text-muted">
            Work email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            className="field"
            autoComplete="email"
            maxLength={255}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {fieldError('email')}
        </div>
        <div>
          <label htmlFor="phone" className="mono text-muted">
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
            className="field"
            autoComplete="tel"
            maxLength={40}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {fieldError('phone')}
        </div>
        <div>
          <label htmlFor="company" className="mono text-muted">
            Company (optional)
          </label>
          <input
            id="company"
            name="company"
            value={form.company}
            onChange={(event) => update('company', event.target.value)}
            className="field"
            autoComplete="organization"
            maxLength={120}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className="mono text-muted">
            Service needed *
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={(event) => update('service', event.target.value)}
              className="field appearance-none pr-8"
              aria-required="true"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? 'service-error' : undefined}
            >
              <option value="" className="bg-canvas text-body">
                Select a service
              </option>
              {services.map((option) => (
                <option key={option.slug} value={option.slug} className="bg-canvas text-body">
                  {option.title}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 8"
              className="pointer-events-none absolute right-1 top-1/2 h-2 w-3 -translate-y-1/2 text-accent"
            >
              <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          {fieldError('service')}
        </div>
      </div>

      <fieldset className="mt-7">
        <legend className="mono text-muted">Budget range (optional)</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {budgets.map((option) => {
            const active = form.budget === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => update('budget', active ? '' : option)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-full border px-3.5 font-mono text-[10px] transition-colors ${
                  active
                    ? 'border-accent bg-accent text-ink'
                    : 'border-[var(--line)] text-body/70 hover:border-cloud/40 hover:text-body'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7">
        <label htmlFor="message" className="mono text-muted">
          Requirements and timeline *
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={(event) => update('message', event.target.value)}
          rows={4}
          className="field resize-none"
          maxLength={4000}
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
        />
        {errors.message ? null : (
          <p id="message-hint" className="mt-1.5 text-[12px] text-body/60">
            What are you building, and by when?
          </p>
        )}
        {fieldError('message')}
      </div>

      <div className="mt-7">
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={status === 'loading'} className="btn btn-solid">
            {status === 'loading' ? 'Sending…' : 'Send project brief'}
            <ArrowUpRight />
          </button>
          <p className="text-[12px] text-body/60">No obligation. Your details stay private.</p>
        </div>
        <p role="alert" aria-live="assertive" className="mt-3 min-h-[18px] font-mono text-[11px] text-danger">
          {status === 'error' ? serverError : ''}
        </p>
      </div>
    </form>
  );
}
