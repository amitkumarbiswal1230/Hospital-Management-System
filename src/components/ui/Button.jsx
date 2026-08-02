import { motion } from 'framer-motion'
import { classNames } from '../../utils/helpers'

// Single Button primitive with variant + size props — used everywhere
// instead of raw <button> tags so styling stays consistent app-wide.
const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  danger: 'inline-flex items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-3 font-semibold text-white shadow-md hover:bg-red-600 transition-colors',
}

const SIZES = {
  sm: 'text-sm !px-4 !py-2',
  md: '',
  lg: 'text-base !px-8 !py-3.5',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  as: Component,
  ...props
}) {
  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={18} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={18} />}
    </>
  )

  // Default case (plain button) gets the motion tap animation. When a custom
  // `as` component is passed (e.g. React Router's Link), render it directly —
  // framer-motion props aren't valid DOM/Link attributes.
  if (!Component) {
    return (
      <motion.button
        whileTap={{ scale: 0.97 }}
        className={classNames(VARIANTS[variant], SIZES[size], className)}
        {...props}
      >
        {content}
      </motion.button>
    )
  }

  return (
    <Component className={classNames(VARIANTS[variant], SIZES[size], className)} {...props}>
      {content}
    </Component>
  )
}
