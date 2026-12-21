import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { ContactSection } from '@/components/sections/ContactSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Contact Us — Book Your Free Finance Health Review | Finackle',
  description: `Book your complimentary 30-minute Finance Health Review with ${SITE_CONFIG.legalName} at ${SITE_CONFIG.location}. Contact us via email or WhatsApp.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
  openGraph: {
    title: 'Contact Us — Book Your Free Finance Health Review | Finackle',
    description: `Book your complimentary 30-minute Finance Health Review with ${SITE_CONFIG.legalName} at ${SITE_CONFIG.location}. Contact us via email or WhatsApp.`,
    url: `${SITE_CONFIG.url}/contact`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, alt: 'Contact Finackle F.Z.E.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us — Book Your Free Finance Health Review | Finackle',
    description: `Book your complimentary 30-minute Finance Health Review with ${SITE_CONFIG.legalName} at ${SITE_CONFIG.location}. Contact us via email or WhatsApp.`,
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, alt: 'Contact Finackle F.Z.E.' }],
  },
};

export default function ContactPage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
      <Header />
      <main id="top">
        <SubpageHero
          kicker="Contact Us"
          metaItems={[SITE_CONFIG.legalName, 'Ajman Free Zone, UAE']}
          title="Start a clear conversation about your numbers."
          highlightedWord="your numbers."
          description={`Whether you need monthly bookkeeping cleanup, VAT and Corporate Tax assurance, or ongoing CFO support, our team at ${SITE_CONFIG.location} responds promptly with practical guidance.`}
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
