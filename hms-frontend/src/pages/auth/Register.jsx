import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock, FiActivity, FiArrowRight } from 'react-icons/fi'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const { login } = useAuth()
  const { push } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    login('patient')
    push('Account created — welcome to MediCore!', 'success')
    navigate('/patient')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-[0.06] dark:opacity-[0.12]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-panel rounded-3xl p-8 sm:p-10 w-full max-w-md relative"
      >
        <div className="flex items-center gap-2 font-display font-bold text-xl mb-8 justify-center">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white">
            <FiActivity size={20} />
          </span>
          MediCore
        </div>
        <h1 className="text-2xl font-bold text-center mb-1">Create your account</h1>
        <p className="text-sm text-slate-400 text-center mb-6">Book appointments and manage your care in one place</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              required
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field pl-10"
            />
          </div>
          <div className="relative">
            <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="email"
              required
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field pl-10"
            />
          </div>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="password"
              required
              placeholder="Create a password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input-field pl-10"
            />
          </div>
          <label className="flex items-start gap-2 text-xs text-slate-400">
            <input type="checkbox" required className="mt-0.5 rounded" />
            I agree to the Terms of Service and Privacy Policy
          </label>
          <Button type="submit" variant="primary" className="w-full" icon={FiArrowRight} iconPosition="right">
            Create Account
          </Button>
        </form>

        <p className="text-sm text-center text-slate-400 mt-6">
          Already have an account? <Link to="/login" className="text-primary-600 font-medium">Sign in</Link>
        </p>
      </motion.div>
    </div>
  )
}
