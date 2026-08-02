import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { doctors } from '../../data/mockData'

export default function DoctorShowcase() {
  return (
    <section id="doctors" className="py-24">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow justify-center mb-4">Our Specialists</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Meet the doctors behind the care</h2>
          <p className="text-slate-500 dark:text-slate-400">
            Fellowship-trained physicians, each with a decade or more of hands-on clinical practice.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="card-surface text-center relative overflow-hidden"
            >
              <span className={`absolute top-4 right-4 text-xs font-semibold px-2.5 py-1 rounded-full ${doc.available ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-300' : 'bg-slate-100 text-slate-500 dark:bg-white/10'}`}>
                {doc.available ? 'Available' : 'Booked'}
              </span>
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center text-xl font-bold mb-4">
                {doc.avatar}
              </div>
              <h3 className="font-semibold text-lg">{doc.name}</h3>
              <p className="text-sm text-primary-600 dark:text-primary-300 mb-3">{doc.specialty}</p>
              <div className="flex items-center justify-center gap-1 text-amber-400 mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FiStar key={idx} size={14} fill={idx < Math.round(doc.rating) ? 'currentColor' : 'none'} />
                ))}
                <span className="text-xs text-slate-400 ml-1">{doc.rating}</span>
              </div>
              <div className="flex justify-around text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-white/10 pt-4">
                <div><p className="font-semibold text-slate-700 dark:text-slate-200">{doc.experience}yrs</p>Experience</div>
                <div><p className="font-semibold text-slate-700 dark:text-slate-200">{doc.patients.toLocaleString()}</p>Patients</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
