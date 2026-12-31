import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { FaqSection } from '@/components/sections/FaqSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';
import { FAQ_ITEMS } from '@/lib/data/finackle-content';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Finackle UAE',
  description: 'Find answers to common questions about our outsourced bookkeeping, VAT compliance, UAE e-invoicing, CFO advisory, data security, and free health checks.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/faq`,
  },
  openGraph: {
    title: 'Frequently Asked Questions | Finackle UAE',
    description: 'Find answers to common questions about our outsourced bookkeeping, VAT compliance, UAE e-invoicing, CFO advisory, data security, and free health checks.',
    url: `${SITE_CONFIG.url}/faq`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Finackle FAQ' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frequently Asked Questions | Finackle UAE',
    description: 'Find answers to common questions about our outsourced bookkeeping, VAT compliance, UAE e-invoicing, CFO advisory, data security, and free health checks.',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Finackle FAQ' }],
  },
};

export default function FaqPage() {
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
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${SITE_CONFIG.url}/faq` },
    ],
  };

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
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
