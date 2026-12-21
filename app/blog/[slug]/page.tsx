import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { ShareButton } from '@/components/ui/ShareButton';
import { CtaSection } from '@/components/sections/CtaSection';
import { getOtherPosts, getPostBySlug, getPosts } from '@/lib/queries/blog';
import { getSettings, getTeam } from '@/lib/queries/site';

export async function generateStaticParams() {
  try {
    const posts = await getPosts();
    return posts.map((post) => ({ slug: post.slug }));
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
  const post = await getPostBySlug(slug);
  if (!post) return { title: 'Note not found' };
  return {
    title: `${post.title}`,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: `${post.title} | SKORA Blog`,
      description: post.excerpt,
      images: [post.cover_image],
    },
  };
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function parseBody(body: string) {
  return body
    .split(/\n(?=## )/)
    .map((chunk) => {
      const lines = chunk.trim().split('\n');
      if (lines[0]?.startsWith('## ')) {
        return {
          heading: lines[0].replace(/^##\s*/, ''),
          paragraphs: lines.slice(1).join('\n').split(/\n{2,}/).filter(Boolean),
        };
      }
      return { heading: '', paragraphs: lines.filter(Boolean) };
    })
    .filter((section) => section.heading || section.paragraphs.length);
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, others, settings, team] = await Promise.all([
    getPostBySlug(slug),
    getOtherPosts(slug, 2),
    getSettings(),
    getTeam(),
  ]);

  if (!post) notFound();

  const author = team.find((member) => member.name === post.author);
  const sections = parseBody(post.body);

  return (
    <>
      <article className="pt-[124px] md:pt-[136px]">
        <div className="container-x">
        <section className="band-dark relative overflow-hidden">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="mono flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
                <span className="text-accent">{post.category}</span>
                <span>{formatDate(post.published_at)}</span>
                <span>{post.read_minutes} min</span>
                <span>
                  {post.author}
                  {author ? ` · ${author.role}` : ''}
                </span>
              </p>
              <h1
                className="mt-6 max-w-[44rem] font-display text-[clamp(2.7rem,10.6vw,3.8rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] md:mt-5 md:text-[clamp(2.2rem,4.8vw,4rem)] md:leading-[0.88] md:tracking-[-0.04em]"
                style={{ fontStretch: '82%' }}
              >
                {post.title}
              </h1>
              <p className="mt-6 max-w-[38rem] text-[17.5px] leading-[1.68] text-body/75 md:text-[clamp(1rem,1.25vw,1.15rem)] md:leading-[1.6]">
                {post.excerpt}
              </p>
            </div>
            <div className="flex items-end justify-between gap-4 border-t border-[var(--line)] pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {author ? (
                <div className="flex items-center gap-3">
                  <Image
                    src={author.photo}
                    alt={`${author.name}, ${author.role}`}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="mono text-[10px] text-muted">Written by</p>
                    <p className="text-[13px] text-body/85">{author.name}</p>
                  </div>
                </div>
              ) : (
                <p className="mono text-muted">Written by {post.author}</p>
              )}
              <ShareButton title={post.title} />
            </div>
          </div>
        </section>

          <div className="relative mt-10 aspect-[21/9] w-full overflow-hidden border border-[var(--line)]">
            <Image
              src={post.cover_image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1328px"
              className="object-cover"
            />
          </div>

          <div className="mt-12 grid gap-10 pb-16 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
            <aside className="self-start border-t border-[var(--line)] pt-4 lg:sticky lg:top-[90px]">
              <p className="mono text-muted">In this note</p>
              <ul className="mt-4 space-y-2">
                {sections
                  .filter((section) => section.heading)
                  .map((section, i) => (
                    <li key={section.heading} className="flex gap-3 text-[12.5px] text-body/55">
                      <span className="mono text-[9px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                      {section.heading}
                    </li>
                  ))}
              </ul>
              {author ? (
                <div className="mt-8 border-t border-[var(--line)] pt-4">
                  <p className="mono text-[10px] text-muted">Written by</p>
                  <p className="mt-2 text-[13px] text-body/80">{author.name}</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-body/60">{author.bio}</p>
                </div>
              ) : null}
            </aside>

            <div className="max-w-[40rem]">
              {sections.map((section, i) => (
                <section key={`${section.heading}-${i}`} className="border-t border-[var(--line)] py-7 first:border-t-0 first:pt-0">
                  {section.heading ? (
                    <h2 className="font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold uppercase leading-tight tracking-[-0.03em]">
                      {section.heading}
                    </h2>
                  ) : null}
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-[15px] leading-[1.75] text-body/70">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>

      <section className="bg-canvas pb-16">
        <div className="container-x">
          <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
            <h2 className="mono text-muted">More notes</h2>
            <Link href="/insights" className="link-underline text-body/70">
              All notes
              <ArrowUpRight />
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="group flex items-center justify-between gap-4 border border-[var(--line)] p-4 transition-colors hover:border-[var(--line-strong)]"
              >
                <div>
                  <p className="mono text-[9px] text-accent">
                    {other.category} · {other.read_minutes} min
                  </p>
                  <p className="mt-2 max-w-[20rem] font-display text-[15px] font-semibold uppercase leading-tight tracking-[-0.02em]">
                    {other.title}
                  </p>
                </div>
                <ArrowRight className="shrink-0 text-body/40 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection settings={settings} />
    </>
  );
}
