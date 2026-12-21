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
import { NotFound } from './components/NotFound'

const VALID_SECTION_HASHES = new Set(['', '#', '#/', '#hero', '#work', '#about', '#expertise', '#contact'])

function parseRoute() {
  if (typeof window === 'undefined') {
    return { view: 'home', projectId: null }
  }

  const rawPath = window.location.pathname || '/'
  const normalizedPath = rawPath.replace(/\/+$/, '') || '/'
  const hash = window.location.hash || ''

  // Any non-root pathname (e.g. /invalid-page) renders the creative 404 page
  if (normalizedPath !== '/' && normalizedPath !== '/index.html') {
    return { view: 'not-found', projectId: null }
  }

  // Valid project detail hash route: #/work/<id>
  const projectMatch = hash.match(/^#\/work\/([a-z0-9-]+)$/i)
  if (projectMatch) {
    const exists = projects.some((p) => p.id === projectMatch[1])
    if (exists) {
      return { view: 'project', projectId: projectMatch[1] }
    }
    return { view: 'not-found', projectId: null }
  }

  // Valid home/section hash
  if (VALID_SECTION_HASHES.has(hash.toLowerCase())) {
    return { view: 'home', projectId: null }
  }

  // Any unknown hash route (e.g. #/lost) renders the creative 404 page
  return { view: 'not-found', projectId: null }
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute())
  const [transition, setTransition] = useState({ active: false, label: '' })
  const pendingTimerRef = useRef(null)
  const endTimerRef = useRef(null)

  const lenisRef = useLenis(!transition.active)
  const { theme, toggleTheme } = useTheme()
  const isHome = route.view === 'home'

  const scrollToPosition = useCallback(
    (target, immediate = false) => {
      if (lenisRef.current) {
        if (typeof target === 'number') {
          lenisRef.current.scrollTo(target, { immediate, duration: immediate ? 0 : 1.0 })
        } else {
          const el = document.querySelector(target)
          if (el) {
            lenisRef.current.scrollTo(el, { offset: -24, immediate, duration: immediate ? 0 : 1.0 })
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
    (nextRoute, label, afterSection = null) => {
      if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current)
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current)

      setTransition({ active: true, label })

      pendingTimerRef.current = window.setTimeout(() => {
        setRoute(nextRoute)

        if (nextRoute.view === 'project' && nextRoute.projectId) {
          window.history.pushState(null, '', `/#/work/${nextRoute.projectId}`)
        } else if (afterSection) {
          window.history.pushState(null, '', `/${afterSection}`)
        } else {
          window.history.pushState(null, '', '/')
        }

        window.scrollTo(0, 0)
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true })
        }

        endTimerRef.current = window.setTimeout(() => {
          setTransition({ active: false, label: '' })
          if (nextRoute.view === 'home' && afterSection) {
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
    const syncRoute = () => {
      setRoute(parseRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
      if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current)
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current)
    }
  }, [])

  const handleSelectProject = useCallback(
    (projectId) => {
      const target = projects.find((p) => p.id === projectId)
      runViewTransition(
        { view: 'project', projectId },
        target ? target.title : 'Case Study',
      )
    },
    [runViewTransition],
  )

  const handleBackToWork = useCallback(() => {
    runViewTransition({ view: 'home', projectId: null }, 'Selected Work', '#work')
  }, [runViewTransition])

  const handleGoHome = useCallback(() => {
    if (!isHome) {
      runViewTransition({ view: 'home', projectId: null }, 'Pavan Patil')
    } else {
      scrollToPosition(0, false)
    }
  }, [isHome, runViewTransition, scrollToPosition])

  const handleNavigateSection = useCallback(
    (href) => {
      if (!isHome) {
        const sectionLabel = href.replace('#', '')
        runViewTransition(
          { view: 'home', projectId: null },
          sectionLabel.charAt(0).toUpperCase() + sectionLabel.slice(1),
          href,
        )
      } else {
        scrollToPosition(href, false)
      }
    },
    [isHome, runViewTransition, scrollToPosition],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0B0C] text-[#F4F2EE]">
        {/* Tactile editorial film grain */}
        <div aria-hidden="true" className="grain-overlay" />

        {/* Subtle custom cursor (desktop fine pointer only) */}
        <CustomCursor theme={theme} />

        {/* Cinematic GPU-composited lamp light spread */}
        <LightSpreadOverlay />

        {/* Top hairline scroll progress & quiet counter */}
        <ScrollProgress />

        {/* Masked transition curtain between views */}
        <PageTransition isTransitioning={transition.active} label={transition.label} />

        {/* Minimal persistent navigation */}
        <Navbar
          onNavigateSection={handleNavigateSection}
          onGoHome={handleGoHome}
          isDetailView={!isHome}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Active view */}
        <main>
          <AnimatePresence mode="wait">
            {route.view === 'project' && route.projectId ? (
              <ProjectDetail
                key={route.projectId}
                projectId={route.projectId}
                onBack={handleBackToWork}
                onSelectProject={handleSelectProject}
              />
            ) : route.view === 'not-found' ? (
              <NotFound key="not-found-view" onGoHome={handleGoHome} />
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
