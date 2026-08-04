import { FiUsers, FiCalendar, FiClipboard, FiActivity, FiArrowRight } from 'react-icons/fi'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import StatCard from '../../components/ui/StatCard'
import PatientTrendChart from '../../components/charts/PatientTrendChart'
import { patientQueue, appointmentsToday, prescriptions } from '../../data/mockData'

const DOCTOR_STATS = [
  { label: 'Patients Today', value: 18, change: '+4', icon: 'patient' },
  { label: 'Upcoming Appointments', value: 6, change: '+1', icon: 'calendar' },
  { label: 'Prescriptions Issued', value: 214, change: '+12', icon: 'doctor' },
  { label: 'Avg. Consultation', value: 22, change: '-2min', icon: 'revenue', isCurrency: false },
]

export default function DoctorDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {DOCTOR_STATS.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Patient Queue Today</h3>
            <button className="text-xs font-medium text-primary-600 flex items-center gap-1">Full schedule <FiArrowRight size={12} /></button>
          </div>
          <div className="space-y-3">
            {patientQueue.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white text-xs font-semibold flex items-center justify-center">
                    {p.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{p.name} <span className="text-xs text-slate-400">· {p.age}yrs</span></p>
                    <p className="text-xs text-slate-400">{p.reason}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 mb-1">{p.time}</p>
                  <Badge status={p.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold mb-1">Patient Volume</h3>
          <p className="text-xs text-slate-400 mb-2">Your monthly consultations</p>
          <PatientTrendChart />
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recent Prescriptions</h3>
          <button className="text-xs font-medium text-primary-600 flex items-center gap-1">Manage all <FiArrowRight size={12} /></button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="rounded-xl border border-slate-100 dark:border-white/10 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-white/5 text-primary-600 dark:text-primary-300 flex items-center justify-center"><FiClipboard size={16} /></span>
                <Badge status={rx.status} />
              </div>
              <p className="text-sm font-semibold">{rx.medicine}</p>
              <p className="text-xs text-slate-400">{rx.dosage}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
