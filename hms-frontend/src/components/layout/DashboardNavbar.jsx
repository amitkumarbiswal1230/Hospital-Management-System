import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiBell, FiSun, FiMoon, FiChevronDown, FiLogOut, FiUser, FiSettings } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { recentActivities } from '../../data/mockData'
import SearchBar from '../ui/SearchBar'

export default function DashboardNavbar({ onMenuClick, title }) {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [search, setSearch] = useState('')

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30 mb-6">
      <div className="glass-panel rounded-2xl px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button onClick={onMenuClick} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10">
            <FiMenu size={20} />
          </button>
          <div>
            <h1 className="font-display font-bold text-lg leading-tight">{title}</h1>
            <p className="text-xs text-slate-400">Welcome back, {user?.name?.split(' ')[0] || 'there'} 👋</p>
          </div>
        </div>

        <SearchBar value={search} onChange={setSearch} placeholder="Search patients, doctors, records…" className="hidden md:block w-80" />

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-300">
            {theme === 'light' ? <FiMoon size={18} /> : <FiSun size={18} />}
          </button>

          <div className="relative">
            <button onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false) }} className="relative p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-300">
              <FiBell size={18} />
              <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-vital" />
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute right-0 mt-2 w-80 glass-panel rounded-2xl p-3 z-40"
                >
                  <p className="px-2 py-1 text-sm font-semibold">Notifications</p>
                  <div className="max-h-72 overflow-y-auto scrollbar-thin">
                    {recentActivities.map((a) => (
                      <div key={a.id} className="px-2 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5">
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-snug">{a.text}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false) }} className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center text-sm font-semibold">
                {user?.avatar || 'U'}
              </span>
              <FiChevronDown size={14} className="text-slate-400 hidden sm:block" />
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute right-0 mt-2 w-56 glass-panel rounded-2xl p-2 z-40"
                >
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-white/10 mb-1">
                    <p className="text-sm font-semibold">{user?.name}</p>
                    <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
                  </div>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-white/5 text-left">
                    <FiUser size={15} /> My Profile
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-white/5 text-left">
                    <FiSettings size={15} /> Settings
                  </button>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 text-left">
                    <FiLogOut size={15} /> Log Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}
