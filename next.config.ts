import type { NextConfig } from 'next'
import { CAREERS_ENABLED } from './src/lib/features'
import { legacyServiceRedirects } from './src/data/service-pages/legacy'

const nextConfig: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    const pages = [
      'about',
      'services',
      'projects',
      'technologies',
      'careers',
      'contact',
      'privacy-policy',
      'terms',
    ]
    const careersHidden = CAREERS_ENABLED ? [] : [
      { source: '/:locale(uz|ru|en)/careers', destination: '/:locale', permanent: false },
      { source: '/:locale(uz|ru|en)/careers/:path*', destination: '/:locale', permanent: false },
    ]
    const retiredServices = Object.entries(legacyServiceRedirects).map(([from, to]) => ({
      source: `/:locale(uz|ru|en)/services/${from}`,
      destination: `/:locale/services/${to}`,
      permanent: true,
    }))
    return [
      ...careersHidden,
      ...retiredServices,
      { source: '/', destination: '/uz', permanent: false },
      ...pages.map((page) => ({
        source: `/${page}`,
        destination: `/uz/${page}`,
        permanent: false,
      })),
      ...pages.map((page) => ({
        source: `/${page}/:path*`,
        destination: `/uz/${page}/:path*`,
        permanent: false,
      })),
    ]
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
      ]
    }]
  }
}
export default nextConfig
