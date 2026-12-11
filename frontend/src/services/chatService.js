import api from './api'

const chatService = {
    sendMessage: async (message) => {
        const response = await api.post('/chat/message', {
            message,
        })

        return response.data
    },

    getChatHistory: async () => {
        const response = await api.get('/chat/history')

        return response.data
    },
}

export default chatService
