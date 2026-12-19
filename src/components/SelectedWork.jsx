import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { RevealText } from './RevealText'
import { ProjectVisual } from './ProjectVisual'
import { Magnetic } from './Magnetic'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function SelectedWork({ onSelectProject }) {
  const [hoveredProject, setHoveredProject] = useState(null)
  const containerRef = useRef(null)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.45 })
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.45 })

  const handleMouseMove = (event) => {
    if (!hoveredProject) return
    pointerX.set(event.clientX)
    pointerY.set(event.clientY)
  }

  const handleHoverStart = (project, event) => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    pointerX.set(event.clientX)
    pointerY.set(event.clientY)
    setHoveredProject(project)
  }

  const handleOpenProject = (projectId) => {
    setHoveredProject(null)
    onSelectProject(projectId)
  }

  return (
    <section
      id="work"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative py-20 sm:py-28 md:py-36 lg:py-40 border-t border-[#F4F2EE]/[0.08]"
    >
      {/* Floating cursor-tracked preview reveal (desktop hover over index rows) */}
      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            key="hover-preview"
            aria-hidden="true"
            style={{
              x: smoothX,
              y: smoothY,
              translateX: '-50%',
              translateY: '-55%',
            }}
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="keep-dark fixed top-0 left-0 z-[50] hidden lg:block pointer-events-none w-[320px] aspect-[16/10] overflow-hidden bg-[#141416] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={hoveredProject.id}
                src={hoveredProject.detailImage}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 ring-1 ring-inset ring-[#F4F2EE]/15" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 md:pb-24 border-b border-[#F4F2EE]/[0.1]">
          <div>
            <div className="flex items-center gap-3 mb-4 sm:mb-5 text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]">
              <span className="h-[1px] w-6 bg-[#E45235]" />
              <span>Selected Work</span>
            </div>
            <RevealText
              as="h2"
              text="Crafted with intent"
              emphasisWords={['intent']}
              className="text-[clamp(2.2rem,6vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#F4F2EE]"
            />
          </div>

          <p className="text-[13px] md:text-[14px] leading-[1.7] text-[#8E8A82] max-w-[36ch]">
            Real projects from my public GitHub — spanning AI assistants, full-stack web apps, Django systems, and computer vision.
          </p>
        </div>

        {/* Large editorial project showcases */}
        <div className="flex flex-col gap-20 sm:gap-28 md:gap-36 pt-12 sm:pt-16 md:pt-24">
          {projects.map((project, index) => {
            const isEven = index % 2 === 1
            return (
              <article
                key={project.id}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Layered visual showcase (real screenshot or concept mockup + artwork) */}
                <div
                  className={`${
                    isEven ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7 lg:order-1'
                  }`}
                >
                  <ProjectVisual
                    project={project}
                    onClick={() => handleOpenProject(project.id)}
                  />
                </div>

                {/* Editorial info column */}
                <div
                  className={`flex flex-col gap-6 ${
                    isEven
                      ? 'lg:col-span-5 lg:order-1 lg:pr-8'
                      : 'lg:col-span-5 lg:order-2 lg:pl-8'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#8E8A82] border-b border-[#F4F2EE]/[0.1] pb-4">
                    <span className="tabular-nums text-[#E45235]">{project.index}</span>
                    <span>{project.year}</span>
                  </div>

                  <div>
                    <p className="text-[12px] uppercase tracking-[0.18em] text-[#8E8A82] mb-3">
                      {project.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project.id)}
                      onMouseEnter={(e) => handleHoverStart(project, e)}
                      onMouseLeave={() => setHoveredProject(null)}
                      data-cursor="project"
                      data-cursor-label="VIEW PROJECT ↗"
                      className="group/title text-left inline-flex min-h-[44px] items-center gap-3 py-1"
                    >
                      <span className="text-[clamp(1.95rem,4vw,3.6rem)] font-medium tracking-[-0.035em] leading-[1.04] text-[#F4F2EE] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/title:italic group-hover/title:font-display-serif group-hover/title:translate-x-1.5 group-hover/title:text-[#F4F2EE]">
                        {project.title}
                      </span>
                    </button>
                  </div>

                  <p className="text-[15px] leading-[1.7] text-[#F4F2EE]/72 max-w-[40ch]">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-[#8E8A82]">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-5 sm:gap-6">
                    <Magnetic strength={0.22}>
                      <button
                        type="button"
                        onClick={() => handleOpenProject(project.id)}
                        className="group/cta inline-flex min-h-[44px] items-center gap-2.5 text-[12px] uppercase tracking-[0.2em] text-[#F4F2EE] py-2 border-b border-[#F4F2EE]/25 transition-colors hover:border-[#E45235] hover:text-[#E45235]"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.6}
                          className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                        />
                      </button>
                    </Magnetic>

                    <Magnetic strength={0.22}>
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/gh inline-flex min-h-[44px] items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[#8E8A82] py-2 transition-colors hover:text-[#F4F2EE]"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.6}
                          className="transition-transform duration-300 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5"
                        />
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Quiet interactive project index — hover reveals floating preview */}
        <div className="mt-28 md:mt-36 pt-12 border-t border-[#F4F2EE]/[0.1]">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8E8A82] mb-6">
            Project Index
          </p>
          <div className="flex flex-col">
            {projects.map((project) => (
              <button
                key={`index-${project.id}`}
                type="button"
                onClick={() => handleOpenProject(project.id)}
                onMouseEnter={(e) => handleHoverStart(project, e)}
                onMouseLeave={() => setHoveredProject(null)}
                data-cursor="project"
                data-cursor-label="VIEW PROJECT ↗"
                className="group flex items-center justify-between py-6 md:py-7 border-b border-[#F4F2EE]/[0.08] text-left transition-colors hover:border-[#F4F2EE]/25"
              >
                <div className="flex items-baseline gap-6 md:gap-12">
                  <span className="text-[11px] tracking-[0.22em] text-[#8E8A82] tabular-nums transition-colors group-hover:text-[#E45235]">
                    {project.index}
                  </span>
                  <span className="font-display-serif text-[clamp(1.8rem,3.6vw,3.1rem)] leading-none text-[#F4F2EE]/85 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:italic group-hover:translate-x-3 group-hover:text-[#F4F2EE]">
                    {project.title}
                  </span>
                </div>

                <div className="flex items-center gap-6 md:gap-10">
                  <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.18em] text-[#8E8A82] transition-colors group-hover:text-[#F4F2EE]/75">
                    {project.category}
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="text-[#8E8A82] transition-all duration-300 group-hover:text-[#E45235] group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
