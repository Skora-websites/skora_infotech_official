import type { Metadata } from 'next';
import { PageIntro } from '@/components/ui/PageIntro';
import { WorkGrid } from '@/components/sections/WorkGrid';
import { ClientsMarquee } from '@/components/sections/ClientsMarquee';
import { ReviewsCarousel } from '@/components/sections/ReviewsCarousel';
import { CtaSection } from '@/components/sections/CtaSection';
import { getCaseStudies } from '@/lib/queries/work';
import { getClients, getReviews, getSettings } from '@/lib/queries/site';

export const metadata: Metadata = {
  title: 'Our Work — Projects from Startups & Growing Businesses',
  description:
    'Case studies of websites, platforms, dashboards and campaigns SKORA designed, built and shipped across healthcare, education, publishing, operations and media.',
};

export default async function WorkPage() {
  const [cases, settings, clients, reviews] = await Promise.all([
    getCaseStudies(),
    getSettings(),
    getClients(),
    getReviews(),
  ]);

  return (
    <>
      <PageIntro
        eyebrow="[02] Work"
        title={settings.work_title}
        intro={settings.work_page_intro}
      />
      <WorkGrid cases={cases} />
      <ClientsMarquee clients={clients} settings={settings} />
      <ReviewsCarousel reviews={reviews} settings={settings} />
      <CtaSection settings={settings} />
    </>
  );
}
