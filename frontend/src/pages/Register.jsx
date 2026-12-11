import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import authService from '../services/authService'

export default function Register() {
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        password: '',
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            await authService.register({
                fullName: form.fullName.trim(),
                email: form.email.trim(),
                password: form.password,
            })

            toast.success('Account created successfully!')
            navigate('/login')
        } catch (err) {
            toast.error(
                err.response?.data?.message || 'Registration failed'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-[#0b1120] via-[#111827] to-[#172554]">

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
            </div>

            <div className="w-full max-w-lg relative">

                <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg shadow-blue-500/30">
                        🏥
                    </div>

                    <h1 className="text-3xl font-bold text-gradient">
                        Create Account
                    </h1>

                    <p className="text-white/50 mt-1 text-sm">
                        Join AI Medical Assistant today
                    </p>
                </div>

                <div className="glass-card p-8 neon-border">
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-white/60 text-sm mb-2">
                                Full Name *
                            </label>

                            <div className="relative">
                                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />

                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    className="input-field w-full pl-10 text-white"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-white/60 text-sm mb-2">
                                Email Address *
                            </label>

                            <div className="relative">
                                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    className="input-field w-full pl-10 text-white"
                                    value={form.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-white/60 text-sm mb-2">
                                Password *
                                <span className="text-xs text-white/40 ml-1">
                  (Minimum 8 characters)
                </span>
                            </label>

                            <div className="relative">
                                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Create a strong password"
                                    className="input-field w-full pl-10 pr-10 text-white"
                                    value={form.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                                >
                                    {showPassword
                                        ? <FiEyeOff size={18} />
                                        : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-primary w-full mt-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </span>
                            ) : 'Create Account'}
                        </button>

                    </form>

                    <p className="text-center text-white/40 text-sm mt-6">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
