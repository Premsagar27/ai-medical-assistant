
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await login({
                email: email.trim(),
                password,
            })

            navigate('/dashboard')
        } catch (err) {
            setError(
                err.response?.data?.message || 'Invalid email or password'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4
      bg-gradient-to-br from-[#0a0f1e] via-[#0d1b2a] to-[#0a1628]">

            <div className="w-full max-w-md glass-card p-8 rounded-2xl">

                <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto rounded-2xl
            bg-gradient-to-br from-blue-500 to-cyan-500
            flex items-center justify-center text-white text-2xl mb-4">
                        <FiLogIn />
                    </div>

                    <h1 className="text-3xl font-bold text-gradient">
                        AI Medical Assistant
                    </h1>

                    <p className="text-white/50 text-sm mt-2">
                        Sign in to your account
                    </p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/30
            text-red-400 text-sm rounded-lg p-3 mb-5">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm text-white/70 mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <FiMail className="absolute left-4 top-1/2
                -translate-y-1/2 text-white/40" />

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                autoComplete="username"
                                required
                                className="input-field w-full pl-11 text-white"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-white/70 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <FiLock className="absolute left-4 top-1/2
                -translate-y-1/2 text-white/40" />

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                required
                                className="input-field w-full pl-11 text-white"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-3 rounded-xl
              flex items-center justify-center gap-2
              disabled:opacity-50"
                    >
                        <FiLogIn />

                        {loading ? 'Signing in...' : 'Login'}
                    </button>

                </form>

                <p className="text-center text-sm text-white/50 mt-6">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="text-cyan-400 font-semibold hover:text-cyan-300"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    )
}

export default Login
