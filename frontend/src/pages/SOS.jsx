
import { useState } from 'react'
import locationService from '../services/locationService'

function SOS() {
    const [location, setLocation] = useState(null)
    const [address, setAddress] = useState('')
    const [hospitals, setHospitals] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const detectLocation = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser.')
            return
        }

        setLoading(true)
        setError('')
        setAddress('')
        setHospitals([])

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude
                const lon = position.coords.longitude

                setLocation({ lat, lon })

                // Fetch address and hospitals simultaneously
                const addressPromise = fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
                )
                    .then((response) => {
                        if (!response.ok) {
                            throw new Error('Address request failed')
                        }

                        return response.json()
                    })
                    .then((data) => {
                        setAddress(
                            data.display_name || 'Address unavailable'
                        )
                    })

                const hospitalPromise = locationService
                    .getNearbyHospitals(lat, lon)
                    .then((data) => {
                        setHospitals(data.elements || [])
                    })

                const results = await Promise.allSettled([
                    addressPromise,
                    hospitalPromise
                ])

                if (results[0].status === 'rejected') {
                    setAddress('Unable to fetch address')
                }

                if (results[1].status === 'rejected') {
                    setHospitals([])
                    setError('Unable to fetch nearby hospitals.')
                }

                setLoading(false)
            },
            () => {
                setError(
                    'Unable to access your location. Please allow location permission.'
                )
                setLoading(false)
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 60000
            }
        )
    }

    const getHospitalName = (hospital) => {
        return hospital.tags?.name || 'Unnamed Hospital / Clinic'
    }

    const getHospitalCoordinates = (hospital) => {
        return {
            lat: hospital.lat ?? hospital.center?.lat,
            lon: hospital.lon ?? hospital.center?.lon
        }
    }

    return (
        <div className="min-h-screen space-y-6">

            {/* Page Heading */}
            <div>
                <h1 className="text-3xl font-bold text-white">
                    Emergency SOS
                </h1>

                <p className="mt-2 text-white/60">
                    Find your current location and nearby medical facilities.
                </p>
            </div>

            {/* Emergency Call */}
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6">
                <h2 className="text-xl font-bold text-red-400">
                    Need Emergency Help?
                </h2>

                <p className="mt-2 text-sm text-white/70">
                    Call emergency services immediately if you need urgent medical assistance.
                </p>

                <a
                    href="tel:108"
                    className="mt-5 inline-block rounded-lg bg-red-600 px-8 py-3 font-bold text-white hover:bg-red-700"
                >
                    Call 108
                </a>
            </div>

            {/* Current Location */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">

                <h2 className="text-xl font-semibold text-white">
                    Your Current Location
                </h2>

                <button
                    onClick={detectLocation}
                    disabled={loading}
                    className="mt-4 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? 'Detecting Location...'
                        : 'Detect My Location'}
                </button>

                {error && (
                    <p className="mt-4 text-sm text-red-400">
                        {error}
                    </p>
                )}

                {location && (
                    <div className="mt-5 space-y-2 text-sm text-white/80">

                        <p>
                            <strong>Latitude:</strong> {location.lat}
                        </p>

                        <p>
                            <strong>Longitude:</strong> {location.lon}
                        </p>

                        <p>
                            <strong>Address:</strong> {address || 'Loading address...'}
                        </p>

                        <a
                            href={`https://www.google.com/maps?q=${location.lat},${location.lon}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block text-blue-400 hover:underline"
                        >
                            View on Google Maps
                        </a>

                    </div>
                )}
            </div>

            {/* Nearby Hospitals */}
            {location && (
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">

                    <h2 className="text-xl font-semibold text-white">
                        Nearby Hospitals and Clinics
                    </h2>

                    {loading ? (
                        <p className="mt-4 text-sm text-white/60">
                            Finding nearby hospitals...
                        </p>
                    ) : hospitals.length === 0 ? (
                        <p className="mt-4 text-sm text-white/60">
                            No hospitals or clinics found.
                        </p>
                    ) : (
                        <div className="mt-4 space-y-3">

                            {hospitals.map((hospital) => {
                                const coordinates =
                                    getHospitalCoordinates(hospital)

                                return (
                                    <div
                                        key={`${hospital.type}-${hospital.id}`}
                                        className="rounded-lg border border-white/10 bg-white/5 p-4"
                                    >
                                        <h3 className="font-semibold text-white">
                                            {getHospitalName(hospital)}
                                        </h3>

                                        {coordinates.lat != null &&
                                            coordinates.lon != null && (
                                                <a
                                                    href={`https://www.google.com/maps?q=${coordinates.lat},${coordinates.lon}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-2 inline-block text-sm text-blue-400 hover:underline"
                                                >
                                                    Get Directions
                                                </a>
                                            )}
                                    </div>
                                )
                            })}

                        </div>
                    )}
                </div>
            )}

        </div>
    )
}

export default SOS
