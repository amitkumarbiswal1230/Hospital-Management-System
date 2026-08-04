const mongoose = require('mongoose')

const departmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    icon: { type: String, default: 'heart' },
    description: { type: String, trim: true },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Department', departmentSchema)
