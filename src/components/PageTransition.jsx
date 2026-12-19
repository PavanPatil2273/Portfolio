import { motion, AnimatePresence } from 'framer-motion'

const CURTAIN_EASE = [0.76, 0, 0.24, 1]

export function PageTransition({ isTransitioning, label }) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="page-curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.55, ease: CURTAIN_EASE }}
          className="fixed inset-0 z-[100] bg-[#141416] flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-3 px-6 text-center"
          >
            <span className="h-[1px] w-8 bg-[#E45235]" />
            <span className="font-display-serif italic text-3xl sm:text-5xl text-[#F4F2EE] tracking-[-0.01em]">
              {label || 'Pavan Patil'}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
