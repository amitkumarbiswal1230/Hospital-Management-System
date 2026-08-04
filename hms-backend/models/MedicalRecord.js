const mongoose = require('mongoose')

const medicalRecordSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    title: { type: String, required: true, trim: true },
    diagnosis: { type: String, trim: true },
    symptoms: { type: String, trim: true },
    examination: { type: String, trim: true },
    treatment: { type: String, trim: true },
    notes: { type: String, trim: true },
    vitals: {
      bloodPressure: { type: String },
      heartRate: { type: String },
      temperature: { type: String },
      weight: { type: String },
    },
    attachments: [{ type: String }], // file URLs (Multer-uploaded)
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

medicalRecordSchema.index({ patient: 1, date: -1 })

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema)
