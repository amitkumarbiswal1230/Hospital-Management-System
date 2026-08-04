import { motion } from 'framer-motion'
import { FiStar, FiArrowRight } from 'react-icons/fi'
import StatCard from '../../components/ui/StatCard'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import RevenueChart from '../../components/charts/RevenueChart'
import DepartmentPie from '../../components/charts/DepartmentPie'
import { stats, recentActivities, appointmentsToday, doctors } from '../../data/mockData'

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 0.06} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Revenue Overview</h3>
              <p className="text-xs text-slate-400">Monthly revenue across all departments</p>
            </div>
          </div>
          <RevenueChart />
        </Card>
        <Card>
          <h3 className="font-semibold mb-1">Department Load</h3>
          <p className="text-xs text-slate-400 mb-2">Share of active patients</p>
          <DepartmentPie />
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Appointment overview */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Today's Appointments</h3>
            <button className="text-xs font-medium text-primary-600 flex items-center gap-1">View all <FiArrowRight size={12} /></button>
          </div>
          <div className="space-y-3">
            {appointmentsToday.map((a) => (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white text-xs font-semibold flex items-center justify-center">
                    {a.patient.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{a.patient}</p>
                    <p className="text-xs text-slate-400">{a.doctor} · {a.dept}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 mb-1">{a.time}</p>
                  <Badge status={a.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent activities */}
        <Card>
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex gap-3">
                <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${act.type === 'success' ? 'bg-accent-500' : act.type === 'warning' ? 'bg-amber-400' : 'bg-primary-500'}`} />
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-snug">{act.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Doctor performance */}
      <Card>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold">Doctor Performance</h3>
          <button className="text-xs font-medium text-primary-600 flex items-center gap-1">View all <FiArrowRight size={12} /></button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.slice(0, 3).map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-slate-100 dark:border-white/10 p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center text-sm font-semibold">
                  {doc.avatar}
                </span>
                <div>
                  <p className="text-sm font-semibold">{doc.name}</p>
                  <p className="text-xs text-slate-400">{doc.specialty}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1"><FiStar className="text-amber-400" size={13} fill="currentColor" /> {doc.rating}</span>
                <span>{doc.patients.toLocaleString()} patients</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  )
}
