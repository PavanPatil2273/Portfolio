import { useCallback, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'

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
  const [lightWave, setLightWave] = useState(null)
  const isAnimatingRef = useRef(false)
  const cleanupTimerRef = useRef(0)

  useEffect(() => {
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
      if (cleanupTimerRef.current) window.clearTimeout(cleanupTimerRef.current)
    }
  }, [])

  const toggleTheme = useCallback(
    (sourceEvent) => {
      if (isAnimatingRef.current) return

      const nextTheme = theme === 'dark' ? 'light' : 'dark'
      const turningOn = nextTheme === 'light'

      // Compute exact lamp center on the viewport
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

      // Distance from lamp to farthest viewport corner so light fills the whole room
      const maxRadius = Math.ceil(
        Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)),
      )

      const saveTheme = (val) => {
        try {
          window.localStorage.setItem(STORAGE_KEY, val)
        } catch {
          // Ignore storage errors
        }
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) {
        applyThemeToDOM(nextTheme)
        setTheme(nextTheme)
        saveTheme(nextTheme)
        return
      }

      isAnimatingRef.current = true
      const waveId = Date.now()
      setLightWave({ id: waveId, x, y, radius: maxRadius, mode: turningOn ? 'on' : 'off' })

      const duration = turningOn ? 960 : 860
      const canUseViewTransition =
        typeof document !== 'undefined' &&
        typeof document.startViewTransition === 'function'

      if (canUseViewTransition) {
        const root = document.documentElement
        root.style.setProperty('--lamp-x', `${x}px`)
        root.style.setProperty('--lamp-y', `${y}px`)
        root.style.setProperty('--lamp-radius', `${maxRadius}px`)
        root.setAttribute('data-theme-direction', turningOn ? 'on' : 'off')

        // Brief warm ignition pause so bulb lights up before the room expands
        const ignitionDelay = turningOn ? 90 : 30

        window.setTimeout(() => {
          const transition = document.startViewTransition(() => {
            applyThemeToDOM(nextTheme)
            setTheme(nextTheme)
            saveTheme(nextTheme)
          })

          transition.ready
            .then(() => {
              if (turningOn) {
                // Soft expanding circular illumination originating at the lamp with subtle warm tungsten glow
                document.documentElement.animate(
                  {
                    clipPath: [
                      `circle(0px at ${x}px ${y}px)`,
                      `circle(${maxRadius}px at ${x}px ${y}px)`,
                    ],
                    filter: [
                      'brightness(1.12) sepia(0.14)',
                      'brightness(1.04) sepia(0.05)',
                      'brightness(1) sepia(0)',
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
                // Warm light smoothly contracts back into the lamp as darkness returns
                document.documentElement.animate(
                  {
                    clipPath: [
                      `circle(${maxRadius}px at ${x}px ${y}px)`,
                      `circle(0px at ${x}px ${y}px)`,
                    ],
                    filter: [
                      'brightness(1) sepia(0)',
                      'brightness(0.92) sepia(0.06)',
                      'brightness(0.78) sepia(0.1)',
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
              // Ignore aborted transitions
            })

          transition.finished
            .catch(() => {})
            .finally(() => {
              root.removeAttribute('data-theme-direction')
              isAnimatingRef.current = false
            })
        }, ignitionDelay)
      } else {
        // Graceful fallback for browsers without View Transitions API
        const root = document.documentElement
        root.classList.add('theme-transitioning')
        window.setTimeout(() => {
          applyThemeToDOM(nextTheme)
          setTheme(nextTheme)
          saveTheme(nextTheme)
        }, turningOn ? 140 : 120)

        window.setTimeout(() => {
          root.classList.remove('theme-transitioning')
          isAnimatingRef.current = false
        }, duration + 180)
      }

      if (cleanupTimerRef.current) window.clearTimeout(cleanupTimerRef.current)
      cleanupTimerRef.current = window.setTimeout(() => {
        setLightWave((prev) => (prev && prev.id === waveId ? null : prev))
      }, duration + 260)
    },
    [theme],
  )

  return {
    theme,
    toggleTheme,
    isLight: theme === 'light',
    lightWave,
  }
}
