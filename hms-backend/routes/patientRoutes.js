const express = require('express')
const router = express.Router()
const { getPatients, getPatient, updatePatient, deletePatient } = require('../controllers/patientController')
const { protect, authorize } = require('../middleware/auth')

router.get('/', protect, authorize('admin', 'doctor', 'receptionist'), getPatients)
router.get('/:id', protect, getPatient)
router.put('/:id', protect, updatePatient)
router.delete('/:id', protect, authorize('admin'), deletePatient)

module.exports = router
