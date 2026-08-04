const { body } = require('express-validator')

const createMedicalRecordValidator = [
  body('patient').notEmpty().withMessage('Patient is required'),
  body('title').trim().notEmpty().withMessage('Title is required'),
]

module.exports = { createMedicalRecordValidator }
