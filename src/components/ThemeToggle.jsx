import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lightbulb, LightbulbOff } from 'lucide-react'

const MORPH_EASE = [0.16, 1, 0.3, 1]

export function ThemeToggle({ theme, onToggle }) {
  const [hovered, setHovered] = useState(false)
  const isOn = theme === 'light'

  return (
    <div
      className="relative inline-flex items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={onToggle}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={isOn ? 'Turn lamp off (switch to dark mode)' : 'Turn lamp on (switch to light mode)'}
        aria-pressed={isOn}
        className="theme-toggle-btn group relative flex h-10 w-10 md:h-8 md:w-8 items-center justify-center rounded-full transition-colors duration-300 hover:bg-[#F4F2EE]/10 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E45235]"
      >
        {/* Subtle gentle warm bulb halo when ON */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            opacity: isOn ? 1 : 0,
            scale: isOn ? 1 : 0.4,
          }}
          transition={{ duration: 0.55, ease: MORPH_EASE }}
          className="pointer-events-none absolute -inset-1 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(242, 198, 128, 0.38) 0%, rgba(242, 198, 128, 0.14) 48%, transparent 74%)',
          }}
        />

        {/* Subtle breathing ambient glow inside bulb when ON */}
        <motion.span
          aria-hidden="true"
          animate={
            isOn
              ? { opacity: [0.45, 0.72, 0.45], scale: [0.92, 1.08, 0.92] }
              : { opacity: 0, scale: 0.5 }
          }
          transition={
            isOn
              ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.35 }
          }
          className="pointer-events-none absolute h-4 w-4 rounded-full blur-[5px]"
          style={{ backgroundColor: 'rgba(245, 200, 120, 0.55)' }}
        />

        <AnimatePresence mode="wait" initial={false}>
          {isOn ? (
            <motion.span
              key="lamp-on"
              initial={{ opacity: 0, scale: 0.65, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 16 }}
              transition={{ duration: 0.34, ease: MORPH_EASE }}
              className="relative z-10 flex items-center justify-center text-[#9E6B24]"
            >
              <Lightbulb
                size={16}
                strokeWidth={1.65}
                className="drop-shadow-[0_0_6px_rgba(240,185,95,0.55)]"
              />
            </motion.span>
          ) : (
            <motion.span
              key="lamp-off"
              initial={{ opacity: 0, scale: 0.65, rotate: 18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: -16 }}
              transition={{ duration: 0.34, ease: MORPH_EASE }}
              className="relative z-10 flex items-center justify-center text-[#F4F2EE]/75 group-hover:text-[#F4F2EE]"
            >
              <LightbulbOff size={16} strokeWidth={1.55} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* Subtle hover tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.2, ease: MORPH_EASE }}
            className="theme-tooltip pointer-events-none hidden md:block absolute right-0 top-[calc(100%+10px)] whitespace-nowrap rounded-full border border-[#F4F2EE]/15 bg-[#141416]/95 backdrop-blur-md px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-[#F4F2EE]/90 shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
          >
            CHANGE THE ATMOSPHERE
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
