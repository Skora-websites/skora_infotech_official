import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaSection } from '@/components/sections/CtaSection';
import { ServiceFaq } from '@/components/sections/ServiceFaq';
import { DeliverableIcon } from '@/components/ui/DeliverableIcon';
import { ServiceFeatureFigure } from '@/components/ui/ServiceFeatureFigure';
import { SERVICE_FAQS } from '@/db/content/service-faqs';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { getServiceBySlug, getServices } from '@/lib/queries/services';
import { getSettings } from '@/lib/queries/site';

export async function generateStaticParams() {
  try {
    const services = await getServices();
    return services.map((service) => ({ slug: service.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service not found' };
  return {
    title: `${service.title} — Digital Service`,
    description: service.description,
    openGraph: {
      title: `${service.title} — Digital Service | SKORA`,
      description: service.description,
      images: ['/images/og-image.jpg'],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [service, services, settings] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getSettings(),
  ]);

  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const related = [1, 2, 3].map((offset) => services[(index + offset) % services.length]);
  const total = String(services.length).padStart(2, '0');
  const faqs = SERVICE_FAQS[service.slug] ?? [];

  return (
    <>
      <section id="scope" className="relative bg-canvas pt-[124px] pb-16 md:pt-[136px] md:pb-20">
        <div className="container-x pb-12">
          <div className="flex flex-col gap-8 md:min-h-[12rem] md:flex-row md:items-end md:justify-between md:gap-6">
            <div>
              <span className="pill !text-[11px]">
                {service.number} / {total} · {service.title}
              </span>
              <h1
                className="mt-7 max-w-[38rem] font-display text-[clamp(3.4rem,13.8vw,4.5rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] md:mt-5 md:text-[clamp(2.4rem,6.4vw,5.6rem)] md:leading-[0.86] md:tracking-[-0.04em]"
                style={{ fontStretch: '82%' }}
              >
                {service.scope_title}
              </h1>
            </div>
            <div className="max-w-[28rem] space-y-4 md:space-y-2.5">
              <p className="text-[19px] leading-[1.65] text-body/75 md:text-[clamp(1rem,1.25vw,1.15rem)] md:leading-[1.6]">
                {service.scope_intro || service.headline}
              </p>
              {service.description && service.description !== service.scope_intro ? (
                <p className="text-[17px] leading-[1.65] text-body/60 md:text-[14px] md:leading-relaxed">
                  {service.description}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="grid w-full gap-px border-y border-[var(--line)] bg-[var(--line)] lg:grid-cols-2">
            {service.features.map((feature, i) => (
              <article
                key={feature.title}
                className="grid grid-cols-[118px_1fr] bg-card sm:grid-cols-[0.44fr_0.56fr] md:grid-cols-[240px_1fr] lg:grid-cols-[0.42fr_0.58fr]"
              >
                {/* Left stippled plate panel */}
                <div
                  className="flex items-center justify-center border-r border-[var(--line)] bg-[#f4f8ff] p-2.5 sm:p-6 md:p-7"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(37, 99, 235, 0.22) 1px, transparent 1px), radial-gradient(85% 85% at 100% 100%, rgba(37, 99, 235, 0.08), transparent 70%)',
                    backgroundSize: '10px 10px, 100% 100%',
                  }}
                >
                  <div className="w-full bg-card p-1.5 sm:max-w-[210px] sm:p-3">
                    <ServiceFeatureFigure slug={service.slug} index={i} label={feature.title} />
                  </div>
                </div>

                {/* Right editorial text panel */}
                <div
                  className="flex min-w-0 flex-col justify-between p-4 sm:p-6 md:p-8"
                  style={{
                    backgroundImage:
                      'radial-gradient(90% 95% at 100% 100%, rgba(37, 99, 235, 0.11), rgba(248, 251, 255, 0) 68%)',
                  }}
                >
                  <div>
                    <h2 className="font-display text-[1rem] font-semibold uppercase leading-[1.1] tracking-[-0.02em] text-ink sm:text-[clamp(1.15rem,1.65vw,1.35rem)] sm:leading-[1.08]">
                      {feature.title}
                    </h2>
                    <p className="mt-2.5 text-[12.5px] leading-[1.58] text-body/65 sm:mt-4 sm:text-[13.5px] sm:leading-[1.68]">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 sm:mt-8 sm:gap-4">
                    <span className="mono text-[10px] text-accent sm:text-[11px]">
                      &lt; {String(i + 1).padStart(2, '0')} &gt;
                    </span>
                    {feature.meta ? (
                      <span className="mono text-[9px] text-muted sm:text-[10px]">{feature.meta}</span>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>

      <section
        className="pb-12 md:pb-16"
        aria-labelledby="deliverables-title"
        style={{
          background:
            'linear-gradient(180deg, #edf2f9 0%, #edf2f9 22%, #dbe4f2 30%, #b8c8e0 38%, #8499bd 46%, #506892 54%, #2a4168 62%, #14243e 72%, #0a1527 84%, #08111f 100%)',
        }}
      >
        <div className="container-x">
          <div className="border-x border-[var(--line)] bg-card">
            {/* Editorial split header */}
            <div className="grid bg-canvas lg:grid-cols-2">
              <div className="border-b border-[var(--line)] p-6 md:p-10 lg:border-b-0 lg:border-r">
                <p className="mono text-accent">[Deliverables]</p>
                <h2 id="deliverables-title" className="mt-4 h3 max-w-[24rem]">
                  What you get at handover
                </h2>
              </div>
              <div className="flex flex-col justify-center space-y-3 p-6 md:p-10">
                <p className="max-w-[30rem] text-[14.5px] leading-[1.65] text-body/75">
                  Every item below ships inside the fixed scope. Nothing is billed as a surprise extra.
                </p>
                <p className="max-w-[30rem] text-[13.5px] leading-[1.65] text-body/55">
                  Full repository access, staging links during every sprint, and clean documentation so your team
                  owns everything from day one.
                </p>
              </div>
            </div>

            {/* Sub-header index strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--line)] bg-card px-6 py-3 md:px-10">
              <span className="mono text-[10.5px] text-muted">Included in scope</span>
              <span className="mono text-[10.5px] text-accent">
                {String(service.included.length).padStart(2, '0')} deliverables
              </span>
            </div>

            {/* Recessed 3D architectural chamber */}
            <div
              className="relative overflow-hidden border-b border-[var(--line)] bg-[#cfdbee] px-[8%] py-[10%]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cg fill='none' stroke='%2308111f' stroke-opacity='0.09' stroke-width='0.7'%3E%3Cpath d='M0 20 20 0'/%3E%3Ccircle cx='10' cy='10' r='0.9' fill='%2308111f' fill-opacity='0.14' stroke='none'/%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '20px 20px',
              }}
            >
              {/* Directional wall lighting + perspective planes */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient id="wall-top" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8a99b2" stopOpacity="0.62" />
                    <stop offset="100%" stopColor="#5d6e8a" stopOpacity="0.82" />
                  </linearGradient>
                  <linearGradient id="wall-bottom" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#eef3fb" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#8292ac" stopOpacity="0.62" />
                  </linearGradient>
                  <linearGradient id="wall-left" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f8fbff" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#8d9db7" stopOpacity="0.58" />
                  </linearGradient>
                  <linearGradient id="wall-right" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0%" stopColor="#f8fbff" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#8d9db7" stopOpacity="0.58" />
                  </linearGradient>
                  <linearGradient id="recess-shadow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#465773" />
                    <stop offset="16%" stopColor="#6b7c97" />
                    <stop offset="55%" stopColor="#7f90ab" />
                    <stop offset="100%" stopColor="#6e7f9a" />
                  </linearGradient>
                  <linearGradient id="back-occlude-top" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(8, 17, 31, 0.42)" />
                    <stop offset="100%" stopColor="rgba(8, 17, 31, 0)" />
                  </linearGradient>
                  <pattern id="back-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M24 0H0V24"
                      fill="none"
                      stroke="rgba(237, 242, 249, 0.14)"
                      strokeWidth="0.7"
                    />
                    <circle cx="12" cy="12" r="0.85" fill="rgba(8, 17, 31, 0.22)" />
                  </pattern>
                </defs>

                {/* Shaded perspective walls */}
                <polygon points="0,0 1000,0 945,50 55,50" fill="url(#wall-top)" />
                <polygon points="55,450 945,450 1000,500 0,500" fill="url(#wall-bottom)" />
                <polygon points="0,0 55,50 55,450 0,500" fill="url(#wall-left)" />
                <polygon points="945,50 1000,0 1000,500 945,450" fill="url(#wall-right)" />

                {/* Deep recessed back wall behind the dashed cards (wider than card grid for left/right margin) */}
                <rect x="55" y="50" width="890" height="400" fill="url(#recess-shadow)" />
                <rect x="55" y="50" width="890" height="400" fill="url(#back-grid)" />

                {/* Back-wall structural ribs & center recessed channel */}
                <g>
                  <rect x="491" y="50" width="18" height="400" fill="rgba(8, 17, 31, 0.22)" />
                  <line
                    x1="500"
                    y1="50"
                    x2="500"
                    y2="450"
                    stroke="rgba(237, 242, 249, 0.28)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  {[130, 210, 290, 370].map((y) => (
                    <g key={y}>
                      <rect x="55" y={y - 5} width="890" height="10" fill="rgba(8, 17, 31, 0.14)" />
                      <line x1="55" y1={y} x2="945" y2={y} stroke="rgba(237, 242, 249, 0.16)" strokeWidth="0.75" />
                    </g>
                  ))}
                  {/* Top & side ambient occlusion cast by the 4 walls onto the back wall */}
                  <rect x="55" y="50" width="890" height="36" fill="url(#back-occlude-top)" />
                  <rect x="55" y="50" width="12" height="400" fill="rgba(8, 17, 31, 0.18)" />
                  <rect x="933" y="50" width="12" height="400" fill="rgba(8, 17, 31, 0.18)" />
                </g>

                {/* Perspective architectural grid & miter lines */}
                <g stroke="rgba(8, 17, 31, 0.18)" strokeWidth="1">
                  <line x1="0" y1="0" x2="55" y2="50" />
                  <line x1="1000" y1="0" x2="945" y2="50" />
                  <line x1="0" y1="500" x2="55" y2="450" />
                  <line x1="1000" y1="500" x2="945" y2="450" />
                  {/* Subtle perspective grid lines on left & right walls */}
                  <line x1="0" y1="130" x2="55" y2="160" strokeOpacity="0.45" />
                  <line x1="0" y1="250" x2="55" y2="250" strokeOpacity="0.45" />
                  <line x1="0" y1="370" x2="55" y2="340" strokeOpacity="0.45" />
                  <line x1="1000" y1="130" x2="945" y2="160" strokeOpacity="0.45" />
                  <line x1="1000" y1="250" x2="945" y2="250" strokeOpacity="0.45" />
                  <line x1="1000" y1="370" x2="945" y2="340" strokeOpacity="0.45" />
                  {/* Inner opening rim */}
                  <rect x="55" y="50" width="890" height="400" fill="none" stroke="rgba(8, 17, 31, 0.28)" />
                </g>
              </svg>

              <ol className="relative z-10 grid gap-2.5 md:grid-cols-2 md:gap-3">
                {service.included.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 rounded-[var(--radius)] border border-dashed border-[#475569]/55 bg-card px-4 py-3.5 shadow-[0_3px_10px_-2px_rgba(8,17,31,0.28)] transition-colors duration-300 hover:border-accent sm:px-5 sm:py-4"
                  >
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span className="mono shrink-0 text-[10px] text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[11px] uppercase leading-snug tracking-[0.03em] text-ink sm:text-[11.5px]">
                        {item}
                      </span>
                    </span>
                    <DeliverableIcon slug={service.slug} index={i} />
                  </li>
                ))}
              </ol>
            </div>

            {/* Tools and platforms footer bar (kept light) */}
            <div className="flex flex-col gap-3 border-b border-[var(--line)] bg-card px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
              <p className="mono shrink-0 text-[10.5px] text-muted">Tools and platforms</p>
              <div className="flex flex-wrap gap-1.5 sm:justify-end">
                {service.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[var(--radius)] border border-[var(--line)] bg-canvas px-2.5 py-1 font-mono text-[10.5px] text-body/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceFaq faqs={faqs} ctaLabel={service.cta_label} serviceSlug={service.slug} />

      <section className="bg-canvas py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill">Keep exploring</span>
              <h2 className="mt-5 h3">Related services.</h2>
            </div>
            <p className="max-w-[24rem] text-[13.5px] leading-relaxed text-body/55">
              Most engagements combine two or more of these — start with the one that matches the problem.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="surface group flex flex-col justify-between p-5"
              >
                <div>
                  <span className="mono text-[10px] text-accent">{other.number}</span>
                  <h3 className="mt-6 font-display text-[19px] font-semibold uppercase leading-tight tracking-[-0.02em]">
                    {other.card_title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-body/55">{other.summary}</p>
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
                <span className="pill">{service.number} / {total}</span>
                <h2 className="mt-5 h3 max-w-[26rem]">{service.cta_title}</h2>
                <p className="mt-3 max-w-[30rem] text-[14px] leading-relaxed text-body/60">
                  {service.cta_text}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={`/contact?service=${service.slug}`} className="btn btn-solid">
                  {service.cta_label}
                  <ArrowUpRight />
                </Link>
                <Link href="/services" className="btn btn-ghost">
                  See all services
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
