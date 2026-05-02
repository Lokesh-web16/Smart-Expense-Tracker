import { STORAGE_KEY, THEME_KEY, CURRENCY_KEY, CURRENCIES } from './constants'

export const loadExpenses = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const saveExpenses = (expenses) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  } catch (e) {
    console.error('Failed to save', e)
  }
}

export const loadTheme = () => {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved) return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const saveTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme)
}

export const loadCurrency = () => {
  const saved = localStorage.getItem(CURRENCY_KEY)
  if (saved) {
    const found = CURRENCIES.find((c) => c.code === saved)
    if (found) return found
  }
  return CURRENCIES[0]
}

export const saveCurrency = (code) => {
  localStorage.setItem(CURRENCY_KEY, code)
}

export const formatMoney = (amount, currency) => {
  const num = Number(amount) || 0
  const formatted = num.toLocaleString('en-IN', {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })
  return `${currency.symbol}${formatted}`
}

export const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now - date
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  })
}

export const formatDateFull = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const groupByDate = (expenses) => {
  const groups = {}
  expenses.forEach((exp) => {
    const key = exp.date
    if (!groups[key]) groups[key] = []
    groups[key].push(exp)
  })
  return Object.entries(groups)
    .sort(([a], [b]) => new Date(b) - new Date(a))
    .map(([date, items]) => ({ date, items }))
}

export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export const todayISO = () => {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
