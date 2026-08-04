import { motion } from 'framer-motion'
import { FiTrendingUp, FiUserCheck, FiUsers, FiCalendar, FiDollarSign } from 'react-icons/fi'
import { formatCurrency, formatNumber } from '../../utils/helpers'

const ICONS = { doctor: FiUserCheck, patient: FiUsers, calendar: FiCalendar, revenue: FiDollarSign }

// KPI card used across all three dashboards — icon, big number, trend delta.
export default function StatCard({ label, value, change, icon, isCurrency, delay = 0 }) {
  const Icon = ICONS[icon] || FiTrendingUp
  const positive = change?.startsWith('+')

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="card-surface"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center">
          <Icon size={19} />
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${positive ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300' : 'bg-red-100 text-red-600 dark:bg-red-900/40'}`}>
          {change}
        </span>
      </div>
      <p className="text-2xl font-extrabold font-display">
        {isCurrency ? formatCurrency(value) : formatNumber(value)}
      </p>
      <p className="text-sm text-slate-400 mt-1">{label}</p>
    </motion.div>
  )
}
