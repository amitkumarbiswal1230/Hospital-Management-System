const MedicalRecord = require('../models/MedicalRecord')
const Patient = require('../models/Patient')
const Doctor = require('../models/Doctor')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

const POPULATE = [
  { path: 'patient', populate: { path: 'userId', select: 'name avatar' } },
  { path: 'doctor', populate: { path: 'userId', select: 'name avatar' } },
]

const formatRecord = (r) => ({
  id: r._id,
  date: r.date,
  title: r.title,
  doctor: r.doctor?.userId?.name,
  patient: r.patient?.userId?.name,
  diagnosis: r.diagnosis,
  symptoms: r.symptoms,
  examination: r.examination,
  treatment: r.treatment,
  notes: r.notes,
  vitals: r.vitals,
  attachments: r.attachments,
})

// @route GET /api/medical-records?patient=&doctor=&page=&limit=
// @access Private
const getMedicalRecords = asyncHandler(async (req, res) => {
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
  const total = await MedicalRecord.countDocuments(query)
  const records = await MedicalRecord.find(query).populate(POPULATE).sort('-date').skip((pageNum - 1) * limitNum).limit(limitNum)

  return success(res, 200, 'Medical records fetched', records.map(formatRecord), {
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) || 1 },
  })
})

// @route GET /api/medical-records/:id
// @access Private
const getMedicalRecord = asyncHandler(async (req, res) => {
  const record = await MedicalRecord.findById(req.params.id).populate(POPULATE)
  if (!record) return error(res, 404, 'Medical record not found')

  if (req.user.role === 'patient' && String(record.patient.userId._id) !== String(req.user._id)) {
    return error(res, 403, 'You may only access your own medical records')
  }

  return success(res, 200, 'Medical record fetched', formatRecord(record))
})

// @route POST /api/medical-records
// @access Private (doctor/admin)
const createMedicalRecord = asyncHandler(async (req, res) => {
  let doctorId = req.body.doctor
  if (req.user.role === 'doctor') {
    const myDoctor = await Doctor.findOne({ userId: req.user._id })
    doctorId = myDoctor?._id
  }

  const record = await MedicalRecord.create({ ...req.body, doctor: doctorId })
  const populated = await record.populate(POPULATE)
  return success(res, 201, 'Medical record created', formatRecord(populated))
})

// @route PUT /api/medical-records/:id
// @access Private (doctor/admin)
const updateMedicalRecord = asyncHandler(async (req, res) => {
  const record = await MedicalRecord.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate(POPULATE)
  if (!record) return error(res, 404, 'Medical record not found')
  return success(res, 200, 'Medical record updated', formatRecord(record))
})

// @route DELETE /api/medical-records/:id
// @access Private (doctor/admin)
const deleteMedicalRecord = asyncHandler(async (req, res) => {
  const record = await MedicalRecord.findByIdAndDelete(req.params.id)
  if (!record) return error(res, 404, 'Medical record not found')
  return success(res, 200, 'Medical record deleted')
})

module.exports = { getMedicalRecords, getMedicalRecord, createMedicalRecord, updateMedicalRecord, deleteMedicalRecord }
