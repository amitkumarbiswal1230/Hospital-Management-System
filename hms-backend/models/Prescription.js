const mongoose = require('mongoose')

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    frequency: { type: String, trim: true, default: 'Once daily' },
    duration: { type: String, trim: true, default: '7 days' },
    timing: { type: String, trim: true, default: 'After food' },
    instructions: { type: String, trim: true },
  },
  { _id: false }
)

const prescriptionSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    medicines: { type: [medicineSchema], required: true, validate: (v) => v.length > 0 },
    notes: { type: String, trim: true },
    status: { type: String, enum: ['Active', 'Completed'], default: 'Active' },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

prescriptionSchema.index({ patient: 1, date: -1 })

module.exports = mongoose.model('Prescription', prescriptionSchema)
