import { useEffect, useState } from 'react'
import adminService from '../services/adminService'
import AdminUsers from '../components/AdminUsers'

function AdminDashboard() {
    const [summary, setSummary] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchDashboardSummary = async () => {
            try {
                const data = await adminService.getDashboardSummary()
                setSummary(data)
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Failed to load admin dashboard.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchDashboardSummary()
    }, [])

    const statistics = summary
        ? [
            { label: 'Total Users', value: summary.totalUsers },
            { label: 'Total Appointments', value: summary.totalAppointments },
            { label: 'Chat Messages', value: summary.totalChatMessages },
            { label: 'Symptom Analyses', value: summary.totalSymptomAnalyses },
            { label: 'Medicine Queries', value: summary.totalMedicineQueries },
            { label: 'Medical Documents', value: summary.totalMedicalDocuments }
        ]
        : []

    return (
        <div className="min-h-screen space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Admin Dashboard
                </h1>
                <p className="mt-2 text-white/60">
                    Overview of application activity and statistics.
                </p>
            </div>

            {loading && (
                <p className="text-white/60">
                    Loading dashboard...
                </p>
            )}

            {error && (
                <p className="rounded-lg bg-red-500/10 p-4 text-red-400">
                    {error}
                </p>
            )}

            {!loading && !error && summary && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {statistics.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-xl border border-white/10 bg-white/5 p-6"
                        >
                            <p className="text-sm text-white/60">
                                {item.label}
                            </p>

                            <p className="mt-3 text-3xl font-bold text-white">
                                {item.value}
                            </p>
                        </div>
                    ))}
                </div>
            )}
            {!loading && !error && summary && (
                <AdminUsers />
            )}
        </div>
    )
}

export default AdminDashboard
