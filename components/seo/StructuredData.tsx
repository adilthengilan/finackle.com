import { SITE_CONFIG } from '@/lib/config/site';

export function StructuredData() {
  const organizationId = `${SITE_CONFIG.url}/#organization`;
  const serviceId = `${SITE_CONFIG.url}/#accounting-service`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: SITE_CONFIG.legalName,
        alternateName: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
        },
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.whatsappDisplay,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.address.street,
          addressLocality: SITE_CONFIG.address.locality,
          addressRegion: SITE_CONFIG.address.region,
          addressCountry: SITE_CONFIG.address.countryCode,
        },
        sameAs: [
          SITE_CONFIG.socials.linkedin,
          SITE_CONFIG.socials.facebook,
          SITE_CONFIG.socials.instagram,
        ],
      },
      {
        '@type': 'AccountingService',
        '@id': serviceId,
        name: SITE_CONFIG.legalName,
        alternateName: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
        image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`,
        telephone: SITE_CONFIG.whatsappDisplay,
        email: SITE_CONFIG.email,
        parentOrganization: {
          '@id': organizationId,
        },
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
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
    />
  );
}
