import type { Metadata } from 'next';
import { PageIntro } from '@/components/ui/PageIntro';
import { ContactForm } from '@/components/sections/ContactForm';
import { CtaSection } from '@/components/sections/CtaSection';
import { ArrowUpRight, Plus } from '@/components/ui/icons';
import { getServices } from '@/lib/queries/services';
import { getFaqs, getPlans, getSettings } from '@/lib/queries/site';

export const metadata: Metadata = {
  title: 'Contact — Tell Us About Your Project',
  description:
    'Share your goals and timeline with SKORA. We reply within 4 business hours with next steps and a fixed estimate.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; service?: string; engineers?: string }>;
}) {
  const params = await searchParams;
  const [settings, services, faqs, plans] = await Promise.all([
    getSettings(),
    getServices(),
    getFaqs(),
    getPlans(),
  ]);
  const budgets = (settings.contact_budgets || '').split(';').filter(Boolean);

  const planSlugs = new Set(plans.map((item) => item.slug));
  const requestedPlan = params.plan && planSlugs.has(params.plan) ? params.plan : undefined;
  const serviceSlugs = new Set(services.map((item) => item.slug));
  const initialService =
    params.service && serviceSlugs.has(params.service)
      ? params.service
      : requestedPlan && serviceSlugs.has(requestedPlan)
        ? requestedPlan
        : '';
  const selectedPlan = requestedPlan ? plans.find((item) => item.slug === requestedPlan) : undefined;
  const requestedEngineers = Number(params.engineers);
  const plan =
    selectedPlan && selectedPlan.engineer_price > 0
      ? {
          slug: selectedPlan.slug,
          name: selectedPlan.name,
          engineers: Number.isFinite(requestedEngineers) && requestedEngineers > 0 ? requestedEngineers : null,
        }
      : selectedPlan
        ? { slug: selectedPlan.slug, name: selectedPlan.name, engineers: null }
        : null;

  return (
    <>
      <PageIntro
        eyebrow={settings.contact_eyebrow}
        title={settings.contact_title}
        intro={settings.contact_intro}
      />

      <section className="bg-canvas py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <ContactForm
            services={services.map((service) => ({ slug: service.slug, title: service.title }))}
            budgets={budgets}
            title={settings.contact_form_title || 'Project brief'}
            initialService={initialService}
            plan={plan}
          />

          <aside className="self-start">
            <div className="surface p-6">
              <span className="pill">Direct lines</span>
              <h2 className="mt-5 h3 max-w-[16rem]">{settings.contact_direct_title}</h2>

              <dl className="mt-7 space-y-5">
                <div>
                  <dt className="mono text-muted">Email</dt>
                  <dd className="mt-1.5">
                    <a href={`mailto:${settings.email}`} className="text-[14.5px] text-body hover:text-accent">
                      {settings.email}
                    </a>
                    <p className="mt-1 text-[12px] text-body/60">Replies within 4 business hours</p>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-muted">Phone and WhatsApp</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`tel:${settings.phone?.replace(/\s/g, '')}`}
                      className="text-[14.5px] text-body hover:text-accent"
                    >
                      {settings.phone}
                    </a>
                    <p className="mt-1 text-[12px] text-body/60">Mon to Fri, 10:00 AM to 07:00 PM IST</p>
                  </dd>
                </div>
                {settings.phone_alt ? (
                  <div>
                    <dt className="mono text-muted">Additional phone (calls only)</dt>
                    <dd className="mt-1.5">
                      <a
                        href={`tel:${settings.phone_alt.replace(/\s/g, '')}`}
                        className="text-[14.5px] text-body hover:text-accent"
                      >
                        {settings.phone_alt}
                      </a>
                      <p className="mt-1 text-[12px] text-body/60">Mon to Fri, 10:00 AM to 07:00 PM IST</p>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="mono text-muted">Office</dt>
                  <dd className="mt-1.5 max-w-[17rem] text-[13.5px] leading-relaxed text-body/70">
                    {settings.address}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-3 rounded-[var(--radius)] border border-accent/40 bg-accent/10 p-5">
              <p className="mono text-accent">Rapid 4-Hour Response Guarantee</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-body/70">
                NDA available on request. Your details stay private.
              </p>
            </div>

            <a href={`mailto:${settings.email}`} className="link-underline mt-6 text-body/70">
              Email the studio
              <ArrowUpRight />
            </a>
          </aside>
        </div>
      </section>

      <section className="bg-canvas pb-16 md:pb-20">
        <div className="container-x">
          <div className="border-t border-[var(--line)] pt-8">
            <span className="pill">Before you write</span>
            <h2 className="mt-5 h2 max-w-[30rem]">{settings.contact_faq_title}</h2>

            <div className="mt-8 grid gap-3">
              {faqs.map((faq) => (
                <details key={faq.id} className="group surface px-5 py-4 open:border-[var(--line-strong)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14.5px] text-body/85">
                    {faq.question}
                    <span className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45">
                      <Plus />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[46rem] text-[13.5px] leading-relaxed text-body/55">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection settings={settings} />
    </>
  );
}
