import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/site/Header';
import { CustomCursor } from '@/components/site/CustomCursor';
import { CustomScrollbar } from '@/components/site/CustomScrollbar';
import { Footer } from '@/components/site/Footer';
import { PivotMenu } from '@/components/site/PivotMenu';
import { SmoothScroll } from '@/components/site/SmoothScroll';
import { StickyProjectTab } from '@/components/site/StickyProjectTab';
import { getServices } from '@/lib/queries/services';
import { getSettings } from '@/lib/queries/site';
import { getSiteUrl } from '@/lib/utils';

export const revalidate = 300;

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: './',
  },
  title: {
    default: 'SKORA — Digital Growth Partner for Websites, Software & Marketing',
    template: '%s | SKORA',
  },
  description:
    'SKORA is a digital marketing and technology studio in Noida, India: we design, build and grow websites, custom software, mobile apps and marketing that ship on schedule.',
  openGraph: {
    type: 'website',
    siteName: 'SKORA',
    title: 'SKORA — Digital Growth Partner for Websites, Software & Marketing',
    description:
      'SKORA is a digital marketing and technology studio in Noida, India: we design, build and grow websites, custom software, mobile apps and marketing that ship on schedule.',
    images: ['/images/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SKORA — Digital Growth Partner for Websites, Software & Marketing',
    description:
      'SKORA is a digital marketing and technology studio in Noida, India: we design, build and grow websites, custom software, mobile apps and marketing that ship on schedule.',
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: '/images/favicon.png',
    apple: '/images/apple-touch-icon.png',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const orgJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.site_name || 'SKORA',
    url: siteUrl,
    email: settings.email || 'info@skorainfotech.com',
    telephone: settings.phone || undefined,
    description: settings.site_description,
    sameAs: [settings.social_x, settings.social_linkedin, settings.social_github, settings.social_dribbble].filter(
      Boolean,
    ),
  }).replace(/</g, '\\u003c');

  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgJsonLd }} />
        <link rel="preload" href="/fonts/archivo-var.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="/fonts/instrument-sans-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <SmoothScroll />
        <CustomCursor />
        <CustomScrollbar />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-cloud"
        >
          Skip to content
        </a>
        <Header />
        <div id="page" className="page">
          <main id="main">{children}</main>
          <Footer settings={settings} services={services} />
        </div>
        <StickyProjectTab />
        <PivotMenu services={services} settings={settings} />
      </body>
    </html>
  );
}
