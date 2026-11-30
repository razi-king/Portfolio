'use client'

import { useEffect } from 'react'

/**
 * Page-wide effects with no markup of their own:
 * - elements with [data-reveal] fade up the first time they scroll into view
 * - elements with .spot get a glow that follows the mouse (--mx / --my)
 * Content stays visible if this never runs.
 */
export default function Fx() {
  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // "Revealed" is stored in a data attribute, not a class: React rewrites className whenever a component
    // re-renders (e.g. the project filters), which would silently hide the element again.
    let io: IntersectionObserver | undefined
    let mo: MutationObserver | undefined
    if (!reduced && 'IntersectionObserver' in window) {
      root.classList.add('fx-reveal')
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            e.target.setAttribute('data-revealed', '')
            io?.unobserve(e.target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
      const watch = (scope: ParentNode) =>
        scope.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => io!.observe(el))
      watch(document)
      // elements rendered later (after a click, a filter change, a search) must be revealed too
      mo = new MutationObserver((records) => {
        for (const r of records)
          r.addedNodes.forEach((n) => {
            if (!(n instanceof Element)) return
            if (n.matches('[data-reveal]:not([data-revealed])')) io!.observe(n)
            watch(n)
          })
      })
      mo.observe(document.body, { childList: true, subtree: true })
    }

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('.spot') as HTMLElement | null
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      io?.disconnect()
      mo?.disconnect()
      root.classList.remove('fx-reveal')
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return null
}
