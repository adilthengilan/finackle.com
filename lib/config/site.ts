export const SITE_CONFIG = {
  name: 'Finackle',
  legalName: 'Finackle F.Z.E.',
  title: 'Finackle — Strategic Finance & Business Insights Partner',
  description:
    'Finackle provides outsourced accounting, financial reporting, and CFO advisory services that help business owners understand business performance, improve cash flow visibility, and make confident financial decisions.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://finackle.com').replace(/\/+$/, ''),
  email: 'info@finackle.com',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971545022747',
  whatsappDisplay: '+971 54 502 2747',
  whatsappBaseUrl: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971545022747'}`,
  location: 'Ajman Free Zone, UAE',
  logoPath: '/finackle-logo.png',
  socials: {
    linkedin: 'https://www.linkedin.com/company/finackle/',
    facebook: 'https://www.facebook.com/share/17p3WHcYwm/',
    instagram: 'https://www.instagram.com/finackle_fze?srtk=cnFrOHZlY3FyZHZz',
  },
} as const;

export const SECTION_NAV_ITEMS = [
  ['top', 'Home'],
  ['services', 'Services'],
  ['challenge', 'The challenge'],
  ['how', 'How we help'],
  ['who', 'Industries'],
  ['process', 'How it works'],
  ['about', 'About'],
  ['quiz', 'Health Check'],
  ['faq', 'FAQ'],
  ['start', 'Contact'],
] as const;
