
import { useEffect, useState } from 'react'
import { FiPlus, FiCalendar, FiEdit2, FiX, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'
import appointmentService from "../services/AppointmentService";
import LoadingSpinner from '../components/LoadingSpinner'

const initialForm = {
    doctorName: '',
    specialization: '',
    appointmentDateTime: '',
    reason: '',
}

export default function Appointments() {
    const [appointments, setAppointments] = useState([])
    const [form, setForm] = useState(initialForm)
    const [editingId, setEditingId] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const fetchAppointments = async () => {
        try {
            const data = await appointmentService.getUserAppointments()
            setAppointments(data)
        } catch (error) {
            toast.error('Failed to load appointments')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchAppointments()
    }, [])

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const resetForm = () => {
        setForm(initialForm)
        setEditingId(null)
        setShowForm(false)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (new Date(form.appointmentDateTime) <= new Date()) {
            toast.error('Please select a future appointment date and time')
            return
        }

        setSaving(true)

        try {
            const appointmentData = {
                ...form,
                appointmentDateTime: form.appointmentDateTime,
            }

            if (editingId) {
                await appointmentService.updateAppointment(
                    editingId,
                    appointmentData
                )
                toast.success('Appointment updated successfully')
            } else {
                await appointmentService.bookAppointment(appointmentData)
                toast.success('Appointment booked successfully')
            }

            resetForm()
            await fetchAppointments()
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Failed to save appointment'
            )
        } finally {
            setSaving(false)
        }
    }

    const handleEdit = (appointment) => {
        setForm({
            doctorName: appointment.doctorName,
            specialization: appointment.specialization,
            appointmentDateTime: appointment.appointmentDateTime.slice(0, 16),
            reason: appointment.reason || '',
        })

        setEditingId(appointment.id)
        setShowForm(true)
    }

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this appointment?')) {
            return
        }

        try {
            await appointmentService.cancelAppointment(id)
            toast.success('Appointment cancelled')
            await fetchAppointments()
        } catch (error) {
            toast.error('Failed to cancel appointment')
        }
    }

    if (loading) {
        return <LoadingSpinner text="Loading appointments..." />
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="page-title">Appointments</h1>
                    <p className="text-white/40 text-sm mt-1">
                        Book and manage your medical appointments
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        resetForm()
                        setShowForm(true)
                    }}
                    className="btn-primary flex items-center gap-2"
                >
                    <FiPlus size={16} />
                    Book Appointment
                </button>
            </div>

            {/* Appointment Form */}
            {showForm && (
                <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="section-title">
                            {editingId ? 'Update Appointment' : 'Book Appointment'}
                        </h2>

                        <button
                            type="button"
                            onClick={resetForm}
                            className="text-white/50 hover:text-white"
                        >
                            <FiX size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-white/60 text-sm mb-2">
                                    Doctor Name
                                </label>
                                <input
                                    type="text"
                                    name="doctorName"
                                    value={form.doctorName}
                                    onChange={handleChange}
                                    placeholder="Enter doctor name"
                                    className="input-field"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-white/60 text-sm mb-2">
                                    Specialization
                                </label>
                                <input
                                    type="text"
                                    name="specialization"
                                    value={form.specialization}
                                    onChange={handleChange}
                                    placeholder="e.g. Cardiologist"
                                    className="input-field"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-white/60 text-sm mb-2">
                                Appointment Date & Time
                            </label>
                            <input
                                type="datetime-local"
                                name="appointmentDateTime"
                                value={form.appointmentDateTime}
                                onChange={handleChange}
                                min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                                    .toISOString().slice(0, 16)}
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-white/60 text-sm mb-2">
                                Reason for Appointment (optional)
                            </label>
                            <textarea
                                name="reason"
                                value={form.reason}
                                onChange={handleChange}
                                placeholder="Describe the reason for your appointment..."
                                rows={3}
                                className="input-field resize-none"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                disabled={saving}
                                className="btn-primary disabled:opacity-50"
                            >
                                {saving
                                    ? 'Saving...'
                                    : editingId
                                        ? 'Update Appointment'
                                        : 'Book Appointment'}
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Appointment List */}
            <div className="space-y-4">
                <h2 className="section-title">
                    My Appointments ({appointments.length})
                </h2>

                {appointments.length === 0 ? (
                    <div className="glass-card p-10 rounded-2xl text-center">
                        <FiCalendar
                            size={36}
                            className="mx-auto text-white/30 mb-3"
                        />
                        <p className="text-white/60">
                            No appointments found
                        </p>
                        <p className="text-white/30 text-sm mt-1">
                            Book your first medical appointment
                        </p>
                    </div>
                ) : (
                    appointments.map((appointment) => (
                        <div
                            key={appointment.id}
                            className="glass-card p-5 rounded-2xl"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-white font-semibold text-lg">
                                        {appointment.doctorName}
                                    </h3>

                                    <p className="text-blue-300 text-sm mt-1">
                                        {appointment.specialization}
                                    </p>

                                    <p className="text-white/50 text-sm mt-3">
                                        <FiCalendar className="inline mr-2" />
                                        {new Date(
                                            appointment.appointmentDateTime
                                        ).toLocaleString()}
                                    </p>

                                    {appointment.reason && (
                                        <p className="text-white/50 text-sm mt-2">
                                            Reason: {appointment.reason}
                                        </p>
                                    )}
                                </div>

                                <span className={`text-xs px-3 py-1 rounded-full ${
                                    appointment.status === 'CANCELLED'
                                        ? 'bg-red-500/20 text-red-300'
                                        : 'bg-green-500/20 text-green-300'
                                }`}>
                                    {appointment.status}
                                </span>
                            </div>

                            {appointment.status !== 'CANCELLED' && (
                                <div className="flex gap-3 mt-5 pt-4 border-t border-white/10">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(appointment)}
                                        className="text-blue-300 hover:text-blue-200 text-sm flex items-center gap-2"
                                    >
                                        <FiEdit2 size={14} />
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleCancel(appointment.id)}
                                        className="text-red-300 hover:text-red-200 text-sm flex items-center gap-2"
                                    >
                                        <FiTrash2 size={14} />
                                        Cancel Appointment
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}