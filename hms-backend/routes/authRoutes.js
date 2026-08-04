const express = require('express')
const router = express.Router()
const { register, login, logout, getMe, updateProfile, changePassword } = require('../controllers/authController')
const { protect } = require('../middleware/auth')
const validateRequest = require('../middleware/validateRequest')
const { registerValidator, loginValidator, changePasswordValidator } = require('../validators/authValidators')
const { authLimiter } = require('../middleware/rateLimiter')

router.post('/register', authLimiter, registerValidator, validateRequest, register)
router.post('/login', authLimiter, loginValidator, validateRequest, login)
router.post('/logout', protect, logout)
router.get('/me', protect, getMe)
router.put('/profile', protect, updateProfile)
router.put('/change-password', protect, changePasswordValidator, validateRequest, changePassword)

module.exports = router
