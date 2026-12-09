'use client'

import { setTheme } from '@/lib/theme'
import { useTheme } from '@/lib/useTheme'

/** Switches between the 3D flight-deck look and the plain Classic look. */
export default function ThemeToggle() {
  const theme = useTheme()
  const classic = theme === 'classic'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(classic ? 'deck' : 'classic')}
      aria-label={classic ? 'Switch to the 3D theme' : 'Switch to the Classic light theme'}
      title={classic ? '3D theme' : 'Classic light theme'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {classic ? (
          // globe: back to 3D
          <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        ) : (
          // page: to Classic
          <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />
        )}
      </svg>
      <span>{classic ? '3D' : 'Classic'}</span>
    </button>
  )
}
