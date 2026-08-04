import { motion } from 'framer-motion'
import { FiArrowRight, FiPlayCircle, FiShield, FiUsers, FiActivity } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'

// The hero's signature is a live-looking ECG waveform threading through the
// headline — the one recurring visual motif tying the whole product together.
export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-[0.06] dark:opacity-[0.12]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-300/30 blur-3xl animate-float" />
      <div className="absolute top-40 -left-32 w-80 h-80 rounded-full bg-accent-300/30 blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="section-container relative grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="eyebrow mb-5">
            <FiActivity size={14} /> Trusted by 40+ care networks
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] mb-6">
            Healthcare, run on <span className="text-gradient">one connected</span> record.
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mb-8 leading-relaxed">
            MediCore brings admins, doctors and patients onto a single platform — real-time scheduling,
            unified medical records and analytics that keep every department in sync.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <Button as={Link} to="/register" variant="primary" size="lg" icon={FiArrowRight} iconPosition="right">
              Book an Appointment
            </Button>
            <Button variant="secondary" size="lg" icon={FiPlayCircle}>
              Watch Demo
            </Button>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex -space-x-3">
              {['RM', 'AK', 'MI', 'CR'].map((initials) => (
                <span key={initials} className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white dark:ring-slate-900">
                  {initials}
                </span>
              ))}
            </div>
            <div className="text-sm">
              <p className="font-semibold text-slate-700 dark:text-slate-200">148+ specialists</p>
              <p className="text-slate-400">across 8 departments</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
            <svg viewBox="0 0 400 120" className="w-full h-24 mb-4">
              <path
                d="M0 60 H120 L140 15 L165 105 L185 60 H260 L275 30 L295 90 L310 60 H400"
                stroke="#1f81f7" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="900" className="animate-pulse-line"
              />
            </svg>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: FiUsers, label: 'Patients Today', value: '312' },
                { icon: FiShield, label: 'Uptime SLA', value: '99.98%' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-white/70 dark:bg-white/5 p-4">
                  <Icon className="text-primary-500 mb-2" size={20} />
                  <p className="text-2xl font-bold font-display">{value}</p>
                  <p className="text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-white/70 dark:bg-white/5 p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Dr. Rohan Mehta</p>
                <p className="text-xs text-slate-400">Cardiology · Available now</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-accent-500 animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
