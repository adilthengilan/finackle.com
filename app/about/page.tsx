import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { WhyFinackleSection } from '@/components/sections/WhyFinackleSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { TestimonialsSection } from '@/components/ui/TestimonialsSection';
import { SubpageHero } from '@/components/ui/SubpageHero';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'About Finackle — Strategic Finance & Business Insights Partner in UAE',
  description: 'Learn why growing UAE businesses trust Finackle F.Z.E. for outsourced accounting, compliance, reporting, and CFO advisory.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
  openGraph: {
    title: 'About Finackle — Strategic Finance & Business Insights Partner in UAE',
    description: 'Learn why growing UAE businesses trust Finackle F.Z.E. for outsourced accounting, compliance, reporting, and CFO advisory.',
    url: `${SITE_CONFIG.url}/about`,
    siteName: SITE_CONFIG.name,
    locale: 'en_AE',
    type: 'website',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, alt: 'About Finackle F.Z.E.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Finackle — Strategic Finance & Business Insights Partner in UAE',
    description: 'Learn why growing UAE businesses trust Finackle F.Z.E. for outsourced accounting, compliance, reporting, and CFO advisory.',
    images: [{ url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`, width: 1200, height: 630, alt: 'About Finackle F.Z.E.' }],
  },
};

export default function AboutPage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          kicker="About Us"
          metaItems={[SITE_CONFIG.legalName, 'UAE Advisory Practice']}
          title="Built on Trust. Focused on Your Growth."
          highlightedWord="Your Growth."
          description={`${SITE_CONFIG.legalName} provides outsourced accounting, financial reporting, and CFO advisory services that help UAE business owners understand performance and make confident decisions.`}
          imageSrc="/images/hero_cfo_advisory_1797779867131.jpg"
          imageAlt="Senior CFO and business leader discussing long-term financial strategy in Dubai"
          imageCaption="Dedicated senior finance specialists supporting UAE founders."
          primaryCta={{ href: '/contact', label: 'Meet With Our Team' }}
          secondaryCta={{ href: '/services', label: 'Explore Services' }}
        />
        <WhyFinackleSection />
        <TeamSection />
        <TestimonialsSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
