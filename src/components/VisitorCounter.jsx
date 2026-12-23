import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { loadUniqueVisitorStats } from '../utils/analytics'

const FORMAT_INT = new Intl.NumberFormat('en-US')

function formatStat(value, allowDecimal = false) {
  if (!Number.isFinite(value) || value < 0) return '—'
  if (!allowDecimal || Number.isInteger(value)) {
    return FORMAT_INT.format(Math.round(value))
  }
  if (value > 0 && value < 0.1) {
    return value.toFixed(2)
  }
  return value.toFixed(1)
}

function animateNumber(el, from, to, duration, allowDecimal, registerRaf) {
  if (!el) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced || from === to) {
    el.textContent = formatStat(to, allowDecimal)
    return
  }

  const start = performance.now()
  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - progress, 3)
    const current = from + (to - from) * eased

    el.textContent = allowDecimal
      ? formatStat(current, true)
      : FORMAT_INT.format(Math.round(current))

    if (progress < 1) {
      registerRaf(window.requestAnimationFrame(step))
    } else {
      el.textContent = formatStat(to, allowDecimal)
    }
  }

  registerRaf(window.requestAnimationFrame(step))
}

export function VisitorCounter() {
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  const todayRef = useRef(null)
  const monthRef = useRef(null)
  const avgRef = useRef(null)
  const lastValuesRef = useRef({ today: 0, month: 0, avg: 0 })
  const lastFetchTimeRef = useRef(0)
  const rafIdsRef = useRef([])

  useEffect(() => {
    let cancelled = false

    const clearRafs = () => {
      rafIdsRef.current.forEach((id) => window.cancelAnimationFrame(id))
      rafIdsRef.current = []
    }

    const applyStats = (data) => {
      if (cancelled) return
      clearRafs()
      setStatus('ready')

      const prev = lastValuesRef.current
      const registerRaf = (id) => rafIdsRef.current.push(id)

      animateNumber(todayRef.current, prev.today, data.today, 850, false, registerRaf)
      animateNumber(monthRef.current, prev.month, data.month, 950, false, registerRaf)
      animateNumber(avgRef.current, prev.avg, data.dailyAverage, 1000, true, registerRaf)

      lastValuesRef.current = {
        today: data.today,
        month: data.month,
        avg: data.dailyAverage,
      }
      lastFetchTimeRef.current = Date.now()
    }

    loadUniqueVisitorStats(profile.timezone)
      .then(applyStats)
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    // Refresh silently when returning to tab after 60s (never double-counts same visitor/day)
    const handleVisibility = () => {
      if (document.visibilityState !== 'visible') return
      if (Date.now() - lastFetchTimeRef.current < 60_000) return

      loadUniqueVisitorStats(profile.timezone, { allowRefresh: true })
        .then(applyStats)
        .catch(() => {})
    }

    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      cancelled = true
      clearRafs()
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  const isError = status === 'error'
  const isLoading = status === 'loading'

  const items = [
    { key: 'today', label: 'Today', ref: todayRef, liveDot: true },
    { key: 'month', label: 'This Month', ref: monthRef, liveDot: false },
    { key: 'avg', label: 'Daily Average', ref: avgRef, liveDot: false },
  ]

  return (
    <div
      aria-label={isError ? 'Visitor analytics unavailable' : 'Unique visitor analytics'}
      className="visitor-counter flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8"
    >
      {items.map((item, idx) => (
        <div key={item.key} className="flex items-center gap-4 sm:gap-8">
          <div className="flex items-baseline gap-2.5">
            {item.liveDot ? (
              <span className="visitor-dot-wrap self-center" aria-hidden="true">
                <span className="visitor-dot-glow" />
                <span className="visitor-dot-core" />
              </span>
            ) : (
              <span aria-hidden="true" className="w-[10px] shrink-0 sm:hidden" />
            )}
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#8E8A82]">
              {item.label}
            </span>
            <span
              className={`tabular-nums text-[15px] sm:text-[16px] font-medium tracking-[-0.01em] transition-opacity duration-300 ${
                isLoading ? 'text-[#F4F2EE]/35' : 'text-[#F4F2EE]/92'
              }`}
            >
              {isError ? (
                '—'
              ) : (
                <span ref={item.ref}>0</span>
              )}
            </span>
          </div>

          {idx < items.length - 1 && (
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-3.5 w-[1px] bg-[#F4F2EE]/15"
            />
          )}
        </div>
      ))}
    </div>
  )
}
