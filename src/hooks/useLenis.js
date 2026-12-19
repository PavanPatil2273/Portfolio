import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

/**
 * Enables Lenis smooth wheel scrolling on fine-pointer desktop devices only.
 * Touch devices use native OS hardware-accelerated momentum scrolling.
 */
export function useLenis(active = true) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !active) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (prefersReduced || !isFinePointer) {
      return undefined
    }

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    })

    lenisRef.current = lenis

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }

    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [active])

  return lenisRef
}
