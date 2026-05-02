export const CATEGORIES = [
  { id: 'food', name: 'Food', icon: '🍔', color: '#f59e0b', gradient: 'from-amber-500 to-orange-500' },
  { id: 'travel', name: 'Travel', icon: '✈️', color: '#3b82f6', gradient: 'from-blue-500 to-cyan-500' },
  { id: 'bills', name: 'Bills', icon: '🧾', color: '#ef4444', gradient: 'from-red-500 to-pink-500' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#ec4899', gradient: 'from-pink-500 to-fuchsia-500' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#a855f7', gradient: 'from-purple-500 to-violet-500' },
  { id: 'health', name: 'Health', icon: '💊', color: '#10b981', gradient: 'from-emerald-500 to-teal-500' },
  { id: 'others', name: 'Others', icon: '📦', color: '#64748b', gradient: 'from-slate-500 to-slate-600' },
]

export const SORT_OPTIONS = [
  { id: 'recent', label: 'Most Recent' },
  { id: 'oldest', label: 'Oldest First' },
  { id: 'highest', label: 'Highest Amount' },
  { id: 'lowest', label: 'Lowest Amount' },
]

export const STORAGE_KEY = 'spendly.expenses.v1'
export const THEME_KEY = 'spendly.theme'
export const CURRENCY_KEY = 'spendly.currency'

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
]

export const getCategory = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1]
