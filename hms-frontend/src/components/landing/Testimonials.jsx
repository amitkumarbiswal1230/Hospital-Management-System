import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { testimonials } from '../../data/mockData'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white/40 dark:bg-white/[0.02]">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow justify-center mb-4">Patient Voices</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Stories from people we've cared for</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card-surface"
            >
              <div className="flex gap-1 text-amber-400 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FiStar key={idx} size={14} fill={idx < t.rating ? 'currentColor' : 'none'} />
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">“{t.quote}”</p>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center text-xs font-semibold">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </span>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
