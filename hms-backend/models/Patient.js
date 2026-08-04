const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    age: { type: Number, min: 0, max: 130 },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Other' },
    bloodGroup: { type: String, trim: true },
    address: { type: String, trim: true },
    emergencyContact: {
      name: { type: String, trim: true },
      phone: { type: String, trim: true },
    },
    vitals: {
      bloodPressure: { type: String, default: '118/76 mmHg' },
      heartRate: { type: String, default: '72 bpm' },
      temperature: { type: String, default: '98.4°F' },
      oxygenSaturation: { type: String, default: '98%' },
      bmi: { type: Number, default: 22.4 },
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Patient', patientSchema)
