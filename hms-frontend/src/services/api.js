import axios from 'axios'

// Central Axios instance — point VITE_API_BASE_URL at your backend when ready.
// Every request automatically attaches the auth token stored on login.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('medicore-token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error handling — hook into a toast/logger here if desired.
    return Promise.reject(error)
  }
)

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
}

export const patientApi = {
  getAll: () => api.get('/patients'),
  getById: (id) => api.get(`/patients/${id}`),
}

export const doctorApi = {
  getAll: () => api.get('/doctors'),
  getById: (id) => api.get(`/doctors/${id}`),
}

export const appointmentApi = {
  getAll: () => api.get('/appointments'),
  create: (payload) => api.post('/appointments', payload),
  update: (id, payload) => api.put(`/appointments/${id}`, payload),
  cancel: (id) => api.delete(`/appointments/${id}`),
}

export default api
