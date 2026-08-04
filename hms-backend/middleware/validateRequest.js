const { validationResult } = require('express-validator')
const { error } = require('../utils/apiResponse')

// Runs after an express-validator chain — short-circuits with a 400 if invalid.
const validateRequest = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return error(res, 400, errors.array().map((e) => e.msg).join(', '))
  }
  next()
}

module.exports = validateRequest
