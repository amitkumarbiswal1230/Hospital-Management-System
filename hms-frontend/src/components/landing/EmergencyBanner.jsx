import { motion } from 'framer-motion'
import { FiPhoneCall, FiAlertTriangle } from 'react-icons/fi'
import Button from '../ui/Button'

export default function EmergencyBanner() {
  return (
    <section className="py-6">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 to-primary-900 text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="absolute -right-10 -top-10 w-56 h-56 bg-vital/20 rounded-full blur-3xl" />
          <div className="flex items-center gap-4 relative">
            <span className="w-14 h-14 rounded-2xl bg-vital/20 text-vital flex items-center justify-center shrink-0">
              <FiAlertTriangle size={26} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60 mb-1">24/7 Emergency Line</p>
              <h3 className="text-xl sm:text-2xl font-bold">Medical emergency? We're one call away.</h3>
            </div>
          </div>
          <Button variant="primary" size="lg" icon={FiPhoneCall} className="relative !bg-vital !from-vital !to-vital shrink-0">
            Call +1 (800) 555-0199
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
