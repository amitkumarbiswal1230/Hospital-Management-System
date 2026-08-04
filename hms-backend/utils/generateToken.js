const jwt = require('jsonwebtoken')

// JWT payload intentionally kept minimal: userId + role.
// Role-based authorization middleware reads req.user.role from this.
const generateToken = (userId, role) => {
  return jwt.sign({ userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

module.exports = generateToken
