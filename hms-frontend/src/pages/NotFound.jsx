import { Link } from 'react-router-dom'
import { FiActivity, FiArrowLeft } from 'react-icons/fi'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <span className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white mb-6">
        <FiActivity size={28} />
      </span>
      <h1 className="text-5xl font-extrabold font-display mb-3">404</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">
        This page doesn't exist in the record. Let's get you back to somewhere that does.
      </p>
      <Button as={Link} to="/" icon={FiArrowLeft}>Back to Home</Button>
    </div>
  )
}
