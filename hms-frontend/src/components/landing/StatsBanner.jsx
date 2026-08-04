import { motion } from 'framer-motion'
import { FiUserCheck, FiUsers, FiCalendar, FiActivity } from 'react-icons/fi'

const ITEMS = [
  { icon: FiUserCheck, value: '148+', label: 'Specialist Doctors' },
  { icon: FiUsers, value: '9,400+', label: 'Patients Cared For' },
  { icon: FiCalendar, value: '312', label: 'Appointments / Day' },
  { icon: FiActivity, value: '24/7', label: 'Emergency Response' },
]

export default function StatsBanner() {
  return (
    <section className="relative -mt-8">
      <div className="section-container">
        <div className="glass-panel rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {ITEMS.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white mb-3">
                <Icon size={20} />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display">{value}</p>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
