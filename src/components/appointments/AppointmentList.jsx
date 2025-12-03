import { useState, useEffect } from 'react'
import AppointmentForm from './AppointmentForm'
import AppointmentTable from './AppointmentTable'
import { getAllAppointments, createAppointment, updateAppointment, deleteAppointment } from '../../utils/database'

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    loadAppointments()
  }, [])

  const loadAppointments = async () => {
    setLoading(true)
    try {
      const data = await getAllAppointments()
      setAppointments(data)
    } catch (err) {
      console.error('Error loading appointments:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddAppointment = async (appointmentData) => {
    try {
      await createAppointment(appointmentData)
      await loadAppointments()
      setShowForm(false)
    } catch (err) {
      console.error('Error adding appointment:', err)
    }
  }

  const handleEditAppointment = (appointment) => {
    setEditingAppointment(appointment)
    setShowForm(true)
  }

  const handleUpdateAppointment = async (appointmentData) => {
    try {
      await updateAppointment(editingAppointment.id, appointmentData)
      await loadAppointments()
      setShowForm(false)
      setEditingAppointment(null)
    } catch (err) {
      console.error('Error updating appointment:', err)
    }
  }

  const handleDeleteAppointment = async (id) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await deleteAppointment(id)
        await loadAppointments()
      } catch (err) {
        console.error('Error deleting appointment:', err)
      }
    }
  }

  const filteredAppointments = filterStatus === 'all'
    ? appointments
    : appointments.filter(a => a.status === filterStatus)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Appointment Management</h1>
        <button
          onClick={() => {
            setEditingAppointment(null)
            setShowForm(true)
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Book Appointment
        </button>
      </div>

      {showForm && (
        <AppointmentForm
          appointment={editingAppointment}
          onSubmit={editingAppointment ? handleUpdateAppointment : handleAddAppointment}
          onCancel={() => {
            setShowForm(false)
            setEditingAppointment(null)
          }}
        />
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b flex gap-4">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded ${filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            All
          </button>
          <button
            onClick={() => setFilterStatus('Scheduled')}
            className={`px-4 py-2 rounded ${filterStatus === 'Scheduled' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            Scheduled
          </button>
          <button
            onClick={() => setFilterStatus('Completed')}
            className={`px-4 py-2 rounded ${filterStatus === 'Completed' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            Completed
          </button>
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : (
          <AppointmentTable
            appointments={filteredAppointments}
            onEdit={handleEditAppointment}
            onDelete={handleDeleteAppointment}
          />
        )}
      </div>
    </div>
  )
}
