import type { MetadataRoute } from 'next'
import { SITE_URL as baseUrl } from '@/siteUrl'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
