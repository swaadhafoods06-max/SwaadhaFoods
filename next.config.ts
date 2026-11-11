import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/userinterface/home', destination: '/', permanent: false }];
  },
  async headers() {
    // Files in /public default to "max-age=0, must-revalidate", so every page view
    // re-requests each image. Let browsers keep them for a week instead.
    const imageCache = [
      { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' },
    ];
    return [
      { source: '/images/:path*', headers: imageCache },
      { source: '/:file(.+\\.(?:png|jpg|jpeg|webp|svg|ico))', headers: imageCache },
    ];
  },
  experimental: {
    // The storefront and admin use separate root layouts, so unmatched URLs need a global 404.
    globalNotFound: true,
  },
};

export default nextConfig;
