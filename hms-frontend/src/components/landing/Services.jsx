import { FiCalendar, FiFileText, FiActivity, FiVideo, FiShield, FiPieChart } from 'react-icons/fi'
import Card from '../ui/Card'

const SERVICES = [
  { icon: FiCalendar, title: 'Smart Appointment Booking', desc: 'Book, reschedule or cancel visits in seconds with real-time doctor availability.' },
  { icon: FiFileText, title: 'Unified Medical Records', desc: 'Every prescription, lab result and visit note lives in one lifelong patient record.' },
  { icon: FiVideo, title: 'Telemedicine Consultations', desc: 'Secure video visits for follow-ups, second opinions and routine check-ins.' },
  { icon: FiActivity, title: 'Real-Time Vitals Monitoring', desc: 'Connected devices stream vitals straight into the doctor dashboard.' },
  { icon: FiShield, title: 'Insurance & Billing', desc: 'Transparent, itemized billing with direct insurance provider coordination.' },
  { icon: FiPieChart, title: 'Operational Analytics', desc: 'Live dashboards for occupancy, revenue and department performance.' },
]

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow justify-center mb-4">What we offer</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Every service, one platform</h2>
          <p className="text-slate-500 dark:text-slate-400">
            From the first booking to long-term care, MediCore keeps every step connected and visible.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc }, i) => (
            <Card key={title} delay={i * 0.08}>
              <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-white/5 text-primary-600 dark:text-primary-300 flex items-center justify-center mb-5">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
