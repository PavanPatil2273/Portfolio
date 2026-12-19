import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function Magnetic({
  children,
  strength = 0.28,
  className = '',
  radius = 80,
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const handleMouseMove = (event) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const distanceX = event.clientX - centerX
    const distanceY = event.clientY - centerY
    const maxOffset = Math.max(radius * 0.22, 12)

    x.set(Math.max(-maxOffset, Math.min(maxOffset, distanceX * strength)))
    y.set(Math.max(-maxOffset, Math.min(maxOffset, distanceY * strength)))
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
