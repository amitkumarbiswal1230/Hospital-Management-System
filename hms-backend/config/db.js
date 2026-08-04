const mongoose = require('mongoose')

// Connects to MongoDB using MONGO_URI from .env.
// The server refuses to start if this connection fails (see server.js).
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log(`MongoDB connected successfully: ${conn.connection.host}`)
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
    process.exit(1)
  }
}

module.exports = connectDB
