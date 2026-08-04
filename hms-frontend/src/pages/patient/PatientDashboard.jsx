import { motion } from 'framer-motion'
import { FiCalendar, FiHeart, FiActivity, FiArrowRight, FiPlus } from 'react-icons/fi'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext'
import { appointmentsToday, prescriptions, medicalHistory } from '../../data/mockData'
import { formatDate } from '../../utils/helpers'

export default function PatientDashboard() {
  const { user } = useAuth()
  const nextAppointment = appointmentsToday[0]

  return (
    <div className="space-y-6">
      {/* Welcome + booking */}
      <div className="grid lg:grid-cols-3 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 rounded-2xl bg-hero-gradient text-white p-7 relative overflow-hidden"
        >
          <div className="absolute -right-10 -bottom-10 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
          <p className="text-sm text-white/70 mb-1">Welcome back,</p>
          <h2 className="text-2xl font-bold mb-4">{user?.name || 'Patient'}</h2>
          <p className="text-white/80 text-sm max-w-md mb-6">
            Your next visit is with {nextAppointment.doctor} ({nextAppointment.dept}) at {nextAppointment.time}.
          </p>
          <Button variant="secondary" size="sm" className="!bg-white !text-primary-700 !border-none" icon={FiPlus}>
            Book New Appointment
          </Button>
        </motion.div>

        <Card>
          <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-white/5 text-primary-600 dark:text-primary-300 flex items-center justify-center mb-4">
            <FiCalendar size={19} />
          </div>
          <p className="text-sm font-semibold mb-1">Upcoming Appointment</p>
          <p className="text-xs text-slate-400 mb-4">{formatDate('2026-08-04')} · {nextAppointment.time}</p>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/5">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white text-xs font-semibold flex items-center justify-center">RM</span>
            <div>
              <p className="text-sm font-medium">{nextAppointment.doctor}</p>
              <p className="text-xs text-slate-400">{nextAppointment.dept}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Health summary */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <FiHeart className="text-vital" />
            <h3 className="font-semibold">Health Summary</h3>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Blood Pressure', value: '118/76 mmHg', status: 'Normal' },
              { label: 'Heart Rate', value: '72 bpm', status: 'Normal' },
              { label: 'BMI', value: '22.4', status: 'Healthy' },
            ].map((v) => (
              <div key={v.label} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/5">
                <div>
                  <p className="text-xs text-slate-400">{v.label}</p>
                  <p className="text-sm font-semibold">{v.value}</p>
                </div>
                <Badge status="Active">{v.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Medical history preview */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2"><FiActivity className="text-primary-500" /> Medical History</h3>
            <button className="text-xs font-medium text-primary-600 flex items-center gap-1">View timeline <FiArrowRight size={12} /></button>
          </div>
          <div className="space-y-3">
            {medicalHistory.slice(0, 3).map((h) => (
              <div key={h.id} className="flex items-start justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5">
                <div>
                  <p className="text-sm font-medium">{h.title}</p>
                  <p className="text-xs text-slate-400">{h.doctor}</p>
                </div>
                <p className="text-xs text-slate-400">{formatDate(h.date)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Prescriptions */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Active Prescriptions</h3>
          <button className="text-xs font-medium text-primary-600 flex items-center gap-1">View all <FiArrowRight size={12} /></button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="rounded-xl border border-slate-100 dark:border-white/10 p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold">{rx.medicine}</p>
                <Badge status={rx.status} />
              </div>
              <p className="text-xs text-slate-400 mb-1">{rx.dosage}</p>
              <p className="text-xs text-slate-400">Prescribed by {rx.doctor}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
