import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { ContactSection } from '@/components/sections/ContactSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Contact Us — Let\'s Discuss Your Finance Function | Finackle',
  description:
    'Whether you need better financial reporting, accounting support, VAT and Corporate Tax assistance, or ongoing CFO advisory, get in touch with Finackle F.Z.E. to find the right finance solution.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
  openGraph: {
    title: 'Contact Us — Let\'s Discuss Your Finance Function | Finackle',
    description:
      'Whether you need better financial reporting, accounting support, VAT and Corporate Tax assistance, or ongoing CFO advisory, get in touch with Finackle F.Z.E. to find the right finance solution.',
    url: `${SITE_CONFIG.url}/contact`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, alt: 'Contact Finackle F.Z.E.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us — Let\'s Discuss Your Finance Function | Finackle',
    description:
      'Whether you need better financial reporting, accounting support, VAT and Corporate Tax assistance, or ongoing CFO advisory, get in touch with Finackle F.Z.E. to find the right finance solution.',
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
          title="Let's discuss how we can improve your finance function"
          highlightedWord="your finance function"
          description="Whether you need better financial reporting, accounting support, VAT and Corporate Tax assistance, or ongoing CFO advisory, our team helps growing businesses gain better visibility, control, and confidence in their decisions."
          secondaryDescription="Get in touch with us to discuss your requirements and find the right finance solution for your business."
          imageSrc="/images/hero_advisory_consultation_1797779866615.jpg"
          imageAlt="Private advisory room prepared for a 30-minute Finance Health Review in UAE"
          imageCaption="Book a free 30-minute Finance Health Review below."
          primaryCta={{ href: '#start', label: 'Get in Touch Below' }}
        />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
