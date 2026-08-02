import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiGrid, FiUsers, FiCalendar, FiFileText, FiActivity, FiSettings,
  FiUserCheck, FiClipboard, FiPieChart, FiX, FiHeart
} from 'react-icons/fi'
import { classNames } from '../../utils/helpers'

// Sidebar link sets per role — dashboards share one Sidebar component,
// so a role's navigation lives in one place.
const NAV_BY_ROLE = {
  admin: [
    { to: '/admin', label: 'Overview', icon: FiGrid, end: true },
    { to: '/admin/doctors', label: 'Doctors', icon: FiUserCheck },
    { to: '/admin/patients', label: 'Patients', icon: FiUsers },
    { to: '/admin/appointments', label: 'Appointments', icon: FiCalendar },
    { to: '/admin/reports', label: 'Reports', icon: FiPieChart },
    { to: '/admin/settings', label: 'Settings', icon: FiSettings },
  ],
  doctor: [
    { to: '/doctor', label: 'Overview', icon: FiGrid, end: true },
    { to: '/doctor/patients', label: 'My Patients', icon: FiUsers },
    { to: '/doctor/schedule', label: 'Schedule', icon: FiCalendar },
    { to: '/doctor/prescriptions', label: 'Prescriptions', icon: FiClipboard },
    { to: '/doctor/records', label: 'Medical Records', icon: FiFileText },
  ],
  patient: [
    { to: '/patient', label: 'Overview', icon: FiGrid, end: true },
    { to: '/patient/appointments', label: 'Appointments', icon: FiCalendar },
    { to: '/patient/history', label: 'Medical History', icon: FiFileText },
    { to: '/patient/prescriptions', label: 'Prescriptions', icon: FiClipboard },
    { to: '/patient/health', label: 'Health Summary', icon: FiHeart },
  ],
}

export default function Sidebar({ role = 'patient', open, onClose }) {
  const links = NAV_BY_ROLE[role] || NAV_BY_ROLE.patient

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden" onClick={onClose} />
      )}

      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        className="fixed lg:sticky top-0 left-0 h-screen w-72 z-50 lg:z-10 lg:translate-x-0 lg:!transform-none"
      >
        <div className="glass-panel h-full lg:h-[calc(100vh-1.5rem)] lg:my-3 lg:ml-3 rounded-none lg:rounded-2xl flex flex-col p-5">
          <div className="flex items-center justify-between mb-8 px-1">
            <div className="flex items-center gap-2 font-display font-bold text-lg">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white">
                <FiActivity size={18} />
              </span>
              MediCore
            </div>
            <button onClick={onClose} className="lg:hidden p-2 text-slate-400">
              <FiX size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-1.5 overflow-y-auto scrollbar-thin">
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              {role} Panel
            </p>
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  classNames(
                    'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-glow'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-primary-50 dark:hover:bg-white/5 hover:text-primary-700 dark:hover:text-white'
                  )
                }
              >
                <Icon size={17} />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide opacity-80 mb-1">Need help?</p>
            <p className="text-sm font-medium leading-snug">Reach the support desk anytime at ext. 4040.</p>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
