import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
import { RevealText } from './RevealText'
import { Magnetic } from './Magnetic'
import { VisitorCounter } from './VisitorCounter'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function Contact({ onBackToTop }) {
  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: profile.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
        setLocalTime(`${formatted} IST`)
      } catch {
        setLocalTime('')
      }
    }
    updateClock()
    const timer = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(timer)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer
      id="contact"
      className="relative pt-20 sm:pt-28 md:pt-40 pb-[max(2.5rem,env(safe-area-inset-bottom))] border-t border-[#F4F2EE]/[0.08] overflow-x-clip"
    >
      {/* Subtle closing warm accent glow */}
      <div
        aria-hidden="true"
        className="contact-glow pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 95%, rgba(228, 82, 53, 0.08), transparent 46%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        <div className="flex items-center gap-3 mb-8 sm:mb-10 text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]">
          <span className="h-[1px] w-6 bg-[#E45235]" />
          <span>{profile.contact.eyebrow}</span>
        </div>

        {/* Oversized closing headline — fits cleanly down to 320px */}
        <div className="flex flex-col gap-1 md:gap-2">
          {profile.contact.headlineLines.map((line, idx) => (
            <RevealText
              key={line}
              as="h2"
              text={line}
              delay={idx * 0.06}
              stagger={0.045}
              emphasisWords={[profile.contact.emphasisWord]}
              emphasisClassName="font-display-serif italic font-normal text-[#E45235] tracking-[-0.01em]"
              className="text-[clamp(2.15rem,8.8vw,9rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-[#F4F2EE]"
            />
          ))}
        </div>

        {/* Interactive contact actions */}
        <div className="mt-12 sm:mt-16 md:mt-24 pt-10 sm:pt-12 border-t border-[#F4F2EE]/[0.1] grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-end">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="text-[15px] leading-[1.7] text-[#8E8A82] max-w-[42ch]">
              {profile.contact.subtext}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Magnetic strength={0.22}>
                <a
                  href={`mailto:${profile.email}`}
                  className="cta-primary group inline-flex min-h-[48px] items-center gap-2.5 sm:gap-3 rounded-full bg-[#F4F2EE] px-5 sm:px-7 py-3.5 text-[12px] sm:text-[13px] font-medium tracking-[0.03em] text-[#0B0B0C] transition-colors duration-300 hover:bg-[#E45235] hover:text-[#F4F2EE] break-all sm:break-normal"
                >
                  <span>{profile.email}</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </Magnetic>

              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F4F2EE]/20 px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#F4F2EE] transition-colors duration-300 hover:border-[#F4F2EE]/60"
                >
                  {copied ? (
                    <>
                      <Check size={14} strokeWidth={2} className="text-[#E45235]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.6} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Primary social links */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end gap-4 sm:gap-10">
            {[
              { label: 'GitHub', href: profile.socials.github, Icon: Github },
              { label: 'LinkedIn', href: profile.socials.linkedin, Icon: Linkedin },
            ].map(({ label, href, Icon }) => (
              <Magnetic key={label} strength={0.2}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2.5 text-[13px] sm:text-[14px] uppercase tracking-[0.18em] text-[#F4F2EE]/80 py-2 border-b border-[#F4F2EE]/15 transition-colors hover:border-[#E45235] hover:text-[#F4F2EE]"
                >
                  <Icon size={15} strokeWidth={1.6} className="text-[#8E8A82] transition-colors group-hover:text-[#E45235]" />
                  <span>{label}</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.6}
                    className="text-[#8E8A82] transition-all duration-300 group-hover:text-[#E45235] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* Minimal unique visitor analytics strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mt-14 sm:mt-20 md:mt-24 pt-7 border-t border-[#F4F2EE]/[0.08]"
        >
          <VisitorCounter />
        </motion.div>

        {/* Minimal footer bar with social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="mt-7 pt-6 border-t border-[#F4F2EE]/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[#8E8A82]"
        >
          <span>© {new Date().getFullYear()} {profile.name}</span>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pavan Patil on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#8E8A82] transition-colors hover:text-[#E45235] hover:bg-[#F4F2EE]/[0.06]"
            >
              <Github size={16} strokeWidth={1.6} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pavan Patil on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#8E8A82] transition-colors hover:text-[#E45235] hover:bg-[#F4F2EE]/[0.06]"
            >
              <Linkedin size={16} strokeWidth={1.6} />
            </a>
            <span aria-hidden="true" className="h-3 w-[1px] bg-[#F4F2EE]/15" />
            {localTime && <span className="tabular-nums">{localTime}</span>}
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={onBackToTop}
                className="group inline-flex min-h-[40px] items-center gap-2 px-2 text-[#F4F2EE]/75 transition-colors hover:text-[#E45235]"
              >
                <span>Top</span>
                <ArrowUp
                  size={13}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
