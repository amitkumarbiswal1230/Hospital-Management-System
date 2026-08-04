const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')
const paginate = require('../utils/paginate')

// @route GET /api/users?search=&role=&page=&limit=
// @access Private (admin)
const getUsers = asyncHandler(async (req, res) => {
  const { search, role, page, limit } = req.query
  const query = {}
  if (role) query.role = role

  const { data, pagination } = await paginate(User, {
    query, search, searchFields: ['name', 'email'], page, limit,
  })

  return success(res, 200, 'Users fetched', data, { pagination })
})

// @route GET /api/users/:id
// @access Private (admin)
const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
  if (!user) return error(res, 404, 'User not found')
  return success(res, 200, 'User fetched', user)
})

// @route PUT /api/users/:id
// @access Private (admin)
const updateUser = asyncHandler(async (req, res) => {
  const { password, ...rest } = req.body // never allow password reset through this endpoint
  const user = await User.findByIdAndUpdate(req.params.id, rest, { new: true, runValidators: true })
  if (!user) return error(res, 404, 'User not found')
  return success(res, 200, 'User updated', user)
})

// @route DELETE /api/users/:id
// @access Private (admin)
// Soft-delete via isActive rather than removing the document, so historical
// appointments/records referencing this user stay intact.
const deactivateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true })
  if (!user) return error(res, 404, 'User not found')
  return success(res, 200, 'User deactivated')
})

module.exports = { getUsers, getUser, updateUser, deactivateUser }
