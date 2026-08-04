import { motion } from 'framer-motion'
import { classNames } from '../../utils/helpers'

// Glassmorphism card shell — the base building block for stat cards,
// dashboard panels, doctor cards, testimonials etc.
export default function Card({ children, className = '', hover = true, delay = 0, as: Component = motion.div, ...props }) {
  return (
    <Component
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
      className={classNames(
        'card-surface',
        hover && 'transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
