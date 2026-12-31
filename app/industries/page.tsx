import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Industries We Serve — E-Commerce, F&B & Trading | Finackle',
  description: 'Specialised accounting and CFO advisory for UAE e-commerce, restaurants & F&B, trading & distribution, and professional service businesses.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/industries`,
  },
  openGraph: {
    title: 'Industries We Serve — E-Commerce, F&B & Trading | Finackle',
    description: 'Specialised accounting and CFO advisory for UAE e-commerce, restaurants & F&B, trading & distribution, and professional service businesses.',
    url: `${SITE_CONFIG.url}/industries`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Industries Served by Finackle' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries We Serve — E-Commerce, F&B & Trading | Finackle',
    description: 'Specialised accounting and CFO advisory for UAE e-commerce, restaurants & F&B, trading & distribution, and professional service businesses.',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Industries Served by Finackle' }],
  },
};

export default function IndustriesPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE_CONFIG.url}/industries` },
    ],
  };

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          kicker="Industries"
          metaItems={['E-Commerce', 'F&B & Hospitality', 'Trading & Services']}
          title="Finance built for the way your industry operates."
          highlightedWord="your industry operates."
          description="Different business models bring different pressures. We tailor your chart of accounts, margins, and reporting pack around the exact economics of your sector."
          imageSrc="/images/hero_uae_industries_1797779866119.jpg"
          imageAlt="Contemporary Dubai commercial district supporting UAE e-commerce, hospitality, trading, and service companies"
          imageCaption="Sector-tailored accounting across UAE mainland and free zones."
          primaryCta={{ href: '/contact', label: 'Discuss Your Sector' }}
          secondaryCta={{ href: '/services', label: 'Explore Services' }}
        />
        <IndustriesSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
