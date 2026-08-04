const express = require('express')
const router = express.Router()
const {
  getAppointments, getAppointment, createAppointment, updateAppointment,
  updateAppointmentStatus, rescheduleAppointment, cancelAppointment,
} = require('../controllers/appointmentController')
const { protect, authorize } = require('../middleware/auth')
const validateRequest = require('../middleware/validateRequest')
const { createAppointmentValidator, statusValidator, rescheduleValidator } = require('../validators/appointmentValidators')

router.get('/', protect, getAppointments)
router.get('/:id', protect, getAppointment)
router.post('/', protect, authorize('patient', 'admin', 'receptionist'), createAppointmentValidator, validateRequest, createAppointment)
router.put('/:id', protect, authorize('admin', 'doctor', 'receptionist'), updateAppointment)
router.put('/:id/status', protect, authorize('admin', 'doctor'), statusValidator, validateRequest, updateAppointmentStatus)
router.put('/:id/reschedule', protect, rescheduleValidator, validateRequest, rescheduleAppointment)
router.delete('/:id', protect, cancelAppointment)

module.exports = router
