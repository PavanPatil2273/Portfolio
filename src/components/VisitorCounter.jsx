import { useEffect, useRef, useState } from 'react'

const COUNTER_KEY = 'pavan-patil-portfolio-visits'
const SESSION_FLAG = 'pp-visit-counted-v1'
const API_BASE = 'https://countapi.mileshilliard.com/api/v1'

// Module-level guard prevents React StrictMode double-effects from double-counting
let activeFetchPromise = null

function formatVisitorCount(value) {
  const padded = String(Math.max(0, Math.floor(value))).padStart(6, '0')
  return padded.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

async function fetchRealVisitorCount() {
  if (activeFetchPromise) return activeFetchPromise

  let alreadyCounted = false
  try {
    alreadyCounted = window.sessionStorage.getItem(SESSION_FLAG) === '1'
  } catch {
    alreadyCounted = false
  }

  const endpoint = alreadyCounted
    ? `${API_BASE}/get/${COUNTER_KEY}`
    : `${API_BASE}/hit/${COUNTER_KEY}`

  activeFetchPromise = (async () => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 7000)

    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        signal: controller.signal,
        cache: 'no-store',
      })
      if (!response.ok) throw new Error(`Counter API HTTP ${response.status}`)

      const data = await response.json()
      const parsed = Number(data?.value)
      if (!Number.isFinite(parsed) || parsed < 0) {
        throw new Error('Invalid counter payload')
      }

      if (!alreadyCounted) {
        try {
          window.sessionStorage.setItem(SESSION_FLAG, '1')
        } catch {
          // Ignore storage restrictions
        }
      }

      return Math.floor(parsed)
    } finally {
      window.clearTimeout(timer)
    }
  })()

  return activeFetchPromise
}

export function VisitorCounter() {
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'
  const numberRef = useRef(null)
  const rafRef = useRef(0)

  useEffect(() => {
    let cancelled = false

    fetchRealVisitorCount()
      .then((targetCount) => {
        if (cancelled) return
        setStatus('ready')

        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (prefersReduced || targetCount === 0) {
          if (numberRef.current) {
            numberRef.current.textContent = formatVisitorCount(targetCount)
          }
          return
        }

        const duration = 1100
        const start = performance.now()

        const tick = (now) => {
          if (cancelled) return
          const progress = Math.min(1, (now - start) / duration)
          // Smooth cubic ease-out
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = Math.round(eased * targetCount)

          if (numberRef.current) {
            numberRef.current.textContent = formatVisitorCount(current)
          }

          if (progress < 1) {
            rafRef.current = window.requestAnimationFrame(tick)
          }
        }

        rafRef.current = window.requestAnimationFrame(tick)
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
      })

    return () => {
      cancelled = true
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      aria-label={
        status === 'error'
          ? 'Visitor count unavailable'
          : 'Total portfolio visitors'
      }
      className="visitor-counter inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#8E8A82]"
    >
      {/* Subtle animated glowing dot */}
      <span className="visitor-dot-wrap" aria-hidden="true">
        <span className="visitor-dot-glow" />
        <span className="visitor-dot-core" />
      </span>

      <span className="tabular-nums font-medium text-[#F4F2EE]/88">
        {status === 'error' ? (
          '------'
        ) : (
          <span ref={numberRef}>000,000</span>
        )}
      </span>

      <span>Visitors</span>
    </div>
  )
}
