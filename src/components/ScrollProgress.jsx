import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(Math.min(1, Math.max(0, latest)) * 100))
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

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: percent > 2 ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-2 pointer-events-none select-none"
      >
        <span className="h-[1px] w-5 bg-[#F4F2EE]/25" />
        <span className="text-[11px] tracking-[0.2em] text-[#8E8A82] tabular-nums">
          {String(percent).padStart(2, '0')}
        </span>
      </motion.div>
    </>
  )
}
