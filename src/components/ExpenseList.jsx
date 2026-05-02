import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Inbox } from 'lucide-react'
import { getCategory } from '../constants'
import { formatMoney, formatDate, formatDateFull, groupByDate } from '../utils'

function ExpenseItem({ expense, onDelete, currency }) {
  const cat = getCategory(expense.category)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      whileHover={{ x: 2 }}
      className="group flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
    >
      <div
        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-xl shadow-md shrink-0`}
      >
        {cat.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-medium text-slate-900 dark:text-white truncate">
            {expense.note || cat.name}
          </p>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            {cat.name}
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {formatDateFull(expense.date)}
        </p>
      </div>

      <div className="text-right shrink-0">
        <p className="font-bold text-slate-900 dark:text-white">
          {formatMoney(expense.amount, currency)}
        </p>
      </div>

      <button
        onClick={() => onDelete(expense.id)}
        className="btn-danger p-2 rounded-lg opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
        aria-label="Delete expense"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

function EmptyState({ message, hint }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-16 px-4"
    >
      <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center mb-4">
        <Inbox className="w-8 h-8 text-brand-500" />
      </div>
      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{message}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">{hint}</p>
    </motion.div>
  )
}

export default function ExpenseList({ expenses, allCount, onDelete, currency }) {
  if (allCount === 0) {
    return (
      <div className="card p-6">
        <EmptyState
          message="No expenses yet"
          hint="Tap Add Expense to log your first entry."
        />
      </div>
    )
  }

  if (expenses.length === 0) {
    return (
      <div className="card p-6">
        <EmptyState
          message="No results"
          hint="Try adjusting your filters or search terms."
        />
      </div>
    )
  }

  const groups = groupByDate(expenses)

  return (
    <div className="card p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Recent Expenses</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {expenses.length} {expenses.length === 1 ? 'entry' : 'entries'}
        </p>
      </div>

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {groups.map((group) => {
            const dayTotal = group.items.reduce((s, e) => s + Number(e.amount), 0)
            return (
              <motion.div key={group.date} layout>
                <div className="flex items-center justify-between px-3 mb-2">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {formatDate(group.date)}
                  </p>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {formatMoney(dayTotal, currency)}
                  </p>
                </div>
                <div className="space-y-1">
                  {group.items.map((exp) => (
                    <ExpenseItem
                      key={exp.id}
                      expense={exp}
                      onDelete={onDelete}
                      currency={currency}
                    />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
