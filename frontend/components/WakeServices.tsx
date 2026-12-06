'use client'

import { useEffect } from 'react'
import { API_URL, WAKE_URLS } from '@/lib/content'

const KEY = 'wake-services-at'
const EVERY_MS = 10 * 60 * 1000 // a ping keeps a service up for 15 minutes

/**
 * Wakes the sleeping demo backends while the visitor reads the page.
 * Renders nothing; failures are ignored because the ping is only a head start.
 */
export default function WakeServices() {
  useEffect(() => {
    try {
      const last = Number(sessionStorage.getItem(KEY) ?? 0)
      if (Date.now() - last < EVERY_MS) return
      sessionStorage.setItem(KEY, String(Date.now()))
    } catch {
      // storage blocked: ping anyway
    }

    const wake = () => {
      for (const url of [`${API_URL}/healthz`, ...WAKE_URLS]) {
        // no-cors: we only need the request to arrive, not to read the answer
        fetch(url, { mode: 'no-cors', cache: 'no-store', keepalive: true }).catch(() => {})
      }
    }

    // Let the page and its 3D scene load first.
    const timer = window.setTimeout(wake, 2500)
    return () => window.clearTimeout(timer)
  }, [])

  return null
}
