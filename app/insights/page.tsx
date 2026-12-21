import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/ui/PageIntro';
import { BlogGrid } from '@/components/sections/BlogGrid';
import { CtaSection } from '@/components/sections/CtaSection';
import { ArrowRight } from '@/components/ui/icons';
import { getPosts } from '@/lib/queries/blog';
import { getSettings } from '@/lib/queries/site';

export const metadata: Metadata = {
  title: 'Insights — Playbooks, Research and Teardowns',
  description:
    'Playbooks, research and teardown write-ups from the SKORA team on growth, search visibility, AI-driven acquisition and modern digital products.',
};

export default async function InsightsPage() {
  const [posts, settings] = await Promise.all([getPosts(), getSettings()]);

  return (
    <>
      <PageIntro
        eyebrow={settings.blog_eyebrow}
        title={settings.blog_title}
        intro={settings.blog_page_intro}
      />

      {posts.length ? (
        <BlogGrid posts={posts} />
      ) : (
        <section className="bg-canvas py-16 md:py-24">
          <div className="container-x">
            <div className="surface p-8 text-center md:p-14">
              <p className="mono text-accent">Insights</p>
              <h2 className="mt-4 h3">{settings.insights_empty_title}</h2>
              <p className="mx-auto mt-4 max-w-[34rem] text-[14px] leading-relaxed text-body/55">
                {settings.insights_empty_text}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/services" className="btn btn-ghost">
                  Explore services
                  <ArrowRight />
                </Link>
                <Link href="/contact" className="btn btn-solid">
                  Talk to us
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <CtaSection settings={settings} />
    </>
  );
}
