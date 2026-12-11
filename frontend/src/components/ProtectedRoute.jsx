import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from './LoadingSpinner'

function ProtectedRoute({ children, adminOnly = false }) {
    const { user, loading, isAdmin } = useAuth()

    // Wait until authentication is checked
    if (loading) {
        return <LoadingSpinner />
    }

    // Redirect users who are not logged in
    if (!user) {
        return <Navigate to="/login" replace />
    }

    // Restrict admin pages to administrators
    if (adminOnly && !isAdmin()) {
        return <Navigate to="/dashboard" replace />
    }

    return children || <Outlet />
}

export default ProtectedRoute
