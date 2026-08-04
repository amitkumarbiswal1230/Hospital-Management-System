const { body } = require('express-validator')

const createAppointmentValidator = [
  body('doctor').notEmpty().withMessage('Doctor is required'),
  body('department').notEmpty().withMessage('Department is required'),
  body('date').isISO8601().withMessage('A valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
]

const statusValidator = [
  body('status')
    .isIn(['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled'])
    .withMessage('Invalid appointment status'),
]

const rescheduleValidator = [
  body('date').isISO8601().withMessage('A valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
]

module.exports = { createAppointmentValidator, statusValidator, rescheduleValidator }
