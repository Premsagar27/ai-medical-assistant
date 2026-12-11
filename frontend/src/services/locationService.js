import api from './api'

const locationService = {
    getNearbyHospitals: async (lat, lon) => {
        const response = await api.get('/location/hospitals', {
            params: {
                lat,
                lon
            }
        })

        return typeof response.data === 'string'
            ? JSON.parse(response.data)
            : response.data
    }
}
export default locationService