const express = require('express')
const router = express.Router()
const {
  getMedicalRecords, getMedicalRecord, createMedicalRecord, updateMedicalRecord, deleteMedicalRecord,
} = require('../controllers/medicalRecordController')
const { protect, authorize } = require('../middleware/auth')
const validateRequest = require('../middleware/validateRequest')
const { createMedicalRecordValidator } = require('../validators/medicalRecordValidators')

router.get('/', protect, getMedicalRecords)
router.get('/:id', protect, getMedicalRecord)
router.post('/', protect, authorize('doctor', 'admin'), createMedicalRecordValidator, validateRequest, createMedicalRecord)
router.put('/:id', protect, authorize('doctor', 'admin'), updateMedicalRecord)
router.delete('/:id', protect, authorize('doctor', 'admin'), deleteMedicalRecord)

module.exports = router
