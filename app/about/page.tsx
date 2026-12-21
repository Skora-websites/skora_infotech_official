import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/ui/PageIntro';
import { CtaSection } from '@/components/sections/CtaSection';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { getSettings } from '@/lib/queries/site';
import { parseJsonArray } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'About SKORA — A Digital Marketing & Technology Studio in Noida',
  description:
    'SKORA is a digital marketing and technology studio in Noida, India, building websites, custom software, mobile apps and growth campaigns.',
};

type Habit = { title: string; text: string };

export default async function AboutPage() {
  const settings = await getSettings();
  const habits = parseJsonArray<Habit>(settings.about_habits);

  return (
    <>
      <PageIntro
        eyebrow={settings.about_eyebrow}
        title={settings.about_title}
        intro={settings.about_paragraph}
      />

      <section className="bg-canvas py-16 md:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-5 border-b border-[var(--line)] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill">How we work</span>
              <h2 className="mt-5 h2 max-w-[28rem]">{settings.about_habits_title}</h2>
            </div>
            <p className="lede max-w-[26rem]">{settings.about_habits_intro}</p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {habits.map((habit, i) => (
              <article key={habit.title} className="surface flex flex-col p-6">
                <span className="mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-8 font-display text-[clamp(1.2rem,1.7vw,1.45rem)] font-semibold uppercase leading-tight tracking-[-0.02em]">
                  {habit.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-body/55">{habit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas pb-16 md:pb-20">
        <div className="container-x">
          <div className="surface grid gap-8 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10">
            <div>
              <span className="pill">{settings.about_byline_eyebrow}</span>
              <h2 className="mt-5 h3 max-w-[20rem]">{settings.about_byline_title}</h2>
              <p className="mt-4 max-w-[26rem] text-[13.5px] leading-relaxed text-body/55">
                {settings.about_byline_intro}
              </p>
              <Link href="/insights" className="link-underline mt-7 text-body">
                Read the insights
                <ArrowUpRight />
              </Link>
            </div>

            <div className="border-t border-[var(--line)] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="mono text-accent">{settings.about_byline_heading}</p>
              <p className="mt-4 text-[14px] leading-[1.75] text-body/65">{settings.about_byline_first}</p>
              <p className="mt-4 text-[14px] leading-[1.75] text-body/65">{settings.about_byline_second}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas pb-16 md:pb-20">
        <div className="container-x grid gap-8 md:grid-cols-2">
          <div className="surface p-6 md:p-8">
            <span className="pill">{settings.about_where_title}</span>
            <address className="mt-6 not-italic">
              <p className="max-w-[24rem] text-[14.5px] leading-relaxed text-body/70">{settings.address}</p>
              <p className="mono mt-5 text-muted">{settings.hours}</p>
              <div className="mt-5 flex flex-col gap-2 text-[14px]">
                <a href={`mailto:${settings.email}`} className="text-body transition-colors hover:text-accent">
                  {settings.email}
                </a>
                <a
                  href={`tel:${settings.phone?.replace(/\s/g, '')}`}
                  className="text-body transition-colors hover:text-accent"
                >
                  {settings.phone}
                </a>
                {settings.phone_alt ? (
                  <a
                    href={`tel:${settings.phone_alt.replace(/\s/g, '')}`}
                    className="text-body/60 transition-colors hover:text-accent"
                  >
                    {settings.phone_alt} (calls only)
                  </a>
                ) : null}
              </div>
            </address>
          </div>

          <div className="surface relative overflow-hidden p-6 md:p-8">
            <div
              aria-hidden="true"
              className="glow pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 opacity-50"
            />
            <div className="relative flex h-full flex-col justify-between gap-8">
              <div>
                <span className="pill">Rapid 4-hour response guarantee</span>
                <h2 className="mt-5 h3 max-w-[22rem]">{settings.about_cta_title}</h2>
                <p className="mt-4 max-w-[28rem] text-[14px] leading-relaxed text-body/60">
                  {settings.about_cta_text}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-solid">
                  {settings.about_cta_label}
                  <ArrowUpRight />
                </Link>
                <Link href="/services" className="btn btn-ghost">
                  Browse services
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection settings={settings} />
    </>
  );
}
