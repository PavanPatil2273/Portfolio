import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function RevealText({
  text,
  as: Tag = 'h2',
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.055,
  duration = 0.85,
  mode = 'inView', // 'load' | 'inView'
  emphasisWords = [],
  emphasisClassName = 'font-display-serif italic font-normal',
  yOffset = '112%',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const words = text.split(' ')

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  }

  const wordVariants = {
    hidden: {
      y: yOffset,
      opacity: 0,
    },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration,
        ease: EDITORIAL_EASE,
      },
    },
  }

  const normalizedEmphasis = emphasisWords.map((w) => w.toLowerCase())
  const shouldAnimate = mode === 'load' || isInView

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <motion.span
        className="inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.04em]"
        variants={containerVariants}
        initial="hidden"
        animate={shouldAnimate ? 'visible' : 'hidden'}
      >
        {words.map((word, idx) => {
          const clean = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
          const isEmphasis = normalizedEmphasis.includes(clean)
          return (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.06em] -mr-[0.06em]"
            >
              <motion.span
                variants={wordVariants}
                className={`inline-block will-change-transform ${wordClassName} ${
                  isEmphasis ? emphasisClassName : ''
                }`}
              >
                {word}
              </motion.span>
            </span>
          )
        })}
      </motion.span>
    </Tag>
  )
}

export function RevealLine({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  mode = 'inView',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const shouldAnimate = mode === 'load' || isInView

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '108%', opacity: 0 }}
        animate={shouldAnimate ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
