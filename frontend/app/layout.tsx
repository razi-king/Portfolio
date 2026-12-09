import type { Metadata, Viewport } from 'next'
import '@fontsource/unbounded/latin-600.css'
import '@fontsource/unbounded/latin-800.css'
import '@fontsource/instrument-sans/latin-400.css'
import '@fontsource/instrument-sans/latin-500.css'
import '@fontsource/instrument-sans/latin-600.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-600.css'
import './globals.css'
import { SITE_URL } from '@/lib/content'
import { THEME_BOOT } from '@/lib/theme'

const SITE = `${SITE_URL}/`

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Razi Ahmed (Razi King) · Backend Engineer, Go · Travel Tech',
  description:
    'Razi Ahmed, backend engineer in Go at Infohybrid. Builds flight and transfer supplier integrations (TripJack, Discover Saudi, Akasa Air, Amadeus NDC, Amadeus Transfer, Transferz) for a live booking engine, with PostgreSQL, Redis and goroutines. Open to Go backend roles.',
  openGraph: {
    title: 'Razi Ahmed, Backend Engineer (Go)',
    description: 'I build the Go services that sell airline seats and airport transfers: supplier integrations, booking flows and pricing logic in production. Open to Go backend roles.',
    url: SITE,
    type: 'website',
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👑</text></svg>",
  },
}

export const viewport: Viewport = { themeColor: '#05060F' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
