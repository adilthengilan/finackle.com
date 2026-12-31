import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import type React from 'react';
import { StructuredData } from '@/components/seo/StructuredData';
import { SvgSymbols } from '@/components/ui/SvgSymbols';
import { SITE_CONFIG } from '@/lib/config/site';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F4F7F8',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    'outsourced accounting UAE',
    'CFO advisory UAE',
    'VAT compliance UAE',
    'Corporate Tax UAE',
    'financial reporting UAE',
    'cash flow forecasting',
    'bookkeeping UAE',
    'payroll WPS UAE',
    'Ajman Free Zone accounting',
    'Finackle',
  ],
  authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: SITE_CONFIG.logoPath, type: 'image/png' }],
    apple: [{ url: SITE_CONFIG.logoPath }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.ogImagePath,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: SITE_CONFIG.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.ogImagePath,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: SITE_CONFIG.title,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" data-theme="light" className={manrope.variable}>
      <body>
        <StructuredData />
        <SvgSymbols />
        {children}
      </body>
    </html>
  );
}
