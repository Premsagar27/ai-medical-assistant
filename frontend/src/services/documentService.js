import api from './api'

const documentService = {
    uploadDocument: async (file, documentType) => {
        const formData = new FormData()

        formData.append('file', file)
        formData.append('documentType', documentType)

        const response = await api.post('/documents/upload', formData, {
            headers: {'Content-Type': undefined}
        })
        return response.data
    },

    getUserDocuments: async () => {
        const response = await api.get('/documents/user')
        return response.data
    },

    getDocumentById: async (documentId) => {
        const response = await api.get(`/documents/${documentId}`)
        return response.data
    },

    deleteDocument: async (documentId) => {
        const response = await api.delete(`/documents/${documentId}`)
        return response.data
    }
}
export default documentService