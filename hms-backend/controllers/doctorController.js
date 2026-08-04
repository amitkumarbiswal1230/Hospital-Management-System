const Doctor = require('../models/Doctor')
const User = require('../models/User')
const Patient = require('../models/Patient')
const Appointment = require('../models/Appointment')
const Department = require('../models/Department')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')
const paginate = require('../utils/paginate')

// Flattens Doctor + populated User into the shape the frontend's mock
// `doctors` array already uses: { id, name, specialty, experience, rating,
// patients, avatar, available }.
const formatDoctor = (doc) => ({
  id: doc._id,
  userId: doc.userId?._id,
  name: doc.userId?.name,
  email: doc.userId?.email,
  specialty: doc.specialty,
  department: doc.department?.name || doc.department,
  qualification: doc.qualification,
  experience: doc.experience,
  consultationFee: doc.consultationFee,
  rating: doc.rating,
  patients: doc.totalPatients,
  avatar: doc.userId?.getInitials ? doc.userId.getInitials() : doc.userId?.avatar,
  available: doc.isAvailable,
  workingDays: doc.workingDays,
  workingHours: doc.workingHours,
  bio: doc.bio,
})

// @route GET /api/doctors?search=&department=&page=&limit=
// @access Public
const getDoctors = asyncHandler(async (req, res) => {
  const { search, department, page = 1, limit = 10 } = req.query

  const query = {}
  if (department) query.department = department

  let filtered = Doctor.find(query).populate('userId', 'name email avatar').populate('department', 'name')

  if (search) {
    // Search across specialty directly, and doctor name via a lookup pass.
    const nameMatches = await User.find({ role: 'doctor', name: { $regex: search, $options: 'i' } }).select('_id')
    const nameIds = nameMatches.map((u) => u._id)
    filtered = filtered.find({
      $or: [{ specialty: { $regex: search, $options: 'i' } }, { userId: { $in: nameIds } }],
    })
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1)
  const limitNum = Math.max(1, parseInt(limit, 10) || 10)
  const total = await Doctor.countDocuments(filtered.getFilter())
  const doctors = await filtered.sort('-createdAt').skip((pageNum - 1) * limitNum).limit(limitNum)

  return success(res, 200, 'Doctors fetched', doctors.map(formatDoctor), {
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) || 1 },
  })
})

// @route GET /api/doctors/:id
// @access Public
const getDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id).populate('userId', 'name email avatar').populate('department', 'name')
  if (!doctor) return error(res, 404, 'Doctor not found')
  return success(res, 200, 'Doctor fetched', formatDoctor(doctor))
})

// @route GET /api/doctors/:id/appointments
// @access Private (doctor/admin)
const getDoctorAppointments = asyncHandler(async (req, res) => {
  const { status, date } = req.query
  const query = { doctor: req.params.id }
  if (status) query.status = status
  if (date) {
    const start = new Date(date); start.setHours(0, 0, 0, 0)
    const end = new Date(date); end.setHours(23, 59, 59, 999)
    query.date = { $gte: start, $lte: end }
  }

  const appointments = await Appointment.find(query)
    .populate({ path: 'patient', populate: { path: 'userId', select: 'name avatar' } })
    .populate('department', 'name')
    .sort('date')

  return success(res, 200, 'Doctor appointments fetched', appointments)
})

// @route GET /api/doctors/:id/patients
// @access Private (doctor/admin)
const getDoctorPatients = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ doctor: req.params.id }).distinct('patient')
  const patients = await Patient.find({ _id: { $in: appointments } }).populate('userId', 'name email avatar')
  return success(res, 200, 'Doctor patients fetched', patients)
})

// @route POST /api/doctors
// @access Private (admin)
const createDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.create(req.body)
  return success(res, 201, 'Doctor profile created', doctor)
})

// @route PUT /api/doctors/:id
// @access Private (admin/doctor-self)
const updateDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!doctor) return error(res, 404, 'Doctor not found')
  return success(res, 200, 'Doctor updated', doctor)
})

// @route DELETE /api/doctors/:id
// @access Private (admin)
const deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndDelete(req.params.id)
  if (!doctor) return error(res, 404, 'Doctor not found')
  return success(res, 200, 'Doctor removed')
})

module.exports = {
  getDoctors, getDoctor, getDoctorAppointments, getDoctorPatients,
  createDoctor, updateDoctor, deleteDoctor, formatDoctor,
}
