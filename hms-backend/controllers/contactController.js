const ContactMessage = require('../models/ContactMessage')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

// @route POST /api/contact
// @access Public
const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body
  if (!name || !email || !message) return error(res, 400, 'Name, email and message are required')

  const contactMessage = await ContactMessage.create({ name, email, subject, message })
  return success(res, 201, 'Message sent successfully — our team will reach out shortly', contactMessage)
})

// @route GET /api/contact
// @access Private (admin)
const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find().sort('-createdAt')
  return success(res, 200, 'Contact messages fetched', messages)
})

module.exports = { createContactMessage, getContactMessages }
