import { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'
const ON_DURATION_MS = 580
const OFF_DURATION_MS = 500

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access errors
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function applyThemeToDOM(theme) {
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  root.classList.remove('dark', 'light')
  root.classList.add(theme)

  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#F5F2EC' : '#0B0B0C')
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  const themeRef = useRef(theme)
  const isAnimatingRef = useRef(false)
  const waveTimerRef = useRef(0)

  useEffect(() => {
    themeRef.current = theme
    applyThemeToDOM(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const handleChange = (event) => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved === 'light' || saved === 'dark') return
      } catch {
        // Ignore storage errors
      }
      setTheme(event.matches ? 'light' : 'dark')
    }
    media.addEventListener('change', handleChange)
    return () => {
      media.removeEventListener('change', handleChange)
      if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current)
    }
  }, [])

  const toggleTheme = useCallback((sourceEvent) => {
    if (isAnimatingRef.current) return

    const currentTheme = themeRef.current
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'
    const turningOn = nextTheme === 'light'
    const duration = turningOn ? ON_DURATION_MS : OFF_DURATION_MS

    const saveTheme = (val) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, val)
      } catch {
        // Ignore storage errors
      }
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      themeRef.current = nextTheme
      applyThemeToDOM(nextTheme)
      setTheme(nextTheme)
      saveTheme(nextTheme)
      return
    }

    // Compute exact lamp center coordinates on the viewport
    const vw = window.innerWidth
    const vh = window.innerHeight
    let x = vw - 52
    let y = 36

    const targetEl = sourceEvent?.currentTarget
    if (targetEl && typeof targetEl.getBoundingClientRect === 'function') {
      const rect = targetEl.getBoundingClientRect()
      x = rect.left + rect.width / 2
      y = rect.top + rect.height / 2
    } else if (typeof sourceEvent?.clientX === 'number' && sourceEvent.clientX > 0) {
      x = sourceEvent.clientX
      y = sourceEvent.clientY
    }

    // Distance to farthest viewport corner so the light reaches every edge
    const maxRadius = Math.ceil(
      Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)),
    )

    // Base overlay circle is 200px wide (100px radius); compute GPU scale factor once
    const targetScale = ((maxRadius * 2.15) / 200).toFixed(2)

    const root = document.documentElement
    root.style.setProperty('--lamp-x', `${x}px`)
    root.style.setProperty('--lamp-y', `${y}px`)
    root.style.setProperty('--lamp-target-scale', targetScale)
    root.setAttribute('data-theme-direction', turningOn ? 'on' : 'off')

    // Trigger compositor-only CSS light wave immediately (no React re-render)
    root.removeAttribute('data-lamp-wave')
    void root.offsetWidth // restart CSS keyframes cleanly on repeat clicks
    root.setAttribute('data-lamp-wave', turningOn ? 'on' : 'off')

    if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current)
    waveTimerRef.current = window.setTimeout(() => {
      root.removeAttribute('data-lamp-wave')
    }, duration + 80)

    isAnimatingRef.current = true
    const canUseViewTransition =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function'

    if (canUseViewTransition) {
      // Zero artificial click delay: start view transition on the current frame
      const transition = document.startViewTransition(() => {
        themeRef.current = nextTheme
        applyThemeToDOM(nextTheme)
        setTheme(nextTheme)
        saveTheme(nextTheme)
      })

      transition.ready
        .then(() => {
          // GPU-friendly clipPath only — no expensive full-screen filter/sepia shader!
          if (turningOn) {
            root.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${maxRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
                fill: 'forwards',
              },
            )
          } else {
            root.animate(
              {
                clipPath: [
                  `circle(${maxRadius}px at ${x}px ${y}px)`,
                  `circle(0px at ${x}px ${y}px)`,
                ],
              },
              {
                duration,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                pseudoElement: '::view-transition-old(root)',
                fill: 'forwards',
              },
            )
          }
        })
        .catch(() => {
          // Ignore aborted transitions cleanly
        })

      transition.finished
        .catch(() => {})
        .finally(() => {
          root.removeAttribute('data-theme-direction')
          isAnimatingRef.current = false
        })
    } else {
      // Smooth fallback for browsers without View Transitions API
      root.classList.add('theme-transitioning')
      themeRef.current = nextTheme
      applyThemeToDOM(nextTheme)
      setTheme(nextTheme)
      saveTheme(nextTheme)

      window.setTimeout(() => {
        root.classList.remove('theme-transitioning')
        root.removeAttribute('data-theme-direction')
        isAnimatingRef.current = false
      }, duration + 60)
    }
  }, [])

  return {
    theme,
    toggleTheme,
    isLight: theme === 'light',
  }
}
