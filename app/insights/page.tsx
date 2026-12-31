import type { Metadata } from 'next';
import Link from 'next/link';
import { INSIGHTS_ARTICLES } from '@/lib/data/insights-articles';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { BentoSection } from '@/components/ui/BentoSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Finance Insights & Guides for UAE Businesses | Finackle',
  description: 'Expert financial guides on Fractional CFO services, UAE VAT compliance, cash flow management, monthly reporting, e-invoicing, and Corporate Tax for SMEs.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/insights`,
  },
  openGraph: {
    title: 'Finance Insights & Guides for UAE Businesses | Finackle',
    description: 'Expert financial guides on Fractional CFO services, UAE VAT compliance, cash flow management, monthly reporting, e-invoicing, and Corporate Tax for SMEs.',
    url: `${SITE_CONFIG.url}/insights`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Finackle Finance Insights' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Finance Insights & Guides for UAE Businesses | Finackle',
    description: 'Expert financial guides on Fractional CFO services, UAE VAT compliance, cash flow management, monthly reporting, e-invoicing, and Corporate Tax for SMEs.',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, type: 'image/png', alt: 'Finackle Finance Insights' }],
  },
};

export default function InsightsIndexPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Finackle Finance Insights',
    url: `${SITE_CONFIG.url}/insights`,
    inLanguage: 'en-AE',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: INSIGHTS_ARTICLES.map((art, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: art.title,
        url: `${SITE_CONFIG.url}/insights/${art.slug}`,
      })),
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Finance Insights', item: `${SITE_CONFIG.url}/insights` },
    ],
  };

  return (
    <div id="finackle-app" className="finackle-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          kicker="Knowledge Hub"
          metaItems={['6 Practical Guides', 'UAE Regulations']}
          title="Finance insights & guides for UAE businesses."
          highlightedWord="UAE businesses."
          description="Practical guides on CFO advisory, VAT compliance, cash flow forecasting, management reporting, e-invoicing, and Corporate Tax."
          imageSrc="/images/hero_accounting_reporting_1797779865288.jpg"
          imageAlt="UAE finance guides and management reporting benchmarks"
          imageCaption="Written by our UAE finance specialists for founders and decision-makers."
          primaryCta={{ href: '/contact', label: 'Request Advisory Review' }}
        />

        <section className="s" style={{ paddingTop: '56px' }}>
          <div className="wrap">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
              {INSIGHTS_ARTICLES.map((art) => (
                <Link
                  key={art.slug}
                  href={`/insights/${art.slug}`}
                  className="card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    textDecoration: 'none',
                    padding: '32px',
                    transition: 'transform 0.25s ease, border-color 0.25s ease',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '12.5px', fontWeight: 700 }}>
                      <span style={{ color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{art.category}</span>
                      <span style={{ color: 'var(--line)' }} aria-hidden="true">·</span>
                      <span style={{ color: 'var(--faint)' }}>{art.readTime}</span>
                    </div>
                    <h3 style={{ fontSize: '21px', lineHeight: '1.25', color: 'var(--ink)', letterSpacing: '-0.02em', marginBottom: '12px' }}>
                      {art.title}
                    </h3>
                    <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: '1.6' }}>
                      {art.subtitle}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '24px', fontWeight: 700, color: 'var(--green)', fontSize: '14.5px' }}>
                    Read full guide <svg width="16" height="16" aria-hidden="true"><use href="#arr" /></svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <BentoSection
          pill="KNOWLEDGE & INSIGHTS"
          title="Why UAE business owners trust Finackle insights"
          subtitle="Clear, actionable knowledge that equips leaders to make confident financial and compliance decisions."
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
