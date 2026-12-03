import { existsSync } from 'node:fs'

/** @type {import('next').NextConfig} */
// Static export, so the same build runs on GitHub Pages or Vercel (no Node server needed).
// GitHub Pages serves this repo under /Portfolio; Vercel serves it at the domain root.
// BASE_PATH overrides both.
const onVercel = !!process.env.VERCEL
const basePath = process.env.BASE_PATH ?? (onVercel ? '' : '/Portfolio')

// The site's public address, used for share previews, the sitemap and robots.txt.
// SITE_URL wins; on Vercel the production domain (your custom domain once added) is used.
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://razi-king.github.io/Portfolio')
).replace(/\/$/, '')

// Résumé buttons only render when public/resume.pdf exists, so the site never links to a 404.
const hasResume = existsSync(new URL('./public/resume.pdf', import.meta.url))

const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_HAS_RESUME: hasResume ? '1' : '', NEXT_PUBLIC_SITE_URL: siteUrl },
}

export default nextConfig
