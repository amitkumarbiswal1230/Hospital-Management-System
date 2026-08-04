import Card from '../../components/ui/Card'
import { medicalHistory } from '../../data/mockData'
import { formatDate } from '../../utils/helpers'
import { FiFileText } from 'react-icons/fi'

export default function PatientHistory() {
  return (
    <Card>
      <h2 className="font-semibold text-lg mb-6">Medical History Timeline</h2>
      <div className="relative pl-6 space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-white/10">
        {medicalHistory.map((r) => (
          <div key={r.id} className="relative">
            <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-accent-500 ring-4 ring-accent-100 dark:ring-accent-900/30" />
            <div className="flex items-center gap-2 mb-1">
              <FiFileText className="text-accent-500" size={15} />
              <p className="font-semibold text-sm">{r.title}</p>
            </div>
            <p className="text-xs text-slate-400 mb-2">{formatDate(r.date)} · {r.doctor}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{r.notes}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
