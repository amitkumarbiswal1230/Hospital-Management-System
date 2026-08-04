require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const mongoSanitize = require('express-mongo-sanitize')
const connectDB = require('./config/db')
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')
const { apiLimiter } = require('./middleware/rateLimiter')

const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const doctorRoutes = require('./routes/doctorRoutes')
const patientRoutes = require('./routes/patientRoutes')
const departmentRoutes = require('./routes/departmentRoutes')
const appointmentRoutes = require('./routes/appointmentRoutes')
const medicalRecordRoutes = require('./routes/medicalRecordRoutes')
const prescriptionRoutes = require('./routes/prescriptionRoutes')
const notificationRoutes = require('./routes/notificationRoutes')
const dashboardRoutes = require('./routes/dashboardRoutes')
const contactRoutes = require('./routes/contactRoutes')

const app = express()

// Connect to MongoDB before the server starts accepting traffic.
connectDB()

// --- Security & parsing middleware ---
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(mongoSanitize()) // strips $ and . operators from user input to prevent NoSQL injection
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use('/api', apiLimiter)

// --- Static file serving for Multer uploads ---
app.use('/uploads', express.static('uploads'))

// --- Routes ---
app.get('/api/health', (req, res) => res.json({ success: true, message: 'MediCore API is running' }))
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/doctors', doctorRoutes)
app.use('/api/patients', patientRoutes)
app.use('/api/departments', departmentRoutes)
app.use('/api/appointments', appointmentRoutes)
app.use('/api/medical-records', medicalRecordRoutes)
app.use('/api/prescriptions', prescriptionRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/contact', contactRoutes)

// --- 404 + centralized error handling (must be last) ---
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
