import Hero from '../../components/landing/Hero'
import StatsBanner from '../../components/landing/StatsBanner'
import Services from '../../components/landing/Services'
import Departments from '../../components/landing/Departments'
import DoctorShowcase from '../../components/landing/DoctorShowcase'
import WhyChooseUs from '../../components/landing/WhyChooseUs'
import Testimonials from '../../components/landing/Testimonials'
import EmergencyBanner from '../../components/landing/EmergencyBanner'
import CTASection from '../../components/landing/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBanner />
      <Services />
      <Departments />
      <DoctorShowcase />
      <WhyChooseUs />
      <Testimonials />
      <EmergencyBanner />
      <CTASection />
    </>
  )
}
