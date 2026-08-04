const Patient = require('../models/Patient')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

const formatPatient = (p) => ({
  id: p._id,
  userId: p.userId?._id,
  name: p.userId?.name,
  email: p.userId?.email,
  avatar: p.userId?.getInitials ? p.userId.getInitials() : p.userId?.avatar,
  age: p.age,
  gender: p.gender,
  bloodGroup: p.bloodGroup,
  address: p.address,
  vitals: p.vitals,
})

// @route GET /api/patients?search=&page=&limit=
// @access Private (admin/doctor)
const getPatients = asyncHandler(async (req, res) => {
  const { search, page = 1, limit = 10 } = req.query

  let filtered = Patient.find().populate('userId', 'name email avatar')
  if (search) {
    const User = require('../models/User')
    const nameMatches = await User.find({ role: 'patient', name: { $regex: search, $options: 'i' } }).select('_id')
    filtered = filtered.find({ userId: { $in: nameMatches.map((u) => u._id) } })
  }

  const pageNum = Math.max(1, parseInt(page, 10) || 1)
  const limitNum = Math.max(1, parseInt(limit, 10) || 10)
  const total = await Patient.countDocuments(filtered.getFilter())
  const patients = await filtered.sort('-createdAt').skip((pageNum - 1) * limitNum).limit(limitNum)

  return success(res, 200, 'Patients fetched', patients.map(formatPatient), {
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) || 1 },
  })
})

// @route GET /api/patients/:id
// @access Private
const getPatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id).populate('userId', 'name email avatar')
  if (!patient) return error(res, 404, 'Patient not found')

  // Patients may only view their own record; admins/doctors may view any.
  if (req.user.role === 'patient' && String(patient.userId._id) !== String(req.user._id)) {
    return error(res, 403, 'You may only access your own patient record')
  }

  return success(res, 200, 'Patient fetched', formatPatient(patient))
})

// @route PUT /api/patients/:id
// @access Private (self or admin)
const updatePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id)
  if (!patient) return error(res, 404, 'Patient not found')

  if (req.user.role === 'patient' && String(patient.userId) !== String(req.user._id)) {
    return error(res, 403, 'You may only update your own patient record')
  }

  Object.assign(patient, req.body)
  await patient.save()
  return success(res, 200, 'Patient updated', patient)
})

// @route DELETE /api/patients/:id
// @access Private (admin)
const deletePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findByIdAndDelete(req.params.id)
  if (!patient) return error(res, 404, 'Patient not found')
  return success(res, 200, 'Patient removed')
})

module.exports = { getPatients, getPatient, updatePatient, deletePatient, formatPatient }
