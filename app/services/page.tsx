import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { BentoSection } from '@/components/ui/BentoSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { ServiceIcon } from '@/components/layout/ServiceIcon';
import { SERVICES_DATA } from '@/lib/data/services-data';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Services — Outsourced Accounting, VAT & CFO Support | Finackle',
  description:
    'Explore Finackle’s comprehensive finance services for UAE businesses: accounting & bookkeeping, financial reporting, CFO advisory, VAT & Corporate Tax, payroll, and controls.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/services`,
  },
  openGraph: {
    title: 'Services — Outsourced Accounting, VAT & CFO Support | Finackle',
    description:
      'Explore Finackle’s comprehensive finance services for UAE businesses: accounting & bookkeeping, financial reporting, CFO advisory, VAT & Corporate Tax, payroll, and controls.',
    url: `${SITE_CONFIG.url}/services`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, alt: 'Finackle Finance Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services — Outsourced Accounting, VAT & CFO Support | Finackle',
    description:
      'Explore Finackle’s comprehensive finance services for UAE businesses: accounting & bookkeeping, financial reporting, CFO advisory, VAT & Corporate Tax, payroll, and controls.',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, alt: 'Finackle Finance Services' }],
  },
};

export default function ServicesIndexPage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          kicker="Our Services"
          metaItems={['Bookkeeping', 'Reporting', 'Tax & CFO']}
          title="Everything your finance function needs to scale."
          highlightedWord="needs to scale."
          description="Choose a specific service or hand us your complete finance function. Built for UAE businesses that demand clarity, control, and reliable execution."
          imageSrc="/images/hero_accounting_reporting_1797779865288.jpg"
          imageAlt="Finance team reviewing monthly financial statements and cash flow packs in Dubai"
          imageCaption="Structured monthly close, clean reporting, and senior CFO oversight."
          primaryCta={{ href: '/contact', label: 'Book Free Health Review' }}
          secondaryCta={{ href: '/#quiz', label: 'Take Health Check' }}
        />

        <section className="s" style={{ paddingTop: '56px' }}>
          <div className="wrap">
            <div className="svcs" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              {SERVICES_DATA.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="svc"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="si">
                      <ServiceIcon name={svc.iconName} size={20} />
                    </span>
                    <span className="tiny" style={{ color: 'var(--green)' }}>{svc.categoryGroup}</span>
                  </div>
                  <h3 style={{ fontSize: '21px', marginTop: '10px' }}>{svc.title}</h3>
                  <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: '1.6' }}>
                    {svc.shortDesc}
                  </p>
                  <span className="go" style={{ marginTop: 'auto', paddingTop: '12px' }}>
                    Explore service <svg width="16" height="16" aria-hidden="true"><use href="#arr" /></svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <BentoSection
          pill="SERVICES EXCELLENCE"
          title="Why growing businesses choose Finackle services"
          subtitle="Exceptional accounting and advisory craftsmanship that sets the standard for UAE companies."
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
