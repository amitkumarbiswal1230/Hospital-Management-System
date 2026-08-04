require('dotenv').config()
const mongoose = require('mongoose')
const connectDB = require('../config/db')

const User = require('../models/User')
const Doctor = require('../models/Doctor')
const Patient = require('../models/Patient')
const Department = require('../models/Department')
const Appointment = require('../models/Appointment')
const MedicalRecord = require('../models/MedicalRecord')
const Prescription = require('../models/Prescription')
const Notification = require('../models/Notification')

// Demo/fictional data only — suitable for a college project demonstration.
const DEPARTMENTS = [
  { name: 'Cardiology', icon: 'heart', description: 'Comprehensive heart care from diagnostics to advanced surgery.' },
  { name: 'Neurology', icon: 'brain', description: 'Expert treatment for brain, spine and nervous system disorders.' },
  { name: 'Orthopedics', icon: 'bone', description: 'Joint, bone and sports injury care with modern rehab facilities.' },
  { name: 'Pediatrics', icon: 'baby', description: 'Compassionate, child-friendly care from infancy through teens.' },
  { name: 'Dermatology', icon: 'skin', description: 'Skin, hair and nail treatments using the latest technology.' },
]

const DOCTORS = [
  { name: 'Dr. Rohan Mehta', email: 'rohan.mehta@medicore.com', specialty: 'Cardiology', experience: 14, rating: 4.9, fee: 800 },
  { name: 'Dr. Aisha Khan', email: 'aisha.khan@medicore.com', specialty: 'Neurology', experience: 11, rating: 4.8, fee: 700 },
  { name: 'Dr. Leon Park', email: 'leon.park@medicore.com', specialty: 'Orthopedics', experience: 9, rating: 4.7, fee: 650 },
  { name: 'Dr. Meera Iyer', email: 'meera.iyer@medicore.com', specialty: 'Pediatrics', experience: 13, rating: 4.9, fee: 500 },
  { name: 'Dr. Carlos Ruiz', email: 'carlos.ruiz@medicore.com', specialty: 'Dermatology', experience: 7, rating: 4.6, fee: 550 },
]

const FIRST_NAMES = ['James', 'Nina', 'Omar', 'Ling', 'Sarah', 'Wei', 'Grace', 'Marcus', 'Fatima', 'Carlos', 'Priya', 'Ivan', 'Zara', 'Tomas', 'Aiko', 'Noah', 'Leila', 'Diego', 'Amara', 'Felix']
const LAST_NAMES = ['Carter', 'Patel', 'Farouk', 'Zhao', 'Williams', 'Chen', 'Odum', 'Bell', 'Noor', 'Ruiz', 'Sharma', 'Petrov', 'Ahmed', 'Silva', 'Tanaka', 'Brown', 'Hassan', 'Cruz', 'Okafor', 'Novak']
const REASONS = ['Follow-up consultation', 'Routine checkup', 'Chest discomfort', 'Skin allergy review', 'Post-surgery review', 'Vaccination', 'Persistent headache', 'Joint pain assessment']

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const randItem = (arr) => arr[randInt(0, arr.length - 1)]
const initials = (name) => name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()

const seed = async () => {
  await connectDB()

  console.log('Clearing existing collections...')
  await Promise.all([
    User.deleteMany(), Doctor.deleteMany(), Patient.deleteMany(), Department.deleteMany(),
    Appointment.deleteMany(), MedicalRecord.deleteMany(), Prescription.deleteMany(), Notification.deleteMany(),
  ])

  console.log('Seeding departments...')
  const departments = await Department.insertMany(DEPARTMENTS)
  const deptByName = Object.fromEntries(departments.map((d) => [d.name, d]))

  console.log('Seeding admin...')
  const admin = await User.create({
    name: 'Ariana Kapoor', email: 'admin@medicore.com', password: 'password123', role: 'admin', avatar: 'AK',
  })

  console.log('Seeding doctors...')
  const doctors = []
  for (const d of DOCTORS) {
    const user = await User.create({ name: d.name, email: d.email, password: 'password123', role: 'doctor', avatar: initials(d.name) })
    const doctor = await Doctor.create({
      userId: user._id,
      department: deptByName[d.specialty]._id,
      specialty: d.specialty,
      qualification: 'MBBS, MD',
      experience: d.experience,
      consultationFee: d.fee,
      rating: d.rating,
      bio: `${d.name} is a board-certified specialist in ${d.specialty} with ${d.experience} years of clinical practice.`,
      isAvailable: Math.random() > 0.3,
    })
    doctors.push(doctor)
  }

  console.log('Seeding 20 patients...')
  const patients = []
  // Guarantee a login-ready demo patient matching the frontend's DEMO_USERS.
  const demoPatientUser = await User.create({ name: 'Sarah Williams', email: 'patient@medicore.com', password: 'password123', role: 'patient', avatar: 'SW' })
  patients.push(await Patient.create({
    userId: demoPatientUser._id, age: 29, gender: 'Female', bloodGroup: 'O+',
    address: '24 Wellness Ave, Springfield',
  }))

  for (let i = 0; i < 19; i++) {
    const name = `${randItem(FIRST_NAMES)} ${randItem(LAST_NAMES)}`
    const email = `${name.toLowerCase().replace(/\s+/g, '.')}${i}@example.com`
    const user = await User.create({ name, email, password: 'password123', role: 'patient', avatar: initials(name) })
    const patient = await Patient.create({
      userId: user._id, age: randInt(4, 72), gender: randItem(['Male', 'Female']), bloodGroup: randItem(['A+', 'B+', 'O+', 'AB+', 'O-']),
    })
    patients.push(patient)
  }

  console.log('Seeding 30+ appointments, medical records, and prescriptions...')
  const statuses = ['pending', 'confirmed', 'completed', 'cancelled']
  const times = ['09:00 AM', '09:45 AM', '10:15 AM', '11:00 AM', '11:30 AM', '02:00 PM', '02:45 PM', '03:30 PM']

  for (let i = 0; i < 36; i++) {
    const doctor = randItem(doctors)
    const patient = randItem(patients)
    const dayOffset = randInt(-20, 10) // mix of past (history) and future (upcoming) appointments
    const date = new Date()
    date.setDate(date.getDate() + dayOffset)
    date.setHours(0, 0, 0, 0)
    const status = dayOffset < 0 ? randItem(['completed', 'cancelled']) : randItem(statuses)

    const appointment = await Appointment.create({
      patient: patient._id,
      doctor: doctor._id,
      department: doctor.department,
      date,
      time: randItem(times),
      reason: randItem(REASONS),
      status,
      fee: doctor.consultationFee,
    })

    // Attach a medical record + prescription to completed visits, so the
    // dashboards and timelines have realistic historical content.
    if (status === 'completed') {
      await MedicalRecord.create({
        patient: patient._id,
        doctor: doctor._id,
        appointment: appointment._id,
        title: randItem(['Annual Physical Examination', 'Follow-up Consultation', 'Diagnostic Review', 'Post-Treatment Checkup']),
        diagnosis: 'Stable condition, no acute findings.',
        symptoms: randItem(REASONS),
        treatment: 'Continue current care plan; reassess in follow-up visit.',
        notes: 'Patient responded well to treatment.',
        vitals: { bloodPressure: '118/76 mmHg', heartRate: '74 bpm', temperature: '98.4°F', weight: `${randInt(50, 90)} kg` },
        date,
      })

      await Prescription.create({
        patient: patient._id,
        doctor: doctor._id,
        appointment: appointment._id,
        medicines: [
          { name: randItem(['Atorvastatin 10mg', 'Cetirizine 10mg', 'Amoxicillin 500mg', 'Vitamin D3 60,000 IU', 'Paracetamol 650mg']), dosage: '1 tablet twice daily', frequency: 'Twice daily', duration: '7 days', timing: 'After food' },
        ],
        status: dayOffset < -3 ? 'Completed' : 'Active',
        date,
      })
    }
  }

  console.log('Seeding notifications...')
  await Notification.insertMany(
    patients.slice(0, 8).map((p) => ({
      user: p.userId,
      title: 'Appointment Reminder',
      message: 'You have an upcoming appointment — please arrive 15 minutes early.',
      type: 'appointment',
    }))
  )

  console.log('\nSeed complete!')
  console.log('----------------------------------------')
  console.log('Demo credentials (all passwords: password123)')
  console.log(`Admin:   admin@medicore.com`)
  console.log(`Doctor:  rohan.mehta@medicore.com`)
  console.log(`Patient: patient@medicore.com`)
  console.log('----------------------------------------')

  process.exit(0)
}

const destroy = async () => {
  await connectDB()
  await Promise.all([
    User.deleteMany(), Doctor.deleteMany(), Patient.deleteMany(), Department.deleteMany(),
    Appointment.deleteMany(), MedicalRecord.deleteMany(), Prescription.deleteMany(), Notification.deleteMany(),
  ])
  console.log('All collections cleared.')
  process.exit(0)
}

if (process.argv.includes('--destroy')) {
  destroy()
} else {
  seed().catch((err) => { console.error(err); process.exit(1) })
}
