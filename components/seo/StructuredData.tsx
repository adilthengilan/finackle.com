import { SITE_CONFIG } from '@/lib/config/site';

export function StructuredData() {
  const organizationId = `${SITE_CONFIG.url}/#organization`;
  const serviceId = `${SITE_CONFIG.url}/#accounting-service`;
  const websiteId = `${SITE_CONFIG.url}/#website`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.legalName,
        url: SITE_CONFIG.url,
        inLanguage: 'en-AE',
        description: SITE_CONFIG.description,
        publisher: {
          '@id': organizationId,
        },
      },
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
        identifier: {
          '@type': 'PropertyValue',
          name: 'Ajman Free Zone License',
          value: SITE_CONFIG.licenseNumber,
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: SITE_CONFIG.email,
            telephone: SITE_CONFIG.whatsappDisplay,
            areaServed: 'AE',
            availableLanguage: ['English'],
          },
        ],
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
        knowsAbout: [
          'Outsourced Accounting and Bookkeeping',
          'Monthly Financial and Management Reporting',
          'Fractional CFO Advisory',
          'UAE VAT Compliance and Filing',
          'UAE Corporate Tax Support',
          'Payroll Processing and WPS',
          '13-Week Cash Flow Forecasting and Budgeting',
          'Cloud Accounting Systems and Financial Controls',
        ],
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
