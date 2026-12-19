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
        {/* Soft feathered warm halo — pure CSS radial gradient + opacity/transform (zero blur filter) */}
        <span
          aria-hidden="true"
          className={`lamp-bulb-halo pointer-events-none absolute -inset-1.5 rounded-full ${
            isOn ? 'lamp-bulb-halo-on' : ''
          }`}
        />

        <AnimatePresence mode="wait" initial={false}>
          {isOn ? (
            <motion.span
              key="lamp-on"
              initial={{ opacity: 0, scale: 0.7, rotate: -14 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.75, rotate: 14 }}
              transition={{ duration: 0.24, ease: MORPH_EASE }}
              className="relative z-10 flex items-center justify-center text-[#9E6B24]"
            >
              <Lightbulb size={16} strokeWidth={1.65} />
            </motion.span>
          ) : (
            <motion.span
              key="lamp-off"
              initial={{ opacity: 0, scale: 0.7, rotate: 14 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.75, rotate: -14 }}
              transition={{ duration: 0.24, ease: MORPH_EASE }}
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
            transition={{ duration: 0.18, ease: MORPH_EASE }}
            className="theme-tooltip pointer-events-none hidden md:block absolute right-0 top-[calc(100%+10px)] whitespace-nowrap rounded-full border border-[#F4F2EE]/15 bg-[#141416] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-[#F4F2EE]/90 shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
          >
            CHANGE THE ATMOSPHERE
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
