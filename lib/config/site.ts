const rawWhatsApp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '971545022747').replace(/\D/g, '');

export const SITE_CONFIG = {
  name: 'Finackle',
  legalName: 'Finackle F.Z.E.',
  title: 'Finackle — Outsourced Accounting, Tax & CFO Advisory in UAE',
  description:
    'Finackle F.Z.E. provides outsourced accounting, financial reporting, VAT and Corporate Tax support, payroll, and CFO advisory for growing UAE businesses.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://finackle.com').replace(/\/+$/, ''),
  email: 'contactus@finackle.com',
  whatsappNumber: rawWhatsApp,
  whatsappDisplay: '+971 54 502 2747',
  whatsappBaseUrl: `https://wa.me/${rawWhatsApp}`,
  licenseNumber: 'B.C. 1308408',
  address: {
    street: 'B.C. 1308408, Ajman Free Zone C1 Building',
    locality: 'Ajman',
    region: 'Ajman',
    country: 'United Arab Emirates',
    countryCode: 'AE',
  },
  location: 'B.C. 1308408, Ajman Free Zone C1 Building, Ajman, United Arab Emirates',
  logoPath: '/finackle-logo.png',
  ogImagePath: '/opengraph-image',
  socials: {
    linkedin: 'https://www.linkedin.com/company/finackle/',
    facebook: 'https://www.facebook.com/share/17p3WHcYwm/',
    instagram: 'https://www.instagram.com/finackle_fze/',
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
