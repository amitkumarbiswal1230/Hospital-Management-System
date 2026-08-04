const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

// Central identity collection. Doctor/Patient hold domain-specific data and
// reference back to this via userId — auth stays in exactly one place.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: { type: String, required: [true, 'Password is required'], minlength: 6, select: false },
    role: {
      type: String,
      enum: ['admin', 'doctor', 'patient', 'receptionist'],
      default: 'patient',
    },
    phone: { type: String, trim: true },
    avatar: { type: String }, // initials fallback, e.g. "RM"
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

userSchema.index({ role: 1 })

// Hash password before saving whenever it's new or changed.
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password)
}

// Derive avatar initials automatically if not explicitly set.
userSchema.methods.getInitials = function () {
  if (this.avatar) return this.avatar
  return this.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
}

module.exports = mongoose.model('User', userSchema)
