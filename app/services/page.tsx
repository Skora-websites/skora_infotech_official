import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/ui/PageIntro';
import { CtaSection } from '@/components/sections/CtaSection';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { ServiceCardFigure } from '@/components/ui/ServiceFeatureFigure';
import { getServices } from '@/lib/queries/services';
import { getSettings } from '@/lib/queries/site';
import { parseJsonArray } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Services — Website Design, Software, Mobile Apps, Marketing & SEO',
  description:
    'Nine ways SKORA grows your business: website design, digital marketing and local SEO, branding, video, mobile apps, cloud and DevOps, SaaS, CRM and project systems.',
};

type StartItem = { title: string; text: string; slug: string };

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  const startItems = parseJsonArray<StartItem>(settings.services_start_items);

  return (
    <>
      <PageIntro
        eyebrow={settings.services_eyebrow || 'Services'}
        title={settings.services_title}
        intro={settings.services_page_intro}
      />

      <section id="all-services" className="relative bg-canvas py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill">All services</span>
              <h2 className="mt-5 h3 max-w-[28rem]">{settings.services_all_title}</h2>
            </div>
            <p className="lede max-w-[26rem]">{settings.services_intro}</p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="surface group flex min-h-[15.5rem] flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="mono text-[10px] text-accent">{service.number}</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-body/60 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                      <ArrowUpRight className="transition-transform duration-300 ease-out group-hover:rotate-45" />
                    </span>
                  </div>
                  <div className="my-4 flex min-h-[136px] items-center justify-center">
                    <ServiceCardFigure slug={service.slug} label={service.card_title} />
                  </div>
                  <h3 className="font-display text-[clamp(1.2rem,1.8vw,1.5rem)] font-semibold uppercase leading-[1.05] tracking-[-0.02em]">
                    {service.card_title}
                  </h3>
                  <p className="mt-3 max-w-[22rem] text-[13px] leading-relaxed text-body/55">
                    {service.summary}
                  </p>
                </div>
                <p className="mono mt-8 text-[9px] text-muted">{service.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas pb-16 md:pb-20">
        <div className="container-x">
          <div className="surface relative overflow-hidden p-6 md:p-10">
            <div
              aria-hidden="true"
              className="glow pointer-events-none absolute -right-24 -top-24 h-72 w-72 opacity-50"
            />
            <div className="relative flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="pill">Start here</span>
                <h2 className="mt-5 h3 max-w-[24rem]">{settings.services_start_title}</h2>
              </div>
              <p className="mono text-muted">Pick the outcome, not the deliverable</p>
            </div>

            <div className="relative mt-8 grid gap-3 md:grid-cols-3">
              {startItems.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-[var(--radius)] border border-[var(--line)] bg-canvas/50 p-5 transition-colors hover:border-accent/60"
                >
                  <span className="mono text-[9px] text-accent">Service</span>
                  <h3 className="mt-3 font-display text-[18px] font-semibold uppercase leading-tight tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-body/55">{item.text}</p>
                  <span className="link-underline mt-5 text-[11px] text-body/70">
                    View service
                    <ArrowRight />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection settings={settings} />
    </>
  );
}
