import { useRef } from 'react'

/**
 * Lightweight GPU-only magnetic wrapper.
 * Uses direct CSS transform (no Framer Motion spring loops per button)
 * and skips pointer tracking on touch devices.
 */
export function Magnetic({
  children,
  strength = 0.24,
  className = '',
  maxOffset = 10,
}) {
  const ref = useRef(null)
  const rectRef = useRef(null)

  const handleMouseEnter = () => {
    if (
      !ref.current ||
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      rectRef.current = null
      return
    }
    rectRef.current = ref.current.getBoundingClientRect()
  }

  const handleMouseMove = (event) => {
    const el = ref.current
    const rect = rectRef.current
    if (!el || !rect) return

    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength
    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, dx))
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, dy))

    el.style.transition = 'transform 120ms ease-out'
    el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`
  }

  const handleMouseLeave = () => {
    rectRef.current = null
    if (!ref.current) return
    ref.current.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)'
    ref.current.style.transform = 'translate3d(0, 0, 0)'
  }

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  )
}
