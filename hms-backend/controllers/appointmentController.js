const Appointment = require('../models/Appointment')
const Patient = require('../models/Patient')
const Doctor = require('../models/Doctor')
const Notification = require('../models/Notification')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

const POPULATE = [
  { path: 'patient', populate: { path: 'userId', select: 'name email avatar' } },
  { path: 'doctor', populate: { path: 'userId', select: 'name email avatar' } },
  { path: 'department', select: 'name' },
]

// Flattens a populated appointment into the shape the frontend's mock
// `appointmentsToday` array uses: { id, patient, doctor, dept, time, status }.
const formatAppointment = (a) => ({
  id: a._id,
  patient: a.patient?.userId?.name,
  patientId: a.patient?._id,
  doctor: a.doctor?.userId?.name,
  doctorId: a.doctor?._id,
  dept: a.department?.name,
  date: a.date,
  time: a.time,
  reason: a.reason,
  status: a.status,
  fee: a.fee,
})

// @route GET /api/appointments?status=&doctor=&patient=&search=&page=&limit=
// @access Private
const getAppointments = asyncHandler(async (req, res) => {
  const { status, doctor, patient, search, page = 1, limit = 10 } = req.query
  const query = {}

  // Scope results to the caller's own records unless they're staff.
  if (req.user.role === 'patient') {
    const myPatient = await Patient.findOne({ userId: req.user._id })
    query.patient = myPatient?._id
  } else if (req.user.role === 'doctor') {
    const myDoctor = await Doctor.findOne({ userId: req.user._id })
    query.doctor = myDoctor?._id
  }

  if (status) query.status = status
  if (doctor) query.doctor = doctor
  if (patient) query.patient = patient

  const pageNum = Math.max(1, parseInt(page, 10) || 1)
  const limitNum = Math.max(1, parseInt(limit, 10) || 10)

  let list = await Appointment.find(query).populate(POPULATE).sort('-date')
  let formatted = list.map(formatAppointment)

  if (search) {
    const term = search.toLowerCase()
    formatted = formatted.filter((a) => a.patient?.toLowerCase().includes(term) || a.doctor?.toLowerCase().includes(term))
  }

  const total = formatted.length
  const paged = formatted.slice((pageNum - 1) * limitNum, pageNum * limitNum)

  return success(res, 200, 'Appointments fetched', paged, {
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) || 1 },
  })
})

// @route GET /api/appointments/:id
// @access Private
const getAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id).populate(POPULATE)
  if (!appointment) return error(res, 404, 'Appointment not found')
  return success(res, 200, 'Appointment fetched', formatAppointment(appointment))
})

// @route POST /api/appointments
// @access Private (patient/admin/receptionist)
const createAppointment = asyncHandler(async (req, res) => {
  const { doctor, department, date, time, reason } = req.body

  let patientId = req.body.patient
  if (req.user.role === 'patient') {
    const myPatient = await Patient.findOne({ userId: req.user._id })
    if (!myPatient) return error(res, 400, 'Patient profile not found for this account')
    patientId = myPatient._id
  }
  if (!patientId) return error(res, 400, 'Patient is required')

  // Date must not be in the past.
  const appointmentDate = new Date(date)
  const today = new Date(); today.setHours(0, 0, 0, 0)
  if (appointmentDate < today) return error(res, 400, 'Appointment date cannot be in the past')

  // Prevent double-booking the same doctor at the same date + time.
  const clash = await Appointment.findOne({
    doctor, time, date: appointmentDate,
    status: { $nin: ['cancelled'] },
  })
  if (clash) return error(res, 409, 'This doctor is already booked at the selected time')

  const doctorDoc = await Doctor.findById(doctor)
  if (!doctorDoc) return error(res, 404, 'Doctor not found')

  const appointment = await Appointment.create({
    patient: patientId,
    doctor,
    department,
    date: appointmentDate,
    time,
    reason,
    fee: doctorDoc.consultationFee,
    status: 'pending',
  })

  await Notification.create({
    user: req.user._id,
    title: 'Appointment Requested',
    message: `Your appointment request for ${time} on ${appointmentDate.toDateString()} has been submitted.`,
    type: 'appointment',
  })

  const populated = await appointment.populate(POPULATE)
  return success(res, 201, 'Appointment booked successfully', formatAppointment(populated))
})

// @route PUT /api/appointments/:id
// @access Private (admin/doctor/receptionist)
const updateAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate(POPULATE)
  if (!appointment) return error(res, 404, 'Appointment not found')
  return success(res, 200, 'Appointment updated', formatAppointment(appointment))
})

// @route PUT /api/appointments/:id/status
// @access Private (admin/doctor)
const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const appointment = await Appointment.findById(req.params.id)
  if (!appointment) return error(res, 404, 'Appointment not found')

  appointment.status = status
  await appointment.save()

  await Notification.create({
    user: req.user._id,
    title: `Appointment ${status.charAt(0).toUpperCase() + status.slice(1)}`,
    message: `Appointment on ${appointment.date.toDateString()} at ${appointment.time} is now ${status}.`,
    type: 'appointment',
  })

  const populated = await appointment.populate(POPULATE)
  return success(res, 200, 'Appointment status updated', formatAppointment(populated))
})

// @route PUT /api/appointments/:id/reschedule
// @access Private
const rescheduleAppointment = asyncHandler(async (req, res) => {
  const { date, time } = req.body
  const appointment = await Appointment.findById(req.params.id)
  if (!appointment) return error(res, 404, 'Appointment not found')

  const clash = await Appointment.findOne({
    _id: { $ne: appointment._id },
    doctor: appointment.doctor,
    date: new Date(date),
    time,
    status: { $nin: ['cancelled'] },
  })
  if (clash) return error(res, 409, 'This doctor is already booked at the selected time')

  appointment.date = new Date(date)
  appointment.time = time
  appointment.status = 'rescheduled'
  await appointment.save()

  const populated = await appointment.populate(POPULATE)
  return success(res, 200, 'Appointment rescheduled', formatAppointment(populated))
})

// @route DELETE /api/appointments/:id
// @access Private
// Soft-cancel rather than hard-delete so history/analytics stay intact.
const cancelAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id)
  if (!appointment) return error(res, 404, 'Appointment not found')

  appointment.status = 'cancelled'
  await appointment.save()

  return success(res, 200, 'Appointment cancelled')
})

module.exports = {
  getAppointments, getAppointment, createAppointment, updateAppointment,
  updateAppointmentStatus, rescheduleAppointment, cancelAppointment, formatAppointment,
}
