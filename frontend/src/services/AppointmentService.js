
import api from './api'

const appointmentService = {
    bookAppointment: async (appointmentData) => {
        const response = await api.post(
            '/appointments/book',
            appointmentData
        )
        return response.data
    },

    getUserAppointments: async () => {
        const response = await api.get('/appointments/user')
        return response.data
    },

    getAppointmentById: async (appointmentId) => {
        const response = await api.get(
            `/appointments/${appointmentId}`
        )
        return response.data
    },

    updateAppointment: async (appointmentId, appointmentData) => {
        const response = await api.put(
            `/appointments/${appointmentId}`,
            appointmentData
        )
        return response.data
    },

    cancelAppointment: async (appointmentId) => {
        const response = await api.put(
            `/appointments/${appointmentId}/cancel`
        )
        return response.data
    }
}

export default appointmentService
