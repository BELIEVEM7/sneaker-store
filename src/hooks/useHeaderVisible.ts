import { useEffect, useState } from "react"

const HEADER_HEIGHT = 56 // h-14
const MIN_DELTA = 8 // ignore tiny scroll jitters

/**
 * Hides on scroll down, shows on scroll up (anywhere on the page).
 * Pass `frozen` (e.g. while the cart sheet is open) to ignore scrolling.
 */
export function useHeaderVisible(pathname: string, frozen: boolean): boolean {
  // Remember which page the header was hidden on, so it always reappears
  // when you navigate to another page.
  const [hiddenOn, setHiddenOn] = useState<string | null>(null)

  useEffect(() => {
    if (frozen) return

    let lastY = window.scrollY
    let ticking = false

    const update = (): void => {
      ticking = false
      const y = Math.max(window.scrollY, 0) // iOS rubber-band can go negative

      if (y < HEADER_HEIGHT) {
        setHiddenOn(null)
        lastY = y
        return
      }

      const delta = y - lastY
      if (Math.abs(delta) < MIN_DELTA) return

      setHiddenOn(delta > 0 ? pathname : null)
      lastY = y
    }

    const onScroll = (): void => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [pathname, frozen])

  return hiddenOn !== pathname
}