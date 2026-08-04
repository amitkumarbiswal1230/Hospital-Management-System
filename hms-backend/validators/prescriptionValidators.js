const { body } = require('express-validator')

const createPrescriptionValidator = [
  body('patient').notEmpty().withMessage('Patient is required'),
  body('medicines').isArray({ min: 1 }).withMessage('At least one medicine is required'),
  body('medicines.*.name').notEmpty().withMessage('Medicine name is required'),
  body('medicines.*.dosage').notEmpty().withMessage('Medicine dosage is required'),
]

module.exports = { createPrescriptionValidator }
