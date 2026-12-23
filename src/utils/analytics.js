const API_BASE = 'https://countapi.mileshilliard.com/api/v1'
const NAMESPACE = 'pavan-patil-portfolio-u'

const STORAGE_KEYS = {
  anonId: 'pp-anon-id-v1',
  day: 'pp-uniq-day-v1',
  month: 'pp-uniq-month-v1',
}

// Module-level guard avoids double-counting under React StrictMode or re-renders
let inflightPromise = null

export function getCalendarParts(timezone = 'Asia/Kolkata') {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date())

    const year = parts.find((p) => p.type === 'year')?.value || '2026'
    const month = parts.find((p) => p.type === 'month')?.value || '01'
    const day = parts.find((p) => p.type === 'day')?.value || '01'

    return {
      dayKey: `${year}-${month}-${day}`,
      monthKey: `${year}-${month}`,
      elapsedDays: Math.max(1, Number(day) || 1),
    }
  } catch {
    const now = new Date()
    const year = String(now.getFullYear())
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return {
      dayKey: `${year}-${month}-${day}`,
      monthKey: `${year}-${month}`,
      elapsedDays: Math.max(1, now.getDate()),
    }
  }
}

function ensureAnonymousId() {
  try {
    let id = window.localStorage.getItem(STORAGE_KEYS.anonId)
    if (!id) {
      id =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
      window.localStorage.setItem(STORAGE_KEYS.anonId, id)
    }
    return id
  } catch {
    return null
  }
}

function readStorage(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore storage restrictions (e.g. strict private browsing)
  }
}

async function requestCounter(action, key, signal) {
  const response = await fetch(`${API_BASE}/${action}/${key}`, {
    method: 'GET',
    signal,
    cache: 'no-store',
  })

  // Uninitialized counter key returns 404 before its first visit
  if (action === 'get' && response.status === 404) {
    return 0
  }

  if (!response.ok) {
    throw new Error(`Counter API HTTP ${response.status}`)
  }

  const data = await response.json()
  const value = Number(data?.value)
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid counter response')
  }
  return Math.floor(value)
}

export async function loadUniqueVisitorStats(timezone = 'Asia/Kolkata', { allowRefresh = false } = {}) {
  if (inflightPromise && !allowRefresh) {
    return inflightPromise
  }

  const task = (async () => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 8000)

    try {
      ensureAnonymousId()

      const { dayKey, monthKey, elapsedDays } = getCalendarParts(timezone)
      const lastDay = readStorage(STORAGE_KEYS.day)
      const lastMonth = readStorage(STORAGE_KEYS.month)

      const isNewDay = lastDay !== dayKey
      const isNewMonth = lastMonth !== monthKey

      const dayCounterKey = `${NAMESPACE}-day-${dayKey}`
      const monthCounterKey = `${NAMESPACE}-month-${monthKey}`

      const [todayCount, monthCount] = await Promise.all([
        requestCounter(isNewDay ? 'hit' : 'get', dayCounterKey, controller.signal),
        requestCounter(isNewMonth ? 'hit' : 'get', monthCounterKey, controller.signal),
      ])

      if (isNewDay) writeStorage(STORAGE_KEYS.day, dayKey)
      if (isNewMonth) writeStorage(STORAGE_KEYS.month, monthKey)

      const dailyAverage = elapsedDays > 0 ? monthCount / elapsedDays : 0

      return {
        today: todayCount,
        month: monthCount,
        dailyAverage,
        elapsedDays,
        dayKey,
        monthKey,
      }
    } finally {
      window.clearTimeout(timer)
      if (allowRefresh) {
        inflightPromise = null
      }
    }
  })()

  if (!allowRefresh) {
    inflightPromise = task.catch((err) => {
      // Allow a clean retry later if the initial request failed
      inflightPromise = null
      throw err
    })
    return inflightPromise
  }

  return task
}
