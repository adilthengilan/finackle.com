import { SITE_CONFIG } from '@/lib/config/site';
import { FAQ_ITEMS } from '@/lib/data/finackle-content';

export function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
    image: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.whatsappDisplay,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ajman Free Zone',
      addressCountry: 'AE',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United Arab Emirates',
    },
    sameAs: [
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.instagram,
    ],
    description:
      'Outsourced finance, accounting and CFO support for growing UAE businesses: bookkeeping, VAT and Corporate Tax, payroll, financial reporting and CFO advisory. Take the Free Finance Health Check.',
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
