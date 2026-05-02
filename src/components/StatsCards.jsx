import { motion } from 'framer-motion'
import { TrendingUp, Calendar, Receipt, Target } from 'lucide-react'
import { formatMoney } from '../utils'

function Stat({ label, value, icon: Icon, gradient, delay, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className="stat-card group"
    >
      <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${gradient} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`} />
      <div className="relative">
        <div className="flex items-start justify-between mb-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 truncate">
          {value}
        </p>
        {sub && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{sub}</p>
        )}
      </div>
    </motion.div>
  )
}

export default function StatsCards({ expenses, currency }) {
  const total = expenses.reduce((s, e) => s + Number(e.amount), 0)

  const thisMonth = expenses.filter((e) => {
    const d = new Date(e.date)
    const n = new Date()
    return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear()
  })
  const monthTotal = thisMonth.reduce((s, e) => s + Number(e.amount), 0)

  const count = expenses.length
  const avg = count > 0 ? total / count : 0

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Stat
        label="Total Spent"
        value={formatMoney(total, currency)}
        icon={TrendingUp}
        gradient="from-brand-500 to-purple-600"
        delay={0}
        sub={`${count} ${count === 1 ? 'entry' : 'entries'}`}
      />
      <Stat
        label="This Month"
        value={formatMoney(monthTotal, currency)}
        icon={Calendar}
        gradient="from-emerald-500 to-teal-600"
        delay={0.05}
        sub={`${thisMonth.length} ${thisMonth.length === 1 ? 'entry' : 'entries'}`}
      />
      <Stat
        label="Entries"
        value={count}
        icon={Receipt}
        gradient="from-pink-500 to-rose-600"
        delay={0.1}
        sub="All time"
      />
      <Stat
        label="Average"
        value={formatMoney(avg, currency)}
        icon={Target}
        gradient="from-amber-500 to-orange-600"
        delay={0.15}
        sub="Per entry"
      />
    </div>
  )
}
