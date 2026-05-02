import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts'
import { PieChart as PieIcon, BarChart3 } from 'lucide-react'
import { CATEGORIES, getCategory } from '../constants'
import { formatMoney } from '../utils'

function CustomTooltip({ active, payload, currency }) {
  if (!active || !payload || !payload.length) return null
  const data = payload[0].payload
  const cat = getCategory(data.id)
  return (
    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-3">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">{cat.icon}</span>
        <span className="font-semibold">{cat.name}</span>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {formatMoney(data.value, currency)}
      </p>
      {data.percent != null && (
        <p className="text-xs text-slate-500 mt-0.5">{data.percent.toFixed(1)}% of total</p>
      )}
    </div>
  )
}

export default function Charts({ expenses, currency }) {
  const [mode, setMode] = useState('pie')

  const totals = CATEGORIES.map((c) => {
    const value = expenses
      .filter((e) => e.category === c.id)
      .reduce((s, e) => s + Number(e.amount), 0)
    return {
      id: c.id,
      name: c.name,
      value,
      color: c.color,
      icon: c.icon,
    }
  }).filter((d) => d.value > 0)

  const grandTotal = totals.reduce((s, d) => s + d.value, 0)
  const dataWithPct = totals.map((d) => ({
    ...d,
    percent: grandTotal > 0 ? (d.value / grandTotal) * 100 : 0,
  }))

  const hasData = dataWithPct.length > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="card p-4 sm:p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold">Spending Breakdown</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">By category</p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            onClick={() => setMode('pie')}
            className={`p-2 rounded-md transition-all ${
              mode === 'pie'
                ? 'bg-white dark:bg-slate-700 shadow-sm text-brand-600 dark:text-brand-400'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
            aria-label="Pie chart"
          >
            <PieIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMode('bar')}
            className={`p-2 rounded-md transition-all ${
              mode === 'bar'
                ? 'bg-white dark:bg-slate-700 shadow-sm text-brand-600 dark:text-brand-400'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
            aria-label="Bar chart"
          >
            <BarChart3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!hasData ? (
        <div className="h-64 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center mb-3">
            <PieIcon className="w-6 h-6 text-brand-500" />
          </div>
          <p className="font-medium text-slate-700 dark:text-slate-300">No data to show</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Add an expense to see your spending visualized
          </p>
        </div>
      ) : (
        <>
          <div className="h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              {mode === 'pie' ? (
                <PieChart>
                  <Pie
                    data={dataWithPct}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={95}
                    paddingAngle={2}
                    animationDuration={600}
                  >
                    {dataWithPct.map((entry) => (
                      <Cell key={entry.id} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip currency={currency} />} />
                </PieChart>
              ) : (
                <BarChart data={dataWithPct} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-800" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    stroke="currentColor"
                    className="text-slate-500"
                  />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    stroke="currentColor"
                    className="text-slate-500"
                    tickFormatter={(v) => `${currency.symbol}${v}`}
                  />
                  <Tooltip content={<CustomTooltip currency={currency} />} cursor={{ fill: 'rgba(99,102,241,0.08)' }} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} animationDuration={600}>
                    {dataWithPct.map((entry) => (
                      <Cell key={entry.id} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            {dataWithPct
              .sort((a, b) => b.value - a.value)
              .map((d) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-sm"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: d.color }}
                  />
                  <span className="text-slate-600 dark:text-slate-400 truncate">{d.name}</span>
                  <span className="ml-auto font-semibold text-slate-900 dark:text-white">
                    {d.percent.toFixed(0)}%
                  </span>
                </motion.div>
              ))}
          </div>
        </>
      )}
    </motion.div>
  )
}
