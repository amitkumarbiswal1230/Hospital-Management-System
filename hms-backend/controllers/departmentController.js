const Department = require('../models/Department')
const Doctor = require('../models/Doctor')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

const getDepartments = asyncHandler(async (req, res) => {
  const departments = await Department.find().sort('name').lean()

  // Attach live doctor counts so the frontend's Departments section
  // (doctors: N) stays accurate without denormalized counters drifting.
  const withCounts = await Promise.all(
    departments.map(async (d) => ({
      ...d,
      doctors: await Doctor.countDocuments({ department: d._id }),
    }))
  )

  return success(res, 200, 'Departments fetched', withCounts)
})

const getDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findById(req.params.id)
  if (!department) return error(res, 404, 'Department not found')
  return success(res, 200, 'Department fetched', department)
})

const createDepartment = asyncHandler(async (req, res) => {
  const department = await Department.create(req.body)
  return success(res, 201, 'Department created', department)
})

const updateDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!department) return error(res, 404, 'Department not found')
  return success(res, 200, 'Department updated', department)
})

const deleteDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findByIdAndDelete(req.params.id)
  if (!department) return error(res, 404, 'Department not found')
  return success(res, 200, 'Department deleted')
})

module.exports = { getDepartments, getDepartment, createDepartment, updateDepartment, deleteDepartment }
