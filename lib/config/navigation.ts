import { INSIGHTS_ARTICLES, type InsightArticle } from '@/lib/data/insights-articles';
import { SERVICES_DATA, type ServiceCategoryGroup, type ServiceDetail } from '@/lib/data/services-data';

export interface NavLinkItem {
  label: string;
  href: string;
}

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

export const SERVICE_CATEGORY_ORDER: ServiceCategoryGroup[] = [
  'Core Finance & Operations',
  'Reporting & Strategic Advisory',
  'Tax & Compliance',
];

export function getGroupedServices(): Array<{
  category: ServiceCategoryGroup;
  description: string;
  items: ServiceDetail[];
}> {
  const categoryMeta: Record<ServiceCategoryGroup, string> = {
    'Core Finance & Operations': 'Day-to-day ledgers, payroll compliance, and cloud controls.',
    'Reporting & Strategic Advisory': 'Executive packs, cash runway planning, and CFO guidance.',
    'Tax & Compliance': 'Proactive UAE VAT and Corporate Tax preparation.',
  };

  return SERVICE_CATEGORY_ORDER.map((category) => ({
    category,
    description: categoryMeta[category],
    items: SERVICES_DATA.filter((s) => s.categoryGroup === category),
  }));
}

export interface InsightCategoryGroup {
  title: string;
  items: InsightArticle[];
}

export function getGroupedInsights(): InsightCategoryGroup[] {
  return [
    {
      title: 'Advisory & Cash Flow',
      items: INSIGHTS_ARTICLES.filter((a) =>
        ['fractional-cfo-services-uae', 'cash-flow-management-uae'].includes(a.slug)
      ),
    },
    {
      title: 'Tax & Compliance',
      items: INSIGHTS_ARTICLES.filter((a) =>
        ['uae-vat-guide', 'uae-corporate-tax-guide'].includes(a.slug)
      ),
    },
    {
      title: 'Reporting & Systems',
      items: INSIGHTS_ARTICLES.filter((a) =>
        ['monthly-management-reporting', 'uae-e-invoicing-guide'].includes(a.slug)
      ),
    },
  ];
}

export const INSIGHTS_RESOURCES = [
  { label: 'All Finance Insights', href: '/insights', desc: 'Browse all UAE SME guides' },
  { label: 'Industries We Serve', href: '/industries', desc: 'E-commerce, F&B, Trading & Services' },
  { label: 'How It Works', href: '/how-it-works', desc: 'Our 4-step finance delivery rhythm' },
  { label: 'Frequently Asked Questions', href: '/faq', desc: 'Answers before we talk' },
] as const;
