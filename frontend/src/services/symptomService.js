import api from './api'

const symptomService = {
    checkSymptoms: async (selectedSymptoms, additionalInfo) => {
        const symptoms = selectedSymptoms.join(', ')

        const fullSymptoms = additionalInfo.trim()
            ? `${symptoms}. Additional information: ${additionalInfo}`
            : symptoms

        const response = await api.post('/symptoms/analyze', {
            symptoms: fullSymptoms,
        })

        return response.data
    },
}

export default symptomService
