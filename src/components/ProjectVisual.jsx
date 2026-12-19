import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import {
  FileText,
  Sparkles,
  Calendar,
  CheckCircle2,
  ScanLine,
  ArrowUpRight,
} from 'lucide-react'
import studentDashboard from '../assets/screenshots/student-dashboard.png'
import t2iSample1 from '../assets/screenshots/t2i-sample-1.png'
import t2iSample2 from '../assets/screenshots/t2i-sample-2.png'

const EDITORIAL_EASE = [0.16, 1, 0.3, 1]

function BrowserChrome({ title, badge, children, className = '' }) {
  return (
    <div
      className={`w-full overflow-hidden rounded-[10px] bg-[#121214]/95 border border-[#F4F2EE]/15 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-md ${className}`}
    >
      {/* Minimal browser title bar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 border-b border-[#F4F2EE]/[0.08] bg-[#18181B]/95">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#F4F2EE]/20" />
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#F4F2EE]/14" />
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#E45235]/70" />
        </div>
        <span className="text-[10px] tracking-[0.12em] text-[#8E8A82] truncate font-medium">
          {title}
        </span>
        <span className="text-[9px] uppercase tracking-[0.14em] text-[#F4F2EE]/55 shrink-0 hidden sm:inline">
          {badge}
        </span>
      </div>
      {children}
    </div>
  )
}

function StudyMateMockup() {
  return (
    <BrowserChrome title="StudyMate_AI" badge="Interface Preview">
      <div className="flex flex-col sm:grid sm:grid-cols-12 sm:min-h-[245px] bg-[#0F0F11]">
        {/* Mobile document strip — prevents awkward truncation on 320px-480px */}
        <div className="flex sm:hidden items-center gap-2 px-3 pt-3 pb-2 border-b border-[#F4F2EE]/[0.08] overflow-x-auto">
          {[
            { name: 'RAG.pdf', active: true },
            { name: 'Esports.pdf', active: false },
          ].map((doc) => (
            <div
              key={doc.name}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] border ${
                doc.active
                  ? 'border-[#E45235]/45 bg-[#E45235]/12 text-[#F4F2EE]'
                  : 'border-[#F4F2EE]/[0.08] bg-[#F4F2EE]/[0.03] text-[#8E8A82]'
              }`}
            >
              <FileText size={11} strokeWidth={1.6} />
              <span>{doc.name}</span>
            </div>
          ))}
        </div>

        {/* Desktop/tablet sidebar */}
        <div className="hidden sm:flex sm:col-span-4 border-r border-[#F4F2EE]/[0.08] p-4 flex-col gap-3">
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#F4F2EE]/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E45235]" />
            <span>Documents</span>
          </div>
          <div className="flex flex-col gap-2">
            {[
              { name: 'RAG.pdf', active: true },
              { name: 'Esports.pdf', active: false },
            ].map((doc) => (
              <div
                key={doc.name}
                className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-[11px] border ${
                  doc.active
                    ? 'border-[#E45235]/45 bg-[#E45235]/10 text-[#F4F2EE]'
                    : 'border-[#F4F2EE]/[0.08] bg-[#F4F2EE]/[0.02] text-[#8E8A82]'
                }`}
              >
                <FileText size={12} strokeWidth={1.6} className="shrink-0" />
                <span className="truncate">{doc.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-md border border-dashed border-[#F4F2EE]/15 px-2.5 py-2 text-[10px] text-[#8E8A82] text-center">
            Upload PDF
          </div>
        </div>

        {/* Chat window echoing ChatWindow + SourceCard */}
        <div className="sm:col-span-8 p-3 sm:p-4 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-2.5">
            <div className="self-end max-w-[92%] sm:max-w-[84%] rounded-lg bg-[#F4F2EE] px-3 py-2 text-[11px] leading-snug text-[#0B0B0C] font-medium">
              Summarize key retrieval steps from RAG.pdf
            </div>

            <div className="max-w-[96%] sm:max-w-[92%] rounded-lg border border-[#F4F2EE]/[0.09] bg-[#161619] p-2.5 sm:p-3 flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#E45235]">
                <Sparkles size={11} strokeWidth={1.7} className="shrink-0" />
                <span>RAG · FAISS · Groq</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="h-1.5 w-[90%] rounded-full bg-[#F4F2EE]/25" />
                <div className="h-1.5 w-[76%] rounded-full bg-[#F4F2EE]/16" />
                <div className="h-1.5 w-[60%] rounded-full bg-[#F4F2EE]/12" />
              </div>
              <div className="mt-0.5 inline-flex items-center gap-1.5 rounded bg-[#F4F2EE]/[0.06] px-2 py-1 text-[10px] text-[#8E8A82] w-fit">
                <FileText size={10} strokeWidth={1.6} />
                <span>SourceCard · RAG.pdf</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-full border border-[#F4F2EE]/12 bg-[#161619] pl-3 pr-1.5 py-1.5 text-[10px] text-[#8E8A82]">
            <span className="truncate">Ask about your notes...</span>
            <span className="h-5 w-5 shrink-0 rounded-full bg-[#E45235] flex items-center justify-center text-[#F4F2EE]">
              <ArrowUpRight size={11} strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>
    </BrowserChrome>
  )
}

function TextToImageMockup() {
  return (
    <BrowserChrome title="Text-to-Image-Generator" badge="Interface Preview">
      <div className="p-3 sm:p-4 bg-[#0F0F11] flex flex-col gap-3 sm:min-h-[245px]">
        {/* Prompt input bar */}
        <div className="flex items-center justify-between gap-2 rounded-full border border-[#F4F2EE]/14 bg-[#161619] pl-3 pr-1 py-1 sm:pl-4 sm:pr-1.5 sm:py-1.5">
          <span className="text-[10px] sm:text-[11px] text-[#F4F2EE]/72 truncate">
            Prompt → ClipDrop API
          </span>
          <span className="rounded-full bg-[#E45235] px-2.5 sm:px-3 py-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.12em] text-[#F4F2EE] shrink-0">
            Generate
          </span>
        </div>

        {/* Real sample images from Pavan's repo src/assets */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 flex-1">
          {[
            { src: t2iSample1, label: 'sample_img_1' },
            { src: t2iSample2, label: 'sample_img_2' },
          ].map((item) => (
            <div
              key={item.label}
              className="group/sample relative overflow-hidden rounded-md border border-[#F4F2EE]/12 bg-[#17171A] aspect-[4/3]"
            >
              <img
                src={item.src}
                alt={`Repo sample asset ${item.label}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale-[45%] transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0C]/85 via-[#0B0B0C]/35 to-transparent px-2 py-1.5 flex items-center justify-between">
                <span className="text-[8px] sm:text-[9px] tracking-[0.1em] text-[#F4F2EE]/80 truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] text-[#8E8A82]">
          <span className="truncate">Auth · Credits · MongoDB History</span>
          <span className="text-[#E45235] shrink-0">Repo Assets</span>
        </div>
      </div>
    </BrowserChrome>
  )
}

function HealthcareMockup() {
  return (
    <BrowserChrome title="Healthcare_system" badge="Interface Preview">
      <div className="p-3 sm:p-4 bg-[#0F0F11] flex flex-col justify-between gap-3 sm:min-h-[245px]">
        <div className="flex items-center justify-between gap-2 border-b border-[#F4F2EE]/[0.08] pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <Calendar size={13} strokeWidth={1.7} className="text-[#E45235] shrink-0" />
            <span className="text-[11px] font-medium tracking-[0.04em] text-[#F4F2EE] truncate">
              Appointment Flow
            </span>
          </div>
          <span className="text-[9px] uppercase tracking-[0.14em] text-[#8E8A82] shrink-0">
            MERN
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
          {[
            { step: '01', title: 'Select Doctor', sub: 'Speciality view' },
            { step: '02', title: 'Choose Slot', sub: 'Schedule time' },
            { step: '03', title: 'Confirmed', sub: 'MongoDB record' },
          ].map((slot, idx) => (
            <div
              key={slot.step}
              className={`rounded-md p-2.5 border flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-1.5 sm:gap-2 ${
                idx === 2
                  ? 'border-[#E45235]/40 bg-[#E45235]/10'
                  : 'border-[#F4F2EE]/[0.09] bg-[#161619]'
              }`}
            >
              <div className="flex sm:flex-col items-baseline sm:items-start gap-2 sm:gap-1.5 min-w-0">
                <span className="text-[9px] tracking-[0.18em] text-[#E45235] tabular-nums shrink-0">
                  {slot.step}
                </span>
                <span className="text-[11px] font-medium text-[#F4F2EE] leading-tight">
                  {slot.title}
                </span>
              </div>
              <span className="text-[10px] text-[#8E8A82] shrink-0">{slot.sub}</span>
            </div>
          ))}
        </div>

        <div className="rounded-md border border-[#F4F2EE]/[0.08] bg-[#161619] px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 size={14} strokeWidth={1.7} className="text-[#E45235] shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] text-[#F4F2EE]/90 truncate">
                Express + Mongoose API
              </span>
              <span className="text-[9px] text-[#8E8A82] truncate">
                React Router · Toast notifications
              </span>
            </div>
          </div>
          <span className="h-1.5 w-8 sm:w-10 shrink-0 rounded-full bg-[#F4F2EE]/20" />
        </div>
      </div>
    </BrowserChrome>
  )
}

function StudentScreenshotFrame() {
  return (
    <BrowserChrome title="StudentRecordManager" badge="Actual Screenshot">
      <div className="relative bg-[#0F0F11] overflow-hidden aspect-[16/10]">
        <img
          src={studentDashboard}
          alt="Actual screenshot of StudentRecordManager Django dashboard from GitHub"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    </BrowserChrome>
  )
}

function LowLightMockup({ heroImage }) {
  return (
    <BrowserChrome title="Low-light-object-detection" badge="Pipeline Preview">
      <div className="relative aspect-[16/10] bg-[#0B0B0C] overflow-hidden">
        <img
          src={heroImage}
          alt="Low-light enhancement visual concept"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover brightness-125 contrast-110"
        />
        <div
          className="absolute inset-y-0 left-0 w-[44%] overflow-hidden border-r border-[#E45235]/85"
          aria-hidden="true"
        >
          <img
            src={heroImage}
            alt=""
            className="w-[228%] max-w-none h-full object-cover brightness-[0.38] contrast-125"
          />
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 rounded bg-[#0B0B0C]/80 border border-[#F4F2EE]/15 px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#8E8A82]">
            Raw Input
          </span>
        </div>

        <span className="absolute top-2 right-2 sm:top-3 sm:right-3 rounded bg-[#0B0B0C]/80 border border-[#E45235]/40 px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#F4F2EE]">
          YOLOv5
        </span>

        <div
          aria-hidden="true"
          className="absolute right-[15%] bottom-[22%] w-[28%] h-[42%] border border-[#E45235]/80 pointer-events-none"
        >
          <span className="hidden sm:inline-block absolute -top-4 left-0 text-[9px] uppercase tracking-[0.14em] text-[#E45235] bg-[#0B0B0C]/80 px-1.5 py-0.5">
            src/detect.py
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-t from-[#0B0B0C]/90 to-transparent flex items-center justify-between text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#F4F2EE]/75">
          <span className="inline-flex items-center gap-1">
            <ScanLine size={10} className="text-[#E45235]" />
            <span>src/enhance.py</span>
          </span>
          <span>PyTorch · OpenCV</span>
        </div>
      </div>
    </BrowserChrome>
  )
}

export function ProjectVisual({ project, onClick, priority = false }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const cardY = useTransform(scrollYProgress, [0, 1], [10, -10])
  const shouldShow = priority || isInView

  const renderInnerFrame = () => {
    switch (project.id) {
      case 'studymate-ai':
        return <StudyMateMockup />
      case 'text-to-image-generator':
        return <TextToImageMockup />
      case 'healthcare-system':
        return <HealthcareMockup />
      case 'student-record-manager':
        return <StudentScreenshotFrame />
      case 'low-light-object-detection':
        return <LowLightMockup heroImage={project.heroImage} />
      default:
        return null
    }
  }

  return (
    <div
      ref={ref}
      onClick={onClick}
      data-cursor="project"
      data-cursor-label="VIEW PROJECT ↗"
      className="keep-dark group relative w-full sm:aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#1C1C20] via-[#131316] to-[#0E0E10] ring-1 ring-inset ring-[#F4F2EE]/10 cursor-pointer"
    >
      {/* Animated reveal curtain driven by UNCLIPPED outer ref */}
      <motion.div
        initial={{ clipPath: priority ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: shouldShow ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        className="relative w-full h-full flex flex-col items-center justify-center px-4 pt-5 pb-9 sm:p-8 md:p-10 will-change-[clip-path]"
      >
        {/* Full-bleed atmospheric architectural backdrop with parallax */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 -top-[8%] h-[116%] w-full will-change-transform"
        >
          <img
            src={project.heroImage}
            alt=""
            aria-hidden="true"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover opacity-80 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </motion.div>

        {/* Subtle editorial scrim & warm rim glow for depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/72 via-[#0B0B0C]/24 to-[#0B0B0C]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(228, 82, 53, 0.16), transparent 62%)',
          }}
        />

        {/* Layered foreground browser / screenshot composition */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: priority ? 1 : 0, scale: priority ? 1 : 0.95 }}
          animate={{ opacity: shouldShow ? 1 : 0, scale: shouldShow ? 1 : 0.95 }}
          transition={{ duration: 0.8, delay: priority ? 0.08 : 0.18, ease: EDITORIAL_EASE }}
          className="relative z-10 w-full sm:max-w-[92%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.02] will-change-transform"
        >
          {renderInnerFrame()}
        </motion.div>

        {/* Corner editorial index mark — guaranteed clear of the mockup frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-4 right-4 z-20 flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.16em] text-[#F4F2EE]/65"
        >
          <span className="truncate">{project.index} / {project.repoName}</span>
          <span className="shrink-0">
            {project.isActualScreenshot ? 'Actual Screenshot' : 'Concept Preview'}
          </span>
        </div>
      </motion.div>
    </div>
  )
}
