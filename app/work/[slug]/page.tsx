import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from '@/components/ui/icons';
import { getCaseStudies, getCaseStudyBySlug, getNextCase } from '@/lib/queries/work';
import { getSettings } from '@/lib/queries/site';

export async function generateStaticParams() {
  try {
    const cases = await getCaseStudies();
    return cases.map((item) => ({ slug: item.slug }));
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
  const item = await getCaseStudyBySlug(slug);
  if (!item) return { title: 'Case study not found' };
  return {
    title: `${item.client} — ${item.title}`,
    description: item.body.excerpt,
    openGraph: {
      title: `${item.client} — ${item.title} | SKORA`,
      description: item.body.excerpt,
      images: [item.cover_image],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [item, next, settings] = await Promise.all([
    getCaseStudyBySlug(slug),
    getNextCase(slug),
    getSettings(),
  ]);

  if (!item) notFound();

  return (
    <>
      <section className="border-b border-[var(--line)] pt-[124px] pb-12 md:pt-[136px] md:pb-14">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="mono text-muted">
                <span className="text-body">{item.client}</span> · {item.industry} · {item.type}
              </p>
              <h1
                className="mt-6 max-w-[46rem] font-display text-[clamp(2.85rem,11.2vw,4rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] md:mt-5 md:text-[clamp(2.3rem,5vw,4.2rem)] md:leading-[0.88] md:tracking-[-0.04em]"
                style={{ fontStretch: '82%' }}
              >
                {item.title}
              </h1>
            </div>
            <div className="border-t border-[var(--line)] pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-semibold uppercase leading-none tracking-[-0.04em] text-accent">
                {item.metric_value}
              </p>
              <p className="mono mt-2 text-muted">{item.metric_label}</p>
            </div>
          </div>

          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-[var(--line)]">
            <Image
              src={item.cover_image}
              alt={`${item.client}: ${item.title}`}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1328px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-canvas py-14 md:py-20">
        <div className="container-x">
          <p className="mono text-muted">Results</p>
          <ol className="mt-5 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
            {item.body.results.map((result, i) => (
              <li key={result} className="bg-canvas p-5">
                <p className="mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-6 font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold uppercase leading-none tracking-[-0.03em]">
                  {result}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div className="space-y-10">
              <div className="border-t border-[var(--line)] pt-5">
                <p className="mono text-muted">
                  <span className="mr-3 text-accent">01</span>The challenge
                </p>
                <p className="mt-4 max-w-[32rem] text-[15px] leading-[1.65] text-body/75">
                  {item.body.challenge}
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-5">
                <p className="mono text-muted">
                  <span className="mr-3 text-accent">02</span>What we built
                </p>
                <p className="mt-4 max-w-[32rem] text-[15px] leading-[1.65] text-body/75">{item.body.built}</p>
              </div>
            </div>

            <div>
              <dl className="border-t border-[var(--line)] pt-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3">
                  <dt className="mono text-muted">Stack</dt>
                  <dd className="flex flex-wrap justify-end gap-2">
                    {item.body.stack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3">
                  <dt className="mono text-muted">Timeline</dt>
                  <dd className="mono text-body/80">{item.body.timeline}</dd>
                </div>
              </dl>

              <figure className="mt-8 border border-[var(--line)] bg-[#0a1324] p-4">
                <div className="flex items-center gap-2 border-b border-[var(--line)] pb-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green" />
                  <span className="mono text-[9px] text-muted">reviews/{item.slug}.md</span>
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-body/80">
                  “{item.body.quote}”
                </blockquote>
                <figcaption className="mono mt-4 flex items-center gap-2 text-[10px] text-muted">
                  <span className="text-green">
                    <Check className="h-3 w-3" />
                  </span>
                  Approved these changes — {item.body.quote_author}
                </figcaption>
              </figure>
            </div>
          </div>

          {next ? (
            <div className="mt-16 border-t border-[var(--line)] pt-6">
              <p className="mono text-muted">Next case · {next.client}</p>
              <Link href={`/work/${next.slug}`} className="group mt-4 flex flex-wrap items-end justify-between gap-6">
                <div className="flex items-center gap-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={next.cover_image}
                    alt={`${next.client}: ${next.title}`}
                    className="h-20 w-32 object-cover opacity-70 transition-opacity group-hover:opacity-100"
                  />
                  <span className="max-w-[26rem] font-display text-[clamp(1.2rem,2vw,1.6rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                    {next.title}
                  </span>
                </div>
                <span className="btn btn-ghost shrink-0">
                  Read the case
                  <ArrowRight />
                </span>
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-canvas pb-16">
        <div className="container-x flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
          <p className="mono text-muted">Have a product in mind?</p>
          <a href={`mailto:${settings.email}`} className="link-underline text-body">
            {settings.email}
            <ArrowUpRight />
          </a>
        </div>
      </section>
    </>
  );
}
