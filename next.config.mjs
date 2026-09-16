/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework in response headers.
  poweredByHeader: false,
  // Serve modern formats from the image optimizer (smaller payloads → better LCP).
  // Requires a runtime that runs the Next image optimizer in production (e.g. Vercel/Node).
  images: {
    // Dev only: skip the on-demand optimizer (sharp re-encodes every image per
    // request — the main cause of slow image loads on localhost). Every site
    // image is already a pre-shrunk webp via scripts/optimize_images.py, so
    // serving the raw file in dev is instant. Production is unaffected.
    unoptimized: process.env.NODE_ENV === 'development',
    formats: ['image/avif', 'image/webp'],
    // Optimised article art is immutable (addressed by path) — cache the generated
    // variants for a year instead of the default 60s so prod first-hit cost is paid once.
    minimumCacheTTL: 31536000,
    // Cap the candidate ladder so a DPR-3 phone lands on a ~2x variant, not a 4K
    // monster, while wide desktops still get a crisp full-bleed band.
    deviceSizes: [400, 640, 828, 1080, 1200, 1600, 1920, 2560],
    imageSizes: [200, 400, 640],
  },
  // KrimOS moved from /platform → /krimos (it is "KrimOS", never "the platform").
  // Permanently redirect the old paths so existing links never 404.
  async redirects() {
    return [
      { source: '/platform', destination: '/krimos', permanent: true },
      { source: '/platform/:slug', destination: '/krimos/:slug', permanent: true },
      // Kula merged into Kupa (one enterprise seat); Kira & Krimkar moved to /krimkar.
      { source: '/krimos/kula', destination: '/krimos/kupa', permanent: true },
      { source: '/krimos/kira', destination: '/krimkar', permanent: true },
      // Site repositioned to lending-only (2026-09-16): Government and Enterprise
      // domains retired, MSME's redirect re-pointed. Preserve any indexed/backlinked
      // URLs rather than letting them 404.
      { source: '/msme', destination: '/lending', permanent: true },
      { source: '/government', destination: '/lending', permanent: true },
      { source: '/enterprise', destination: '/lending', permanent: true },
    ]
  },
}

export default nextConfig
