
import api from './api'

const imageService = {
    analyzeImage: async (file, imageType) => {
        const formData = new FormData()

        formData.append('file', file)
        formData.append('type', imageType)

        const response = await api.post('/image/analyze', formData, {
            headers: {
                'Content-Type': undefined
            }
        })

        return response.data
    }
}

export default imageService
