import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ChallengeSection } from '@/components/sections/ChallengeSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FinanceHealthQuiz } from '@/components/sections/FinanceHealthQuiz';
import { HeroSection } from '@/components/sections/HeroSection';
import { HowWeHelpSection } from '@/components/sections/HowWeHelpSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { InsightsPreviewSection } from '@/components/sections/InsightsPreviewSection';
import { OwnerQuestionsSection } from '@/components/sections/OwnerQuestionsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { SamplePackSection } from '@/components/sections/SamplePackSection';
import { ScorePromoSection } from '@/components/sections/ScorePromoSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WaysToWorkSection } from '@/components/sections/WaysToWorkSection';
import { WhyFinackleSection } from '@/components/sections/WhyFinackleSection';
import { ScrollEnhancer } from '@/components/ui/ScrollEnhancer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { FAQ_ITEMS } from '@/lib/data/finackle-content';

import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: `${SITE_CONFIG.url}/`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: `${SITE_CONFIG.url}/`,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: SITE_CONFIG.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: SITE_CONFIG.title,
      },
    ],
  },
};

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.link ? `${item.answer} ${item.link.label}: ${item.link.href}` : item.answer,
      },
    })),
  };

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main id="top">
        <HeroSection />
        <ServicesSection />
        <ScorePromoSection />
        <ChallengeSection />
        <HowWeHelpSection />
        <OwnerQuestionsSection />
        <IndustriesSection />
        <SamplePackSection />
        <ProcessSection />
        <WaysToWorkSection />
        <WhyFinackleSection />
        <InsightsPreviewSection />
        <FinanceHealthQuiz />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollEnhancer />
    </div>
  );
}
