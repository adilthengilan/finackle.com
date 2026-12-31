
import type { NextConfig } from 'next';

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
};

export default nextConfig;
