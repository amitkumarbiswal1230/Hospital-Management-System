const jwt = require('jsonwebtoken')
const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const { error } = require('../utils/apiResponse')

// Verifies the Bearer JWT and attaches the authenticated user to req.user.
const protect = asyncHandler(async (req, res, next) => {
  let token

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1]
  }

  if (!token) return error(res, 401, 'Not authorized — no token provided')

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.userId)

    if (!user || !user.isActive) return error(res, 401, 'Not authorized — user no longer exists')

    req.user = user
    next()
  } catch (err) {
    return error(res, 401, 'Not authorized — invalid or expired token')
  }
})

// Role-based authorization — usage: authorize('admin', 'doctor')
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return error(res, 403, `Role '${req.user.role}' is not permitted to perform this action`)
  }
  next()
}

module.exports = { protect, authorize }
