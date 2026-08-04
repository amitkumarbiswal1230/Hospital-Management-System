import { useMemo, useState } from 'react'
import Pagination from './Pagination'

// Generic data table: pass `columns` ({ key, header, render? }) and `data`.
// Handles pagination internally so pages don't repeat that logic.
export default function Table({ columns, data, pageSize = 5, emptyMessage = 'No records found.' }) {
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(data.length / pageSize))
  const rows = useMemo(
    () => data.slice((page - 1) * pageSize, page * pageSize),
    [data, page, pageSize]
  )

  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <p className="font-medium">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 dark:text-slate-500 uppercase text-xs tracking-wider border-b border-slate-100 dark:border-white/10">
              {columns.map((col) => (
                <th key={col.key} className="pb-3 pr-4 font-semibold">{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id || i} className="border-b border-slate-50 dark:border-white/5 hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="py-3.5 pr-4 text-slate-600 dark:text-slate-300">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  )
}
