import { useState, useEffect } from 'react'
import { getAllDoctors, createDoctor, updateDoctor, deleteDoctor } from '../../utils/database'
import DoctorForm from './DoctorForm'
import DoctorTable from './DoctorTable'

export default function DoctorList() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadDoctors()
  }, [])

  const loadDoctors = async () => {
    setLoading(true)
    try {
      const data = await getAllDoctors()
      setDoctors(data)
    } catch (err) {
      console.error('Error loading doctors:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddDoctor = async (doctorData) => {
    try {
      await createDoctor(doctorData)
      await loadDoctors()
      setShowForm(false)
    } catch (err) {
      console.error('Error adding doctor:', err)
    }
  }

  const handleEditDoctor = (doctor) => {
    setEditingDoctor(doctor)
    setShowForm(true)
  }

  const handleUpdateDoctor = async (doctorData) => {
    try {
      await updateDoctor(editingDoctor.id, doctorData)
      await loadDoctors()
      setShowForm(false)
      setEditingDoctor(null)
    } catch (err) {
      console.error('Error updating doctor:', err)
    }
  }

  const handleDeleteDoctor = async (id) => {
    if (confirm('Are you sure you want to delete this doctor?')) {
      try {
        await deleteDoctor(id)
        await loadDoctors()
      } catch (err) {
        console.error('Error deleting doctor:', err)
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Doctor & Staff Management</h1>
        <button
          onClick={() => {
            setEditingDoctor(null)
            setShowForm(true)
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Add Doctor
        </button>
      </div>

      {showForm && (
        <DoctorForm
          doctor={editingDoctor}
          onSubmit={editingDoctor ? handleUpdateDoctor : handleAddDoctor}
          onCancel={() => {
            setShowForm(false)
            setEditingDoctor(null)
          }}
        />
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <input
            type="text"
            placeholder="Search doctors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border rounded"
          />
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : (
          <DoctorTable
            doctors={doctors.filter(d =>
              d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              d.department.toLowerCase().includes(searchQuery.toLowerCase())
            )}
            onEdit={handleEditDoctor}
            onDelete={handleDeleteDoctor}
          />
        )}
      </div>
    </div>
  )
}
