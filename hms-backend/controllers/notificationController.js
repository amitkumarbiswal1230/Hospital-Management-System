const Notification = require('../models/Notification')
const asyncHandler = require('../utils/asyncHandler')
const { success, error } = require('../utils/apiResponse')

// @route GET /api/notifications
// @access Private
const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort('-createdAt').limit(50)
  return success(res, 200, 'Notifications fetched', notifications)
})

// @route PUT /api/notifications/:id/read
// @access Private
const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { read: true },
    { new: true }
  )
  if (!notification) return error(res, 404, 'Notification not found')
  return success(res, 200, 'Notification marked as read', notification)
})

// @route PUT /api/notifications/read-all
// @access Private
const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { read: true })
  return success(res, 200, 'All notifications marked as read')
})

// @route DELETE /api/notifications/:id
// @access Private
const deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id })
  if (!notification) return error(res, 404, 'Notification not found')
  return success(res, 200, 'Notification deleted')
})

module.exports = { getNotifications, markAsRead, markAllAsRead, deleteNotification }
