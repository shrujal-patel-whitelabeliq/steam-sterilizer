import type { NextConfig } from 'next';
import { nextRedirects } from './content/redirects';

const isProd = process.env.NODE_ENV === 'production';

// Next.js needs inline scripts for hydration data, so script-src keeps 'unsafe-inline' (no nonce setup yet).
const csp = [
  "default-src 'self'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"}`,
  `connect-src 'self'${isProd ? '' : ' ws: wss:'}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];

const nextConfig: NextConfig = {
  // The end-to-end tests build into their own folder (with the mock enquiry adapter), so they never
  // overwrite the normal production build.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Keep the live site's URL style (WordPress used trailing slashes).
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  // The component review page (app/dev/components/page.dev.tsx) exists only in development builds.
  pageExtensions: isProd ? ['tsx', 'ts'] : ['tsx', 'ts', 'dev.tsx'],
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
    deviceSizes: [384, 640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [32, 48, 64, 96, 128, 160, 256, 320],
  },
  async redirects() {
    return nextRedirects();
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};

export default nextConfig;
