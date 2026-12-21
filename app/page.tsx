import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ChallengeSection } from '@/components/sections/ChallengeSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FinanceHealthQuiz } from '@/components/sections/FinanceHealthQuiz';
import { HeroSection } from '@/components/sections/HeroSection';
import { HowWeHelpSection } from '@/components/sections/HowWeHelpSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { OwnerQuestionsSection } from '@/components/sections/OwnerQuestionsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { SamplePackSection } from '@/components/sections/SamplePackSection';
import { ScorePromoSection } from '@/components/sections/ScorePromoSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WaysToWorkSection } from '@/components/sections/WaysToWorkSection';
import { WhyFinackleSection } from '@/components/sections/WhyFinackleSection';
import { ScrollEnhancer } from '@/components/ui/ScrollEnhancer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';

export const revalidate = 3600;

export default function HomePage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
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
