import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import StatsCards from './components/StatsCards'
import ExpenseForm from './components/ExpenseForm'
import Filters from './components/Filters'
import ExpenseList from './components/ExpenseList'
import Charts from './components/Charts'
import CategoryTotals from './components/CategoryTotals'
import Toast from './components/Toast'
import {
  loadExpenses,
  saveExpenses,
  loadTheme,
  saveTheme,
  loadCurrency,
  saveCurrency,
  uid,
} from './utils'

export default function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses())
  const [theme, setTheme] = useState(() => loadTheme())
  const [currency, setCurrency] = useState(() => loadCurrency())

  // Filters
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('recent')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [minAmount, setMinAmount] = useState('')
  const [maxAmount, setMaxAmount] = useState('')

  // Toast + undo
  const [toast, setToast] = useState(null)
  const lastDeletedRef = useRef(null)
  const toastTimerRef = useRef(null)

  // Persist expenses
  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  // Apply theme
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    saveTheme(theme)
  }, [theme])

  // Persist currency
  useEffect(() => {
    saveCurrency(currency.code)
  }, [currency])

  const showToast = (message, { type = 'success', undoable = false, ttl = 4000 } = {}) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    const id = uid()
    setToast({ id, message, type, undoable })
    toastTimerRef.current = setTimeout(() => {
      setToast((t) => (t && t.id === id ? null : t))
      lastDeletedRef.current = null
    }, ttl)
  }

  const handleAdd = (expense) => {
    setExpenses((prev) => [expense, ...prev])
    showToast('Expense added')
  }

  const handleDelete = (id) => {
    const target = expenses.find((e) => e.id === id)
    if (!target) return
    lastDeletedRef.current = target
    setExpenses((prev) => prev.filter((e) => e.id !== id))
    showToast('Expense deleted', { undoable: true, ttl: 5000 })
  }

  const handleUndo = () => {
    if (!lastDeletedRef.current) return
    const restored = lastDeletedRef.current
    setExpenses((prev) =>
      [restored, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date))
    )
    lastDeletedRef.current = null
    setToast(null)
    showToast('Expense restored')
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('all')
    setSort('recent')
    setDateFrom('')
    setDateTo('')
    setMinAmount('')
    setMaxAmount('')
  }

  const hasActiveFilters =
    search || category !== 'all' || dateFrom || dateTo || minAmount || maxAmount

  const filtered = useMemo(() => {
    let list = [...expenses]

    if (category !== 'all') list = list.filter((e) => e.category === category)

    if (dateFrom) list = list.filter((e) => e.date >= dateFrom)
    if (dateTo) list = list.filter((e) => e.date <= dateTo)

    const min = parseFloat(minAmount)
    const max = parseFloat(maxAmount)
    if (!isNaN(min)) list = list.filter((e) => Number(e.amount) >= min)
    if (!isNaN(max)) list = list.filter((e) => Number(e.amount) <= max)

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(
        (e) =>
          (e.note || '').toLowerCase().includes(q) ||
          String(e.amount).includes(q)
      )
    }

    switch (sort) {
      case 'oldest':
        list.sort((a, b) => new Date(a.date) - new Date(b.date))
        break
      case 'highest':
        list.sort((a, b) => Number(b.amount) - Number(a.amount))
        break
      case 'lowest':
        list.sort((a, b) => Number(a.amount) - Number(b.amount))
        break
      case 'recent':
      default:
        list.sort((a, b) => {
          const d = new Date(b.date) - new Date(a.date)
          if (d !== 0) return d
          return (b.createdAt || '').localeCompare(a.createdAt || '')
        })
    }

    return list
  }, [expenses, category, search, sort, dateFrom, dateTo, minAmount, maxAmount])

  return (
    <div className="min-h-screen mesh-bg">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Welcome back <span className="inline-block animate-pulse-soft">👋</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Track your spending, spot patterns, and stay in control.
            </p>
          </div>
          <ExpenseForm onAdd={handleAdd} currency={currency} />
        </motion.div>

        <StatsCards expenses={expenses} currency={currency} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Charts expenses={expenses} currency={currency} />
          </div>
          <div>
            <CategoryTotals
              expenses={expenses}
              currency={currency}
              onSelect={setCategory}
              selected={category}
            />
          </div>
        </div>

        <Filters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
          dateFrom={dateFrom}
          dateTo={dateTo}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          minAmount={minAmount}
          maxAmount={maxAmount}
          onMinAmountChange={setMinAmount}
          onMaxAmountChange={setMaxAmount}
          onClear={clearFilters}
          currency={currency}
          hasActiveFilters={!!hasActiveFilters}
        />

        <ExpenseList
          expenses={filtered}
          allCount={expenses.length}
          onDelete={handleDelete}
          currency={currency}
        />

        <footer className="pt-4 pb-8 text-center text-xs text-slate-400 dark:text-slate-600">
          Made with ❤️ · Data stored locally in your browser
        </footer>
      </main>

      <Toast
        toast={toast}
        onDismiss={() => {
          setToast(null)
          lastDeletedRef.current = null
        }}
        onUndo={toast?.undoable ? handleUndo : null}
      />
    </div>
  )
}
