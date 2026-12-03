import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/content'

// Static export: written once at build time as /robots.txt
export const dynamic = 'force-static'

/** Lets search engines crawl everything and tells them where the sitemap is. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
}
