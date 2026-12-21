'use client';

import Link from 'next/link';
import { getGroupedInsights, getGroupedServices, INSIGHTS_RESOURCES } from '@/lib/config/navigation';
import { MobileAccordion, type MobileAccordionGroup } from './MobileAccordion';
import { NavigationCTA } from './NavigationCTA';

interface MobileNavigationProps {
  isOpen: boolean;
  pathname: string;
  openSection: 'services' | 'insights' | null;
  onToggleSection: (section: 'services' | 'insights') => void;
  onClose: () => void;
}

export function MobileNavigation({
  isOpen,
  pathname,
  openSection,
  onToggleSection,
  onClose,
}: MobileNavigationProps) {
  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');
  const isInsightsActive = pathname === '/insights' || pathname.startsWith('/insights/');

  const serviceGroups: MobileAccordionGroup[] = getGroupedServices().map((g) => ({
    groupTitle: g.category,
    entries: g.items.map((svc) => ({
      href: `/services/${svc.slug}`,
      title: svc.title,
      description: svc.shortDesc,
      active: pathname === `/services/${svc.slug}`,
    })),
  }));

  const insightGroups: MobileAccordionGroup[] = [
    ...getGroupedInsights().map((g) => ({
      groupTitle: g.title,
      entries: g.items.map((art) => ({
        href: `/insights/${art.slug}`,
        title: art.title,
        description: `${art.category} · ${art.readTime}`,
        active: pathname === `/insights/${art.slug}`,
      })),
    })),
    {
      groupTitle: 'Resources',
      entries: INSIGHTS_RESOURCES.map((res) => ({
        href: res.href,
        title: res.label,
        description: res.desc,
        active: pathname === res.href,
      })),
    },
  ];

  const singleLinkClass = (active: boolean) =>
    `block py-2.5 text-[17px] font-bold no-underline transition-colors ${
      active ? 'text-[var(--green)]' : 'text-[var(--ink)] hover:text-[var(--green)]'
    }`;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      aria-hidden={!isOpen}
      inert={isOpen ? undefined : true}
      className={`lg:hidden fixed inset-x-0 bottom-0 top-[calc(77px+env(safe-area-inset-top,0px))] z-[200] ${
        isOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
    >
      {/* Dimmed backdrop — clicking outside the drawer closes the menu */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-[#0C1E3C]/45 backdrop-blur-[2px] touch-none transition-opacity duration-250 ease-out ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-over navigation panel */}
      <div
        className={`relative ml-auto h-full w-full sm:max-w-[440px] bg-[var(--paper)] shadow-[-20px_0_50px_-20px_rgba(12,30,60,0.28)] overflow-y-auto overscroll-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav aria-label="Mobile Menu" className="px-5 sm:px-6 flex flex-col gap-2 py-5 pb-28">
          <div className="border-b border-[var(--line)] pb-2">
            <Link href="/" onClick={onClose} className={singleLinkClass(pathname === '/')}>
              Home
            </Link>
          </div>

          <MobileAccordion
            id="mobile-services-accordion"
            label="Services"
            isOpen={openSection === 'services'}
            isActiveSection={isServicesActive}
            viewAllHref="/services"
            viewAllLabel="Explore All Services"
            groups={serviceGroups}
            onToggle={() => onToggleSection('services')}
            onNavigate={onClose}
          />

          <MobileAccordion
            id="mobile-insights-accordion"
            label="Finance Insights"
            isOpen={openSection === 'insights'}
            isActiveSection={isInsightsActive}
            viewAllHref="/insights"
            viewAllLabel="View All Finance Insights"
            groups={insightGroups}
            onToggle={() => onToggleSection('insights')}
            onNavigate={onClose}
          />

          <div className="border-b border-[var(--line)] pb-2">
            <Link href="/about" onClick={onClose} className={singleLinkClass(pathname === '/about')}>
              About Us
            </Link>
          </div>

          <div className="border-b border-[var(--line)] pb-2">
            <Link href="/contact" onClick={onClose} className={singleLinkClass(pathname === '/contact')}>
              Contact Us
            </Link>
          </div>

          <NavigationCTA variant="mobile" onAction={onClose} />
        </nav>
      </div>
    </div>
  );
}
