import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { ContactSection } from '@/components/sections/ContactSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Contact Finackle — Accounting, Tax & CFO Review UAE',
  description:
    'Discuss accounting, financial reporting, VAT, Corporate Tax, or CFO advisory with Finackle F.Z.E. Book a free 30-minute Finance Health Review.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
  openGraph: {
    title: 'Contact Finackle — Accounting, Tax & CFO Review UAE',
    description:
      'Discuss accounting, financial reporting, VAT, Corporate Tax, or CFO advisory with Finackle F.Z.E. Book a free 30-minute Finance Health Review.',
    url: `${SITE_CONFIG.url}/contact`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Contact Finackle F.Z.E.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Finackle — Accounting, Tax & CFO Review UAE',
    description:
      'Discuss accounting, financial reporting, VAT, Corporate Tax, or CFO advisory with Finackle F.Z.E. Book a free 30-minute Finance Health Review.',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Contact Finackle F.Z.E.' }],
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Finackle F.Z.E.',
    url: `${SITE_CONFIG.url}/contact`,
    inLanguage: 'en-AE',
    mainEntity: { '@id': `${SITE_CONFIG.url}/#organization` },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_CONFIG.url}/contact` },
    ],
  };

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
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
