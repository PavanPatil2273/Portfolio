import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react'
import { profile } from '../data/profile'
import { Magnetic } from './Magnetic'
import { ThemeToggle } from './ThemeToggle'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

function RollingNavLink({ label, onClick, active = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative overflow-hidden py-1 text-[12px] tracking-[0.14em] uppercase font-medium transition-colors"
    >
      <span
        className={`block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full ${
          active ? 'text-[#F4F2EE]' : 'text-[#F4F2EE]/75 group-hover:text-[#F4F2EE]'
        }`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className="block absolute inset-x-0 top-1 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 text-[#E45235]"
      >
        {label}
      </span>
    </button>
  )
}

export function Navbar({ onNavigateSection, onGoHome, isDetailView, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = (href) => {
    setMobileOpen(false)
    onNavigateSection(href)
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.15, ease: EDITORIAL_EASE }}
        className={`fixed top-0 left-0 right-0 z-[70] pt-[env(safe-area-inset-top)] transition-all duration-300 ${
          scrolled || isDetailView
            ? 'bg-[#0B0B0C]/96 md:bg-[#0B0B0C]/92 md:backdrop-blur-sm border-b border-[#F4F2EE]/[0.08] pb-3 md:pb-4 [&>div]:pt-3 md:[&>div]:pt-4'
            : 'bg-transparent border-b border-transparent pb-4 md:pb-7 [&>div]:pt-4 md:[&>div]:pt-7'
        }`}
      >
        <div className="mx-auto max-w-[1440px] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 md:px-12 flex items-center justify-between gap-4">
          {/* Brand mark */}
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onGoHome()
              }}
              className="group flex min-h-[40px] items-center gap-2.5 text-left py-2"
              aria-label="Go to top"
            >
              <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#E45235] transition-transform duration-300 group-hover:scale-125" />
              <span className="text-[12px] md:text-[13px] font-semibold tracking-[0.18em] md:tracking-[0.2em] uppercase text-[#F4F2EE] whitespace-nowrap">
                {profile.name}
              </span>
            </button>
          </Magnetic>

          {/* Desktop nav + quiet profile links */}
          <div className="hidden md:flex items-center gap-5 lg:gap-9">
            <nav aria-label="Primary" className="flex items-center gap-5 lg:gap-8">
              {profile.nav.map((item) => (
                <Magnetic key={item.href} strength={0.18}>
                  <RollingNavLink
                    label={item.label}
                    onClick={() => handleLinkClick(item.href)}
                  />
                </Magnetic>
              ))}
            </nav>

            <span aria-hidden="true" className="h-4 w-[1px] bg-[#F4F2EE]/15" />

            <div className="flex items-center gap-3 lg:gap-4">
              <Magnetic strength={0.22}>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="text-[#F4F2EE]/70 transition-colors hover:text-[#E45235] p-1.5 inline-flex"
                >
                  <Github size={16} strokeWidth={1.6} />
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="text-[#F4F2EE]/70 transition-colors hover:text-[#E45235] p-1.5 inline-flex"
                >
                  <Linkedin size={16} strokeWidth={1.6} />
                </a>
              </Magnetic>

              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </div>

          {/* Mobile right controls: comfortable tap targets */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#F4F2EE] pl-2.5 pr-1"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
              {mobileOpen ? <X size={17} strokeWidth={1.6} /> : <Menu size={17} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen editorial drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="mobile-drawer-safe fixed inset-0 z-[65] bg-[#0B0B0C] flex flex-col justify-between md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col border-t border-[#F4F2EE]/10">
              {profile.nav.map((item, idx) => (
                <motion.button
                  key={item.href}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06, duration: 0.55, ease: EDITORIAL_EASE }}
                  onClick={() => handleLinkClick(item.href)}
                  className="flex items-baseline justify-between py-6 border-b border-[#F4F2EE]/10 text-left group"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-[11px] tracking-[0.2em] text-[#E45235] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-display-serif text-4xl text-[#F4F2EE] group-hover:italic transition-all">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.4} className="text-[#8E8A82]" />
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col gap-3 text-[12px] tracking-[0.12em] uppercase text-[#8E8A82]"
            >
              <a
                href={`mailto:${profile.email}`}
                className="text-[#F4F2EE] underline underline-offset-4 decoration-[#F4F2EE]/30"
              >
                {profile.email}
              </a>
              <div className="flex items-center gap-6 pt-1">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F4F2EE]"
                >
                  <Github size={14} strokeWidth={1.6} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F4F2EE]"
                >
                  <Linkedin size={14} strokeWidth={1.6} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
