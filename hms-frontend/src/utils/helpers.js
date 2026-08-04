// Small, dependency-free formatting helpers used across the app.

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(value)
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function initialsFromName(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export const statusColorMap = {
  Confirmed: 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300',
  Waiting: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  'In Room': 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
  Active: 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300',
  Completed: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
}
