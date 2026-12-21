import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { ContactSection } from '@/components/sections/ContactSection';
import { SubpageHero } from '@/components/ui/SubpageHero';

export const metadata = {
  title: 'Contact Us — Book Your Free Finance Health Review | Finackle',
  description: 'Book your complimentary 30-minute Finance Health Review with Finackle in Ajman Free Zone, UAE. Contact us via email or WhatsApp.',
};

export default function ContactPage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
      <Header />
      <main id="top">
        <SubpageHero
          kicker="Contact Us"
          metaItems={['Ajman Free Zone, UAE', 'WhatsApp & Direct Call']}
          title="Start a clear conversation about your numbers."
          highlightedWord="your numbers."
          description="Whether you need monthly bookkeeping cleanup, VAT and Corporate Tax assurance, or ongoing CFO support, our team responds promptly with practical guidance."
          imageSrc="/images/hero_advisory_consultation_1797779866615.jpg"
          imageAlt="Private advisory room prepared for a 30-minute Finance Health Review in UAE"
          imageCaption="Book a free 30-minute Finance Health Review below."
          primaryCta={{ href: '#start', label: 'Book Review Below' }}
        />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
