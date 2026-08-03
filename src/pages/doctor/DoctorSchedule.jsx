import { useState } from 'react'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { appointmentsToday } from '../../data/mockData'

// Simple week-view calendar built from mock data — no external calendar lib
// needed, keeps the bundle light while still feeling like a real scheduler.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function DoctorSchedule() {
  const [activeDay, setActiveDay] = useState('Wed')

  return (
    <Card>
      <h2 className="font-semibold text-lg mb-5">Weekly Schedule</h2>
      <div className="grid grid-cols-7 gap-2 mb-6">
        {DAYS.map((d, i) => (
          <button
            key={d}
            onClick={() => setActiveDay(d)}
            className={`rounded-xl py-3 text-center transition-colors ${activeDay === d ? 'bg-gradient-to-br from-primary-600 to-primary-500 text-white shadow-glow' : 'bg-slate-50 dark:bg-white/5 text-slate-500 hover:bg-slate-100'}`}
          >
            <p className="text-xs font-medium">{d}</p>
            <p className="text-lg font-bold">{28 + i}</p>
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {appointmentsToday.map((a) => (
          <div key={a.id} className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 dark:border-white/10">
            <div className="w-16 text-center shrink-0">
              <p className="text-xs font-semibold text-primary-600">{a.time}</p>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{a.patient}</p>
              <p className="text-xs text-slate-400">{a.dept} consultation</p>
            </div>
            <Badge status={a.status} />
          </div>
        ))}
      </div>
    </Card>
  )
}
