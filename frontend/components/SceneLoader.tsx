'use client'

import dynamic from 'next/dynamic'
import { useTheme } from '@/lib/useTheme'

// WebGL only exists in the browser, so the 3D scene is client-only and loads
// after the text has painted. Without WebGL the CSS backdrop shows instead.
const Scene = dynamic(() => import('./scene/Scene'), { ssr: false })

export default function SceneLoader() {
  // The Classic theme has no 3D: don't download or run the scene at all.
  return useTheme() === 'classic' ? null : <Scene />
}
