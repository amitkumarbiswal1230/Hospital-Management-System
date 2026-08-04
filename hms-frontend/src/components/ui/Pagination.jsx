import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { classNames } from '../../utils/helpers'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-white/10">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="btn-ghost disabled:opacity-30"
      >
        <FiChevronLeft size={16} /> Prev
      </button>
      <div className="flex gap-1.5">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={classNames(
              'w-8 h-8 rounded-lg text-sm font-medium transition-colors',
              p === page ? 'bg-primary-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500'
            )}
          >
            {p}
          </button>
        ))}
      </div>
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="btn-ghost disabled:opacity-30"
      >
        Next <FiChevronRight size={16} />
      </button>
    </div>
  )
}
