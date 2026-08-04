import { classNames } from '../../utils/helpers'
import { statusColorMap } from '../../utils/helpers'

export default function Badge({ status, children, className = '' }) {
  const color = statusColorMap[status] || statusColorMap[children] || 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
  return (
    <span className={classNames('px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap', color, className)}>
      {children || status}
    </span>
  )
}
