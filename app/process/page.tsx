import type { Metadata } from 'next';
import { PageIntro } from '@/components/ui/PageIntro';
import { ProcessBoard } from '@/components/sections/ProcessBoard';
import { Impact } from '@/components/sections/Impact';
import { FaqTerminal } from '@/components/sections/FaqTerminal';
import { CtaSection } from '@/components/sections/CtaSection';
import { getCommitActivity, getCommitTotal, getFaqs, getProcessSteps, getSettings, getStats } from '@/lib/queries/site';
import type { Stat } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Our Process — From Brief to Launch in Eight Weeks',
  description:
    'How SKORA builds software: discovery, design, build and ship in two-week sprints, with working software demoed every sprint.',
};

export default async function ProcessPage() {
  const [steps, settings, statsList, faqs, commits, total] = await Promise.all([
    getProcessSteps(),
    getSettings(),
    getStats(),
    getFaqs(),
    getCommitActivity(),
    getCommitTotal(),
  ]);
  const stats = Object.fromEntries(statsList.map((stat) => [stat.key, stat])) as Record<string, Stat>;

  return (
    <>
      <PageIntro
        eyebrow="[03] Process"
        title={settings.process_title}
        intro={settings.process_page_intro}
      />
      <ProcessBoard steps={steps} settings={settings} />
      <Impact settings={settings} stats={stats} commits={commits} total={total} />
      <FaqTerminal faqs={faqs} settings={settings} />
      <CtaSection settings={settings} />
    </>
  );
}
