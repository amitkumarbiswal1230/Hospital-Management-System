import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiActivity, FiArrowRight } from 'react-icons/fi'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const ROLES = [
  { key: 'admin', label: 'Admin' },
  { key: 'doctor', label: 'Doctor' },
  { key: 'patient', label: 'Patient' },
]

export default function Login() {
  const [role, setRole] = useState('patient')
  const [form, setForm] = useState({ email: '', password: '' })
  const { login } = useAuth()
  const { push } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo flow: any credentials sign you in as the selected role.
    // Wire this to authApi.login() in src/services/api.js for a real backend.
    const profile = login(role)
    push(`Welcome back, ${profile.name.split(' ')[0]}!`, 'success')
    navigate(`/${role}`)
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
        <h1 className="text-2xl font-bold text-center mb-1">Welcome back</h1>
        <p className="text-sm text-slate-400 text-center mb-6">Sign in to access your dashboard</p>

        <div className="flex gap-2 mb-6 p-1 rounded-xl bg-slate-100 dark:bg-white/5">
          {ROLES.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setRole(r.key)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${role === r.key ? 'bg-white dark:bg-slate-800 shadow text-primary-700 dark:text-white' : 'text-slate-500'}`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input-field pl-10"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-500">
              <input type="checkbox" className="rounded" /> Remember me
            </label>
            <a href="#" className="text-primary-600 font-medium">Forgot password?</a>
          </div>
          <Button type="submit" variant="primary" className="w-full" icon={FiArrowRight} iconPosition="right">
            Sign In as {ROLES.find((r) => r.key === role).label}
          </Button>
        </form>

        <p className="text-sm text-center text-slate-400 mt-6">
          Don't have an account? <Link to="/register" className="text-primary-600 font-medium">Create one</Link>
        </p>
      </motion.div>
    </div>
  )
}
