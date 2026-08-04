const express = require('express')
const router = express.Router()
const {
  getDoctors, getDoctor, getDoctorAppointments, getDoctorPatients,
  createDoctor, updateDoctor, deleteDoctor,
} = require('../controllers/doctorController')
const { protect, authorize } = require('../middleware/auth')

router.get('/', getDoctors) // public — landing page doctor showcase
router.get('/:id', getDoctor)
router.get('/:id/appointments', protect, authorize('doctor', 'admin'), getDoctorAppointments)
router.get('/:id/patients', protect, authorize('doctor', 'admin'), getDoctorPatients)
router.post('/', protect, authorize('admin'), createDoctor)
router.put('/:id', protect, authorize('admin', 'doctor'), updateDoctor)
router.delete('/:id', protect, authorize('admin'), deleteDoctor)

module.exports = router
