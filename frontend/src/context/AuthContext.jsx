
import { createContext, useContext, useEffect, useState } from 'react'
import authService from '../services/authService'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(null)
    const [loading, setLoading] = useState(true)

    // Restore login session when the application starts
    useEffect(() => {
        const savedToken = localStorage.getItem('token')
        const savedUser = localStorage.getItem('user')

        if (savedToken && savedUser) {
            setToken(savedToken)
            setUser(JSON.parse(savedUser))
        }

        setLoading(false)
    }, [])

    // Login
    const login = async (credentials) => {
        const response = await authService.login(credentials)

        const authData = response.data ?? response

        const loggedInUser = {
            userId: authData.userId,
            name: authData.fullName,
            email: authData.email,
            role: authData.role,
        }

        localStorage.setItem('token', authData.token)
        localStorage.setItem('user', JSON.stringify(loggedInUser))

        setToken(authData.token)
        setUser(loggedInUser)

        return authData
    }

    // Logout
    const logout = () => {
        authService.logout()
        localStorage.removeItem('user')
        setToken(null)
        setUser(null)
    }

    // Check admin role
    const isAdmin = () => user?.role?.toUpperCase() === 'ADMIN'

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                isAuthenticated: !!token,
                login,
                logout,
                isAdmin,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
