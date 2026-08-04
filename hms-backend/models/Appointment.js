const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    date: { type: Date, required: [true, 'Appointment date is required'] },
    time: { type: String, required: [true, 'Appointment time is required'] }, // "09:30 AM"
    reason: { type: String, trim: true, default: 'General consultation' },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled'],
      default: 'pending',
    },
    fee: { type: Number, default: 0 },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
)

appointmentSchema.index({ doctor: 1, date: 1, time: 1 })
appointmentSchema.index({ patient: 1 })
appointmentSchema.index({ status: 1 })

module.exports = mongoose.model('Appointment', appointmentSchema)
