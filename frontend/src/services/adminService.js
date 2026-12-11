import api from './api'

const adminService = {
    getDashboardSummary: async () => {
        const response = await api.get('/admin/dashboard/summary')
        return response.data
    },

    getAllUsers: async () => {
        const response = await api.get('/admin/users')
        return response.data
    },

    getUserById: async (id) => {
        const response = await api.get(`/admin/users/${id}`)
        return response.data
    },

    deleteUser: async (id) => {
        const response = await api.delete(`/admin/users/${id}`)
        return response.data
    }
}

export default adminService
