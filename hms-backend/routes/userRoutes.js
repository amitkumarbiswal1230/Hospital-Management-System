const express = require('express')
const router = express.Router()
const { getUsers, getUser, updateUser, deactivateUser } = require('../controllers/userController')
const { protect, authorize } = require('../middleware/auth')

router.get('/', protect, authorize('admin'), getUsers)
router.get('/:id', protect, authorize('admin'), getUser)
router.put('/:id', protect, authorize('admin'), updateUser)
router.delete('/:id', protect, authorize('admin'), deactivateUser)

module.exports = router
