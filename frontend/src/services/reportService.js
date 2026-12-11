import api from './api'

const reportService = {
    downloadSymptomReport: async (analysisId) => {
        const response = await api.get(
            `/reports/symptoms/${analysisId}`,
            {
                responseType: 'blob'
            }
        )

        return response.data
    }
}

export default reportService
