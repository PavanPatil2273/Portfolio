import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { profile } from '../data/profile'
import { RevealText } from './RevealText'
import { Magnetic } from './Magnetic'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function Hero({ onExplore }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 sm:pt-28 md:pt-36 pb-8 sm:pb-10 md:pb-12 overflow-x-clip"
    >
      {/* Subtle architectural lighting & hairline atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="hero-atmosphere absolute inset-0 opacity-90"
          style={{
            background:
              'radial-gradient(circle at 78% 22%, rgba(228, 82, 53, 0.11), transparent 44%), radial-gradient(circle at 18% 76%, rgba(244, 242, 238, 0.055), transparent 50%), radial-gradient(circle at 50% 45%, rgba(28, 28, 32, 0.55), transparent 68%)',
          }}
        />
        <div
          className="hero-grid absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244,242,238,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,242,238,0.6) 1px, transparent 1px)',
            backgroundSize: '120px 120px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 48%, black, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 48%, black, transparent 78%)',
          }}
        />
      </div>

      {/* Top quiet eyebrow metadata */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 md:px-12 flex items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
          className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]"
        >
          <span>{profile.role}</span>
          <span className="h-[1px] w-6 bg-[#F4F2EE]/20 hidden sm:inline-block" />
          <span className="hidden sm:inline-block">{profile.focus}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EDITORIAL_EASE }}
          className="hidden sm:flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E45235] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E45235]" />
          </span>
          <span>{profile.location}</span>
        </motion.div>
      </div>

      {/* Center oversized editorial statement */}
      <motion.div
        style={{ y: titleY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 md:px-12 my-auto py-10 sm:py-14 md:py-16 will-change-transform"
      >
        <div className="flex flex-col gap-5 sm:gap-6 md:gap-9">
          <RevealText
            as="h1"
            mode="load"
            delay={0.08}
            stagger={0.06}
            duration={0.72}
            text="PAVAN PATIL"
            className="text-[clamp(2.95rem,12.2vw,12.2rem)] font-semibold uppercase tracking-[-0.045em] leading-[0.88] text-[#F4F2EE]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-end pt-1 sm:pt-2 md:pt-4">
            <div className="lg:col-span-8 lg:col-start-2">
              <RevealText
                as="p"
                mode="load"
                delay={0.28}
                stagger={0.04}
                duration={0.7}
                text={profile.tagline}
                emphasisWords={['full-stack', 'practical', 'AI', 'systems']}
                emphasisClassName="font-display-serif italic font-normal text-[#F4F2EE] text-[1.12em] tracking-[-0.01em]"
                className="text-[clamp(1.42rem,3.6vw,3.35rem)] font-light leading-[1.16] tracking-[-0.025em] text-[#F4F2EE]/88 max-w-[20ch]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EDITORIAL_EASE }}
              className="lg:col-span-3 flex lg:justify-end"
            >
              <span className="inline-block w-10 h-[1px] bg-[#E45235] lg:hidden mt-1" />
              <p className="hidden lg:block text-[12px] leading-[1.68] text-[#8E8A82] max-w-[28ch] text-right">
                Full-stack web apps, Python backends, and applied AI — built on GitHub.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom minimal action bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: EDITORIAL_EASE }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 md:px-12"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EDITORIAL_EASE }}
          className="h-[1px] w-full origin-left bg-[#F4F2EE]/[0.1] mb-4 sm:mb-6"
        />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex min-h-[44px] items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-[#F4F2EE] py-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F2EE]/25 transition-all duration-300 group-hover:bg-[#E45235] group-hover:border-[#E45235]">
                <ArrowDownRight
                  size={15}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </span>
              <span className="transition-colors group-hover:text-[#E45235]">
                Selected Work
              </span>
            </button>
          </Magnetic>

          <span className="text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#8E8A82]">
            {profile.availability}
          </span>
        </div>
      </motion.div>
    </section>
  )
}
