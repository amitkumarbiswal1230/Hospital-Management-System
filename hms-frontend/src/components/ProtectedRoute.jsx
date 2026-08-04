import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Guards dashboard routes — redirects to /login if nobody is signed in,
// and to the correct dashboard if a signed-in user strays into another role.
export default function ProtectedRoute({ role, children }) {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to={`/${user.role}`} replace />

  return children
}
