import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const DEMO_USERS = {
  admin: { id: 'A-1001', name: 'Ariana Kapoor', role: 'admin', avatar: 'AK', email: 'admin@medicore.com' },
  doctor: { id: 'D-2044', name: 'Dr. Rohan Mehta', role: 'doctor', avatar: 'RM', email: 'doctor@medicore.com', specialty: 'Cardiology' },
  patient: { id: 'P-3399', name: 'Sarah Williams', role: 'patient', avatar: 'SW', email: 'patient@medicore.com' },
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('medicore-user')
    return stored ? JSON.parse(stored) : null
  })

  const login = (role = 'patient') => {
    const profile = DEMO_USERS[role] || DEMO_USERS.patient
    setUser(profile)
    localStorage.setItem('medicore-user', JSON.stringify(profile))
    return profile
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('medicore-user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
