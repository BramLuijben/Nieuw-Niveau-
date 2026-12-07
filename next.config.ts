import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  async redirects() {
    return [
      { source: '/algemene-voorwaarden', destination: '/', permanent: true },
      { source: '/klachtenformulier', destination: '/', permanent: true },
    ]
  },
}

export default nextConfig
