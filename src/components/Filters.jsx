import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES, SORT_OPTIONS } from '../constants'

export default function Filters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  minAmount,
  maxAmount,
  onMinAmountChange,
  onMaxAmountChange,
  onClear,
  currency,
  hasActiveFilters,
}) {
  const [advOpen, setAdvOpen] = useState(false)

  return (
    <div className="card p-4 space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search notes or amounts..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input pl-10"
          />
          {search && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="input sm:w-48"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>{o.label}</option>
          ))}
        </select>

        <button
          onClick={() => setAdvOpen((v) => !v)}
          className={`btn ${advOpen ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'btn-secondary'}`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange('all')}
          className={`chip ${category === 'all' ? 'chip-active' : 'chip-inactive'}`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => onCategoryChange(c.id)}
            className={`chip ${category === c.id ? 'chip-active' : 'chip-inactive'}`}
          >
            <span>{c.icon}</span>
            {c.name}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {advOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="label">From date</label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => onDateFromChange(e.target.value)}
                  className="input"
                />
              </div>
              <div>
                <label className="label">To date</label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => onDateToChange(e.target.value)}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Min amount ({currency.symbol})</label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={minAmount}
                  onChange={(e) => onMinAmountChange(e.target.value)}
                  className="input"
                />
              </div>
              <div>
                <label className="label">Max amount ({currency.symbol})</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Any"
                  value={maxAmount}
                  onChange={(e) => onMaxAmountChange(e.target.value)}
                  className="input"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasActiveFilters && (
        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Filters active
          </p>
          <button onClick={onClear} className="text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline">
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )
}
