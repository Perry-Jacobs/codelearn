import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { cancelSmoothScroll } from '../lib/smoothScroll'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef<{ pathname: string; hash: string } | null>(null)

  useEffect(() => {
    const routeChanged =
      !previous.current ||
      previous.current.pathname !== pathname ||
      previous.current.hash !== hash
    previous.current = { pathname, hash }
    if (!routeChanged) return

    // A route change always wins over an in-flight manual scroll animation.
    cancelSmoothScroll()

    if (hash) {
      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        // A malformed percent escape should not break navigation.
      }
      window.requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (!target) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
          return
        }
        const margin =
          Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - margin,
          left: 0,
          behavior: 'instant',
        })
      })
      return
    }

    // Browser back/forward restores the previous scroll position; forcing the
    // top would throw that away. New navigations start at the top.
    if (navigationType === 'POP') return

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, navigationType])

  return null
}
