import type { Metadata } from 'next';
import { PageIntro } from '@/components/ui/PageIntro';
import { PricingSection } from '@/components/sections/PricingSection';
import { FaqTerminal } from '@/components/sections/FaqTerminal';
import { CtaSection } from '@/components/sections/CtaSection';
import { getPlans, getFaqs, getSettings } from '@/lib/queries/site';

export const metadata: Metadata = {
  title: 'Pricing — Website Sprints, Growth Teams & Retainers',
  description:
    'Fixed-price website sprints, monthly growth teams and care retainers. Transparent pricing from SKORA, a digital marketing and technology studio.',
};

export default async function PricingPage() {
  const [plans, faqs, settings] = await Promise.all([
    getPlans(),
    getFaqs(),
    getSettings(),
  ]);

  return (
    <>
      <PageIntro
        eyebrow="[04] Pricing"
        title={settings.pricing_title}
        intro={settings.pricing_page_intro}
      />
      <PricingSection plans={plans} settings={settings} showHead={false} />
      <FaqTerminal faqs={faqs} settings={settings} />
      <CtaSection settings={settings} />
    </>
  );
}
