import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Check } from 'lucide-react'
import { CATEGORIES } from '../constants'
import { todayISO, uid } from '../utils'

export default function ExpenseForm({ onAdd, currency }) {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [date, setDate] = useState(todayISO())
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const reset = () => {
    setAmount('')
    setCategory('food')
    setDate(todayISO())
    setNote('')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const amt = parseFloat(amount)
    if (!amount || isNaN(amt) || amt <= 0) {
      setError('Enter a valid amount greater than 0')
      return
    }
    if (!date) {
      setError('Select a date')
      return
    }
    onAdd({
      id: uid(),
      amount: amt,
      category,
      date,
      note: note.trim(),
      createdAt: new Date().toISOString(),
    })
    reset()
    setOpen(false)
  }

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpen(true)}
        className="btn-primary w-full sm:w-auto"
      >
        <Plus className="w-5 h-5" />
        Add Expense
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="card w-full max-w-lg p-6 rounded-t-3xl sm:rounded-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-xl font-bold">New Expense</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Track where your money goes
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="btn-ghost p-2 rounded-lg"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-lg">
                      {currency.symbol}
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => {
                        setAmount(e.target.value)
                        setError('')
                      }}
                      className="input pl-10 text-lg font-semibold"
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Category</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {CATEGORIES.map((c) => (
                      <motion.button
                        key={c.id}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCategory(c.id)}
                        className={`relative p-3 rounded-xl border-2 transition-all ${
                          category === c.id
                            ? 'border-brand-500 bg-brand-500/10'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <div className="text-2xl mb-1">{c.icon}</div>
                        <div className="text-xs font-medium">{c.name}</div>
                        {category === c.id && (
                          <motion.div
                            layoutId="cat-check"
                            className="absolute top-1 right-1 w-4 h-4 rounded-full bg-brand-500 flex items-center justify-center"
                          >
                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                          </motion.div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Date</label>
                    <input
                      type="date"
                      value={date}
                      max={todayISO()}
                      onChange={(e) => setDate(e.target.value)}
                      className="input"
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Note <span className="text-slate-400 font-normal">(optional)</span></label>
                  <input
                    type="text"
                    placeholder="What was this for?"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    maxLength={100}
                    className="input"
                  />
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-500 bg-red-500/10 px-3 py-2 rounded-lg"
                  >
                    {error}
                  </motion.p>
                )}

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setOpen(false)} className="btn-secondary flex-1">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary flex-1">
                    <Plus className="w-4 h-4" />
                    Add Expense
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
