// Centralized mock/demo data — replace with API calls from src/services/api.js
// once a backend is wired up. Keeping this in one place makes that swap trivial.

export const stats = [
  { label: 'Total Doctors', value: 148, change: '+12%', icon: 'doctor' },
  { label: 'Total Patients', value: 9420, change: '+8.4%', icon: 'patient' },
  { label: 'Appointments Today', value: 312, change: '+5.1%', icon: 'calendar' },
  { label: 'Monthly Revenue', value: 486200, change: '+18.2%', icon: 'revenue', isCurrency: true },
]

export const revenueTrend = [
  { month: 'Jan', revenue: 32000, patients: 620 },
  { month: 'Feb', revenue: 29800, patients: 590 },
  { month: 'Mar', revenue: 38200, patients: 710 },
  { month: 'Apr', revenue: 41500, patients: 745 },
  { month: 'May', revenue: 39800, patients: 730 },
  { month: 'Jun', revenue: 46200, patients: 810 },
  { month: 'Jul', revenue: 48600, patients: 862 },
]

export const departmentLoad = [
  { name: 'Cardiology', value: 28 },
  { name: 'Neurology', value: 18 },
  { name: 'Orthopedics', value: 22 },
  { name: 'Pediatrics', value: 16 },
  { name: 'Dermatology', value: 9 },
  { name: 'Oncology', value: 7 },
]

export const departments = [
  { id: 1, name: 'Cardiology', icon: 'heart', doctors: 18, desc: 'Comprehensive heart care from diagnostics to advanced surgery.' },
  { id: 2, name: 'Neurology', icon: 'brain', doctors: 12, desc: 'Expert treatment for brain, spine and nervous system disorders.' },
  { id: 3, name: 'Orthopedics', icon: 'bone', doctors: 15, desc: 'Joint, bone and sports injury care with modern rehab facilities.' },
  { id: 4, name: 'Pediatrics', icon: 'baby', doctors: 10, desc: 'Compassionate, child-friendly care from infancy through teens.' },
  { id: 5, name: 'Dermatology', icon: 'skin', doctors: 8, desc: 'Skin, hair and nail treatments using the latest technology.' },
  { id: 6, name: 'Oncology', icon: 'ribbon', doctors: 9, desc: 'Multidisciplinary cancer care, screening and support programs.' },
  { id: 7, name: 'Ophthalmology', icon: 'eye', doctors: 7, desc: 'Complete eye examinations, surgery and vision correction.' },
  { id: 8, name: 'Emergency', icon: 'siren', doctors: 22, desc: '24/7 trauma and emergency response with rapid triage.' },
]

export const doctors = [
  { id: 'D-101', name: 'Dr. Rohan Mehta', specialty: 'Cardiology', experience: 14, rating: 4.9, patients: 2400, avatar: 'RM', available: true },
  { id: 'D-102', name: 'Dr. Aisha Khan', specialty: 'Neurology', experience: 11, rating: 4.8, patients: 1980, avatar: 'AK', available: true },
  { id: 'D-103', name: 'Dr. Leon Park', specialty: 'Orthopedics', experience: 9, rating: 4.7, patients: 1650, avatar: 'LP', available: false },
  { id: 'D-104', name: 'Dr. Meera Iyer', specialty: 'Pediatrics', experience: 13, rating: 4.9, patients: 3100, avatar: 'MI', available: true },
  { id: 'D-105', name: 'Dr. Carlos Ruiz', specialty: 'Dermatology', experience: 7, rating: 4.6, patients: 1120, avatar: 'CR', available: true },
  { id: 'D-106', name: 'Dr. Fatima Noor', specialty: 'Oncology', experience: 16, rating: 5.0, patients: 2760, avatar: 'FN', available: false },
]

export const testimonials = [
  { id: 1, name: 'Wei Chen', role: 'Cardiac Care Patient', quote: 'The care coordination between my cardiologist and the nursing team made a stressful diagnosis feel manageable from day one.', rating: 5 },
  { id: 2, name: 'Grace Odum', role: 'Maternity Patient', quote: 'Booking, reports and prescriptions were all in one dashboard — I never had to call the front desk for updates.', rating: 5 },
  { id: 3, name: 'Marcus Bell', role: 'Orthopedic Patient', quote: 'Recovery tracking after my surgery was transparent and the doctor dashboard kept my physio plan perfectly in sync.', rating: 4 },
]

export const whyChooseUs = [
  { title: 'Board-Certified Specialists', desc: 'Every department is led by fellowship-trained physicians with a decade-plus of practice.', icon: 'shield' },
  { title: 'Round-the-Clock Emergency Care', desc: 'A dedicated trauma unit and rapid-response ambulance fleet, active every hour of the year.', icon: 'clock' },
  { title: 'Integrated Digital Records', desc: 'One unified record follows you across every department, so no history is ever repeated or lost.', icon: 'database' },
  { title: 'Transparent Pricing', desc: 'Itemized estimates before every procedure, with insurance coordination handled in-house.', icon: 'tag' },
]

export const recentActivities = [
  { id: 1, text: 'Dr. Aisha Khan completed a neurology consultation for P-3391', time: '6 min ago', type: 'success' },
  { id: 2, text: 'New patient Sarah Williams registered via the patient portal', time: '22 min ago', type: 'info' },
  { id: 3, text: 'Lab results uploaded for patient P-3287 (Complete Blood Count)', time: '48 min ago', type: 'info' },
  { id: 4, text: 'Appointment with Dr. Leon Park rescheduled to Aug 4, 10:30 AM', time: '1 hr ago', type: 'warning' },
  { id: 5, text: 'Invoice #INV-2298 marked as paid — ₹4,200', time: '2 hr ago', type: 'success' },
]

export const appointmentsToday = [
  { id: 'AP-501', patient: 'Sarah Williams', doctor: 'Dr. Rohan Mehta', dept: 'Cardiology', time: '09:00 AM', status: 'Confirmed' },
  { id: 'AP-502', patient: 'James Carter', doctor: 'Dr. Aisha Khan', dept: 'Neurology', time: '09:45 AM', status: 'Waiting' },
  { id: 'AP-503', patient: 'Nina Patel', doctor: 'Dr. Meera Iyer', dept: 'Pediatrics', time: '10:15 AM', status: 'Confirmed' },
  { id: 'AP-504', patient: 'Omar Farouk', doctor: 'Dr. Leon Park', dept: 'Orthopedics', time: '11:00 AM', status: 'Cancelled' },
  { id: 'AP-505', patient: 'Ling Zhao', doctor: 'Dr. Carlos Ruiz', dept: 'Dermatology', time: '11:30 AM', status: 'Confirmed' },
]

export const medicalHistory = [
  { id: 1, date: '2026-06-12', title: 'Annual Physical Examination', doctor: 'Dr. Rohan Mehta', notes: 'Vitals normal. Recommended continued cardio routine.' },
  { id: 2, date: '2026-03-02', title: 'Blood Panel & Lipid Profile', doctor: 'Lab Services', notes: 'Cholesterol slightly elevated; dietary adjustment advised.' },
  { id: 3, date: '2025-11-18', title: 'Flu Vaccination', doctor: 'Dr. Meera Iyer', notes: 'Seasonal influenza vaccine administered, no reaction.' },
  { id: 4, date: '2025-08-27', title: 'Dermatology Consultation', doctor: 'Dr. Carlos Ruiz', notes: 'Mild eczema — prescribed topical treatment.' },
]

export const prescriptions = [
  { id: 'RX-771', medicine: 'Atorvastatin 10mg', dosage: '1 tablet nightly', doctor: 'Dr. Rohan Mehta', date: '2026-06-12', status: 'Active' },
  { id: 'RX-762', medicine: 'Cetirizine 10mg', dosage: 'As needed', doctor: 'Dr. Carlos Ruiz', date: '2025-08-27', status: 'Completed' },
  { id: 'RX-745', medicine: 'Vitamin D3 60,000 IU', dosage: 'Weekly, 8 weeks', doctor: 'Dr. Meera Iyer', date: '2025-11-18', status: 'Completed' },
]

export const patientQueue = [
  { id: 'P-3391', name: 'James Carter', age: 34, reason: 'Follow-up — chest discomfort', time: '09:45 AM', status: 'Waiting' },
  { id: 'P-3287', name: 'Ling Zhao', age: 28, reason: 'Skin allergy review', time: '11:30 AM', status: 'Waiting' },
  { id: 'P-3212', name: 'Nina Patel', age: 6, reason: 'Routine vaccination', time: '10:15 AM', status: 'In Room' },
  { id: 'P-3105', name: 'Omar Farouk', age: 45, reason: 'Post-surgery checkup', time: '11:00 AM', status: 'Cancelled' },
]
