import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* Optimisation des images */
  images: {
    formats: ['image/avif', 'image/webp'],
    /* Tailles utilisées dans la landing page */
    deviceSizes: [640, 768, 1024, 1180, 1440],
    imageSizes: [36, 108, 120, 560],
  },
}

export default nextConfig
