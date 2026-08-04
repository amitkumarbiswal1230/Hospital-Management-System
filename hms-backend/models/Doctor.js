const mongoose = require('mongoose')

const doctorSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    specialty: { type: String, required: true, trim: true },
    qualification: { type: String, trim: true, default: 'MBBS' },
    experience: { type: Number, default: 0, min: 0 }, // years
    consultationFee: { type: Number, default: 500, min: 0 },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    bio: { type: String, trim: true },
    workingDays: {
      type: [String],
      default: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    },
    workingHours: {
      start: { type: String, default: '09:00' },
      end: { type: String, default: '17:00' },
    },
    isAvailable: { type: Boolean, default: true },
    totalPatients: { type: Number, default: 0 },
  },
  { timestamps: true }
)

doctorSchema.index({ specialty: 1 })
doctorSchema.index({ department: 1 })

module.exports = mongoose.model('Doctor', doctorSchema)
