import { motion } from 'framer-motion'
import { Sun, Moon, Wallet, Settings } from 'lucide-react'
import { useState } from 'react'
import { CURRENCIES } from '../constants'

export default function Header({ theme, onToggleTheme, currency, onCurrencyChange }) {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 glass border-b border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.1 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/30"
          >
            <Wallet className="w-5 h-5 text-white" />
          </motion.div>
          <div>
            <h1 className="text-lg font-bold gradient-text leading-tight">Spendly</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">Smart expense tracker</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setSettingsOpen((v) => !v)}
              className="btn-ghost p-2.5 rounded-xl"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            {settingsOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setSettingsOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute right-0 mt-2 w-60 card p-3 z-20"
                >
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 mb-2 uppercase tracking-wide">
                    Currency
                  </p>
                  <div className="space-y-1 max-h-60 overflow-y-auto">
                    {CURRENCIES.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          onCurrencyChange(c)
                          setSettingsOpen(false)
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                          currency.code === c.code
                            ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-medium'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-6 text-center">{c.symbol}</span>
                          <span>{c.name}</span>
                        </span>
                        <span className="text-xs text-slate-400">{c.code}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </div>

          <button
            onClick={onToggleTheme}
            className="btn-ghost p-2.5 rounded-xl"
            aria-label="Toggle theme"
          >
            <motion.div
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.div>
          </button>
        </div>
      </div>
    </motion.header>
  )
}
