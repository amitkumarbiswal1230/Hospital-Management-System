import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import Button from '../ui/Button'

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden bg-hero-gradient p-12 sm:p-16 text-center text-white"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_35%)]" />
          <h2 className="relative text-3xl sm:text-4xl font-bold mb-4">Ready to experience connected care?</h2>
          <p className="relative text-white/80 max-w-xl mx-auto mb-8">
            Create your patient account in minutes and get access to appointments, prescriptions and records in one place.
          </p>
          <div className="relative flex flex-wrap justify-center gap-4">
            <Button as={Link} to="/register" variant="secondary" size="lg" className="!bg-white !text-primary-700 !border-none" icon={FiArrowRight} iconPosition="right">
              Create Free Account
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
