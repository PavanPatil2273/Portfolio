import { useEffect, useRef, useState } from 'react'

const DEFAULT_PROJECT_LABEL = 'VIEW PROJECT ↗'

export function CustomCursor({ theme = 'dark' }) {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [cursorMode, setCursorMode] = useState('default') // 'default' | 'pointer' | 'project'
  const [projectLabel, setProjectLabel] = useState(DEFAULT_PROJECT_LABEL)

  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const rafRef = useRef(0)
  const targetRef = useRef({ x: -200, y: -200 })
  const ringPosRef = useRef({ x: -200, y: -200 })
  const initializedRef = useRef(false)
  const visibleRef = useRef(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const hoverCapable = window.matchMedia('(hover: hover)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const evaluate = () => {
      const canEnable =
        finePointer.matches && hoverCapable.matches && !reducedMotion.matches
      setEnabled(canEnable)
      if (canEnable) {
        document.body.classList.add('has-custom-cursor')
      } else {
        document.body.classList.remove('has-custom-cursor')
      }
    }

    evaluate()
    finePointer.addEventListener('change', evaluate)
    hoverCapable.addEventListener('change', evaluate)
    reducedMotion.addEventListener('change', evaluate)

    return () => {
      finePointer.removeEventListener('change', evaluate)
      hoverCapable.removeEventListener('change', evaluate)
      reducedMotion.removeEventListener('change', evaluate)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    // On-demand rAF loop: stops automatically when ring catches up (0% idle CPU)
    const step = () => {
      const dot = dotRef.current
      const ring = ringRef.current
      const target = targetRef.current
      const current = ringPosRef.current

      if (dot) {
        dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`
      }

      const dx = target.x - current.x
      const dy = target.y - current.y
      current.x += dx * 0.16
      current.y += dy * 0.16

      if (ring) {
        ring.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0) translate(-50%, -50%)`
      }

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafRef.current = window.requestAnimationFrame(step)
      } else {
        current.x = target.x
        current.y = target.y
        if (ring) {
          ring.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`
        }
        rafRef.current = 0
      }
    }

    const scheduleStep = () => {
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(step)
      }
    }

    const handleMouseMove = (event) => {
      const nextX = event.clientX
      const nextY = event.clientY
      targetRef.current.x = nextX
      targetRef.current.y = nextY

      if (!initializedRef.current) {
        ringPosRef.current.x = nextX
        ringPosRef.current.y = nextY
        initializedRef.current = true
      }

      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
      }

      scheduleStep()
    }

    const handleMouseOver = (event) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const projectEl = target.closest('[data-cursor="project"]')
      if (projectEl) {
        const customLabel = projectEl.getAttribute('data-cursor-label')
        setProjectLabel(customLabel || DEFAULT_PROJECT_LABEL)
        setCursorMode('project')
        return
      }

      if (target.closest('a, button, [role="button"], input, textarea, select')) {
        setCursorMode('pointer')
        return
      }

      setCursorMode('default')
    }

    const handleMouseLeave = () => {
      visibleRef.current = false
      setVisible(false)
      setCursorMode('default')
    }

    const handleMouseEnter = () => {
      if (initializedRef.current) {
        visibleRef.current = true
        setVisible(true)
      }
    }

    const handleBlur = () => {
      visibleRef.current = false
      setVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)
    window.addEventListener('blur', handleBlur)

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
      }
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      window.removeEventListener('blur', handleBlur)
    }
  }, [enabled])

  if (!enabled) return null

  const isLight = theme === 'light'
  const isProject = cursorMode === 'project'
  const isPointer = cursorMode === 'pointer'

  const inkColor = isLight ? '#141416' : '#F4F2EE'
  const ringBorder = isLight
    ? isProject
      ? 'rgba(20, 20, 22, 0.85)'
      : isPointer
        ? 'rgba(20, 20, 22, 0.65)'
        : 'rgba(20, 20, 22, 0.38)'
    : isProject
      ? 'rgba(244, 242, 238, 0.9)'
      : isPointer
        ? 'rgba(244, 242, 238, 0.7)'
        : 'rgba(244, 242, 238, 0.42)'

  const ringBg = isProject
    ? isLight
      ? 'rgba(245, 242, 236, 0.92)'
      : 'rgba(11, 11, 12, 0.86)'
    : isPointer
      ? isLight
        ? 'rgba(20, 20, 22, 0.05)'
        : 'rgba(244, 242, 238, 0.06)'
      : 'transparent'

  const ringSize = isProject ? 112 : isPointer ? 48 : 34

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="custom-cursor-ring fixed top-0 left-0 z-[9998] pointer-events-none flex items-center justify-center rounded-full"
        style={{
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          opacity: visible ? 1 : 0,
          border: `1px solid ${ringBorder}`,
          backgroundColor: ringBg,
        }}
      >
        <span
          className="custom-cursor-label select-none text-center font-medium uppercase leading-[1.3] tracking-[0.14em]"
          style={{
            color: inkColor,
            fontSize: '9px',
            maxWidth: '80px',
            opacity: isProject ? 1 : 0,
            transform: isProject ? 'scale(1) translateY(0)' : 'scale(0.84) translateY(3px)',
          }}
        >
          {projectLabel}
        </span>
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className="custom-cursor-dot fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
        style={{
          width: '6px',
          height: '6px',
          backgroundColor: inkColor,
          opacity: visible && !isProject ? 1 : 0,
        }}
      />
    </>
  )
}
