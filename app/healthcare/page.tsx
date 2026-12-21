import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaSection } from '@/components/sections/CtaSection';
import { HealthcareGantt } from '@/components/sections/HealthcareGantt';
import { HealthcareSegmentation } from '@/components/sections/HealthcareSegmentation';
import { PageIntro } from '@/components/ui/PageIntro';
import { ServiceFeatureFigure } from '@/components/ui/ServiceFeatureFigure';
import { ArrowRight, ArrowUpRight, Check } from '@/components/ui/icons';
import { getServices } from '@/lib/queries/services';
import { getSettings } from '@/lib/queries/site';
import { parseJsonArray } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Healthcare & Clinic Website Development in India',
  description:
    'SKORA builds websites for clinics, hospitals and specialist practices across India — appointment booking, local search visibility, and enquiry capture on WhatsApp.',
};

type Pillar = { eyebrow: string; title: string; text: string };

const SERVICE_SLUGS = [
  'website-design',
  'saas-development',
  'crm',
  'cloud-services',
  'digital-marketing',
  'pms',
];

export default async function HealthcarePage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const pillars = parseJsonArray<Pillar>(settings.healthcare_pillars);
  const included = parseJsonArray<string>(settings.healthcare_included);
  const behind = SERVICE_SLUGS.map((slug) => services.find((service) => service.slug === slug)).filter(
    (service): service is NonNullable<typeof service> => Boolean(service),
  );

  return (
    <>
      <PageIntro
        eyebrow={settings.healthcare_eyebrow}
        title={settings.healthcare_title}
        intro={settings.healthcare_intro}
      />

      <HealthcareSegmentation />

      <section className="bg-canvas py-16 md:py-20">
        <div className="container-x">
          <div className="surface grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-10">
            <div>
              <span className="pill">Included</span>
              <h2 className="mt-5 h3 max-w-[20rem]">{settings.healthcare_included_title}</h2>
              <p className="mt-4 max-w-[26rem] text-[13.5px] leading-relaxed text-body/55">
                {settings.healthcare_included_intro}
              </p>
            </div>
            <ul className="grid gap-2.5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-[var(--line)] pb-2.5 last:border-0">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[var(--radius)] bg-accent/15 text-accent">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-[13.5px] leading-relaxed text-body/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="pillars" className="bg-canvas pb-16 md:pb-20">
        <div className="container-x">
          <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill">Services</span>
              <h2 className="mt-5 h3 max-w-[30rem]">{settings.healthcare_pillars_title}</h2>
            </div>
            <p className="lede max-w-[26rem]">{settings.healthcare_pillars_intro}</p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {pillars.map((pillar, i) => (
              <article
                key={pillar.title}
                className="grid grid-cols-[118px_1fr] overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-card sm:grid-cols-[0.44fr_0.56fr] md:grid-cols-[220px_1fr] lg:grid-cols-[0.42fr_0.58fr]"
              >
                {/* Left stippled plate panel */}
                <div
                  className="flex items-center justify-center border-r border-[var(--line)] bg-[#f4f8ff] p-2.5 sm:p-6"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(37, 99, 235, 0.22) 1px, transparent 1px), radial-gradient(85% 85% at 100% 100%, rgba(37, 99, 235, 0.08), transparent 70%)',
                    backgroundSize: '10px 10px, 100% 100%',
                  }}
                >
                  <div className="w-full bg-card p-1.5 sm:max-w-[190px] sm:p-3">
                    <ServiceFeatureFigure slug="healthcare" index={i} label={pillar.title} />
                  </div>
                </div>

                {/* Right editorial text panel */}
                <div
                  className="flex min-w-0 flex-col justify-between p-4 sm:p-6 md:p-7"
                  style={{
                    backgroundImage:
                      'radial-gradient(90% 95% at 100% 100%, rgba(37, 99, 235, 0.11), rgba(248, 251, 255, 0) 68%)',
                  }}
                >
                  <div>
                    <h3 className="font-display text-[1rem] font-semibold uppercase leading-[1.1] tracking-[-0.02em] text-ink sm:text-[clamp(1.15rem,1.65vw,1.35rem)] sm:leading-[1.08]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[12.5px] leading-[1.58] text-body/65 sm:mt-4 sm:text-[13.5px] sm:leading-[1.68]">
                      {pillar.text}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 sm:mt-8 sm:gap-4">
                    <span className="mono text-[10px] text-accent sm:text-[11px]">
                      &lt; {String(i + 1).padStart(2, '0')} &gt;
                    </span>
                    {pillar.eyebrow ? (
                      <span className="mono text-[9px] text-muted sm:text-[10px]">{pillar.eyebrow}</span>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HealthcareGantt />

      <section className="bg-canvas py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill">How it fits</span>
              <h2 className="mt-5 h3">{settings.healthcare_services_title}</h2>
            </div>
            <p className="max-w-[28rem] text-[13.5px] leading-relaxed text-body/55">
              {settings.healthcare_services_intro}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {behind.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="surface group flex flex-col justify-between p-5"
              >
                <div>
                  <span className="mono text-[10px] text-accent">{service.number}</span>
                  <h3 className="mt-6 font-display text-[19px] font-semibold uppercase leading-tight tracking-[-0.02em]">
                    {service.card_title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-body/55">{service.summary}</p>
                </div>
                <span className="link-underline mt-6 text-[11px] text-body/70">
                  Learn more
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas pb-20">
        <div className="container-x">
          <div className="surface relative overflow-hidden p-7 md:p-10">
            <div
              aria-hidden="true"
              className="glow pointer-events-none absolute -right-20 -top-24 h-64 w-64 opacity-60"
            />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="pill">Healthcare</span>
                <h2 className="mt-5 h3 max-w-[26rem]">{settings.healthcare_cta_title}</h2>
                <p className="mt-3 max-w-[32rem] text-[14px] leading-relaxed text-body/60">
                  {settings.healthcare_cta_text}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-solid">
                  {settings.healthcare_cta_label}
                  <ArrowUpRight />
                </Link>
                <Link href="/services" className="btn btn-ghost">
                  All services
                  <ArrowRight />
                </Link>
              </div>
            </div>
            <p className="mono relative mt-7 text-muted">
              Response within 4 business hours. NDA available on request.
            </p>
          </div>
        </div>
      </section>

      <CtaSection settings={settings} />
    </>
  );
}
