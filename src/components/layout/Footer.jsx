import { Link } from 'react-router-dom'
import { FiActivity, FiPhone, FiMail, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'

const COLUMNS = [
  {
    title: 'Platform',
    links: ['Admin Dashboard', 'Doctor Portal', 'Patient Portal', 'Appointment Booking'],
  },
  {
    title: 'Departments',
    links: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Contact'],
  },
]

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-slate-100 dark:border-white/10 bg-white/60 dark:bg-slate-950/60">
      <div className="section-container py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg mb-4">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white">
              <FiActivity size={18} />
            </span>
            MediCore
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-5">
            A unified hospital management platform connecting administrators, doctors and patients on one secure, modern record system.
          </p>
          <div className="flex gap-3 text-slate-400">
            {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full flex items-center justify-center border border-slate-200 dark:border-white/10 hover:text-primary-600 hover:border-primary-300 transition-colors">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold text-slate-800 dark:text-white mb-4 text-sm">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-semibold text-slate-800 dark:text-white mb-4 text-sm">Emergency</h4>
          <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
            <li className="flex items-center gap-2"><FiPhone size={14} className="text-vital" /> +1 (800) 555-0199</li>
            <li className="flex items-center gap-2"><FiMail size={14} className="text-primary-500" /> care@medicore.com</li>
            <li className="flex items-center gap-2"><FiMapPin size={14} className="text-primary-500" /> 24 Wellness Ave, Springfield</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 dark:border-white/10 py-6">
        <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} MediCore Hospital Management System. Built for academic demonstration.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary-600">Privacy Policy</a>
            <a href="#" className="hover:text-primary-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
