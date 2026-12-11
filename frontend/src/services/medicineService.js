import api from './api'

const medicineService = {
    getMedicineInfo: async (medicineName) => {
        const response = await api.post('/medicines/information', {
            medicineName,
        })

        return response.data
    },
}

export default medicineService