import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/Reveal';
import { Words } from '@/components/ui/Motion';
import type { BlogPost, SiteSettings } from '@/lib/types';

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function Insights({ posts, settings }: { posts: BlogPost[]; settings: SiteSettings }) {
  return (
    <section className="light py-20 md:py-28" aria-labelledby="insights-title">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 border-t border-[var(--line-ink)] pt-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono text-muted">{settings.insights_eyebrow}</p>
              <h2 id="insights-title" className="h2 mt-4">
                <Words text={settings.insights_title} />
              </h2>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <p className="lede max-w-[24rem]">{settings.insights_intro}</p>
              <Link href="/insights" className="btn btn-ghost shrink-0">
                All articles
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <article className="group flex h-full flex-col border border-[var(--line-ink)] transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-[var(--line-ink-strong)]">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={post.cover_image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <p className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] text-muted">
                    <span className="text-accent">{post.category}</span>
                    <span>{post.read_minutes} min</span>
                    <span>{formatDate(post.published_at)}</span>
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(1.15rem,1.6vw,1.35rem)] font-semibold uppercase leading-[1.05] tracking-[-0.025em] transition-colors duration-300 group-hover:text-accent">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-ink/70">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="link-underline mt-5 text-ink/70">
                    Read
                    <ArrowRight />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
