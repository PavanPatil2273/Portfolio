import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects } from '../data/projects'
import { RevealText } from './RevealText'
import { RevealImage } from './RevealImage'
import { ProjectVisual } from './ProjectVisual'
import { Magnetic } from './Magnetic'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

export function ProjectDetail({ projectId, onBack, onSelectProject }) {
  const [lightboxImage, setLightboxImage] = useState(null)

  const currentIndex = projects.findIndex((p) => p.id === projectId)
  const project = projects[currentIndex] || projects[0]
  const nextProject = projects[(currentIndex + 1) % projects.length]

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null)
        } else {
          onBack()
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxImage, onBack])

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className="relative min-h-screen pt-24 sm:pt-28 md:pt-36 pb-16 sm:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
          className="mb-10 sm:mb-12 md:mb-16"
        >
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={onBack}
              className="group inline-flex min-h-[44px] items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-[#8E8A82] transition-colors hover:text-[#F4F2EE]"
            >
              <ArrowLeft
                size={15}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              <span>Back to Selected Work</span>
            </button>
          </Magnetic>
        </motion.div>

        {/* Hero header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-5 text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]">
              <span className="tabular-nums text-[#E45235]">{project.index}</span>
              <span className="h-[1px] w-6 bg-[#F4F2EE]/20" />
              <span>{project.category}</span>
            </div>
            <RevealText
              as="h1"
              mode="load"
              delay={0.12}
              text={project.title}
              className="text-[clamp(2.6rem,6.5vw,6.2rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#F4F2EE] break-words"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 flex flex-col gap-5 lg:pb-2"
          >
            <p className="text-[16px] leading-[1.68] text-[#F4F2EE]/76">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Magnetic strength={0.2}>
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F4F2EE] px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-medium text-[#0B0B0C] transition-colors hover:bg-[#E45235] hover:text-[#F4F2EE]"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        {/* Primary layered showcase visual */}
        <ProjectVisual
          project={project}
          priority
          onClick={() =>
            setLightboxImage({
              src: project.isActualScreenshot ? project.detailImage : project.heroImage,
              caption: project.isActualScreenshot
                ? `${project.title} — Actual Dashboard Screenshot`
                : `${project.title} — Primary Visual Study`,
            })
          }
        />

        {/* Metadata bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 md:py-12 border-b border-[#F4F2EE]/[0.1]">
          {[
            { label: 'Repository', value: project.repoName },
            { label: 'Last Updated', value: project.year },
            { label: 'Category', value: project.category },
            { label: 'Primary Language', value: project.primaryLanguage },
          ].map((meta) => (
            <div key={meta.label} className="flex flex-col gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]">
                {meta.label}
              </span>
              <span className="text-[14px] md:text-[15px] text-[#F4F2EE]/90">
                {meta.value}
              </span>
            </div>
          ))}
        </div>

        {/* Editorial narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-20 md:py-28">
          <div className="lg:col-span-4">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E45235]">
              Overview
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-10">
            <p className="font-display-serif text-[clamp(1.65rem,3vw,2.55rem)] leading-[1.24] text-[#F4F2EE]/92">
              {project.overview}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8 border-t border-[#F4F2EE]/[0.1]">
              <div className="flex flex-col gap-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]">
                  Repository Structure
                </span>
                <p className="text-[15px] leading-[1.75] text-[#F4F2EE]/72">
                  {project.structure}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]">
                  Implementation Notes
                </span>
                <p className="text-[15px] leading-[1.75] text-[#F4F2EE]/72">
                  {project.implementation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary gallery image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 md:pb-20">
          <div className="lg:col-span-9">
            <RevealImage
              src={project.detailImage}
              alt={`${project.title} detailed view`}
              aspectClass="aspect-[16/9]"
              parallax={true}
              cursorLabel="ZOOM"
              className={project.isActualScreenshot ? 'object-top' : ''}
              onClick={() => setLightboxImage({ src: project.detailImage, caption: project.detailCaption })}
            />
          </div>
          <div className="lg:col-span-3 flex flex-col gap-2 text-[12px] leading-[1.65] text-[#8E8A82]">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#E45235]">
              {project.isActualScreenshot ? 'Screenshot' : 'Plate 02'}
            </span>
            <p>{project.detailCaption}</p>
          </div>
        </div>

        {/* Additional verified repo screenshots / assets when available */}
        {project.extraImages && project.extraImages.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-20 md:pb-28">
            {project.extraImages.map((imgItem, idx) => (
              <div key={imgItem.caption} className="flex flex-col gap-3">
                <RevealImage
                  src={imgItem.src}
                  alt={imgItem.caption}
                  aspectClass={project.isActualScreenshot ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                  parallax={false}
                  delay={idx * 0.1}
                  cursorLabel="ZOOM"
                  className={project.isActualScreenshot ? 'object-top' : ''}
                  onClick={() => setLightboxImage(imgItem)}
                />
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E8A82]">
                  {imgItem.caption}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Highlights & Technologies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-16 md:py-24 border-t border-[#F4F2EE]/[0.1]">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]">
              Key Highlights
            </span>
            <ul className="flex flex-col">
              {project.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-5 py-5 border-b border-[#F4F2EE]/[0.08]"
                >
                  <span className="text-[11px] tracking-[0.2em] text-[#E45235] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-[16px] md:text-[17px] text-[#F4F2EE]/88">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-6">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#8E8A82]">
              Technologies
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-3 text-[14px] text-[#F4F2EE]/82">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border-b border-[#F4F2EE]/20 pb-1"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Next project transition */}
        <div className="mt-16 md:mt-24 pt-14 border-t border-[#F4F2EE]/[0.12]">
          <span className="block text-[11px] uppercase tracking-[0.22em] text-[#8E8A82] mb-5">
            Next Project
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            data-cursor="project"
            data-cursor-label="VIEW PROJECT ↗"
            className="group w-full flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-left"
          >
            <span className="font-display-serif text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95] text-[#F4F2EE] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:italic group-hover:translate-x-3 group-hover:text-[#E45235]">
              {nextProject.title}
            </span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F4F2EE]/25 transition-all duration-300 group-hover:bg-[#E45235] group-hover:border-[#E45235] group-hover:translate-x-1">
              <ArrowRight size={20} strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </div>

      {/* Minimal full-screen lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[110] bg-[#0B0B0C]/95 backdrop-blur-md flex flex-col items-center justify-center p-6 md:p-12"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute top-6 right-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#F4F2EE]/80 hover:text-[#E45235]"
            >
              <span>Close</span>
              <X size={18} strokeWidth={1.6} />
            </button>
            <motion.img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="max-h-[80vh] max-w-[92vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            {lightboxImage.caption && (
              <p className="mt-5 text-[12px] tracking-[0.14em] uppercase text-[#8E8A82]">
                {lightboxImage.caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
