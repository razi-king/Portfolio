/**
 * Two looks for the same page:
 * - 'deck'    the default: dark, 3D globe, neon flight-deck HUD
 * - 'classic' light and quiet, no 3D, for readers who want a plain résumé feel
 * The choice lives on <html data-theme> and in localStorage.
 */
export type Theme = 'deck' | 'classic'
export const THEME_KEY = 'razi-theme'
export const THEME_EVENT = 'razi-themechange'

/** Runs in <head> before first paint, so a returning Classic visitor never sees a dark flash. */
export const THEME_BOOT = `try{if(localStorage.getItem('${THEME_KEY}')==='classic')document.documentElement.dataset.theme='classic'}catch(e){}`

export function currentTheme(): Theme {
  return typeof document !== 'undefined' && document.documentElement.dataset.theme === 'classic' ? 'classic' : 'deck'
}

export function setTheme(t: Theme) {
  const root = document.documentElement
  if (t === 'classic') root.dataset.theme = 'classic'
  else delete root.dataset.theme
  try {
    localStorage.setItem(THEME_KEY, t)
  } catch {
    // storage blocked: the choice lasts for this page view only
  }
  window.dispatchEvent(new Event(THEME_EVENT))
}
