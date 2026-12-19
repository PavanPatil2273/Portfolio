import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { expertiseAreas } from '../data/expertise'
import { RevealText } from './RevealText'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

function renderStyledTitle(title, italicWord) {
  const parts = title.split(' ')
  return parts.map((part, idx) => {
    const isItalic = part.toLowerCase() === italicWord.toLowerCase()
    return (
      <span
        key={`${part}-${idx}`}
        className={`inline-block mr-[0.24em] ${
          isItalic ? 'font-display-serif italic font-normal' : 'font-medium tracking-[-0.03em]'
        }`}
      >
        {part}
      </span>
    )
  })
}

export function Expertise() {
  const [activeId, setActiveId] = useState(expertiseAreas[0].id)

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="expertise"
      className="relative py-20 sm:py-28 md:py-36 lg:py-40 border-t border-[#F4F2EE]/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 md:pb-20">
          <div>
            <div className="flex items-center gap-3 mb-5 text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]">
              <span className="h-[1px] w-6 bg-[#E45235]" />
              <span>Expertise</span>
            </div>
            <RevealText
              as="h2"
              text="Where craft meets systems"
              emphasisWords={['craft', 'systems']}
              className="text-[clamp(2.4rem,5.5vw,5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#F4F2EE]"
            />
          </div>

          <p className="text-[13px] leading-[1.7] text-[#8E8A82] max-w-[32ch]">
            Select any discipline to explore the capabilities and tools behind each build.
          </p>
        </div>

        {/* Typographic expandable ledger — zero skill cards */}
        <div className="border-t border-[#F4F2EE]/[0.12]">
          {expertiseAreas.map((area) => {
            const isOpen = activeId === area.id
            return (
              <div
                key={area.id}
                className="border-b border-[#F4F2EE]/[0.12]"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(area.id)}
                  onMouseEnter={() => {
                    if (window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024) {
                      setActiveId(area.id)
                    }
                  }}
                  aria-expanded={isOpen}
                  className="group w-full py-8 md:py-11 flex items-center justify-between gap-6 text-left transition-colors"
                >
                  <div className="flex items-baseline gap-5 md:gap-12">
                    <span
                      className={`text-[11px] tracking-[0.22em] tabular-nums transition-colors duration-300 ${
                        isOpen ? 'text-[#E45235]' : 'text-[#8E8A82] group-hover:text-[#F4F2EE]'
                      }`}
                    >
                      {area.index}
                    </span>
                    <span
                      className={`text-[clamp(1.85rem,4.4vw,4rem)] leading-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'text-[#F4F2EE] translate-x-2'
                          : 'text-[#F4F2EE]/55 group-hover:text-[#F4F2EE]/90 group-hover:translate-x-1.5'
                      }`}
                    >
                      {renderStyledTitle(area.title, area.italicWord)}
                    </span>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#E45235] bg-[#E45235] text-[#F4F2EE]'
                        : 'border-[#F4F2EE]/20 text-[#8E8A82] group-hover:border-[#F4F2EE]/50 group-hover:text-[#F4F2EE]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={15} strokeWidth={1.7} />
                    ) : (
                      <Plus size={15} strokeWidth={1.7} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`${area.id}-panel`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 pb-9 sm:pb-10 md:pb-12 pt-1 pl-0 sm:pl-9 md:pl-[4.7rem]">
                        <p className="lg:col-span-5 text-[15px] leading-[1.72] text-[#F4F2EE]/72 max-w-[44ch]">
                          {area.summary}
                        </p>

                        <div className="lg:col-span-3 flex flex-col gap-2.5">
                          <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8A82] mb-1">
                            Focus
                          </span>
                          {area.capabilities.map((cap) => (
                            <span
                              key={cap}
                              className="text-[14px] text-[#F4F2EE]/88"
                            >
                              {cap}
                            </span>
                          ))}
                        </div>

                        <div className="lg:col-span-4 flex flex-col gap-3">
                          <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]">
                            Tools & Stack
                          </span>
                          <div className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-[#8E8A82]">
                            {area.tools.map((tool, idx) => (
                              <span key={tool} className="inline-flex items-center gap-4">
                                <span className="text-[#F4F2EE]/78">{tool}</span>
                                {idx < area.tools.length - 1 && (
                                  <span aria-hidden="true" className="text-[#E45235]/60">
                                    /
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
