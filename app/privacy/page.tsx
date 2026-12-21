import type { Metadata } from 'next';
import { LegalPage } from '@/components/sections/LegalPage';
import { CtaSection } from '@/components/sections/CtaSection';
import { getSettings } from '@/lib/queries/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How SKORA collects, uses and protects information on this website.',
};

export default async function PrivacyPage() {
  const settings = await getSettings();
  return (
    <>
      <LegalPage
        eyebrow="Data protection and privacy"
        title="Privacy policy."
        updated={settings.privacy_updated}
        body={settings.privacy_body || ''}
      />
      <CtaSection settings={settings} />
    </>
  );
}
