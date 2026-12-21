import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Magnetic } from './Magnetic'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function NotFound({ onGoHome }) {
  return (
    <section
      aria-label="Page not found"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center px-5 sm:px-6 md:px-12 pt-24 pb-16 overflow-x-clip text-center"
    >
      {/* Subtle ambient glow harmonizing with Hero in both themes */}
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none absolute inset-0 opacity-85"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(228, 82, 53, 0.085), transparent 46%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-7 sm:gap-9 max-w-[680px]">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]"
        >
          <span className="h-[1px] w-6 bg-[#E45235]" />
          <span>Lost Route</span>
          <span className="h-[1px] w-6 bg-[#E45235]" />
        </motion.div>

        {/* Oversized 404 typography with subtle drifting accent dot */}
        <div className="relative inline-flex items-center justify-center select-none px-6 sm:px-10 py-3">
          {/* Slowly floating orbital dot around 404 */}
          <span aria-hidden="true" className="lost-orbit-dot" />

          <h1
            className="flex items-baseline justify-center font-semibold tracking-[-0.05em] leading-[0.86] text-[#F4F2EE] text-[clamp(5.2rem,24vw,15.5rem)]"
            aria-label="404"
          >
            {['4', '0', '4'].map((digit, idx) => (
              <span
                key={`${digit}-${idx}`}
                className="inline-block overflow-hidden pb-[0.06em] -mb-[0.06em]"
              >
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.06 + idx * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`inline-block will-change-transform ${
                    idx === 1 ? 'font-display-serif italic font-normal text-[#E45235] px-[0.02em]' : ''
                  }`}
                >
                  {digit}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EDITORIAL_EASE }}
          className="text-[clamp(1.05rem,2.4vw,1.35rem)] font-light leading-[1.6] text-[#F4F2EE]/76"
        >
          Oops! You got lost in the pixels.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38, ease: EDITORIAL_EASE }}
          className="pt-2"
        >
          <Magnetic strength={0.22}>
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault()
                onGoHome()
              }}
              className="group inline-flex min-h-[44px] items-center gap-2.5 py-2 text-[12px] font-medium uppercase tracking-[0.2em] text-[#F4F2EE] border-b border-[#F4F2EE]/30 transition-colors duration-300 hover:border-[#E45235] hover:text-[#E45235]"
            >
              <span>Back to Home</span>
              <ArrowUpRight
                size={15}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  )
}
