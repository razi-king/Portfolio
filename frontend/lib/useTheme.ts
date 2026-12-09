'use client'

import { useEffect, useState } from 'react'
import { currentTheme, THEME_EVENT, type Theme } from './theme'

/** The active theme, kept in sync when the visitor switches. 'deck' during server render. */
export function useTheme(): Theme {
  const [theme, set] = useState<Theme>('deck')
  useEffect(() => {
    const sync = () => set(currentTheme())
    sync()
    window.addEventListener(THEME_EVENT, sync)
    return () => window.removeEventListener(THEME_EVENT, sync)
  }, [])
  return theme
}
