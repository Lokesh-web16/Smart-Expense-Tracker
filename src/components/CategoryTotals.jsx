import { motion } from 'framer-motion'
import { CATEGORIES } from '../constants'
import { formatMoney } from '../utils'

export default function CategoryTotals({ expenses, currency, onSelect, selected }) {
  const totals = CATEGORIES.map((c) => {
    const items = expenses.filter((e) => e.category === c.id)
    return {
      ...c,
      total: items.reduce((s, e) => s + Number(e.amount), 0),
      count: items.length,
    }
  })

  const grandTotal = totals.reduce((s, t) => s + t.total, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="card p-4 sm:p-6"
    >
      <h2 className="text-lg font-bold mb-4">By Category</h2>
      <div className="space-y-3">
        {totals.map((c, i) => {
          const pct = grandTotal > 0 ? (c.total / grandTotal) * 100 : 0
          const isSelected = selected === c.id
          return (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
              onClick={() => onSelect(isSelected ? 'all' : c.id)}
              className={`w-full text-left p-3 rounded-xl transition-all ${
                isSelected
                  ? 'bg-brand-500/10 ring-2 ring-brand-500/50'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-1.5">
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${c.gradient} flex items-center justify-center text-lg shrink-0`}>
                  {c.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-sm truncate">{c.name}</p>
                    <p className="font-bold text-sm shrink-0">
                      {formatMoney(c.total, currency)}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {c.count} {c.count === 1 ? 'entry' : 'entries'}
                  </p>
                </div>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.05, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: c.color }}
                />
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
