import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function RevealImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  aspectClass = 'aspect-[16/10]',
  parallax = true,
  delay = 0,
  priority = false,
  onClick,
  cursorLabel = '',
  children,
}) {
  const wrapperRef = useRef(null)
  // Observe the UNCLIPPED outer wrapper so clip-path animations never block IntersectionObserver
  const isInView = useInView(wrapperRef, {
    once: true,
    amount: 'some',
  })

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  const shouldShow = priority || isInView

  return (
    <div
      ref={wrapperRef}
      onClick={onClick}
      data-cursor={cursorLabel ? 'project' : undefined}
      data-cursor-label={cursorLabel || undefined}
      className={`relative overflow-hidden bg-gradient-to-br from-[#1C1C20] via-[#141416] to-[#0E0E10] ring-1 ring-inset ring-[#F4F2EE]/[0.08] ${aspectClass} ${containerClassName}`}
    >
      <motion.div
        initial={{ clipPath: priority ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: shouldShow ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
        transition={{
          duration: 0.9,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className="relative w-full h-full will-change-[clip-path]"
      >
        <motion.div
          style={parallax ? { y } : undefined}
          initial={{ scale: priority ? 1.02 : 1.1 }}
          animate={{ scale: shouldShow ? 1.02 : 1.1 }}
          transition={{
            duration: 1.05,
            delay,
            ease: EDITORIAL_EASE,
          }}
          className="absolute inset-x-0 -top-[10%] h-[120%] w-full will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
          />
        </motion.div>

        {/* Subtle directional studio sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/45 via-transparent to-[#F4F2EE]/[0.04]"
        />

        {children}
      </motion.div>
    </div>
  )
}
