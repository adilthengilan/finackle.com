import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { HowWeHelpSection } from '@/components/sections/HowWeHelpSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'How It Works — Our 4-Step Process & Onboarding | Finackle',
  description: 'Discover how Finackle transforms your finance function in 4 simple steps: bookkeeping, monthly reporting, compliance, and CFO advisory.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/how-it-works`,
  },
  openGraph: {
    title: 'How It Works — Our 4-Step Process & Onboarding | Finackle',
    description: 'Discover how Finackle transforms your finance function in 4 simple steps: bookkeeping, monthly reporting, compliance, and CFO advisory.',
    url: `${SITE_CONFIG.url}/how-it-works`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'How Finackle Works' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How It Works — Our 4-Step Process & Onboarding | Finackle',
    description: 'Discover how Finackle transforms your finance function in 4 simple steps: bookkeeping, monthly reporting, compliance, and CFO advisory.',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'How Finackle Works' }],
  },
};

export default function HowItWorksPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'How It Works', item: `${SITE_CONFIG.url}/how-it-works` },
    ],
  };

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          kicker="How It Works"
          metaItems={['Clear Onboarding', 'Monthly Rhythm']}
          title="From clean books to confident decisions."
          highlightedWord="confident decisions."
          description="A straightforward process with clear timelines. No long onboarding — you see structured progress and reliable reporting from month one."
          imageSrc="/images/hero_advisory_consultation_1797779866615.jpg"
          imageAlt="Finackle financial advisor consulting with a UAE business owner over a financial health review"
          imageCaption="Structured onboarding from initial health review to monthly CFO insight."
          primaryCta={{ href: '/contact', label: 'Start With a Free Review' }}
          secondaryCta={{ href: '/#quiz', label: 'Take Health Check' }}
        />
        <HowWeHelpSection />
        <ProcessSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
