import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/content'

export const dynamic = 'force-static'

/** The two pages search engines should index: the main site and the one-page recruiter view. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/recruiter/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ]
}
