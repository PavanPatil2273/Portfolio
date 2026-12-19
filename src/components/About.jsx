import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { RevealText } from './RevealText'
import { RevealImage } from './RevealImage'
import aboutStudioImg from '../assets/images/about-studio.jpg'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function About() {
  const { about } = profile

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 md:py-36 lg:py-40 border-t border-[#F4F2EE]/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        <div className="flex items-center gap-3 mb-10 md:mb-16 text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]">
          <span className="h-[1px] w-6 bg-[#E45235]" />
          <span>{about.eyebrow}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Statement & concise bio */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <RevealText
              as="h2"
              text={`${about.headlineStart} ${about.headlineEmphasis} ${about.headlineEnd}`}
              emphasisWords={[about.headlineEmphasis]}
              emphasisClassName="font-display-serif italic font-normal text-[#E45235]"
              className="text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#F4F2EE]"
            />

            <div className="flex flex-col gap-5 max-w-[54ch] pt-2">
              {about.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.8,
                    delay: 0.12 * idx,
                    ease: EDITORIAL_EASE,
                  }}
                  className="text-[16px] md:text-[17px] leading-[1.78] text-[#F4F2EE]/72 font-light"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Quiet hairline facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 mt-4 border-t border-[#F4F2EE]/[0.1]"
            >
              {about.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]">
                    {fact.label}
                  </span>
                  <span className="text-[15px] font-medium text-[#F4F2EE]/90">
                    {fact.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Minimal monochrome architectural study */}
          <div className="lg:col-span-4 lg:col-start-9">
            <RevealImage
              src={aboutStudioImg}
              alt="Minimalist concrete and natural light architectural study"
              aspectClass="aspect-[3/4]"
              parallax={true}
              priority
            >
              <div className="keep-dark pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between rounded-sm bg-[#0B0B0C]/70 backdrop-blur-md border border-[#F4F2EE]/15 px-4 py-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#E45235]">
                    Studio Study
                  </span>
                  <span className="text-[12px] text-[#F4F2EE]/90">
                    Solapur · India
                  </span>
                </div>
                <span className="text-[10px] tracking-[0.2em] text-[#8E8A82] tabular-nums">
                  02
                </span>
              </div>
            </RevealImage>
            <div className="flex items-center justify-between pt-4 text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]">
              <span>Clarity over noise</span>
              <span className="tabular-nums">@PavanPatil2273</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
