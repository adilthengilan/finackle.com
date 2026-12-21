import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { WhyFinackleSection } from '@/components/sections/WhyFinackleSection';
import { SubpageHero } from '@/components/ui/SubpageHero';

export const metadata = {
  title: 'About Finackle — Strategic Finance & Business Insights Partner in UAE',
  description: 'Learn why growing UAE businesses trust Finackle for outsourced accounting, compliance, reporting, and CFO advisory.',
};

export default function AboutPage() {
  return (
    <div id="finackle-app" className="finackle-wrapper">
      <Header />
      <main id="top" style={{ paddingBottom: '90px' }}>
        <SubpageHero
          kicker="About Us"
          metaItems={['Finackle F.Z.E.', 'UAE Advisory Practice']}
          title="Built on Trust. Focused on Your Growth."
          highlightedWord="Your Growth."
          description="Finackle F.Z.E. provides outsourced accounting, financial reporting, and CFO advisory services that help UAE business owners understand performance and make confident decisions."
          imageSrc="/images/hero_cfo_advisory_1797779867131.jpg"
          imageAlt="Senior CFO and business leader discussing long-term financial strategy in Dubai"
          imageCaption="Dedicated senior finance specialists supporting UAE founders."
          primaryCta={{ href: '/contact', label: 'Meet With Our Team' }}
          secondaryCta={{ href: '/services', label: 'Explore Services' }}
        />
        <WhyFinackleSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
