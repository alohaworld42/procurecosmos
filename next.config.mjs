import createNextIntlPlugin from 'next-intl/plugin';
import withPWAInit from '@ducanh2912/next-pwa';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const withPWA = withPWAInit({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  workboxOptions: {
    runtimeCaching: [
      {
        urlPattern: /^https:\/\/.+\/(de|en)\/(recipes|ingredients)\/.*/i,
        handler: 'NetworkFirst',
        options: {
          cacheName: 'content-pages',
          expiration: { maxEntries: 64, maxAgeSeconds: 60 * 60 * 24 * 30 },
        },
      },
      {
        urlPattern: /\.(?:png|jpg|jpeg|svg|webp|ico)$/i,
        handler: 'CacheFirst',
        options: {
          cacheName: 'images',
          expiration: { maxEntries: 128, maxAgeSeconds: 60 * 60 * 24 * 60 },
        },
      },
      {
        urlPattern: /\/api\/stores/i,
        handler: 'StaleWhileRevalidate',
        options: {
          cacheName: 'stores-api',
          expiration: { maxEntries: 32, maxAgeSeconds: 60 * 60 },
        },
      },
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default withPWA(withNextIntl(nextConfig));
