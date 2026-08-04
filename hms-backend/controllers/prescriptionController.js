const Prescription = require('../models/Prescription')
const Patient = require('../models/Patient')
const Doctor = require('../models/Doctor')
const Notification = require('../models/Notification')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

const POPULATE = [
  { path: 'patient', populate: { path: 'userId', select: 'name avatar' } },
  { path: 'doctor', populate: { path: 'userId', select: 'name avatar' } },
]

// Flattened to match the frontend's mock `prescriptions` shape:
// { id, medicine, dosage, doctor, date, status } — using the first medicine
// as the headline row, with the full `medicines` array also available.
const formatPrescription = (p) => ({
  id: p._id,
  medicine: p.medicines?.[0]?.name,
  dosage: p.medicines?.[0]?.dosage,
  medicines: p.medicines,
  doctor: p.doctor?.userId?.name,
  patient: p.patient?.userId?.name,
  date: p.date,
  status: p.status,
  notes: p.notes,
})

// @route GET /api/prescriptions?patient=&doctor=&page=&limit=
// @access Private
const getPrescriptions = asyncHandler(async (req, res) => {
  const { patient, doctor, page = 1, limit = 10 } = req.query
  const query = {}

  if (req.user.role === 'patient') {
    const myPatient = await Patient.findOne({ userId: req.user._id })
    query.patient = myPatient?._id
  } else if (req.user.role === 'doctor') {
    const myDoctor = await Doctor.findOne({ userId: req.user._id })
    query.doctor = myDoctor?._id
  }
  if (patient) query.patient = patient
  if (doctor) query.doctor = doctor

  const pageNum = Math.max(1, parseInt(page, 10) || 1)
  const limitNum = Math.max(1, parseInt(limit, 10) || 10)
  const total = await Prescription.countDocuments(query)
  const prescriptions = await Prescription.find(query).populate(POPULATE).sort('-date').skip((pageNum - 1) * limitNum).limit(limitNum)

  return success(res, 200, 'Prescriptions fetched', prescriptions.map(formatPrescription), {
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) || 1 },
  })
})

// @route GET /api/prescriptions/:id
// @access Private
const getPrescription = asyncHandler(async (req, res) => {
  const prescription = await Prescription.findById(req.params.id).populate(POPULATE)
  if (!prescription) return error(res, 404, 'Prescription not found')

  if (req.user.role === 'patient' && String(prescription.patient.userId._id) !== String(req.user._id)) {
    return error(res, 403, 'You may only access your own prescriptions')
  }

  return success(res, 200, 'Prescription fetched', formatPrescription(prescription))
})

// @route POST /api/prescriptions
// @access Private (doctor)
const createPrescription = asyncHandler(async (req, res) => {
  let doctorId = req.body.doctor
  if (req.user.role === 'doctor') {
    const myDoctor = await Doctor.findOne({ userId: req.user._id })
    doctorId = myDoctor?._id
  }

  const prescription = await Prescription.create({ ...req.body, doctor: doctorId })

  const patient = await Patient.findById(prescription.patient).populate('userId')
  if (patient) {
    await Notification.create({
      user: patient.userId._id,
      title: 'New Prescription',
      message: `Dr. ${req.user.name} issued a new prescription: ${prescription.medicines[0]?.name}.`,
      type: 'prescription',
    })
  }

  const populated = await prescription.populate(POPULATE)
  return success(res, 201, 'Prescription created', formatPrescription(populated))
})

// @route PUT /api/prescriptions/:id
// @access Private (doctor/admin)
const updatePrescription = asyncHandler(async (req, res) => {
  const prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate(POPULATE)
  if (!prescription) return error(res, 404, 'Prescription not found')
  return success(res, 200, 'Prescription updated', formatPrescription(prescription))
})

// @route DELETE /api/prescriptions/:id
// @access Private (doctor/admin)
const deletePrescription = asyncHandler(async (req, res) => {
  const prescription = await Prescription.findByIdAndDelete(req.params.id)
  if (!prescription) return error(res, 404, 'Prescription not found')
  return success(res, 200, 'Prescription deleted')
})

module.exports = { getPrescriptions, getPrescription, createPrescription, updatePrescription, deletePrescription }
