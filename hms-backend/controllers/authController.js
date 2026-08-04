const User = require('../models/User')
const Doctor = require('../models/Doctor')
const Patient = require('../models/Patient')
const Department = require('../models/Department')
const generateToken = require('../utils/generateToken')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

// Shape returned to the frontend matches AuthContext's expected user object:
// { id, name, role, avatar, email, specialty? }
const buildUserPayload = async (user) => {
  const payload = {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.getInitials(),
  }

  if (user.role === 'doctor') {
    const doctor = await Doctor.findOne({ userId: user._id })
    if (doctor) payload.specialty = doctor.specialty
  }

  return payload
}

// @route  POST /api/auth/register
// @access Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone } = req.body

  const existing = await User.findOne({ email })
  if (existing) return error(res, 400, 'An account with this email already exists')

  const user = await User.create({ name, email, password, role: role || 'patient', phone })

  // Auto-provision the role-specific profile so the account is immediately usable.
  if (user.role === 'patient') {
    await Patient.create({ userId: user._id })
  } else if (user.role === 'doctor') {
    let department = await Department.findOne()
    if (!department) department = await Department.create({ name: 'General Medicine' })
    await Doctor.create({ userId: user._id, department: department._id, specialty: 'General Medicine' })
  }

  const token = generateToken(user._id, user.role)
  const userPayload = await buildUserPayload(user)

  return success(res, 201, 'Account created successfully', { user: userPayload, token })
})

// @route  POST /api/auth/login
// @access Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email }).select('+password')
  if (!user || !(await user.comparePassword(password))) {
    return error(res, 401, 'Invalid email or password')
  }
  if (!user.isActive) return error(res, 403, 'This account has been deactivated')

  const token = generateToken(user._id, user.role)
  const userPayload = await buildUserPayload(user)

  return success(res, 200, 'Logged in successfully', { user: userPayload, token })
})

// @route  POST /api/auth/logout
// @access Private
// Stateless JWT — logout is a client-side token removal. Endpoint kept for
// a consistent API surface and to support future token-blacklisting.
const logout = asyncHandler(async (req, res) => {
  return success(res, 200, 'Logged out successfully')
})

// @route  GET /api/auth/me
// @access Private
const getMe = asyncHandler(async (req, res) => {
  const userPayload = await buildUserPayload(req.user)
  return success(res, 200, 'Current user fetched', { user: userPayload })
})

// @route  PUT /api/auth/profile
// @access Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, avatar } = req.body

  const user = await User.findById(req.user._id)
  if (name) user.name = name
  if (phone) user.phone = phone
  if (avatar) user.avatar = avatar
  await user.save()

  const userPayload = await buildUserPayload(user)
  return success(res, 200, 'Profile updated successfully', { user: userPayload })
})

// @route  PUT /api/auth/change-password
// @access Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body

  const user = await User.findById(req.user._id).select('+password')
  const isMatch = await user.comparePassword(currentPassword)
  if (!isMatch) return error(res, 400, 'Current password is incorrect')

  user.password = newPassword
  await user.save()

  return success(res, 200, 'Password changed successfully')
})

module.exports = { register, login, logout, getMe, updateProfile, changePassword, buildUserPayload }
