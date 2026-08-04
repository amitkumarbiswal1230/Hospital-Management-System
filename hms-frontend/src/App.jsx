import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/landing/Home'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import NotFound from './pages/NotFound'

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminDoctors from './pages/admin/AdminDoctors'
import AdminPatients from './pages/admin/AdminPatients'
import AdminAppointments from './pages/admin/AdminAppointments'
import AdminReports from './pages/admin/AdminReports'
import AdminSettings from './pages/admin/AdminSettings'

import DoctorDashboard from './pages/doctor/DoctorDashboard'
import DoctorPatients from './pages/doctor/DoctorPatients'
import DoctorSchedule from './pages/doctor/DoctorSchedule'
import DoctorPrescriptions from './pages/doctor/DoctorPrescriptions'
import DoctorRecords from './pages/doctor/DoctorRecords'

import PatientDashboard from './pages/patient/PatientDashboard'
import PatientAppointments from './pages/patient/PatientAppointments'
import PatientHistory from './pages/patient/PatientHistory'
import PatientPrescriptions from './pages/patient/PatientPrescriptions'
import PatientHealth from './pages/patient/PatientHealth'

export default function App() {
  return (
    <Routes>
      {/* Public / marketing site */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Admin dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <DashboardLayout role="admin" title="Admin Dashboard" />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="doctors" element={<AdminDoctors />} />
        <Route path="patients" element={<AdminPatients />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* Doctor dashboard */}
      <Route
        path="/doctor"
        element={
          <ProtectedRoute role="doctor">
            <DashboardLayout role="doctor" title="Doctor Dashboard" />
          </ProtectedRoute>
        }
      >
        <Route index element={<DoctorDashboard />} />
        <Route path="patients" element={<DoctorPatients />} />
        <Route path="schedule" element={<DoctorSchedule />} />
        <Route path="prescriptions" element={<DoctorPrescriptions />} />
        <Route path="records" element={<DoctorRecords />} />
      </Route>

      {/* Patient dashboard */}
      <Route
        path="/patient"
        element={
          <ProtectedRoute role="patient">
            <DashboardLayout role="patient" title="Patient Dashboard" />
          </ProtectedRoute>
        }
      >
        <Route index element={<PatientDashboard />} />
        <Route path="appointments" element={<PatientAppointments />} />
        <Route path="history" element={<PatientHistory />} />
        <Route path="prescriptions" element={<PatientPrescriptions />} />
        <Route path="health" element={<PatientHealth />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
