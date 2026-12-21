
import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

const nextConfig: NextConfig = {
  output: 'export',

  distDir: '.next',

  images: {
    unoptimized: true,
  },

  allowedDevOrigins: [
    '**.run.app',
    '*.europe-west2.run.app',
    'ais-dev-kfpzu3bxuthurrdnlnkfj3-236108455859.europe-west2.run.app',
    'localhost',
    '127.0.0.1',
  ],

  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

// export default nextConfig;
export default function createNextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    reactStrictMode: true,
    poweredByHeader: false,
    compress: true,
    images: {
      formats: ['image/avif', 'image/webp'],
    },
    async redirects() {
      return [
        {
          source: '/vat-compliance-filing-uae',
          destination: '/services/vat-compliance',
          statusCode: 301,
        },
        {
          source: '/corporate-tax-advisory-uae',
          destination: '/services/corporate-tax',
          statusCode: 301,
        },
        {
          source: '/cfo-services-uae',
          destination: '/services/cfo-advisory',
          statusCode: 301,
        },
        {
          source: '/blog',
          destination: '/insights',
          statusCode: 301,
        },
        {
          source: '/blog/:slug',
          destination: '/insights/:slug',
          statusCode: 301,
        },
      ];
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: [
            {
              key: 'X-Content-Type-Options',
              value: 'nosniff',
            },
            {
              key: 'X-Frame-Options',
              value: 'SAMEORIGIN',
            },
            {
              key: 'Referrer-Policy',
              value: 'strict-origin-when-cross-origin',
            },
            {
              key: 'Permissions-Policy',
              value: 'camera=(), microphone=(), geolocation=()',
            },
          ],
        },
      ];
    },
  };
}
