import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { HowWeHelpSection } from '@/components/sections/HowWeHelpSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { SubpageHero } from '@/components/ui/SubpageHero';

export const metadata = {
  title: 'How It Works — Our 4-Step Process & Onboarding | Finackle',
  description: 'Discover how Finackle transforms your finance function in 4 simple steps: bookkeeping, monthly reporting, compliance, and CFO advisory.',
};

export default function HowItWorksPage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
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
