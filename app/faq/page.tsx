import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { FaqSection } from '@/components/sections/FaqSection';
import { SubpageHero } from '@/components/ui/SubpageHero';

export const metadata = {
  title: 'Frequently Asked Questions | Finackle UAE',
  description: 'Find answers to common questions about our outsourced bookkeeping, VAT compliance, CFO advisory, data security, and free health checks.',
};

export default function FaqPage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          kicker="FAQ"
          metaItems={['Clear Answers', 'UAE Finance & Tax']}
          title="Everything you need to know before we talk."
          highlightedWord="before we talk."
          description="Direct answers on how we work alongside your existing team, handle UAE VAT and Corporate Tax, protect your financial data, and structure monthly reporting."
          imageSrc="/images/hero_advisory_consultation_1797779866615.jpg"
          imageAlt="Finance consultation session answering key founder questions on reporting and compliance"
          imageCaption="Transparent scope, security protocols, and clear deliverables."
          primaryCta={{ href: '/contact', label: 'Ask Us Directly' }}
        />
        <div style={{ paddingTop: '64px' }}>
          <FaqSection />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
