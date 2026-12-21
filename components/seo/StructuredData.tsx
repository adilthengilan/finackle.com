import { SITE_CONFIG } from '@/lib/config/site';

export function StructuredData() {
  const accountingServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
    image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`,
    telephone: SITE_CONFIG.whatsappDisplay,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      addressCountry: SITE_CONFIG.address.countryCode,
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
    description: SITE_CONFIG.description,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(accountingServiceSchema) }}
    />
  );
}
