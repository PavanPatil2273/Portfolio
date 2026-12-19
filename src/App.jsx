import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, AnimatePresence } from 'framer-motion'
import { projects } from './data/projects'
import { useLenis } from './hooks/useLenis'
import { useTheme } from './hooks/useTheme'
import { CustomCursor } from './components/CustomCursor'
import { ScrollProgress } from './components/ScrollProgress'
import { Navbar } from './components/Navbar'
import { PageTransition } from './components/PageTransition'
import { LightSpreadOverlay } from './components/LightSpreadOverlay'
import { Hero } from './components/Hero'
import { SelectedWork } from './components/SelectedWork'
import { About } from './components/About'
import { Expertise } from './components/Expertise'
import { Contact } from './components/Contact'
import { ProjectDetail } from './components/ProjectDetail'

function getProjectIdFromHash() {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(/^#\/work\/([a-z0-9-]+)$/i)
  if (!match) return null
  const exists = projects.some((p) => p.id === match[1])
  return exists ? match[1] : null
}

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState(() => getProjectIdFromHash())
  const [transition, setTransition] = useState({ active: false, label: '' })
  const pendingTimerRef = useRef(null)
  const endTimerRef = useRef(null)

  const lenisRef = useLenis(!transition.active)
  const { theme, toggleTheme, lightWave } = useTheme()

  const scrollToPosition = useCallback(
    (target, immediate = false) => {
      if (lenisRef.current) {
        if (typeof target === 'number') {
          lenisRef.current.scrollTo(target, { immediate, duration: immediate ? 0 : 1.15 })
        } else {
          const el = document.querySelector(target)
          if (el) {
            lenisRef.current.scrollTo(el, { offset: -24, immediate, duration: immediate ? 0 : 1.15 })
          }
        }
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
      } else {
        const el = document.querySelector(target)
        el?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
      }
    },
    [lenisRef],
  )

  const runViewTransition = useCallback(
    (nextProjectId, label, afterSection = null) => {
      if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current)
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current)

      setTransition({ active: true, label })

      pendingTimerRef.current = window.setTimeout(() => {
        setActiveProjectId(nextProjectId)

        if (nextProjectId) {
          window.history.pushState(null, '', `#/work/${nextProjectId}`)
        } else if (afterSection) {
          window.history.pushState(null, '', afterSection)
        } else {
          window.history.pushState(null, '', '#')
        }

        window.scrollTo(0, 0)
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true })
        }

        endTimerRef.current = window.setTimeout(() => {
          setTransition({ active: false, label: '' })
          if (!nextProjectId && afterSection) {
            window.setTimeout(() => {
              scrollToPosition(afterSection, false)
            }, 140)
          }
        }, 380)
      }, 420)
    },
    [lenisRef, scrollToPosition],
  )

  useEffect(() => {
    const handleHashChange = () => {
      setActiveProjectId(getProjectIdFromHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('popstate', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('popstate', handleHashChange)
      if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current)
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current)
    }
  }, [])

  const handleSelectProject = useCallback(
    (projectId) => {
      const target = projects.find((p) => p.id === projectId)
      runViewTransition(projectId, target ? target.title : 'Case Study')
    },
    [runViewTransition],
  )

  const handleBackToWork = useCallback(() => {
    runViewTransition(null, 'Selected Work', '#work')
  }, [runViewTransition])

  const handleGoHome = useCallback(() => {
    if (activeProjectId) {
      runViewTransition(null, 'Pavan Patil')
    } else {
      scrollToPosition(0, false)
    }
  }, [activeProjectId, runViewTransition, scrollToPosition])

  const handleNavigateSection = useCallback(
    (href) => {
      if (activeProjectId) {
        const sectionLabel = href.replace('#', '')
        runViewTransition(
          null,
          sectionLabel.charAt(0).toUpperCase() + sectionLabel.slice(1),
          href,
        )
      } else {
        scrollToPosition(href, false)
      }
    },
    [activeProjectId, runViewTransition, scrollToPosition],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0B0C] text-[#F4F2EE]">
        {/* Tactile editorial film grain */}
        <div aria-hidden="true" className="grain-overlay" />

        {/* Subtle custom cursor (desktop fine pointer only) */}
        <CustomCursor theme={theme} />

        {/* Cinematic warm lamp light spread across the viewport */}
        <LightSpreadOverlay wave={lightWave} />

        {/* Top hairline scroll progress & quiet counter */}
        <ScrollProgress />

        {/* Masked transition curtain between views */}
        <PageTransition isTransitioning={transition.active} label={transition.label} />

        {/* Minimal persistent navigation */}
        <Navbar
          onNavigateSection={handleNavigateSection}
          onGoHome={handleGoHome}
          isDetailView={Boolean(activeProjectId)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Active view */}
        <main>
          <AnimatePresence mode="wait">
            {activeProjectId ? (
              <ProjectDetail
                key={activeProjectId}
                projectId={activeProjectId}
                onBack={handleBackToWork}
                onSelectProject={handleSelectProject}
              />
            ) : (
              <div key="home-view">
                <Hero onExplore={() => scrollToPosition('#work', false)} />
                <SelectedWork onSelectProject={handleSelectProject} />
                <About />
                <Expertise />
                <Contact onBackToTop={() => scrollToPosition(0, false)} />
              </div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  )
}
