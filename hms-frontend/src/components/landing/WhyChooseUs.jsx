import { motion } from 'framer-motion'
import { FiShield, FiClock, FiDatabase, FiTag } from 'react-icons/fi'
import { whyChooseUs } from '../../data/mockData'

const ICONS = { shield: FiShield, clock: FiClock, database: FiDatabase, tag: FiTag }

export default function WhyChooseUs() {
  return (
    <section className="py-24">
      <div className="section-container grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="eyebrow mb-4">Why MediCore</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Built for trust, designed for speed</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            We combined clinical rigor with modern software design — so care teams move faster
            without ever losing the human, careful side of medicine.
          </p>
          <div className="space-y-5">
            {whyChooseUs.map((item, i) => {
              const Icon = ICONS[item.icon]
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex gap-4"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-primary-50 dark:bg-white/5 text-primary-600 dark:text-primary-300 flex items-center justify-center">
                    <Icon size={19} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-3xl p-8 relative"
        >
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '99.98%', label: 'Platform Uptime' },
              { value: '4.9/5', label: 'Patient Satisfaction' },
              { value: '<6min', label: 'Avg. Response Time' },
              { value: '40+', label: 'Partner Networks' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/70 dark:bg-white/5 p-5 text-center">
                <p className="text-2xl font-extrabold font-display text-gradient">{s.value}</p>
                <p className="text-xs text-slate-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
