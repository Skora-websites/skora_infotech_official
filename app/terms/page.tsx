import type { Metadata } from 'next';
import { LegalPage } from '@/components/sections/LegalPage';
import { CtaSection } from '@/components/sections/CtaSection';
import { getSettings } from '@/lib/queries/site';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'The terms that govern SKORA services and the use of this website.',
};

export default async function TermsPage() {
  const settings = await getSettings();
  return (
    <>
      <LegalPage
        eyebrow="Legal agreement"
        title="Terms and conditions."
        updated={settings.terms_updated}
        body={settings.terms_body || ''}
      />
      <CtaSection settings={settings} />
    </>
  );
}
