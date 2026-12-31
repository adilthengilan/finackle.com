import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICES_DATA } from '@/lib/data/services-data';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { SITE_CONFIG } from '@/lib/config/site';
import { ServiceHero } from '@/components/services/ServiceHero';
import { ServiceOverview } from '@/components/services/ServiceOverview';
import { ServiceOfferings } from '@/components/services/ServiceOfferings';
import { ServiceTargetSegments } from '@/components/services/ServiceTargetSegments';
import { ServiceProcess } from '@/components/services/ServiceProcess';
import { ServiceBenefits } from '@/components/services/ServiceBenefits';
import { ServiceWhyFinackle } from '@/components/services/ServiceWhyFinackle';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import { ServiceCTA } from '@/components/services/ServiceCTA';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_DATA.map((svc) => ({
    slug: svc.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) {
    return { title: 'Service Not Found | Finackle' };
  }

  const canonicalUrl = `${SITE_CONFIG.url}/services/${service.slug}`;
  const ogImageUrl = `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: 'en_AE',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.seoTitle,
      description: service.seoDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: service.title,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceUrl = `${SITE_CONFIG.url}/services/${service.slug}`;
  const serviceImageUrl = `${SITE_CONFIG.url}${service.heroImage}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.category,
    description: service.seoDescription,
    url: serviceUrl,
    image: serviceImageUrl,
    areaServed: {
      '@type': 'Country',
      name: 'United Arab Emirates',
    },
    provider: {
      '@type': 'AccountingService',
      '@id': `${SITE_CONFIG.url}/#accounting-service`,
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.url,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_CONFIG.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${SITE_CONFIG.url}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: serviceUrl,
      },
    ],
  };

  const faqSchema =
    service.faqs && service.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Header />

      <main id="top">
        <ServiceHero service={service} />
        <ServiceOverview service={service} />
        <ServiceOfferings service={service} />
        <ServiceTargetSegments service={service} />
        <ServiceProcess service={service} />
        <ServiceBenefits service={service} />
        <ServiceWhyFinackle service={service} />
        <ServiceFAQ service={service} />
        <ServiceCTA service={service} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
