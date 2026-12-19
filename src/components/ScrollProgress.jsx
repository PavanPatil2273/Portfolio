import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  const counterWrapRef = useRef(null)
  const counterTextRef = useRef(null)
  const lastPercentRef = useRef(-1)

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const next = Math.round(Math.min(1, Math.max(0, latest)) * 100)
      if (next === lastPercentRef.current) return
      lastPercentRef.current = next

      // Update DOM directly — zero React re-renders during scroll
      if (counterTextRef.current) {
        counterTextRef.current.textContent = String(next).padStart(2, '0')
      }
      if (counterWrapRef.current) {
        counterWrapRef.current.style.opacity = next > 2 ? '1' : '0'
      }
    })
    return () => unsubscribe()
  }, [scrollYProgress])

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[80] h-[2px] bg-transparent pointer-events-none"
      >
        <motion.div
          className="h-full origin-left bg-[#E45235]"
          style={{ scaleX: smoothScaleX }}
        />
      </div>

      <div
        ref={counterWrapRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-2 pointer-events-none select-none transition-opacity duration-300"
      >
        <span className="h-[1px] w-5 bg-[#F4F2EE]/25" />
        <span
          ref={counterTextRef}
          className="text-[11px] tracking-[0.2em] text-[#8E8A82] tabular-nums"
        >
          00
        </span>
      </div>
    </>
  )
}
