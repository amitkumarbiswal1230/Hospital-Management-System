import { FiHeart, FiActivity, FiUsers, FiSun, FiZap, FiShield, FiEye, FiAlertCircle, FiArrowRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { departments } from '../../data/mockData'

const ICONS = {
  heart: FiHeart, brain: FiActivity, bone: FiZap, baby: FiUsers,
  skin: FiSun, ribbon: FiShield, eye: FiEye, siren: FiAlertCircle,
}

export default function Departments() {
  return (
    <section id="departments" className="py-24 bg-white/40 dark:bg-white/[0.02]">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow justify-center mb-4">Departments</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Specialized care, under one roof</h2>
          <p className="text-slate-500 dark:text-slate-400">
            Eight dedicated departments, each staffed by specialists and equipped for both routine and complex cases.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {departments.map((dept, i) => {
            const Icon = ICONS[dept.icon] || FiHeart
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group card-surface hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold mb-1.5">{dept.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{dept.desc}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-primary-600 dark:text-primary-300 font-medium">{dept.doctors} specialists</span>
                  <FiArrowRight className="text-slate-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
