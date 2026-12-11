import { useEffect, useState } from 'react'
import { FiTrash2, FiRefreshCw } from 'react-icons/fi'
import adminService from '../services/adminService'

function AdminUsers() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [deletingId, setDeletingId] = useState(null)

    const fetchUsers = async () => {
        try {
            setLoading(true)
            setError('')

            const data = await adminService.getAllUsers()
            setUsers(data)
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to load users.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this user?'
        )

        if (!confirmed) return

        try {
            setDeletingId(id)
            await adminService.deleteUser(id)

            setUsers((previousUsers) =>
                previousUsers.filter((user) => user.id !== id)
            )
        } catch (err) {
            alert(
                err.response?.data?.message ||
                'Failed to delete user.'
            )
        } finally {
            setDeletingId(null)
        }
    }

    return (
        <div className="rounded-xl border border-white/10 bg-white/5 p-6">

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-white">
                        User Management
                    </h2>
                    <p className="mt-1 text-sm text-white/50">
                        View and manage registered users.
                    </p>
                </div>

                <button
                    onClick={fetchUsers}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 disabled:opacity-50"
                >
                    <FiRefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {loading && (
                <p className="py-6 text-center text-white/60">
                    Loading users...
                </p>
            )}

            {error && (
                <p className="rounded-lg bg-red-500/10 p-4 text-red-400">
                    {error}
                </p>
            )}

            {!loading && !error && users.length === 0 && (
                <p className="py-6 text-center text-white/60">
                    No users found.
                </p>
            )}

            {!loading && !error && users.length > 0 && (
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                        <tr className="border-b border-white/10 text-sm text-white/50">
                            <th className="p-3">ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Role</th>
                            <th className="p-3">Joined</th>
                            <th className="p-3">Action</th>
                        </tr>
                        </thead>

                        <tbody>
                        {users.map((user) => (
                            <tr
                                key={user.id}
                                className="border-b border-white/5 text-sm text-white/80"
                            >
                                <td className="p-3">
                                    {user.id}
                                </td>

                                <td className="p-3 font-medium text-white">
                                    {user.fullName}
                                </td>

                                <td className="p-3">
                                    {user.email}
                                </td>

                                <td className="p-3">
                                        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                                            {user.role}
                                        </span>
                                </td>

                                <td className="p-3">
                                    {user.createdAt
                                        ? new Date(user.createdAt).toLocaleDateString()
                                        : 'N/A'}
                                </td>

                                <td className="p-3">
                                    {user.role === 'ADMIN' ? (
                                        <span className="text-xs text-white/40">
                                                Protected
                                            </span>
                                    ) : (
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            disabled={deletingId === user.id}
                                            className="rounded-lg p-2 text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                                            title="Delete user"
                                        >
                                            <FiTrash2 size={16} />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    )
}

export default AdminUsers
