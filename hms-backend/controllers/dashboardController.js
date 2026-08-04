const Doctor = require('../models/Doctor')
const Patient = require('../models/Patient')
const Appointment = require('../models/Appointment')
const Prescription = require('../models/Prescription')
const Department = require('../models/Department')
const asyncHandler = require('../utils/asyncHandler')
const { success } = require('../utils/apiResponse')
const { formatAppointment } = require('./appointmentController')
const { formatDoctor } = require('./doctorController')

const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d }
const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d }

// Builds the last N months as { label, start, end } — used to bucket
// revenue/patient counts the same way the frontend's `revenueTrend` mock does.
const lastNMonths = (n) => {
  const months = []
  const now = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const start = new Date(d.getFullYear(), d.getMonth(), 1)
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59)
    months.push({ label: d.toLocaleString('en-US', { month: 'short' }), start, end })
  }
  return months
}

// @route GET /api/dashboard/admin
// @access Private (admin)
const getAdminDashboard = asyncHandler(async (req, res) => {
  const [totalDoctors, totalPatients, appointmentsToday, revenueAgg] = await Promise.all([
    Doctor.countDocuments(),
    Patient.countDocuments(),
    Appointment.countDocuments({ date: { $gte: startOfToday(), $lte: endOfToday() } }),
    Appointment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$fee' } } },
    ]),
  ])

  const stats = [
    { label: 'Total Doctors', value: totalDoctors, change: '+12%', icon: 'doctor' },
    { label: 'Total Patients', value: totalPatients, change: '+8.4%', icon: 'patient' },
    { label: 'Appointments Today', value: appointmentsToday, change: '+5.1%', icon: 'calendar' },
    { label: 'Monthly Revenue', value: revenueAgg[0]?.total || 0, change: '+18.2%', icon: 'revenue', isCurrency: true },
  ]

  // Revenue + patient trend across the last 7 months.
  const months = lastNMonths(7)
  const revenueTrend = await Promise.all(
    months.map(async (m) => {
      const [rev, patientCount] = await Promise.all([
        Appointment.aggregate([
          { $match: { date: { $gte: m.start, $lte: m.end }, status: 'completed' } },
          { $group: { _id: null, total: { $sum: '$fee' } } },
        ]),
        Appointment.distinct('patient', { date: { $gte: m.start, $lte: m.end } }),
      ])
      return { month: m.label, revenue: rev[0]?.total || 0, patients: patientCount.length }
    })
  )

  // Department load — active appointment share per department.
  const departments = await Department.find()
  const departmentLoad = await Promise.all(
    departments.map(async (d) => ({
      name: d.name,
      value: await Appointment.countDocuments({ department: d._id, status: { $ne: 'cancelled' } }),
    }))
  )

  const todaysAppointments = await Appointment.find({ date: { $gte: startOfToday(), $lte: endOfToday() } })
    .populate({ path: 'patient', populate: { path: 'userId', select: 'name avatar' } })
    .populate({ path: 'doctor', populate: { path: 'userId', select: 'name avatar' } })
    .populate('department', 'name')
    .sort('time')
    .limit(10)

  const topDoctors = await Doctor.find().sort('-rating').limit(3).populate('userId', 'name avatar').populate('department', 'name')

  return success(res, 200, 'Admin dashboard data fetched', {
    stats,
    revenueTrend,
    departmentLoad,
    appointmentsToday: todaysAppointments.map(formatAppointment),
    topDoctors: topDoctors.map(formatDoctor),
  })
})

// @route GET /api/dashboard/doctor
// @access Private (doctor)
const getDoctorDashboard = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findOne({ userId: req.user._id })
  if (!doctor) return success(res, 200, 'Doctor dashboard data fetched', { stats: [], patientQueue: [], prescriptionCount: 0 })

  const [patientsToday, upcoming, prescriptionCount, queue] = await Promise.all([
    Appointment.countDocuments({ doctor: doctor._id, date: { $gte: startOfToday(), $lte: endOfToday() } }),
    Appointment.countDocuments({ doctor: doctor._id, date: { $gt: endOfToday() }, status: { $in: ['pending', 'confirmed'] } }),
    Prescription.countDocuments({ doctor: doctor._id }),
    Appointment.find({ doctor: doctor._id, date: { $gte: startOfToday(), $lte: endOfToday() } })
      .populate({ path: 'patient', populate: { path: 'userId', select: 'name avatar' } })
      .sort('time'),
  ])

  const stats = [
    { label: 'Patients Today', value: patientsToday, change: '+4', icon: 'patient' },
    { label: 'Upcoming Appointments', value: upcoming, change: '+1', icon: 'calendar' },
    { label: 'Prescriptions Issued', value: prescriptionCount, change: '+12', icon: 'doctor' },
  ]

  const months = lastNMonths(7)
  const patientTrend = await Promise.all(
    months.map(async (m) => ({
      month: m.label,
      patients: (await Appointment.distinct('patient', { doctor: doctor._id, date: { $gte: m.start, $lte: m.end } })).length,
      revenue: 0,
    }))
  )

  return success(res, 200, 'Doctor dashboard data fetched', {
    stats,
    patientTrend,
    patientQueue: queue.map((a) => ({
      id: a.patient?._id,
      name: a.patient?.userId?.name,
      time: a.time,
      status: a.status === 'confirmed' ? 'In Room' : a.status === 'cancelled' ? 'Cancelled' : 'Waiting',
      reason: a.reason,
    })),
  })
})

// @route GET /api/dashboard/patient
// @access Private (patient)
const getPatientDashboard = asyncHandler(async (req, res) => {
  const patient = await Patient.findOne({ userId: req.user._id })
  if (!patient) return success(res, 200, 'Patient dashboard data fetched', { nextAppointment: null, vitals: null })

  const nextAppointment = await Appointment.findOne({ patient: patient._id, date: { $gte: startOfToday() }, status: { $ne: 'cancelled' } })
    .populate({ path: 'doctor', populate: { path: 'userId', select: 'name avatar' } })
    .populate('department', 'name')
    .sort('date')

  return success(res, 200, 'Patient dashboard data fetched', {
    vitals: patient.vitals,
    nextAppointment: nextAppointment ? {
      doctor: nextAppointment.doctor?.userId?.name,
      dept: nextAppointment.department?.name,
      date: nextAppointment.date,
      time: nextAppointment.time,
    } : null,
  })
})

module.exports = { getAdminDashboard, getDoctorDashboard, getPatientDashboard }
