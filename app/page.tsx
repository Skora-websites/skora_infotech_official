import { Hero } from '@/components/sections/Hero';
import { ClientsMarquee } from '@/components/sections/ClientsMarquee';
import { LetsTalk } from '@/components/sections/LetsTalk';
import { StudioIntro } from '@/components/sections/StudioIntro';
import { ServicesStepper } from '@/components/sections/ServicesStepper';
import { WorkCarousel } from '@/components/sections/WorkCarousel';
import { ProcessBoard } from '@/components/sections/ProcessBoard';
import { Impact } from '@/components/sections/Impact';
import { TechStack } from '@/components/sections/TechStack';
import { TeamCarousel } from '@/components/sections/TeamCarousel';
import { ReviewsCarousel } from '@/components/sections/ReviewsCarousel';
import { PricingSection } from '@/components/sections/PricingSection';
import { FaqTerminal } from '@/components/sections/FaqTerminal';
import { Insights } from '@/components/sections/Insights';
import { CtaSection } from '@/components/sections/CtaSection';
import { getServices } from '@/lib/queries/services';
import { getCaseStudies } from '@/lib/queries/work';
import { getPosts } from '@/lib/queries/blog';
import {
  getClients,
  getCommitActivity,
  getCommitTotal,
  getFaqs,
  getPlans,
  getProcessSteps,
  getReviews,
  getSettings,
  getStats,
  getTeam,
  getTools,
} from '@/lib/queries/site';
import type { Stat } from '@/lib/types';

export default async function HomePage() {
  const [
    settings,
    services,
    clients,
    cases,
    steps,
    commits,
    total,
    tools,
    team,
    reviews,
    plans,
    faqs,
    posts,
    statsList,
  ] = await Promise.all([
    getSettings(),
    getServices(),
    getClients(),
    getCaseStudies(),
    getProcessSteps(),
    getCommitActivity(),
    getCommitTotal(),
    getTools(),
    getTeam(),
    getReviews(),
    getPlans(),
    getFaqs(),
    getPosts(),
    getStats(),
  ]);

  const stats = Object.fromEntries(statsList.map((stat) => [stat.key, stat])) as Record<string, Stat>;

  return (
    <>
      <Hero settings={settings} />
      <LetsTalk settings={settings} />
      <ClientsMarquee clients={clients} settings={settings} />
      <StudioIntro settings={settings} stats={stats} />
      <ServicesStepper services={services} settings={settings} />
      <WorkCarousel cases={cases} settings={settings} />
      <ProcessBoard steps={steps} settings={settings} />
      <Impact settings={settings} stats={stats} commits={commits} total={total} />
      <TechStack tools={tools} settings={settings} />
      <TeamCarousel team={team} settings={settings} />
      <ReviewsCarousel reviews={reviews} settings={settings} />
      <PricingSection plans={plans} settings={settings} />
      <FaqTerminal faqs={faqs} settings={settings} />
      <Insights posts={posts} settings={settings} />
      <CtaSection settings={settings} />
    </>
  );
}
